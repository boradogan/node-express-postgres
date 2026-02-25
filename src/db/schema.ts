import { pgTable, text, uuid } from "drizzle-orm/pg-core";

export const templateTable = pgTable('template', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name')
})