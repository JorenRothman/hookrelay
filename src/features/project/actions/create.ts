"use server";

import { actionClient } from "@/lib/actions";
import { db } from "@/lib/db";
import { projectTable } from "@/lib/db/schema";
import { generateSlug } from "../utils/slug";

export const createProject = actionClient.action(async () => {
    const result = await db
        .insert(projectTable)
        .values({
            slug: generateSlug(),
        })
        .returning();

    return result[0].slug;
});
