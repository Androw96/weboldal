import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const accommodationRequests = sqliteTable("accommodation_requests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  accommodationNeeded: text("accommodation_needed").notNull(),
  guests: integer("guests").notNull(),
  notes: text("notes"),
  createdAt: text("created_at").notNull(),
});
