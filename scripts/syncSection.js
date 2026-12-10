// scripts/syncSection.js
// Copies landing sections from seed/defaults.js into the live landing page.
// Every other section, the section order and the landing product stay as
// they are; the copied section keeps its live on/off switch. For content
// shipped in code (the client's real ingredient photos, Dec 2026), where
// `seed:force` would wipe every dashboard edit.
//
//   node scripts/syncSection.js ingredients --dry-run   show what would change
//   node scripts/syncSection.js ingredients             write it
//
// The section goes through the same cleaning as a dashboard save
// (services/landingSchema.js), then the storefront cache is expired.
import mongoose from "mongoose";
import env, { assertEnv } from "../config/env.js";
import { connectDB } from "../config/db.js";
import LandingPage from "../models/LandingPage.js";
import { buildSeed } from "../seed/build.js";
import { cleanSection } from "../services/landingSchema.js";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const keys = args.filter((a) => !a.startsWith("--"));

if (!keys.length) {
    console.error("Usage: node scripts/syncSection.js <section...> [--dry-run]");
    process.exit(1);
}

const { landing: seed } = buildSeed();
const cleaned = {};
for (const key of keys) {
    if (!seed.sections[key]) {
        console.error(`No section "${key}" in seed/defaults.js`);
        process.exit(1);
    }
    const r = cleanSection(key, seed.sections[key]);
    if (!r.ok) {
        console.error(`Section "${key}" is invalid:\n  ${r.errors.join("\n  ")}`);
        process.exit(1);
    }
    cleaned[key] = r.value;
}

assertEnv();
await connectDB();

const summary = (s) => (Array.isArray(s?.items) ? s.items.map((i) => i.name || i.title || i.q).join(", ") : "(no items)");

try {
    const landing = await LandingPage.getMain();
    if (!landing) throw new Error("No landing page in the database. Run npm run seed first.");

    const sections = { ...(landing.sections || {}) };
    for (const [key, value] of Object.entries(cleaned)) {
        const live = sections[key];
        console.log(`${key}:\n  live: ${summary(live)}\n  new:  ${summary(value)}`);
        sections[key] = { ...value, enabled: live ? live.enabled !== false : value.enabled };
    }

    if (dryRun) {
        console.log("Dry run: nothing written.");
    } else {
        landing.sections = sections;
        // Mixed path: Mongoose cannot see changes inside it on its own.
        landing.markModified("sections");
        await landing.save();
        console.log("Saved.");

        // Awaited here (the app's revalidateStorefront is fire and forget,
        // which would be cut off when this script exits).
        if (env.revalidate.url && env.revalidate.secret) {
            const res = await fetch(env.revalidate.url, {
                method: "POST",
                headers: { "Content-Type": "application/json", "x-revalidate-secret": env.revalidate.secret },
                body: JSON.stringify({ tags: ["storefront"] }),
                signal: AbortSignal.timeout(5000),
            }).catch((err) => ({ ok: false, status: err.message }));
            console.log(res.ok ? "Storefront cache expired." : `Storefront revalidate failed (${res.status}); the page updates within 5 minutes anyway.`);
        }
    }
} catch (err) {
    console.error("Sync failed:", err.message);
    process.exitCode = 1;
} finally {
    await mongoose.connection.close();
}
