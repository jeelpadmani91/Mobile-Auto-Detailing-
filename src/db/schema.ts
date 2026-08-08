import { pgTable, serial, varchar, text, timestamp, integer } from "drizzle-orm/pg-core";

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  carModel: varchar("car_model", { length: 100 }).notNull(),
  service: varchar("service", { length: 100 }),
  utmSource: varchar("utm_source", { length: 100 }),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  carModel: varchar("car_model", { length: 100 }),
  rating: integer("rating").notNull().default(5),
  text: text("text").notNull(),
  city: varchar("city", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
