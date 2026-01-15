
import { db } from "./db";
import { rooms, type Room, type InsertRoom, type UpdateRoomRequest } from "@shared/schema";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  getRooms(): Promise<Room[]>;
  getRoom(id: number): Promise<Room | undefined>;
  updateRoom(id: number, updates: UpdateRoomRequest): Promise<Room>;
  createRoom(room: InsertRoom): Promise<Room>;
  countRooms(): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  async getRooms(): Promise<Room[]> {
    return await db.select().from(rooms).orderBy(asc(rooms.roomNumber));
  }

  async getRoom(id: number): Promise<Room | undefined> {
    const [room] = await db.select().from(rooms).where(eq(rooms.id, id));
    return room;
  }

  async updateRoom(id: number, updates: UpdateRoomRequest): Promise<Room> {
    const [updated] = await db.update(rooms)
      .set(updates)
      .where(eq(rooms.id, id))
      .returning();
    return updated;
  }

  async createRoom(room: InsertRoom): Promise<Room> {
    const [newRoom] = await db.insert(rooms).values(room).returning();
    return newRoom;
  }

  async countRooms(): Promise<number> {
    const result = await db.select({ count: rooms.id }).from(rooms);
    return result.length;
  }
}

export const storage = new DatabaseStorage();
