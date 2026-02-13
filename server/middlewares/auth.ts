import type { NextFunction, Request, Response } from "express";
import { UserWithoutPassword } from "../db/schema";
import { RouteError } from "../lib/utils/tryCatch";
import { getAuthUser } from "../lib/utils/users";

export function requireRole(allowedRoles: Array<"user" | "host">) {
	return async (req: Request, res: Response, next: NextFunction) => {
		try {
			if (!req.headers.authorization)
				throw new RouteError("No Auth Header", 401);

			const user = await getAuthUser(req.headers.authorization);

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
