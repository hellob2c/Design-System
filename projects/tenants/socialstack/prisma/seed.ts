import { PrismaClient, RoleCode, UserStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const workspace = await prisma.workspace.upsert({
    where: { slug: 'socialstack-agency' },
    update: {},
    create: {
      name: 'SocialStack Demo Agency',
      slug: 'socialstack-agency',
      domain: 'app.socialstack.in',
    },
  });

  const passwordHash = await bcrypt.hash('SocialStack@123', 10);

  const demoUsers: Array<{ email: string; name: string; role: RoleCode }> = [
    { email: 'owner@socialstack.in', name: 'Aarav Mehta (Agency Owner)', role: RoleCode.AGENCY_OWNER },
    { email: 'am1@socialstack.in', name: 'Priya Sharma (Account Manager)', role: RoleCode.ACCOUNT_MANAGER },
    { email: 'writer@socialstack.in', name: 'Rohan Verma (Copywriter)', role: RoleCode.COPYWRITER },
    { email: 'designer@socialstack.in', name: 'Neha Kapoor (Designer)', role: RoleCode.DESIGNER_EDITOR },
    { email: 'client@socialstack.in', name: 'Vikram Patel (Client Approver)', role: RoleCode.CLIENT_APPROVER },
  ];

  for (const u of demoUsers) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: { name: u.name, passwordHash, status: UserStatus.ACTIVE },
      create: {
        email: u.email,
        name: u.name,
        passwordHash,
        status: UserStatus.ACTIVE,
      },
    });

    await prisma.membership.upsert({
      where: {
        workspaceId_userId: {
          workspaceId: workspace.id,
          userId: user.id,
        },
      },
      update: { role: u.role, isActive: true },
      create: {
        workspaceId: workspace.id,
        userId: user.id,
        role: u.role,
        isActive: true,
      },
    });
  }

  console.log('Seeded SocialStack workspace and demo users.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
