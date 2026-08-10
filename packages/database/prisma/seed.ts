import { PrismaClient, RoleName } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with Fake Organization...');

  // 1. Create Roles
  const rolesData = [
    { name: RoleName.EMPLOYEE, description: 'Standard employee access' },
    { name: RoleName.MANAGER, description: 'Department manager access' },
    { name: RoleName.HR, description: 'Human Resources access' },
    { name: RoleName.DEPARTMENT_OWNER, description: 'Department owner access' },
    { name: RoleName.HIGHER_AUTHORITY, description: 'Executive level access' },
    { name: RoleName.ADMIN, description: 'System Administrator access' },
  ];

  for (const role of rolesData) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: {},
      create: role,
    });
  }

  const roleMap = {
    EMPLOYEE: await prisma.role.findUnique({ where: { name: RoleName.EMPLOYEE } }),
    MANAGER: await prisma.role.findUnique({ where: { name: RoleName.MANAGER } }),
    HR: await prisma.role.findUnique({ where: { name: RoleName.HR } }),
    ADMIN: await prisma.role.findUnique({ where: { name: RoleName.ADMIN } }),
  };

  // Helper to create user
  const createUser = async (email: string, firstName: string, lastName: string, departmentId: string | null, role: any, pass = '1234') => {
    const passwordHash = await bcrypt.hash(pass, 10);
    return prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        email,
        firstName,
        lastName,
        passwordHash,
        departmentId,
        roles: {
          create: { roleId: role.id }
        }
      }
    });
  };

  // 2. Create Departments
  const hrDept = await prisma.department.upsert({
    where: { name: 'Human Resources' },
    update: {},
    create: { name: 'Human Resources' }
  });

  const devDept = await prisma.department.upsert({
    where: { name: 'Software Development' },
    update: {},
    create: { name: 'Software Development' }
  });

  const aiDept = await prisma.department.upsert({
    where: { name: 'AI Workflow' },
    update: {},
    create: { name: 'AI Workflow' }
  });

  // 3. Create Admin
  await createUser('admin@local.com', 'System', 'Admin', null, roleMap.ADMIN);
  console.log('Admin user created: admin@local.com (Password: 1234)');

  // 4. Create HR Team (3 people)
  await createUser('priya.hr@local.com', 'Priya', 'Sharma', hrDept.id, roleMap.HR);
  await createUser('amit.hr@local.com', 'Amit', 'Patel', hrDept.id, roleMap.HR);
  await createUser('neha.hr@local.com', 'Neha', 'Singh', hrDept.id, roleMap.HR);
  console.log('HR team created (3 members)');

  // 5. Create AI Workflow Team (1 leader, 8 subordinates)
  await createUser('jatin@local.com', 'Jatin', 'Kumar', aiDept.id, roleMap.MANAGER);
  console.log('AI Workflow leader created: jatin@local.com (Password: 1234)');
  
  const aiNames = ['Rahul', 'Anjali', 'Vikram', 'Sneha', 'Karan', 'Pooja', 'Rohan', 'Kavita'];
  for (let i = 0; i < aiNames.length; i++) {
    await createUser(`${aiNames[i].toLowerCase()}.ai@local.com`, aiNames[i], 'Verma', aiDept.id, roleMap.EMPLOYEE);
  }
  console.log('AI Workflow subordinates created (8 members)');

  // 6. Create Software Dev Team (2 leaders, 10 subordinates)
  await createUser('arjun.dev@local.com', 'Arjun', 'Reddy', devDept.id, roleMap.MANAGER);
  await createUser('divya.dev@local.com', 'Divya', 'Menon', devDept.id, roleMap.MANAGER);
  
  const devNames = ['Sam', 'Suresh', 'Ramesh', 'Aisha', 'Deepak', 'Manoj', 'Ritu', 'Anil', 'Sunil', 'Swati', 'Tanya'];
  for (let i = 0; i < devNames.length; i++) {
    // Make sure Sam's email is exactly sam@local.com
    const email = devNames[i] === 'Sam' ? 'sam@local.com' : `${devNames[i].toLowerCase()}.dev@local.com`;
    await createUser(email, devNames[i], 'Nair', devDept.id, roleMap.EMPLOYEE);
  }
  console.log('Software Dev team created (2 leaders, 11 subordinates)');

  // 7. Create Ticket Types (Add Anonymous Complaint)
  const ticketTypes = ['Hardware Request', 'Software License', 'Leave Request', 'Expense Approval', 'Anonymous Complaint'];
  for (const type of ticketTypes) {
    await prisma.ticketType.upsert({
      where: { name: type },
      update: {},
      create: { name: type, description: `Standard ${type} workflow` }
    });
  }

  console.log('Seeding completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
