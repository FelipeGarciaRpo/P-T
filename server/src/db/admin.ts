import bcrypt from "bcrypt";
import { db } from "../db/db.ts";
import { users } from "../db/schema.ts";

async function seedAdmin() {
  const hashed = await bcrypt.hash("admin", 10);

  await db.insert(users).values({
    email: "admin@admin.com",
    password: hashed,
    role: "admin",
  });

  console.log("✅ Admin creado");
}

seedAdmin();