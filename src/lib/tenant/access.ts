import { db } from "@/lib/db";

export async function requireBusinessMembership(userId: string, businessId: string) {
  const membership = await db.businessMember.findUnique({
    where: { businessId_userId: { businessId, userId } },
    include: { roles: { include: { role: { include: { permissions: true } } } } },
  });

  if (!membership || membership.status !== "ACTIVE") {
    throw new Error("BUSINESS_ACCESS_DENIED");
  }

  return membership;
}

export async function hasPermission(userId: string, businessId: string, permissionKey: string) {
  const membership = await requireBusinessMembership(userId, businessId);
  return membership.roles.some(({ role }) =>
    role.permissions.some(({ permission, effect }) => permission.key === permissionKey && effect === "ALLOW"),
  );
}
