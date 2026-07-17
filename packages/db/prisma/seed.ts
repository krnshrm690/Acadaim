import { prisma } from '../src/index';

/** Minimal dev seed — one account per role so local screens have something to render. */
async function main() {
  const account = await prisma.account.create({ data: {} });

  await prisma.user.create({
    data: {
      accountId: account.id,
      email: 'admin@acadaim.dev',
      name: 'Acadaim Admin',
      role: 'admin',
      market: 'US',
    },
  });

  const parentAccount = await prisma.account.create({ data: {} });
  const parent = await prisma.user.create({
    data: {
      accountId: parentAccount.id,
      email: 'parent@acadaim.dev',
      name: 'Sarah M.',
      role: 'parent',
      market: 'CA',
    },
  });

  const studentUser = await prisma.user.create({
    data: {
      accountId: parentAccount.id,
      email: 'student@acadaim.dev',
      name: 'Alex M.',
      role: 'student',
      market: 'CA',
    },
  });
  await prisma.student.create({
    data: { userId: studentUser.id, guardianId: parent.id, grade: '10', goals: ['Improve calculus grade'] },
  });

  const tutorAccount = await prisma.account.create({ data: {} });
  const tutorUser = await prisma.user.create({
    data: {
      accountId: tutorAccount.id,
      email: 'tutor@acadaim.dev',
      name: 'Elena Petrova',
      role: 'teacher',
      market: 'UK',
    },
  });
  await prisma.tutorProfile.create({
    data: {
      userId: tutorUser.id,
      headline: 'Mathematics & Physics, 8 years experience',
      bio: 'IB and A-Level specialist.',
      rateMinorUnits: 3200,
      currency: 'USD',
      rating: 4.9,
      verifiedAt: new Date(),
    },
  });

  // eslint-disable-next-line no-console
  console.log('Seed complete.');
}

main()
  .catch((error: unknown) => {
    // eslint-disable-next-line no-console
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
