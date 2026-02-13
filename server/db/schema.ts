import type { InferSelectModel } from "drizzle-orm";
import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar().notNull(),
	age: integer().notNull(),
	email: varchar().notNull().unique(),
	password: varchar().notNull(),
	role: varchar().notNull(),
});
export type User = InferSelectModel<typeof usersTable>;
export type UserWithoutPassword = Omit<User, "password">;

export const eventTable = pgTable("events", {
	eventid: integer().primaryKey().generatedAlwaysAsIdentity(),
	title: varchar().notNull(),
	hostid: integer()
		.references(() => usersTable.id)
		.notNull(),
	price: integer().notNull(),
	genre: varchar().notNull(),
	totaltickets: integer().notNull(),
});
export type Event = InferSelectModel<typeof eventTable>;

export const bookingTable = pgTable("bookings", {
	serialid: integer().primaryKey().generatedAlwaysAsIdentity(),
	userid: integer()
		.references(() => usersTable.id)
		.notNull(),
	eventid: integer()
		.references(() => eventTable.eventid)
		.notNull(),
	ticketcount: integer().notNull(),
	status: varchar().notNull(),
});
export type Booking = InferSelectModel<typeof bookingTable>;

export const paymentTable = pgTable("payments", {
	paymentid: integer().primaryKey().generatedAlwaysAsIdentity(),
	bookingid: integer()
		.references(() => bookingTable.serialid)
		.notNull(),
	userid: integer()
		.references(() => usersTable.id)
		.notNull(),
	amount: integer().notNull(),
	method: varchar().notNull(),
	status: varchar().notNull(),
});
export type Payment = InferSelectModel<typeof paymentTable>;
