// Hide removed networks (categories + catalog services). Soft-hide: orders keep their references.
// Usage: node scripts/hide-networks.cjs [--apply]   (dry run by default)
require("dotenv").config({ path: ".env" });
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const PREFIXES = ["youtube", "spotify", "twitter", "snapchat", "linkedin"];
const apply = process.argv.includes("--apply");

(async () => {
  const where = { OR: PREFIXES.map((p) => ({ slug: { startsWith: `${p}-` } })) };
  const categories = await prisma.category.findMany({ where, select: { id: true, slug: true, isVisible: true } });
  const ids = categories.map((c) => c.id);
  const services = await prisma.catalogService.count({ where: { categoryId: { in: ids }, isVisible: true } });
  console.log(`${categories.length} categories, ${services} visible services`);
  if (!apply) return console.log("Dry run. Re-run with --apply.");
  await prisma.catalogService.updateMany({ where: { categoryId: { in: ids } }, data: { isVisible: false } });
  await prisma.category.updateMany({ where: { id: { in: ids } }, data: { isVisible: false } });
  console.log("Hidden.");
})().finally(() => prisma.$disconnect());
