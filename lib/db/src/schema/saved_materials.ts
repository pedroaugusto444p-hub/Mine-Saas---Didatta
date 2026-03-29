import { pgTable, text, timestamp, primaryKey } from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const savedMaterialsTable = pgTable(
  "saved_materials",
  {
    userId: text("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    materialId: text("material_id").notNull(),
    savedAt: timestamp("saved_at").notNull().defaultNow(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.materialId] })],
);

export type SavedMaterial = typeof savedMaterialsTable.$inferSelect;
