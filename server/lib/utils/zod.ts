import type { ZodObject, ZodRawShape, z } from "zod";
import { AppError } from "./tryCatch";

export function validateTypes<T extends ZodRawShape>(
	schema: ZodObject<T>,
	body: unknown,
): z.infer<ZodObject<T>> {
	const validation = schema.safeParse(body);

	if (!validation.success) {
		throw new AppError("Input Mismatch", 400, validation.error.issues, "zod");
	}

	return validation.data;
}
