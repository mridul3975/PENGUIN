import express from "express";
import z from "zod";
import {
	emailExists,
	getAllUsers,
	getUserById,
	loginUser,
} from "../lib/utils/users";

const router = express.Router();

import { AppError, tryCatch } from "../lib/utils/tryCatch";
import { createNewUser, hashPassword } from "../lib/utils/users";
import { validateTypes } from "../lib/utils/zod";

// /user => GET => Get all users
router.get(
	"/",
	tryCatch(async (req, res) => {
		const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
		const pageSize = req.query.pageSize
			? parseInt(req.query.pageSize as string, 10)
			: 10;

		const users = await getAllUsers(page, pageSize);
		res.json({ message: "Users retrieved successfully!", users });
	}),
);

// /user/:id => GET => Get user by ID
router.get(
	"/:id",
	tryCatch(async (req, res) => {
		const userid = parseInt(req.params.id as string, 10);
		const user = await getUserById(userid);

		if (user) {
			res.json({ message: "User found!", user });
		} else {
			res.status(404).json({ message: "User not found!" });
		}
	}),
);

// /user/signup => POST => Create new user
router.post(
	"/signup",
	tryCatch(async (req, res) => {
		const newUserBody = req.body;

		// 1. Validate input (Consider moving UserSchema outside the handler)
		const signupSchema = z.object({
			name: z.string().min(1),
			email: z.email(),
			password: z.string().min(6),
			age: z.coerce.number().min(0).max(120),
		});

		const parsed = validateTypes(signupSchema, newUserBody);

		// 2. Check if user exists
		const userExists = await emailExists(parsed.email);
		if (userExists) {
			throw new AppError("Email and password are required", 400);
		}

		// 3. Process data
		const hashedPassword = await hashPassword(parsed.password);

		await createNewUser({
			...parsed,
			password: hashedPassword,
		});

		const token = await loginUser(parsed.email, parsed.password);

		// 4. Send Success
		return res.json({
			status: "success",
			data: token,
		});
	}),
);

// /user/login => POST => Login for existing users
router.post(
	"/login",
	tryCatch(async (req, res) => {
		const loginBody = req.body;
		const loginSchema = z.object({
			email: z.email(),
			password: z.string().min(6),
		});

		const parsed = validateTypes(loginSchema, loginBody);

		// login
		const jwtToken = await loginUser(parsed.email, parsed.password);

		return res.json({
			data: jwtToken,
			status: "success",
		});
	}),
);

export default router;
