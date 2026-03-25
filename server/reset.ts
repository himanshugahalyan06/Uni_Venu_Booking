import { db, pool } from "./db";
import { users, bookings, venues } from "@shared/schema";
import { sql } from "drizzle-orm";
import fs from "fs";
import path from "path";

async function reset() {
    console.log("🔄 Resetting Campus Grid Node Matrix...");

    const filePath = path.resolve(process.cwd(), "database.json");
    if (fs.existsSync(filePath)) {
        try {
            fs.unlinkSync(filePath);
            console.log("✅ Local JSON storage vault successfully purged.");
        } catch (e) {
            console.error("❌ Failed to purge local vault:", e);
        }
    }

    if (!db) {
        console.log("⚠️ No active Postgres connection. System memory reset by storage removal.");
        return;
    }

    console.log("🔄 Truncating remote database tables...");

    try {
        // Truncate tables and reset identities
        await db.execute(sql`TRUNCATE TABLE ${bookings}, ${users}, ${venues} RESTART IDENTITY CASCADE`);
        console.log("✅ Remote database cleared successfully.");
    } catch (error) {
        console.error("❌ Failed to reset remote database:", error);
    } finally {
        if (pool) {
            await pool.end();
        }
    }
}

reset();
