import fs from "fs";
import path from "path";
import {
  users,
  venues,
  bookings,
  type User,
  type Venue,
  type Booking,
  type InsertUser,
  type InsertBooking,
  BOOKING_STATUSES,
  type BookingStatus,
} from "@shared/schema";
import { eq, desc, and } from "drizzle-orm";
import { db } from "./db";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser & { isAdmin: boolean }): Promise<User>;
  updateUserLoginInfo(id: number, ip: string): Promise<void>;
  updateUserProfile(id: number, profile: Partial<User>): Promise<User>;

  // Venues
  getVenues(): Promise<Venue[]>;
  getVenue(id: string): Promise<Venue | undefined>;
  createVenue(venue: Venue): Promise<Venue>;

  // Bookings
  createBooking(userId: number, booking: InsertBooking): Promise<Booking>;
  getBookings(userId?: number): Promise<Booking[]>;
  getBooking(id: number): Promise<Booking | undefined>;
  updateBookingStatus(id: number, status: BookingStatus): Promise<Booking | undefined>;
  cancelBooking(id: number): Promise<boolean>;
  checkBookingConflict(venueId: string, date: string, startTime: string, endTime: string): Promise<boolean>;
  getVenueBookings(venueId: string): Promise<Booking[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    if (!db) throw new Error("Database not configured");
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    if (!db) throw new Error("Database not configured");
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    if (!db) throw new Error("Database not configured");
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(user: InsertUser & { isAdmin: boolean }): Promise<User> {
    if (!db) throw new Error("Database not configured");
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async updateUserLoginInfo(id: number, ip: string): Promise<void> {
    if (!db) return;
    await db.update(users)
      .set({ lastLoginAt: new Date(), lastLoginIP: ip })
      .where(eq(users.id, id));
  }

  async updateUserProfile(id: number, profile: Partial<User>): Promise<User> {
    if (!db) throw new Error("Database not configured");
    const [updatedUser] = await db.update(users)
      .set(profile)
      .where(eq(users.id, id))
      .returning();
    return updatedUser;
  }

  async getVenues(): Promise<Venue[]> {
    if (!db) throw new Error("Database not configured");
    return await db.select().from(venues);
  }

  async getVenue(id: string): Promise<Venue | undefined> {
    if (!db) throw new Error("Database not configured");
    const [venue] = await db.select().from(venues).where(eq(venues.id, id));
    return venue;
  }

  async createVenue(venue: Venue): Promise<Venue> {
    if (!db) throw new Error("Database not configured");
    const [newVenue] = await db
      .insert(venues)
      .values(venue)
      .onConflictDoUpdate({ target: venues.id, set: venue })
      .returning();
    return newVenue;
  }

  async createBooking(userId: number, booking: InsertBooking): Promise<Booking> {
    if (!db) throw new Error("Database not configured");
    const [newBooking] = await db
      .insert(bookings)
      .values({ ...booking, userId, status: "pending" })
      .returning();
    return newBooking;
  }

  async getBookings(userId?: number): Promise<Booking[]> {
    if (!db) throw new Error("Database not configured");
    if (userId !== undefined) {
      return await db
        .select()
        .from(bookings)
        .where(eq(bookings.userId, userId))
        .orderBy(desc(bookings.createdAt));
    }
    return await db.select().from(bookings).orderBy(desc(bookings.createdAt));
  }

  async getBooking(id: number): Promise<Booking | undefined> {
    if (!db) throw new Error("Database not configured");
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking;
  }

  async updateBookingStatus(id: number, status: BookingStatus): Promise<Booking | undefined> {
    if (!db) throw new Error("Database not configured");

    if (status === "approved") {
      const booking = await this.getBooking(id);
      if (!booking) return undefined;

      const hasConflict = await this.checkBookingConflict(
        booking.venueId,
        booking.date,
        booking.startTime,
        booking.endTime
      );
      if (hasConflict) {
        throw new Error("Conflict with an already approved booking.");
      }
    }

    const [updatedBooking] = await db
      .update(bookings)
      .set({ status })
      .where(eq(bookings.id, id))
      .returning();
    return updatedBooking;
  }

  async cancelBooking(id: number): Promise<boolean> {
    if (!db) throw new Error("Database not configured");
    const [updated] = await db
      .update(bookings)
      .set({ status: "cancelled" })
      .where(eq(bookings.id, id))
      .returning();
    return !!updated;
  }

  async checkBookingConflict(
    venueId: string,
    date: string,
    startTime: string,
    endTime: string
  ): Promise<boolean> {
    if (!db) throw new Error("Database not configured");
    const existing = await db
      .select()
      .from(bookings)
      .where(
        and(
          eq(bookings.venueId, venueId),
          eq(bookings.date, date),
          eq(bookings.status, "approved")
        )
      );
    // Check time overlap
    return existing.some((b) => {
      return startTime < b.endTime && endTime > b.startTime;
    });
  }

  async getVenueBookings(venueId: string): Promise<Booking[]> {
    if (!db) throw new Error("Database not configured");
    return await db
      .select()
      .from(bookings)
      .where(
        and(
          eq(bookings.venueId, venueId),
          eq(bookings.status, "approved")
        )
      )
      .orderBy(desc(bookings.date));
  }
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private venues: Map<string, Venue>;
  private bookings: Map<number, Booking>;
  private currentUserId: number;
  private currentBookingId: number;
  private filePath: string;

  constructor() {
    this.users = new Map();
    this.venues = new Map();
    this.bookings = new Map();
    this.currentUserId = 1;
    this.currentBookingId = 1;
    this.filePath = path.resolve(process.cwd(), "database.json");
    this.load();
  }

  private load() {
    if (fs.existsSync(this.filePath)) {
      try {
        const data = JSON.parse(fs.readFileSync(this.filePath, "utf-8"));
        this.users = new Map(data.users || []);
        this.venues = new Map(data.venues || []);
        this.bookings = new Map(data.bookings || []);
        this.currentUserId = data.currentUserId || 1;
        this.currentBookingId = data.currentBookingId || 1;
        console.log("📂 Matrix data synchronized from local vault.");
      } catch (e) {
        console.error("❌ Failed to load local vault:", e);
      }
    }
  }

  private save() {
    try {
      const data = {
        users: Array.from(this.users.entries()),
        venues: Array.from(this.venues.entries()),
        bookings: Array.from(this.bookings.entries()),
        currentUserId: this.currentUserId,
        currentBookingId: this.currentBookingId,
      };
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    } catch (e) {
      console.error("❌ Matrix storage synchronization failed:", e);
    }
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((u) => u.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((u) => u.email === email);
  }

  async createUser(user: InsertUser & { isAdmin: boolean }): Promise<User> {
    const newUser: User = {
      ...user,
      id: this.currentUserId++,
      displayName: user.displayName || null,
      avatar: null,
      bio: null,
      isEmailVerified: false,
      emailVerificationToken: null,
      passwordResetToken: null,
      passwordResetExpires: null,
      lastLoginAt: null,
      lastLoginIP: null,
      createdAt: new Date(),
    };
    this.users.set(newUser.id, newUser);
    this.save();
    return newUser;
  }

  async updateUserLoginInfo(id: number, ip: string): Promise<void> {
    const user = this.users.get(id);
    if (user) {
      this.users.set(id, { ...user, lastLoginAt: new Date(), lastLoginIP: ip });
      this.save();
    }
  }

  async updateUserProfile(id: number, profile: Partial<User>): Promise<User> {
    const user = this.users.get(id);
    if (!user) throw new Error("User not found");
    const updated = { ...user, ...profile };
    this.users.set(id, updated);
    this.save();
    return updated;
  }

  async getVenues(): Promise<Venue[]> {
    return Array.from(this.venues.values());
  }

  async getVenue(id: string): Promise<Venue | undefined> {
    return this.venues.get(id);
  }

  async createVenue(venue: Venue): Promise<Venue> {
    this.venues.set(venue.id, venue);
    this.save();
    return venue;
  }

  async createBooking(userId: number, booking: InsertBooking): Promise<Booking> {
    const newBooking: Booking = {
      ...booking,
      id: this.currentBookingId++,
      userId,
      status: "pending",
      createdAt: new Date(),
    };
    this.bookings.set(newBooking.id, newBooking);
    this.save();
    return newBooking;
  }

  async getBookings(userId?: number): Promise<Booking[]> {
    const all = Array.from(this.bookings.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    if (userId !== undefined) return all.filter((b) => b.userId === userId);
    return all;
  }

  async getBooking(id: number): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async updateBookingStatus(id: number, status: BookingStatus): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (!booking) return undefined;

    if (status === "approved") {
      const hasConflict = await this.checkBookingConflict(
        booking.venueId,
        booking.date,
        booking.startTime,
        booking.endTime
      );
      if (hasConflict) {
        throw new Error("Conflict with an already approved booking.");
      }
    }

    const updated = { ...booking, status };
    this.bookings.set(id, updated);
    this.save();
    return updated;
  }

  async cancelBooking(id: number): Promise<boolean> {
    const booking = this.bookings.get(id);
    if (!booking) return false;
    this.bookings.set(id, { ...booking, status: "cancelled" });
    this.save();
    return true;
  }

  async checkBookingConflict(
    venueId: string,
    date: string,
    startTime: string,
    endTime: string
  ): Promise<boolean> {
    const all = Array.from(this.bookings.values());
    return all.some((b) => {
      if (b.venueId !== venueId || b.date !== date || b.status !== "approved") return false;
      return startTime < b.endTime && endTime > b.startTime;
    });
  }

  async getVenueBookings(venueId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values())
      .filter((b) => b.venueId === venueId && b.status === "approved")
      .sort((a, b) => b.date.localeCompare(a.date));
  }
}

export const storage = process.env.DATABASE_URL ? new DatabaseStorage() : new MemStorage();
