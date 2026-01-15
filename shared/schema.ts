
import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const rooms = pgTable("rooms", {
  id: serial("id").primaryKey(),
  roomNumber: integer("room_number").notNull().unique(), // 1-12
  status: text("status").notNull().default("empty"), // 'empty', 'active', 'completed'
  
  // Deceased Information
  deceasedName: text("deceased_name"),
  deceasedAge: integer("deceased_age"),
  deceasedGender: text("deceased_gender"), // 'Male', 'Female'
  deceasedPhotoUrl: text("deceased_photo_url"),
  religion: text("religion"),
  
  // Mourners (Stored as simple text for display flexibility, or JSON could be used)
  chiefMourner: text("chief_mourner"),
  mourners: text("mourners"), // Comma separated list
  
  // Schedule
  enterTime: text("enter_time"), // "YYYY-MM-DD HH:mm" or display string
  valedictionTime: text("valediction_time"), // Balin
  burialPlace: text("burial_place"), // Jangji
});

export const insertRoomSchema = createInsertSchema(rooms).pick({
  roomNumber: true,
  status: true,
  deceasedName: true,
  deceasedAge: true,
  deceasedGender: true,
  deceasedPhotoUrl: true,
  religion: true,
  chiefMourner: true,
  mourners: true,
  enterTime: true,
  valedictionTime: true,
  burialPlace: true,
});

export type Room = typeof rooms.$inferSelect;
export type InsertRoom = z.infer<typeof insertRoomSchema>;
export type UpdateRoomRequest = Partial<InsertRoom>;
