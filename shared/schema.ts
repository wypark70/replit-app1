
import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const rooms = pgTable("rooms", {
  id: serial("id").primaryKey(),
  roomNumber: integer("room_number").notNull().unique(), // 1-12
  status: text("status").notNull().default("empty"), // 'empty', 'active', 'completed'
  
  // 고인 정보 (Deceased Information)
  deceasedName: text("deceased_name"),
  deceasedAge: integer("deceased_age"),
  deceasedGender: text("deceased_gender"), // '남', '여'
  deceasedPhotoUrl: text("deceased_photo_url"),
  religion: text("religion"),
  
  // 상주 정보 (Mourners)
  chiefMourner: text("chief_mourner"),
  mourners: text("mourners"), // 쉼표로 구분된 명단
  
  // 일정 (Schedule)
  enterTime: text("enter_time"), // 입실 일시
  valedictionTime: text("valediction_time"), // 발인 일시
  burialPlace: text("burial_place"), // 장지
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
