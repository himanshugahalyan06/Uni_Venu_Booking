import { pgTable, text, serial, integer, boolean, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ─── Users ───
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique().default("pending@venuegrid.network"),
  displayName: text("display_name"),
  password: text("password").notNull(),
  isAdmin: boolean("is_admin").default(false).notNull(),

  // Profile
  avatar: text("avatar"),
  bio: text("bio"),

  // Security / Verification
  isEmailVerified: boolean("is_email_verified").default(false).notNull(),
  emailVerificationToken: text("email_verification_token"),
  passwordResetToken: text("password_reset_token"),
  passwordResetExpires: timestamp("password_reset_expires"),

  // Audit
  departmentBlock: text("department_block"), // For HODs to manage specific blocks
  lastLoginAt: timestamp("last_login_at"),
  lastLoginIP: text("last_login_ip"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Venues ───
export const venues = pgTable("venues", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  block: text("block").notNull(),
  blockColor: text("block_color").notNull(),
  type: text("type").notNull(), // lab, seminar_hall, auditorium, event_room
  capacity: integer("capacity").notNull(),
  amenities: text("amenities").array().notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
  floor: text("floor").notNull(),
});

// ─── Bookings ───
export const BOOKING_STATUSES = ["pending", "approved", "rejected", "cancelled"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const bookings = pgTable(
  "bookings",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    venueId: text("venue_id")
      .notNull()
      .references(() => venues.id, { onDelete: "cascade" }),
    venueName: text("venue_name").notNull(),
    block: text("block").notNull(),
    eventName: text("event_name").notNull(),
    date: text("date").notNull(), // ISO date string YYYY-MM-DD
    startTime: text("start_time").notNull(),
    endTime: text("end_time").notNull(),
    attendees: integer("attendees").notNull(),
    status: text("status").notNull().default("pending"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("idx_bookings_user_id").on(table.userId),
    index("idx_bookings_status").on(table.status),
    index("idx_bookings_venue_date").on(table.venueId, table.date),
  ]
);

// ─── Validation Schemas ───
export const insertUserSchema = createInsertSchema(users)
  .omit({
    id: true,
    isAdmin: true,
    isEmailVerified: true,
    emailVerificationToken: true,
    passwordResetToken: true,
    passwordResetExpires: true,
    lastLoginAt: true,
    lastLoginIP: true,
    createdAt: true,
  })
  .extend({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(30, "Username must be at most 30 characters")
      .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
    email: z
      .string()
      .email("Please provide a valid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128, "Password must be at most 128 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    displayName: z.string().max(50).optional().nullable(),
  });

export const insertVenueSchema = createInsertSchema(venues);

export const insertBookingSchema = createInsertSchema(bookings)
  .omit({ id: true, createdAt: true, status: true, userId: true })
  .extend({
    eventName: z.string().min(1, "Academic purpose / Event name is required").max(200),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
    startTime: z.string().regex(/^\d{2}:\d{2}$/, "Time must be in HH:MM format"),
    endTime: z.string().regex(/^\d{2}:\d{2}$/, "Time must be in HH:MM format"),
    attendees: z.number().int().min(1, "At least 1 attendee required").max(1000, "Maximum 1000 attendees"),
  });

// ─── Types ───
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Venue = typeof venues.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
