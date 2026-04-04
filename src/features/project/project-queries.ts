import { eq } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { db } from "@/lib/db";
import { projectTable } from "@/lib/db/schema";
import type { Project } from "./types";

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
    "use cache";
    cacheTag(`project-${slug}`);

    const result = await db
        .select()
        .from(projectTable)
        .where(eq(projectTable.slug, slug))
        .limit(1);

    return result[0];
}
