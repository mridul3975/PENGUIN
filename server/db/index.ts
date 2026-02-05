import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";

const URL = process.env.DATABASE_URL;
if (!URL) {
	throw new Error("DATABASE_URL is not defined in environment variables");
}

const db = drizzle(URL);
export default db;
