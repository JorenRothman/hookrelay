import * as p from "drizzle-orm/pg-core";

export const projectTable = p.pgTable(
    "project",
    {
        id: p.uuid().defaultRandom().primaryKey(),
        slug: p.varchar().notNull().unique(),
    },
    (table) => [p.index("slug_idx").on(table.slug)],
);
