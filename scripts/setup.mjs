/**
 * One-time setup:  npm run setup -- --email you@example.com --password "Secret123" --name "Your Name"
 *
 * 1. Creates the database tables (needs DATABASE_URL in .env.local, or paste supabase/schema.sql into the
 *    Supabase SQL Editor yourself first)
 * 2. Creates the public "media" storage bucket for photos and documents
 * 3. Adds the three founders as members (only if there are no members yet)
 * 4. Creates (or promotes) the first admin login
 */
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import pg from "pg";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc), []),
);
const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key, DATABASE_URL: dbUrl } = process.env;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}
const supa = createClient(url, key, { auth: { persistSession: false } });

// 1. Schema
if (dbUrl) {
  const client = new pg.Client({ connectionString: dbUrl, ssl: { rejectUnauthorized: false } });
  await client.connect();
  await client.query(readFileSync(new URL("../supabase/schema.sql", import.meta.url), "utf8"));
  await client.end();
  console.log("✓ Database tables ready");
} else {
  console.log("• DATABASE_URL not set — skipping tables. Paste supabase/schema.sql into the Supabase SQL Editor if you have not already.");
}

const { error: probe } = await supa.from("settings").select("id").limit(1);
if (probe) {
  console.error("✗ Tables not found:", probe.message);
  process.exit(1);
}

// 2. Storage bucket
const { data: buckets } = await supa.storage.listBuckets();
if (!buckets?.some((b) => b.name === "media")) {
  const { error } = await supa.storage.createBucket("media", { public: true, fileSizeLimit: "10MB" });
  if (error) throw error;
  console.log("✓ Created storage bucket 'media'");
} else {
  console.log("✓ Storage bucket 'media' exists");
}

// 3. Founders
const { count } = await supa.from("members").select("id", { count: "exact", head: true });
if (!count) {
  const { error } = await supa.from("members").insert(
    [
      ["Pawan Yadav", "President"],
      ["Vikas Yadav", "Vice President"],
      ["Sunil Prajapati", "Secretary"],
    ].map(([name, designation], i) => ({
      name, designation, team: "leadership", city: "Gorakhpur", state: "Uttar Pradesh", is_public: true, sort_order: i + 1,
    })),
  );
  if (error) throw error;
  console.log("✓ Added the three founders as members");
}

// 4. First admin
if (args.email && args.password) {
  const email = args.email.toLowerCase();
  let userId;
  const { data, error } = await supa.auth.admin.createUser({ email, password: args.password, email_confirm: true });
  if (error) {
    const { data: list } = await supa.auth.admin.listUsers({ perPage: 1000 });
    userId = list?.users.find((u) => u.email?.toLowerCase() === email)?.id;
    if (!userId) throw error;
    console.log("• Login already existed — making it an admin");
  } else {
    userId = data.user.id;
  }
  const { error: pErr } = await supa.from("profiles").upsert({ id: userId, email, name: args.name ?? "", role: "admin", status: "active" });
  if (pErr) throw pErr;
  console.log(`✓ Admin login ready: ${email}`);
} else {
  console.log("• No --email/--password given — no admin created.");
}
console.log("\nDone. Start the app with: npm run dev");
