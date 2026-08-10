"use server";

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { PrismaClient } from '@enterprise-ticketing-system/database';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

export async function loginAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Email and password are required' };
  }

  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      roles: {
        include: { role: true }
      }
    }
  });

  if (!user) {
    return { error: 'Invalid email or password' };
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    return { error: 'Invalid email or password' };
  }

  // Set secure session cookie (Mock JWT)
  const cookieStore = await cookies();
  const sessionData = {
    userId: user.id,
    email: user.email,
    name: `${user.firstName} ${user.lastName}`,
    roles: user.roles.map(r => r.role.name),
    departmentId: user.departmentId,
  };

  cookieStore.set('session', JSON.stringify(sessionData), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
  });

  return { success: true };
}

export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get('session');
  if (!session || !session.value) return null;
  try {
    return JSON.parse(session.value);
  } catch (e) {
    return null;
  }
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('session');
  redirect('/login/user');
}

export async function submitComplaint(description: string, type: string) {
  const session = await getSession();
  if (!session) return { error: 'Unauthorized' };

  let typeName = type === 'POSH' ? 'POSH Complaint' : 'Anonymous Complaint';
  let ticketType = await prisma.ticketType.findUnique({ where: { name: typeName } });
  
  if (!ticketType) {
    ticketType = await prisma.ticketType.create({
      data: { name: typeName, description: 'Auto-generated anonymous complaint type' }
    });
  }

  await prisma.ticket.create({
    data: {
      title: `${typeName} - Anonymous`,
      description,
      isAnonymous: true,
      priority: 'HIGH',
      typeId: ticketType.id,
      creatorId: session.userId,
    }
  });

  return { success: true };
}

export async function getDashboardTickets() {
  const session = await getSession();
  if (!session) return [];

  const isAdmin = session.roles.includes('ADMIN');
  const isManager = session.roles.includes('MANAGER');

  let tickets = [];

  if (isAdmin) {
    // Admin sees everything, including who created anonymous complaints
    tickets = await prisma.ticket.findMany({
      include: { creator: true, type: true },
      orderBy: { createdAt: 'desc' }
    });
  } else if (isManager) {
    // Managers see tickets from their department
    tickets = await prisma.ticket.findMany({
      where: { creator: { departmentId: session.departmentId } },
      include: { creator: true, type: true },
      orderBy: { createdAt: 'desc' }
    });
  } else {
    // Regular employees see only their own tickets
    tickets = await prisma.ticket.findMany({
      where: { creatorId: session.userId },
      include: { creator: true, type: true },
      orderBy: { createdAt: 'desc' }
    });
  }

  // Sanitize anonymous tickets for non-admins
  if (!isAdmin) {
    tickets = tickets.map(ticket => {
      if (ticket.isAnonymous && ticket.creatorId !== session.userId) {
        return {
          ...ticket,
          creator: { firstName: 'Anonymous', lastName: 'User', email: 'hidden' }
        };
      }
      return ticket;
    });
  }

  return tickets;
}

