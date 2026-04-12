import express from "express";

import z from "zod";
import {
	emailExists,
	getAllUsers,
	getUserById,
	loginUser,
} from "../lib/utils/users";

const router = express.Router();

import { RouteError, tryCatch } from "../lib/utils/tryCatch";
import { createNewUser, hashPassword } from "../lib/utils/users";
import { validateInput } from "../lib/utils/zod";
import { requireRole } from "../middlewares/auth";

const signupSchema = z.object({
	name: z.string().trim().min(1),
	email: z.email(),
	password: z.string().min(6),
	age: z.coerce.number().min(0).max(120).optional().default(0),
});

const loginSchema = z.object({
	email: z.email(),
	password: z.string().min(6),
});

// /user => GET => Get all users
router.get(
	"/",
	tryCatch(async (req, res) => {
		const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
		const pageSize = req.query.pageSize
			? parseInt(req.query.pageSize as string, 10)
			: 10;

		const users = await getAllUsers(page, pageSize);
		if (users) {
			return res.json({
				status: "Users retrieved successfully!",
				data: users,
			});
		} else {
			throw new RouteError("No Users Found", 404);
		}
	}),
);

// /user/me => GET => Get logged in user profile
router.get(
	"/me",
	requireRole(["user", "host"]),
	tryCatch(async (req, res) => {
		if (!req.user) {
			throw new RouteError("Unauthorized", 401);
		}

		return res.json({
			status: "success",
			data: req.user,
		});
	}),
);

// /user/:id => GET => Get user by ID
router.get(
	"/:id",

	tryCatch(async (req, res) => {
		const userid = parseInt(req.params.id as string, 10);
		const user = await getUserById(userid);

		if (user) {
			return res.json({ status: "success", data: user });
		} else {
			throw new RouteError("User not found", 404);
		}
	}),
);

// /user/signup => POST => Create new user
router.post("/signup", async (req, res) => {
	try {
		const parsed = validateInput(signupSchema, req.body);

		// 2. Check if user exists
		const userExists = await emailExists(parsed.email);
		if (userExists) {
			throw new RouteError("Email already exists", 400);
		}

		// 3. Process data
		const hashedPassword = await hashPassword(parsed.password);

		const newUser = await createNewUser({
			...parsed,
			password: hashedPassword,
		});

		const token = await loginUser(parsed.email, parsed.password);
		const { password: _password, ...safeUser } = newUser;

		if (token) {
			res.cookie("token", token, {
				httpOnly: true,
				secure: process.env.NODE_ENV === "production",
				sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
			});
			return res.json({ status: "success", data: safeUser });
		} else {
			throw new RouteError("Invalid token", 403);
		}
	} catch (err: unknown) {
		// Handle custom route errors
		if (err instanceof RouteError) {
			return res
				.status(err.statusCode)
				.json({ status: "error", message: err.message });
		}

		if (!(err instanceof Error)) {
			console.error("Unexpected non-error thrown:", err);
			return res.status(500).json({
				status: "error",
				message: "Internal server error",
			});
		}

		// Handle validation errors
		if (err.name === "ValidationError") {
			return res.status(400).json({ status: "error", message: err.message });
		}

		// Handle database errors (Postgres, etc.)
		const maybeErrWithCode = err as { code?: string };
		if (maybeErrWithCode.code?.startsWith("P")) {
			// Example: Postgres error codes start with 'P'
			return res.status(500).json({
				status: "error",
				message: "Database error",
				details: err.message,
				code: maybeErrWithCode.code,
			});
		}

		// Fallback for unexpected errors
		console.error("Unexpected error:", err);
		return res.status(500).json({
			status: "error",
			message: "Internal server error",
			details: err.message,
		});
	}
});

// /user/login => POST => Login for existing users
router.post(
	"/login",
	tryCatch(async (req, res) => {
		const loginBody = req.body;

		const parsed = validateInput(loginSchema, loginBody);

		const jwtToken = await loginUser(parsed.email, parsed.password);
		console.log(jwtToken);

		res.cookie("token", jwtToken, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
		});

		res.json({ status: "success" });
	}),
);

router.post(
	"/logout",
	tryCatch(async (_req, res) => {
		res.clearCookie("token", {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
		});
		res.json({ status: "success" });
	}),
);

export default router;
