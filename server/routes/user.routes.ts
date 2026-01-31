import express from "express";
import { emailExists, getAllUsers, getUserById, loginUser } from "../lib/utils/users";
import z from "zod";
const router = express.Router();
import { hashPassword, createNewUser } from "../lib/utils/users";

// /user => GET => Get all users
router.get('/', async (req, res) => {
	try {
		const page = req.query.page ? parseInt(req.query.page as string) : 1;
		const pageSize = req.query.pageSize ? parseInt(req.query.pageSize as string) : 10;

		const users = await getAllUsers(page, pageSize);
		res.json({ message: 'Users retrieved successfully!', users });
	} catch (error) {
		res.status(500).json({ message: 'Error retrieving users.' });
	}
});

// /user/:id => GET => Get user by ID
router.get('/:id',
	async (req, res) => {
		try {
			const userid = parseInt(req.params.id);
			const user = await getUserById(userid);

			if (user) {
				res.json({ message: 'User found!', user });
			} else {
				res.status(404).json({ message: 'User not found!' });
			}
		} catch (error) {
			res.status(500).json({ message: 'Error retrieving user.' });
		}
	});

// /user/signup => POST => Create new user
router.post("/signup", async (req, res) => {
	try {
		const newUserBody = req.body;

		// validate input
		const UserSchema = {
			name: z.string().min(1),
			email: z.email(),
			password: z.string().min(6),
			age: z.coerce.number().min(0).max(120)
		}

		let parsedUser = null;

		try {
			parsedUser = z.object(UserSchema).parse(newUserBody); // validate type
		} catch {
			console.error("Input mismatch: ", newUserBody)
			return res.status(400).json({
				message: "Bad Request. Input type mismatch."
			})
		}

		//check user exists
		const userExists = await emailExists(parsedUser.email);
		if (userExists !== null) {
			return res.status(400).json({
				message: "user with this email already exists"
			});
		}

		const hashedPassword = await hashPassword(parsedUser.password);
		// create new user
		await createNewUser({
			...parsedUser,
			password: hashedPassword
		});

		const token = await loginUser(
			parsedUser.email,
			parsedUser.password
		);

		res.json({
			status: "success",
			data: token
		})
	}
	catch (error) {
		let errorMessage = "Server Internal Error";

		if (error instanceof Error) {
			errorMessage = error.message;
		}

		return res.status(500).json({
			status: "error",
			error: errorMessage,
		});
	}
});

// /user/login => POST => Login for existing users
router.post("/login", async (req, res) => {
	try {
		const newUserbody = req.body;
		const loginSchema = {
			email: z.email(),
			password: z.string().min(6)
		}
		let parsedBody = null;
		try {
			parsedBody = z.object(loginSchema).parse(newUserbody);
		} catch {
			console.error("Input mismatch: ", newUserbody)
			return res.status(400).json({
				message: "Bad Request. Input type mismatch."
			})
		}
		// login
		const jwtToken = await loginUser(parsedBody.email, parsedBody.password)

		res.json({
			data: jwtToken,
			status: "success"
		})
	} catch (error) {
		res.status(500).json({
			received: false,

		})

	}
});

export default router;
