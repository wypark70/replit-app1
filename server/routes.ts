
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const count = await storage.countRooms();
  if (count === 0) {
    console.log("Seeding database with 12 rooms...");
    const roomData = [
      {
        roomNumber: 101,
        status: "active",
        deceasedName: "Kim Cheol-su",
        deceasedAge: 82,
        deceasedGender: "Male",
        religion: "Christianity",
        chiefMourner: "Kim Young-hee",
        mourners: "Kim Young-hee, Lee Min-su, Park Ji-sung, Son Heung-min",
        enterTime: "2023-10-23 09:00",
        valedictionTime: "2023-10-25 08:00",
        burialPlace: "Seoul Memorial Park",
      },
      {
        roomNumber: 102,
        status: "active",
        deceasedName: "Lee Young-ja",
        deceasedAge: 75,
        deceasedGender: "Female",
        religion: "Buddhism",
        chiefMourner: "Park Min-woo",
        mourners: "Park Min-woo, Choi Soo-jin, Jung Woo-sung",
        enterTime: "2023-10-24 14:00",
        valedictionTime: "2023-10-26 10:00",
        burialPlace: "Busan Memorial",
      },
      {
        roomNumber: 201,
        status: "completed",
        deceasedName: "Park Ji-hoon",
        deceasedAge: 90,
        deceasedGender: "Male",
        religion: "Catholic",
        chiefMourner: "Park Sung-min",
        mourners: "Park Sung-min, Kim Ji-won",
        enterTime: "2023-10-22 10:00",
        valedictionTime: "2023-10-24 07:00",
        burialPlace: "Family Cemetery",
      },
      // Empty rooms
      { roomNumber: 202, status: "empty" },
      { roomNumber: 203, status: "empty" },
      { roomNumber: 301, status: "empty" },
      { roomNumber: 302, status: "empty" },
      { roomNumber: 303, status: "empty" },
      { roomNumber: 501, status: "empty" },
      { roomNumber: 502, status: "empty" },
      { roomNumber: 503, status: "empty" },
      { roomNumber: 504, status: "empty" },
    ];

    for (const room of roomData) {
      await storage.createRoom(room);
    }
    console.log("Seeding complete.");
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed the database on startup
  await seedDatabase();

  app.get(api.rooms.list.path, async (req, res) => {
    const rooms = await storage.getRooms();
    res.json(rooms);
  });

  app.get(api.rooms.get.path, async (req, res) => {
    const room = await storage.getRoom(Number(req.params.id));
    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }
    res.json(room);
  });

  app.patch(api.rooms.update.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const input = api.rooms.update.input.parse(req.body);
      
      const existing = await storage.getRoom(id);
      if (!existing) {
        return res.status(404).json({ message: 'Room not found' });
      }

      const updated = await storage.updateRoom(id, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: 'Internal server error' });
      }
    }
  });

  return httpServer;
}
