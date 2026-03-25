import type { Express, Request, Response, NextFunction } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema, BOOKING_STATUSES, type BookingStatus } from "@shared/schema";
import bcrypt from "bcryptjs";

// Import venue data (shared between server seed and client)
import { blocks } from "../client/src/data/venues";

// ─── Middleware ───
function ensureAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ message: "Authentication required. Identity node not synchronized." });
}

function ensureAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated() && req.user!.isAdmin) return next();
  res.status(403).json({ message: "Access level insufficient. Node administrator rights required." });
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // ─── Venues ───
  app.get("/api/venues", async (_req, res, next) => {
    try {
      const venues = await storage.getVenues();
      res.json(venues);
    } catch (e) {
      next(e);
    }
  });

  app.get("/api/venues/:id", async (req, res, next) => {
    try {
      const venue = await storage.getVenue(req.params.id);
      if (!venue) return res.status(404).json({ message: "Venue node not discovered" });
      res.json(venue);
    } catch (e) {
      next(e);
    }
  });

  app.get("/api/venues/:id/bookings", async (req, res, next) => {
    try {
      const bookings = await storage.getVenueBookings(req.params.id);
      res.json(bookings);
    } catch (e) {
      next(e);
    }
  });

  // ─── Bookings ───
  app.post("/api/bookings", ensureAuthenticated, async (req, res, next) => {
    try {
      const parsed = insertBookingSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          message: "Validation failed",
          errors: parsed.error.flatten().fieldErrors,
        });
      }

      const input = parsed.data;

      // Validate time ordering
      if (input.startTime >= input.endTime) {
        return res.status(400).json({ message: "Termination time must occur after initialization time." });
      }

      // Validate date is not in the past
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const bookingDate = new Date(input.date);
      // We set the time to midnight in a way that matches the browser's date input parsing
      bookingDate.setHours(0, 0, 0, 0);

      // If we are on the same day, it's valid. If it's before today, it's invalid.
      // Note: new Date("YYYY-MM-DD") creates a UTC date, so we need to be careful.
      // A better way is to compare local date strings for inequality.
      const todayString = today.toISOString().split("T")[0];
      if (input.date < todayString) {
        return res.status(400).json({ message: "Historic node allocation is not supported." });
      }

      // Validate venue exists
      const venue = await storage.getVenue(input.venueId);
      if (!venue) {
        return res.status(400).json({ message: "Target node signature invalid." });
      }

      // Validate attendees against venue capacity
      if (input.attendees > venue.capacity) {
        return res.status(400).json({
          message: `Workload exceeds node capacity of ${venue.capacity} units.`,
        });
      }

      // Check for booking conflicts
      const hasConflict = await storage.checkBookingConflict(
        input.venueId,
        input.date,
        input.startTime,
        input.endTime
      );
      if (hasConflict) {
        return res.status(409).json({
          message: "Node resource conflict detected. Temporal slot already allocated.",
        });
      }

      const booking = await storage.createBooking(req.user!.id, input);
      res.status(201).json(booking);
    } catch (e) {
      next(e);
    }
  });

  app.get("/api/bookings", ensureAuthenticated, async (req, res, next) => {
    try {
      // Admins see all, users see their own
      const userId = req.user!.isAdmin ? undefined : req.user!.id;
      const bookings = await storage.getBookings(userId);
      res.json(bookings);
    } catch (e) {
      next(e);
    }
  });

  app.get("/api/bookings/:id", ensureAuthenticated, async (req, res, next) => {
    try {
      const booking = await storage.getBooking(Number(req.params.id));
      if (!booking) return res.status(404).json({ message: "Allocation receipt not found." });

      // Check ownership
      if (!req.user!.isAdmin && booking.userId !== req.user!.id) {
        return res.status(403).json({ message: "Unauthorized node access." });
      }
      res.json(booking);
    } catch (e) {
      next(e);
    }
  });

  // Admin Only: Approval
  app.patch("/api/bookings/:id/status", ensureAdmin, async (req, res, next) => {
    try {
      const { status } = req.body;

      // Validate status against allowed values
      if (!BOOKING_STATUSES.includes(status as BookingStatus)) {
        return res.status(400).json({
          message: `Invalid protocol status. Allowed: ${BOOKING_STATUSES.join(", ")}`,
        });
      }

      const booking = await storage.updateBookingStatus(
        Number(req.params.id),
        status as BookingStatus
      );
      if (!booking) return res.status(404).json({ message: "Target allocation not found." });
      res.json(booking);
    } catch (e) {
      next(e);
    }
  });

  app.delete("/api/bookings/:id", ensureAuthenticated, async (req, res, next) => {
    try {
      const booking = await storage.getBooking(Number(req.params.id));
      if (!booking) return res.status(404).json({ message: "Target allocation not found." });

      // Check ownership or admin
      if (!req.user!.isAdmin && booking.userId !== req.user!.id) {
        return res.status(403).json({ message: "Unauthorized termination attempt." });
      }

      // Soft cancel instead of hard delete
      const success = await storage.cancelBooking(Number(req.params.id));
      if (!success) return res.status(404).json({ message: "Allocation receipt not found." });
      res.status(200).json({ message: "Node allocation terminated successfully." });
    } catch (e) {
      next(e);
    }
  });

  // ─── Seed Data on startup ───
  await seedDatabase();

  return httpServer;
}

export async function seedDatabase() {
  try {
    const existingVenues = await storage.getVenues();
    if (existingVenues.length === 0) {
      console.log("📦 Seeding venue data...");
      const allVenues = blocks.flatMap((b) =>
        b.venues.map((v) => ({
          id: v.id,
          name: v.name,
          block: v.block,
          blockColor: v.blockColor,
          type: v.type,
          capacity: v.capacity,
          amenities: v.amenities,
          description: v.description,
          image: v.image,
          floor: v.floor,
        }))
      );
      for (const venue of allVenues) {
        await storage.createVenue(venue);
      }
      console.log(`✅ Seeded ${allVenues.length} venues successfully.`);
    } else {
      console.log(`✅ ${existingVenues.length} venues already in database.`);
    }

    // Seed default administrator if no users exist
    const adminUser = await storage.getUserByUsername("registrar_01");
    if (!adminUser) {
      console.log("👤 Provisioning default administrator nodes...");
      // In a real app we'd use a secure default or env var
      const hashedPassword = await bcrypt.hash("CampusGrid2026!", 12);
      await storage.createUser({
        username: "registrar_01",
        email: "registrar@campusgrid.edu",
        displayName: "Chief Registrar",
        password: hashedPassword,
        isAdmin: true,
      } as any);
      console.log("✅ Default administrator 'registrar_01' provisioned. Key: CampusGrid2026!");
    } else {
      console.log("✅ System administrator 'registrar_01' active.");
    }
  } catch (e) {
    console.error("❌ Seed failed:", e);
  }
}
