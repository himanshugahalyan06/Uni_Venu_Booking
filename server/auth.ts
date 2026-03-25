import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import createMemoryStore from "memorystore";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { storage } from "./storage";
import { User as SelectUser, insertUserSchema } from "@shared/schema";
import rateLimit from "express-rate-limit";

import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);
const MemoryStore = createMemoryStore(session);

declare global {
    namespace Express {
        interface User extends SelectUser { }
    }
}

async function hashPassword(password: string) {
    return await bcrypt.hash(password, 12);
}

async function comparePasswords(supplied: string, stored: string) {
    return await bcrypt.compare(supplied, stored);
}

/** Strip sensitive fields before sending user to client */
function sanitizeUser(user: SelectUser): Omit<SelectUser, "password" | "emailVerificationToken" | "passwordResetToken"> {
    const { password, emailVerificationToken, passwordResetToken, ...safeUser } = user;
    return safeUser;
}

// Robust Rate Limiting for Auth
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 15, // limit each IP to 15 requests per windowMs
    message: { message: "Too many authentication attempts. Access suspended for 15 minutes." },
    standardHeaders: true,
    legacyHeaders: false,
});

export function setupAuth(app: Express) {
    const sessionSecret = process.env.SESSION_SECRET;
    if (!sessionSecret) {
        console.warn(
            "⚠️  SESSION_SECRET not set — using a random secret. Sessions will NOT persist across restarts."
        );
    }

    const sessionSettings: session.SessionOptions = {
        secret: sessionSecret || randomBytes(32).toString("hex"),
        resave: false,
        saveUninitialized: false,
        store: pool
            ? new PostgresSessionStore({ pool, createTableIfMissing: true })
            : new MemoryStore({ checkPeriod: 86400000 }),
        cookie: {
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 Days for "Proper" SaaS feel
            secure: app.get("env") === "production",
            sameSite: "lax",
            httpOnly: true,
        },
    };

    if (app.get("env") === "production") {
        app.set("trust proxy", 1);
    }

    app.use(session(sessionSettings));
    app.use(passport.initialize());
    app.use(passport.session());

    passport.use(
        new LocalStrategy(async (username, password, done) => {
            try {
                // Allow login via username OR email
                const user = (await storage.getUserByUsername(username)) || (await storage.getUserByEmail(username));

                if (!user || !(await comparePasswords(password, user.password))) {
                    return done(null, false, { message: "Invalid credentials." });
                }
                return done(null, user);
            } catch (err) {
                return done(err);
            }
        })
    );

    passport.serializeUser((user, done) => done(null, (user as SelectUser).id));
    passport.deserializeUser(async (id: number, done) => {
        try {
            const user = await storage.getUser(id);
            done(null, user);
        } catch (err) {
            done(err);
        }
    });

    // ─── Register ───
    app.post("/api/register", authLimiter, async (req, res, next) => {
        try {
            const parsed = insertUserSchema.safeParse(req.body);
            if (!parsed.success) {
                return res.status(400).json({
                    message: "Validation failed",
                    errors: parsed.error.flatten().fieldErrors,
                });
            }

            const { username, email, password, displayName } = parsed.data;

            const existingUser = await storage.getUserByUsername(username);
            if (existingUser) {
                return res.status(400).json({ message: "Username already exists." });
            }

            const existingEmail = await storage.getUserByEmail(email);
            if (existingEmail) {
                return res.status(400).json({ message: "Email already registered." });
            }

            const hashedPassword = await hashPassword(password);
            const user = await storage.createUser({
                username,
                email,
                displayName: displayName || username,
                password: hashedPassword,
                isAdmin: false,
            });

            req.login(user, (err) => {
                if (err) return next(err);
                res.status(201).json(sanitizeUser(user));
            });
        } catch (err) {
            next(err);
        }
    });

    // ─── Login ───
    app.post("/api/login", authLimiter, (req, res, next) => {
        passport.authenticate("local", (err: any, user: SelectUser | false, info: any) => {
            if (err) return next(err);
            if (!user) return res.status(401).json({ message: info?.message || "Invalid credentials" });

            req.login(user, async (err) => {
                if (err) return next(err);

                // Audit login
                const ip = req.ip || req.socket.remoteAddress || "unknown";
                await storage.updateUserLoginInfo(user.id, ip);

                res.status(200).json(sanitizeUser(user));
            });
        })(req, res, next);
    });

    // ─── Profile Update ───
    app.patch("/api/user/profile", async (req, res) => {
        if (!req.isAuthenticated()) return res.sendStatus(401);
        try {
            const userId = (req.user as SelectUser).id;
            const profile = req.body;

            // Basic security: don't allow patching restricted fields via this route
            delete profile.id;
            delete profile.password;
            delete profile.isAdmin;
            delete profile.username;
            delete profile.email;

            const updated = await storage.updateUserProfile(userId, profile);
            res.json(sanitizeUser(updated));
        } catch (err) {
            res.status(500).json({ message: "Internal update error." });
        }
    });

    // ─── Logout ───
    app.post("/api/logout", (req, res, next) => {
        req.logout((err) => {
            if (err) return next(err);
            res.sendStatus(200);
        });
    });

    // ─── Current User ───
    app.get("/api/user", (req, res) => {
        if (!req.isAuthenticated()) return res.sendStatus(401);
        res.json(sanitizeUser(req.user as SelectUser));
    });
}
