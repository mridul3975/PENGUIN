import type { ZodObject, ZodRawShape, z } from "zod";
import { RouteError } from "./tryCatch";

export function validateInput<T extends ZodRawShape>(
	schema: ZodObject<T>,
	body: unknown,
): z.infer<ZodObject<T>> {
	const validation = schema.safeParse(body);

	if (!validation.success) {
		throw new RouteError("Input Mismatch", 400, validation.error.issues, "zod");
	}

	return validation.data;
}
