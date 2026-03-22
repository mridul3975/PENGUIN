import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import db from "../../db";
import { usersTable } from "../../db/schema";
import { env } from "./env";

type Payload = {
	email: string;
};

export function verifyPassword({
	plain,
	hash,
}: {
	plain: string;
	hash: string;
}) {
	const isMatch = bcrypt.compare(plain, hash);
	return isMatch;
}

export async function loginUser(email: string, plainPassword: string) {
	const cleanEmail = email.toLowerCase().trim();
	const userFromDB = await emailExists(cleanEmail);

	if (!userFromDB) {
		throw new Error("User does not exist, cannot login.");
	}

	const isPasswordCorrect = await bcrypt.compare(
		plainPassword,
		userFromDB.password,
	);
	if (!isPasswordCorrect) {
		throw new Error("Password incorrect");
	}

	const secret = env.JWT_SECRET;
	const payload: Payload = { email: cleanEmail };
	const token = jwt.sign(payload, secret, { expiresIn: "7d" });

	return token;
}

export async function getAllUsers(page: number = 1, pageSize: number = 10) {
	const offset = (page - 1) * pageSize;
	const result = await db
		.select({
			id: usersTable.id,
			name: usersTable.name,
			email: usersTable.email,
			age: usersTable.age,
			role: usersTable.role,
		})
		.from(usersTable)
		.limit(pageSize)
		.offset(offset);
	return result;
}

export async function getUserById(userId: number) {
	const result = await db
		.select({
			id: usersTable.id,
			name: usersTable.name,
			email: usersTable.email,
			age: usersTable.age,
			role: usersTable.role,
		})
		.from(usersTable)
		.where(eq(usersTable.id, userId))
		.limit(1);

	return (
		result[0] ?? { id: userId, name: "", email: "", age: 0, role: "guest" }
	);
}
export async function getUserByEmail(email: string) {
	const cleanEmail = email.toLowerCase().trim();
	const result = await db
		.select({
			id: usersTable.id,
			name: usersTable.name,
			email: usersTable.email,
			age: usersTable.age,
			role: usersTable.role,
		})
		.from(usersTable)
		.where(eq(usersTable.email, cleanEmail))
		.limit(1);
	return result[0];
}

export async function emailExists(email: string) {
	const cleanEmail = email.toLowerCase().trim();

	const result = await db
		.select({
			id: usersTable.id,
			name: usersTable.name,
			email: usersTable.email,
			age: usersTable.age,
			role: usersTable.role,
			password: usersTable.password,
		})
		.from(usersTable)
		.where(eq(usersTable.email, cleanEmail))
		.limit(1);

	if (result.length > 0) {
		return result[0];
	} else {
		return null;
	}
}

export async function hashPassword(password: string) {
	const saltRounds = 12;
	const hashedPassword = await bcrypt.hash(password, saltRounds);
	return hashedPassword;
}

export async function createNewUser(userData: {
	name: string;
	email: string;
	password: string;
	age: number;
}) {
	const cleanEmail = userData.email.toLowerCase().trim();
	const [newUser] = await db
		.insert(usersTable)
		.values({
			role: "user",
			name: userData.name,
			email: cleanEmail,
			password: userData.password,
			age: userData.age,
		})
		.returning();
	return newUser;
}

export async function getAuthUser(authHead: string) {
	const token =
		authHead && authHead.startsWith("Bearer") ? authHead.split(" ")[1] : null;

	if (!token || token.split(".").length !== 3) {
		console.error("Invalid token format:", token);
		return null;
	}

	const decode = jwt.verify(token, env.JWT_SECRET) as Payload;
	const user = await getUserByEmail(decode.email);
	return user;
}
