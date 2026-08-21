import { PrismaClient, RoleType } from "@prisma/client";

const prisma = new PrismaClient();

const permissions = [
  ["products.read", "Read products"],
  ["products.write", "Create and update products"],
  ["products.delete", "Delete products"],
  ["orders.read", "Read orders"],
  ["orders.write", "Create and update orders"],
  ["orders.refund", "Refund orders"],
  ["inventory.read", "Read inventory"],
  ["inventory.write", "Change inventory"],
  ["inventory.transfer", "Transfer inventory"],
  ["customers.read", "Read customers"],
  ["customers.write", "Create and update customers"],
  ["reports.read", "Read reports"],
  ["employees.read", "Read employees"],
  ["employees.write", "Manage employees"],
  ["payments.read", "Read payment records"],
  ["settings.write", "Manage business settings"],
] as const;

async function main() {
  for (const [key, description] of permissions) {
    await prisma.permission.upsert({
      where: { key },
      update: { description },
      create: { key, description },
    });
  }

  await prisma.plan.createMany({
    data: [
      { name: "Free Trial", monthlyPrice: 0, trialDays: 3, featureLimits: { stores: 1, locations: 1 } },
      { name: "Starter", monthlyPrice: 1500, trialDays: 0, featureLimits: { stores: 1, locations: 1 } },
      { name: "Business", monthlyPrice: 3000, trialDays: 0, featureLimits: { stores: 1, locations: 2 } },
      { name: "Pro", monthlyPrice: 4999, trialDays: 0, featureLimits: { stores: 1, locations: 10 } },
    ],
    skipDuplicates: true,
  });

  console.log(`Seeded ${permissions.length} permissions and default plans.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
