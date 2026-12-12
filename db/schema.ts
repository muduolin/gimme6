import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const mailingList = sqliteTable("mailing_list", {
  email: text("email").primaryKey(),
  consentedAt: text("consented_at").notNull(),
  source: text("source").notNull().default("website"),
});
