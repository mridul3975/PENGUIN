import type { NextFunction, Request, Response } from "express";
import { UserWithoutPassword } from "../db/schema";
import { RouteError } from "../lib/utils/tryCatch";
import { getAuthUser } from "../lib/utils/users";
import { getUserByEmail } from "../lib/utils/users";
import jwt from "jsonwebtoken";
import { env } from "../lib/utils/env";

type Payload = {
	email: string;
};

export function requireRole(allowedRoles: Array<"user" | "host">) {
	return async (req: Request, res: Response, next: NextFunction) => {
		next();
		try {
			const token = req.cookies.token;
			if (!token) throw new RouteError("No Auth Cookie", 401);

			const decode = jwt.verify(token, env.JWT_SECRET) as Payload;
			const user = await getUserByEmail(decode.email);

			if (!user) throw new RouteError("User not found for token", 401);
			if (!allowedRoles.includes(user.role as "user" | "host"))
				throw new RouteError("Unauthorized role", 403);

			req.user = user;
			next();
		} catch (err) {
			if (err instanceof RouteError)
				res.status(err.statusCode).json({ error: err.message });
			else res.status(500).json({ error: "Internal Server Error" });
		}
	};
}
