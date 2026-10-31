import { PrismaClient, Plan, SubscriptionStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const demoEmail = process.env.DEMO_EMAIL ?? "demo@lucroclaro.com";
  const demoPassword = process.env.DEMO_PASSWORD ?? "demo123456";
  const passwordHash = await bcrypt.hash(demoPassword, 10);

  const user = await prisma.user.upsert({
    where: { email: demoEmail },
    update: { passwordHash, name: "Marina Demo" },
    create: {
      email: demoEmail,
      name: "Marina Demo",
      passwordHash,
    },
  });

  await prisma.businessProfile.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      businessName: "Clínica Estética Bella",
      segment: "estetica",
      revenueBand: "100k-200k",
      goal: "margin",
      useDemoData: true,
      onboardingDone: false,
    },
  });

  await prisma.subscription.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      plan: Plan.STARTER,
      status: SubscriptionStatus.TRIALING,
    },
  });

  console.log("Seed concluído:", demoEmail);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
