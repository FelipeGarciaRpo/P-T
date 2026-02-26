import { pgTable, serial, text, timestamp, jsonb, integer } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"), // "user" | "admin"
  created_at: timestamp("created_at").defaultNow(),
});

export const characters = pgTable("characters", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  imageUrls: jsonb("image_urls").$type<string[]>().default([]),
  comicsCount: integer("comics_count").default(0),
  seriesCount: integer("series_count").default(0),
  category: text("category").notNull().default("hero"), // "hero" | "villain" | "antihero"
  modified: timestamp("modified", { mode: "string" }).defaultNow(),
});