import { z } from "zod";

const envSchema = z.object({
    JWT_SECRET: z.string().min(32, "JWT_SECRET should be at least 32 characters"),
    DATABASE_URL: z.url("DATABASE_URL must be a valid connection string"),
    PORT: z.string().default("3000"),
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
});

export const validateEnv = () => {
    const result = envSchema.safeParse(process.env);

    if (!result.success) {
        console.error("❌ Invalid environment variables:", result.error.format());
        process.exit(1);
    }

    return result.data;
};

export const env = validateEnv();