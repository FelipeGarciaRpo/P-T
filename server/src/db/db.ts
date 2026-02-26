import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

config(); // carga variables de .env

const client = neon(process.env.DATABASE_URL!);
export const db = drizzle({ client });