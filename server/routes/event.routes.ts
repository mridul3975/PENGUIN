import express from "express";
import z from "zod";
import {
	bookEvent,
	deleteEvent,
	getAllEvents,
	getMyEvents,
	getStats,
	makepayment,
	newEvent,
	searchEvent,
	searchEventBygenre,
	searchEventByName,
} from "../lib/utils/events";
import { RouteError, tryCatch } from "../lib/utils/tryCatch";
import { validateInput } from "../lib/utils/zod";
import { requireRole } from "../middlewares/auth";

const router = express.Router();

// Anyone => GET =>  Get all events
router.get(
	"/",
	tryCatch(async (req, res) => {
		const query = req.query;
		const schema = z.object({
			page: z.coerce.number().default(1),
			limit: z.coerce.number().default(10),
		});

		const { page, limit } = validateInput(schema, query);

		const events = await getAllEvents(page, limit);
		if (events) {
			return res.json({
				status: "success",
				data: events,
			});
		} else {
			throw new RouteError("No events Found", 404);
		}
	}),
);

//event stats
router.get(
	"/stats",
	requireRole(["host", "user"]),
	tryCatch(async (req, res) => {
		const stats = await getStats(req.user.id);
		if (stats) {
			return res.json({
				status: "success",
				data: stats,
			});
		} else {
			throw new RouteError("No stats Found", 404);
		}
	}),
);

router.get(
	"/mine",
	requireRole(["host", "user"]),
	tryCatch(async (req, res) => {
		const events = await getMyEvents(req.user.id);
		return res.json({
			status: "success",
			data: events,
		});
	}),
);


// User/host => GET => Get event by event id
router.get("/:id", requireRole(["host", "user"]), async (req, res) => {
	const params = req.params;
	const paramSchema = z.object({
		id: z.string().transform((val) => parseInt(val, 10)),
	});
	const { id } = validateInput(paramSchema, params);

	const event = await searchEvent(id);

	if (event) {
		return res.json({
			status: "success",
			data: event,
		});
	} else {
		throw new RouteError("No event Found", 404);
	}
});

// User/Admin/host => GET => Get event by event genre
router.get("/genre/:genre", requireRole(["host", "user"]), async (req, res) => {
	const schema = z.object({
		page: z.coerce.number().default(1),
		limit: z.coerce.number().default(10),
	});
	const query = req.query;
	const { page, limit } = validateInput(schema, query);
	const eventgenre = (req.params.genre as string) || "1"; // fallback to "1"
	const event = await searchEventBygenre(eventgenre, page, limit);

	if (event) {
		return res.json({
			status: "success",
			data: event,
		});
	} else {
		throw new RouteError("No event Found", 404);
	}
});

//user/Host => Get event by title
router.get("/name/:name", requireRole(["host", "user"]), async (req, res) => {
	const eventName: string = (req.params.name as string) || "1";
	const event = await searchEventByName(eventName);
	if (event) {
		return res.json({
			status: "success",
			data: event,
		});
	} else {
		throw new RouteError("No event found", 404);
	}
});

//Admin/Host => Delete event
router.delete<{ id: string }>(
	"/:id",
	requireRole(["host", "user"]),
	tryCatch(async (req, res) => {
		// validate input
		const params = req.params;
		const paramSchema = z.object({
			id: z.string().transform((val) => parseInt(val, 10)),
		});
		const validatedParams = validateInput(paramSchema, params);

		// main logic
		const eventID = validatedParams.id;
		const result = await deleteEvent(eventID, req.user.id);

		if (result) {
			return res.json({
				status: "success",
				data: result,
			});
		} else {
			throw new RouteError("No event Found", 401);
		}
	}),
);

// Admin/Host => POST => Post Event
router.post(
	"/new",
	requireRole(["user", "host"]),
	tryCatch(async (req, res) => {
		// validate input
		const body = req.body;
		const bodySchema = z.object({
			title: z.string().min(2).max(100),
			price: z.coerce.number(),
			genre: z.string().min(3).max(50),
			tickets: z.coerce.number(),
		});
		const parsedBody = validateInput(bodySchema, body);
		const hostId = req.user.id;

		const result = await newEvent({
			...parsedBody,
			hostId,
		});

		if (result) {
			return res.json({
				status: "success",
				data: result,
			});
		} else {
			throw new RouteError("Invalid event", 404);
		}
	}),
);

//Bokking Table route => POST

router.post(
	"/booking",
	requireRole(["user", "host"]),
	tryCatch(async (req, res) => {
		const userId = req.user.id;
		const { eventid, ticketcount } = req.body;

		const result = await bookEvent({ eventid, ticketcount }, userId);

		if (result) {
			return res.json({
				status: "success",
				data: result,
			});
		}
	}),
);

//User => PAYMENT
router.post(
	"/payment",
	requireRole(["user"]),
	tryCatch(async (req, res) => {
		const userId = req.user.id;
		const { method, amount } = req.body;

		const result = await makepayment({ amount, method }, userId);

		if (result) {
			return res.json({
				status: "success",
				data: result,
			});
		}
	}),
);



export default router;
