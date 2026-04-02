import * as p from "drizzle-orm/pg-core";
import { projectTable } from "./project";

export const requestTable = p.pgTable(
    "request",
    {
        id: p.uuid().defaultRandom().primaryKey(),
        projectId: p
            .uuid()
            .notNull()
            .references(() => projectTable.id),
        headers: p.json(),
        body: p.json(),
    },
    (table) => [p.index("project_id_idx").on(table.projectId)],
);
