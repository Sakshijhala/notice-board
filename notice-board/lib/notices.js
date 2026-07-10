import { prisma } from "./prisma";

// Single source of truth for the "Urgent first" rule. orderBy is executed
// by the database (Prisma -> SQL ORDER BY), not sorted in JS/the browser.
export function getAllNotices() {
  return prisma.notice.findMany({
    orderBy: [
      { priority: "asc" }, // URGENT is declared before NORMAL in the enum, so this floats Urgent to the top
      { publishDate: "desc" },
      { id: "desc" },
    ],
  });
}

export function getNoticeById(id) {
  return prisma.notice.findUnique({ where: { id } });
}

export function createNotice(data) {
  return prisma.notice.create({ data });
}

export function updateNotice(id, data) {
  return prisma.notice.update({ where: { id }, data });
}

export function deleteNotice(id) {
  return prisma.notice.delete({ where: { id } });
}
