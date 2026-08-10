import { Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaClient, TicketStatus, ApprovalStatus, RoleName } from '@enterprise-ticketing-system/database';

@Injectable()
export class TicketService {
  // In a real app, inject PrismaService. For now, we instantiate directly for the prototype.
  private prisma = new PrismaClient();

  async createTicket(userId: string, data: any) {
    const ticket = await this.prisma.ticket.create({
      data: {
        title: data.title,
        description: data.description,
        priority: data.priority,
        typeId: data.typeId,
        departmentId: data.departmentId,
        creatorId: userId,
        status: TicketStatus.OPEN,
      },
    });

    await this.logAudit(userId, ticket.id, 'TICKET_CREATED', 'Ticket was created successfully.');
    return ticket;
  }

  async getTicketDetails(ticketId: string) {
    return this.prisma.ticket.findUnique({
      where: { id: ticketId },
      include: {
        creator: true,
        department: true,
        type: true,
        comments: { include: { author: true } },
        approvals: { include: { approver: true, workflowStep: true } },
        auditLogs: { orderBy: { createdAt: 'desc' } },
      },
    });
  }

  async approveTicket(userId: string, ticketId: string, comments?: string) {
    const ticket = await this.prisma.ticket.findUnique({ where: { id: ticketId } });
    if (!ticket) throw new BadRequestException('Ticket not found');
    
    if (ticket.creatorId === userId) {
      throw new ForbiddenException('Cannot approve your own request.');
    }

    // General Request State Machine Progression
    // OPEN -> PENDING_MANAGER (notify both Manager and HR)
    // PENDING_MANAGER -> PENDING_HR (Manager approved, notify HR for final approval)
    // PENDING_HR -> APPROVED

    let nextStatus = ticket.status;
    if (ticket.status === TicketStatus.OPEN) {
      nextStatus = TicketStatus.PENDING_MANAGER;
      // Notify both Manager and HR of new request
      await this.logAudit(userId, ticketId, 'MANAGER_NOTIFIED', 'Manager notified of new request pending their approval.');
      await this.logAudit(userId, ticketId, 'HR_NOTIFIED', 'HR Personnel notified of new request (FYI).');
    }
    else if (ticket.status === TicketStatus.PENDING_MANAGER) {
      nextStatus = TicketStatus.PENDING_HR;
      await this.logAudit(userId, ticketId, 'HR_ACTION_REQUIRED', 'Manager approved. HR Action Required.');
    }
    else if (ticket.status === TicketStatus.PENDING_HR) {
      nextStatus = TicketStatus.APPROVED;
    }

    const updated = await this.prisma.ticket.update({
      where: { id: ticketId },
      data: { status: nextStatus },
    });

    await this.logAudit(userId, ticketId, 'TICKET_APPROVED', `Ticket advanced to ${nextStatus}. Comment: ${comments || 'None'}`);
    return updated;
  }

  async rejectTicket(userId: string, ticketId: string, comments: string) {
    if (!comments || comments.trim() === '') {
      throw new BadRequestException('Rejection requires mandatory comments.');
    }

    const ticket = await this.prisma.ticket.update({
      where: { id: ticketId },
      data: { status: TicketStatus.REJECTED },
    });

    await this.logAudit(userId, ticketId, 'TICKET_REJECTED', `Ticket rejected. Reason: ${comments}`);
    return ticket;
  }

  private async logAudit(userId: string, ticketId: string, action: string, details: string) {
    await this.prisma.auditLog.create({
      data: {
        action,
        entity: 'TICKET',
        entityId: ticketId,
        details: { message: details },
        userId,
        ticketId,
      },
    });
  }
}
