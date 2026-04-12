import type { NextFunction, Request, Response } from "express";

export class RouteError extends Error {
	public readonly statusCode: number;
	public readonly data?: object; // Optional property
	public readonly type?: string;

	constructor(
		message: string,
		statusCode: number,
		data?: object,
		type?: string,
	) {
		super(message);
		this.statusCode = statusCode;
		this.name = this.constructor.name;
		this.data = data;
		this.type = type;

		if (Error.captureStackTrace) {
			Error.captureStackTrace(this, this.constructor);
		}
	}
}

type AsyncHandler = (
	req: Request,
	res: Response,
	next: NextFunction,
) => Promise<unknown>;

export const tryCatch = (handler: AsyncHandler) => {
	return async (req: Request, res: Response, next: NextFunction) => {
		try {
			await handler(req, res, next);
		} catch (error) {
			let statusCode: number = 500;
			let errorMessage: string = "Server Internal Error";
			let errorData: object = {};
			let errorType: string = "server";

			if (error instanceof RouteError) {
				statusCode = error.statusCode;
				errorMessage = error.message;

				if (error.data) errorData = error.data;

				if (error.type) errorType = error.type;
			} else if (error instanceof Error) {
				errorMessage = error.message;
			}

			console.error(`[${statusCode}]: ${errorMessage}`);

			return res.status(statusCode).json({
				status: "error",
				message: errorMessage,
				error: {
					data: errorData,
					type: errorType,
				},
			});
		}
	};
};
