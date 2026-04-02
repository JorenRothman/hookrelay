import { eq } from "drizzle-orm";
import { cacheLife } from "next/cache";
import { db } from "@/lib/db";
import { projectTable } from "@/lib/db/schema";
import type { Project } from "../types";

export async function getProjectBySlug(slug: string): Promise<false | Project> {
    "use cache";
    cacheLife("minutes");

    try {
        const result = await db
            .select()
            .from(projectTable)
            .where(eq(projectTable.slug, slug))
            .limit(1);

        if (!result) {
            return false;
        }

        return result[0];
    } catch (error) {
        console.error(error);

        return false;
    }
}