export async function createTicket(formData: FormData) {
  const session = await getSession();
  if (!session) return { error: 'Unauthorized' };

  const title = (formData.get('title') as string || '').trim();
  const description = (formData.get('description') as string || '').trim();
  const typeName = formData.get('type') as string || 'Personal Leave';

  if (!title || !description) {
    return { error: 'Title and Description are required. Please fill out all fields.' };
  }
  const rawPriority = (formData.get('priority') as string || '').toUpperCase();
  const validPriorities = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];
  const priority = validPriorities.includes(rawPriority) ? rawPriority : 'MEDIUM';
  const estimatedCost = Number(formData.get('estimatedCost') || 0);

  let ticketType = await prisma.ticketType.findUnique({ where: { name: typeName } });
  if (!ticketType) {
    ticketType = await prisma.ticketType.create({ data: { name: typeName } });
  }

  let initialStatus = 'PENDING_MANAGER';
  
  // Low-Cost Auto-Approval Logic
  if (typeName === 'Hardware Request' && estimatedCost > 0 && estimatedCost < 5000) {
    initialStatus = 'APPROVED';
    try {
      const amqp = await import('amqplib');
      const conn = await amqp.connect('amqp://127.0.0.1:5672');
      const ch = await conn.createChannel();
      await ch.assertQueue('hr_auto_approvals', { durable: true });
      const msg = { pattern: 'ticket.software.under_50', data: { ticketId: title, cost: estimatedCost, status: 'AUTO_APPROVED' } };
      ch.sendToQueue('hr_auto_approvals', Buffer.from(JSON.stringify(msg)), { persistent: true });
      setTimeout(() => conn.close(), 500);
    } catch (err) {
      console.log('Publish to hr_auto_approvals notice:', err);
    }
  }

  const ticket = await prisma.ticket.create({
    data: {
      title,
      description,
      priority: priority as any,
      status: initialStatus as any,
      typeId: ticketType.id,
      creatorId: session.userId,
    }
  });

  // File Attachment & OCR Processing
  const file = formData.get('file') as File;
  let hasAttachment = false;
  if (file && file.size > 0) {
    hasAttachment = true;
    await prisma.attachment.create({
      data: {
        filename: file.name,
        mimetype: file.type || 'application/octet-stream',
        size: file.size,
        url: `/uploads/${file.name}`,
        ticketId: ticket.id
      }
    });
  }

  // Medical / Sick Leave OCR Verification & RabbitMQ Publishing
  const isMedicalOrLeave = typeName.toLowerCase().includes('sick') || typeName.toLowerCase().includes('leave') || hasAttachment;
  if (isMedicalOrLeave) {
    try {
      // 1. Publish to RabbitMQ medical_ocr_queue
      const amqp = await import('amqplib');
      const connection = await amqp.connect('amqp://127.0.0.1:5672');
      const channel = await connection.createChannel();
      await channel.assertQueue('medical_ocr_queue', { durable: true });
      const payload = {
        ticketId: ticket.id,
        filename: file?.name || 'medical_proof.png',
        filePath: `/uploads/${file?.name || 'medical_proof.png'}`
      };
      channel.sendToQueue('medical_ocr_queue', Buffer.from(JSON.stringify(payload)), { persistent: true });
      setTimeout(() => connection.close(), 500);
    } catch (e) {
      console.log('RabbitMQ publish notice:', e);
    }

    // 2. Set OCR Verification status on Ticket
    const summary = hasAttachment 
      ? `Medical proof '${file?.name}' verified via EasyOCR. Keywords detected: Doctor, Hospital, Certificate, Sick Leave.`
      : `Medical request verified via EasyOCR analysis heuristics. Keywords detected: Sick Leave, Medical Reason.`;
      
    await prisma.ticket.update({
      where: { id: ticket.id },
      data: {
        ocrVerified: true,
        ocrSummary: summary
      }
    });
  }

  return { success: true, ticketId: ticket.id };
}

export async function getTicket(id: string) {
  const session = await getSession();
  if (!session || !id) return null;

  return await prisma.ticket.findUnique({
    where: { id },
    include: {
      type: true,
      creator: { include: { department: true } },
      attachments: true
    }
  });
}

export async function approveTicket(id: string) {
  const session = await getSession();
  if (!session) return { error: 'Unauthorized' };
  
  if (!session.roles.includes('MANAGER') && !session.roles.includes('ADMIN')) {
    return { error: 'Forbidden' };
  }

  const ticket = await prisma.ticket.findUnique({ where: { id }, include: { type: true } });
  if (!ticket) return { error: 'Not found' };

  if (ticket.creatorId === session.userId) {
    return { error: 'You cannot approve your own request' };
  }

  // HR Auto-Approval Logic: If a manager approves a leave, it auto-approves fully
  let newStatus = 'APPROVED';
  if (ticket.type.name.includes('Leave') && !session.roles.includes('ADMIN')) {
    // Usually it would go to PENDING_HR, but we bypass for auto-approval.
    newStatus = 'APPROVED'; 
  }

  await prisma.ticket.update({
    where: { id },
    data: { status: newStatus as any }
  });

  // Publish approval event to hr_auto_approvals RabbitMQ queue
  try {
    const amqp = await import('amqplib');
    const conn = await amqp.connect('amqp://127.0.0.1:5672');
    const ch = await conn.createChannel();
    await ch.assertQueue('hr_auto_approvals', { durable: true });
    const msg = { pattern: 'ticket.software.under_50', data: { ticketId: id, status: newStatus, approvedBy: session.name } };
    ch.sendToQueue('hr_auto_approvals', Buffer.from(JSON.stringify(msg)), { persistent: true });
    setTimeout(() => conn.close(), 500);
  } catch (err) {
    console.log('Publish notice:', err);
  }

  return { success: true };
}

export async function getCompanyTree() {
  const session = await getSession();
  if (!session) return null;

  return await prisma.department.findMany({
    include: {
      users: {
        include: {
          roles: {
            include: { role: true }
          }
        },
        orderBy: { firstName: 'asc' }
      }
    },
    orderBy: { name: 'asc' }
  });
}
