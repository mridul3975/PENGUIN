import { UserWithoutPassword } from "./db/schema";

declare global {
	namespace Express {
		interface Request {
			user: UserWithoutPassword;
		}
	}
}
