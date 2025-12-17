import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core"

export const list = sqliteTable("list", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  child_name: text("child_name").notNull(),
  present: integer("present"),
  notes: integer("notes"),
})