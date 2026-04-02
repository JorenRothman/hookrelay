import type { projectTable } from "@/lib/db/schema";

export type Project = typeof projectTable.$inferInsert;
