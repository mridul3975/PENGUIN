import { and, eq } from "drizzle-orm";
import db from "../../db";
import { bookingTable, eventTable, paymentTable, usersTable } from "../../db/schema";
import { emailExists } from "./users";
import { requireRole } from "../../middlewares/auth";

// for users
export async function getAllEvents(page: number = 1, pageSize: number = 2) {
	const offset = (page - 1) * pageSize;
	const result = await db
		.select()
		.from(eventTable)
		.limit(pageSize)
		.offset(offset);
	return result;
}

//for hosts
export async function hostExists(email: string, plainPassword: string) {
	//host exists?
	const hostfromDB = await emailExists(email);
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
export async function searchEvent(eventid: number) {
	const result = await db
		.select()
		.from(eventTable)
		.where(eq(eventTable.eventid, eventid))
		.limit(1);
	return result[0];
}

//Search Event by name
export async function searchEventByName(name: string) {
	const result = await db
		.select()
		.from(eventTable)
		.where(eq(eventTable.title, name))
		.limit(1);
	return result[0];
}

//
export async function searchEventBygenre(genre: string) {
	const result = await db
		.select()
		.from(eventTable)
		.where(eq(eventTable.genre, genre))
		.limit(1);
	return result[0];
}

// Delete Event
export async function deleteEvent(eventid: number) {
	const result = await db
		.delete(eventTable)
		.where(eq(eventTable.eventid, eventid))
		.execute();
	return result;
}

//Book Event
export async function bookEvent(bookingData: {
	eventid: number;
	ticketcount: number;
}, userid: number) {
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
export async function makepayment(paymentdata: {
	amount: number;
	method: string;
}, userid: number) {
	return db.transaction(async (tx) => {

		//find pendin booking and if it exists
		//verify if booking exists
		const bookingexists = await tx
			.select()
			.from(bookingTable)
			.where(
				and(
					eq(bookingTable.userid, userid),
					eq(bookingTable.status, "PENDING")
				)
			).limit(1);

		if (bookingexists.length == 0) throw new Error("Booking not found");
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
