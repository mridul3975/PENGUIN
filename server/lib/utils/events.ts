import { and, count, eq, sum } from "drizzle-orm";
import db from "../../db";
import { bookingTable, eventTable, paymentTable } from "../../db/schema";
import { RouteError } from "./tryCatch";

// for users
export async function getAllEvents(page: number = 1, limit: number = 10) {
	const offset = (page - 1) * limit;
	const result = await db.select().from(eventTable).limit(limit).offset(offset);
	return result;
}

// New Event
export async function newEvent(eventdata: {
	title: string;
	hostId: number;
	price: number;
	genre: string;
	tickets: number;
}) {
	console.log("Creating event with data:", eventdata);
	const [event] = await db
		.insert(eventTable)
		.values({
			title: eventdata.title,
			hostid: eventdata.hostId,
			price: eventdata.price,
			genre: eventdata.genre,
			totaltickets: eventdata.tickets,
		})
		.returning();
	return event;
}

//Search Event by id
export async function searchEvent(
	eventid: number,
	page: number = 1,
	limit: number = 10,
) {
	const offset = (page - 1) * limit;
	const result = await db
		.select()
		.from(eventTable)
		.where(eq(eventTable.eventid, eventid))
		.limit(limit)
		.offset(offset);
	return result;
}

//Search Event by name
export async function searchEventByName(
	name: string,
	page: number = 1,
	limit: number = 10,
) {
	const offset = (page - 1) * limit;
	const result = await db
		.select()
		.from(eventTable)
		.where(eq(eventTable.title, name))
		.limit(limit)
		.offset(offset);
	return result;
}

//
export async function searchEventBygenre(genre: string, page = 1, limit = 10) {
	const offset = (page - 1) * limit;
	const result = await db
		.select()
		.from(eventTable)
		.where(eq(eventTable.genre, genre))
		.limit(limit)
		.offset(offset);
	return result;
}

// Delete Event
export async function deleteEvent(eventid: number, hostId: number) {
	const [event] = await db
		.select()
		.from(eventTable)
		.where(eq(eventTable.eventid, eventid))
		.limit(1);

	if (!event) {
		throw new RouteError("Event not found", 404);
	}

	if (event.hostid !== hostId) {
		throw new RouteError("You can only delete your own events", 403);
	}

	const result = await db
		.delete(eventTable)
		.where(eq(eventTable.eventid, eventid))
		.execute();
	return result;
}

export async function getMyEvents(hostId: number) {
	return db.select().from(eventTable).where(eq(eventTable.hostid, hostId));
}

//Book Event
export async function bookEvent(
	bookingData: {
		eventid: number;
		ticketcount: number;
	},
	userid: number,
) {
	return db.transaction(async (tx) => {
		// Get the event
		const [event] = await tx
			.select()
			.from(eventTable)
			.where(eq(eventTable.eventid, bookingData.eventid));

		if (!event) throw new Error("Event not found");

		if (event.totaltickets < bookingData.ticketcount) {
			throw new Error("Not enough tickets available");
		}

		// Insert booking
		const result = await tx.insert(bookingTable).values({
			userid,
			eventid: bookingData.eventid,
			ticketcount: bookingData.ticketcount,
			status: "PENDING",
		});

		// Update event ticket count
		await tx
			.update(eventTable)
			.set({ totaltickets: event.totaltickets - bookingData.ticketcount })
			.where(eq(eventTable.eventid, bookingData.eventid));

		return result;
	});
}

//Payment
export async function makepayment(
	paymentdata: {
		amount: number;
		method: string;
	},
	userid: number,
) {
	return db.transaction(async (tx) => {
		//find pendin booking and if it exists
		//verify if booking exists
		const bookingexists = await tx
			.select()
			.from(bookingTable)
			.where(
				and(
					eq(bookingTable.userid, userid),
					eq(bookingTable.status, "PENDING"),
				),
			)
			.limit(1);

		if (bookingexists.length === 0) throw new Error("Booking not found");
		const bookingid = bookingexists[0].serialid;

		//check if payments already exists for this
		const existingpayment = await tx
			.select()
			.from(paymentTable)
			.where(eq(paymentTable.bookingid, bookingid));

		if (existingpayment.length > 0) throw new Error("Payement already exist");

		//Insert Payment record
		const result = await tx.insert(paymentTable).values({
			userid,
			bookingid,
			method: paymentdata.method,
			amount: paymentdata.amount,
			status: "SUCCESS",
		});
		//Update booking status
		await tx
			.update(bookingTable)
			.set({ status: "CONFIRMED" })
			.where(eq(bookingTable.serialid, bookingid));
		return result;
	});
}

//stats
export async function getStats(hostId: number) {
	const totalEvents = await db
		.select({ count: count() })
		.from(eventTable)
		.where(eq(eventTable.hostid, hostId));

	const totalTickets = await db
		.select({ sum: sum(bookingTable.ticketcount) })
		.from(bookingTable)
		.innerJoin(eventTable, eq(bookingTable.eventid, eventTable.eventid))
		.where(eq(eventTable.hostid, hostId));

	const totalRevenue = await db
		.select({ sum: sum(paymentTable.amount) })
		.from(paymentTable)
		.innerJoin(bookingTable, eq(paymentTable.bookingid, bookingTable.serialid))
		.innerJoin(eventTable, eq(bookingTable.eventid, eventTable.eventid))
		.where(
			and(eq(eventTable.hostid, hostId), eq(paymentTable.status, "SUCCESS")),
		);

	return {
		totalEvents: Number(totalEvents[0].count),
		totalTickets: Number(totalTickets[0].sum) || 0,
		totalRevenue: Number(totalRevenue[0].sum) || 0,
	};
}
