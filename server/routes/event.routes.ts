import { parse } from "node:path";
import express from "express";
import z, { string } from "zod";
import {
	bookEvent,
	deleteEvent,
	getAllEvents,
	makepayment,
	newEvent,
	searchEvent,
	searchEventBygenre,
	searchEventByName,
} from "../lib/utils/events";
import { RouteError, tryCatch } from "../lib/utils/tryCatch";
import { validateTypes } from "../lib/utils/zod";
import { requireRole } from "../middlewares/auth";

const router = express.Router();

// Anyone => GET =>  Get all events
router.get(
	"/",
	tryCatch(async (req, res) => {
		const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
		const pageSize = req.query.pageSize
			? parseInt(req.query.pageSize as string)
			: 10;

		const events = await getAllEvents(page, pageSize);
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

// User/host => GET => Get event by event id
router.get("/byID", requireRole(["host", "user"]), async (req, res) => {
	if (!req.query.eventid) {
		throw new RouteError("Event ID is required", 400);
	};
	const eventID = parseInt(req.query.eventid as string, 10);
	const event = await searchEvent(eventID);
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
router.get("/", requireRole(["host", "user"]), async (req, res) => {
	const eventgenre: string = req.query.genre
		? (req.query.genre as string)
		: "1";
	const event = await searchEventBygenre(eventgenre);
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
router.get("/", requireRole(["host", "user"]), async (req, res) => {
	const eventTitle: string = req.query.title
		? (req.query.title as string)
		: "1";
	const event = await searchEventByName(eventTitle);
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
		const validatedParams = validateTypes(paramSchema, params);

		// main logic
		const eventID = validatedParams.id;
		const result = await deleteEvent(eventID);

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
	requireRole(["user"]),
	tryCatch(async (req, res) => {
		// validate input
		const body = req.body;
		const bodySchema = z.object({
			title: z.string().min(3).max(100),
			price: z.coerce.number(),
			genre: z.string().min(3).max(50),
			tickets: z.coerce.number(),
		});
		const parsedBody = validateTypes(bodySchema, body);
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
	requireRole(["user"]),
	tryCatch(
		async (req, res) => {
			const userId = req.user.id;
			const { userid, eventid, ticketcount } = req.body;

			const result = await bookEvent({ eventid, ticketcount }, userId);

			if (result) {
				return res.json({
					status: "success",
					data: result,
				});
			}
		},
	),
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
