import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiClient } from "@/lib/api-client";

export type EventSuccessData = {
	eventid: number;
	title: string;
	price: number;
	genre: string;
	hostid: number;
	totaltickets: number;
};

export type EventSuccessresponse =
	| {
			status: "success";
			data: EventSuccessData;
	  }
	| {
			status: "error";
			message: string;
			error: {
				data: Record<string, string>;
				type: string;
			};
	  };

export type CreateEventInput = {
	title: string;
	price: number;
	genre: string;
	tickets: number;
};

type ApiResponse<T> = {
	status: string;
	data: T;
};

export function useEvents() {
	return {
		getAllEvents: useGetEvents(),
		getById: useGetEventById(),
		getByGenre: useGetEventByGenre(),
		getByName: useGetEventByName(),
	};
}

export type MakePaymentInput = {
	amount: number;
	method: string;
};

export function useGetEvents() {
	const [data, setData] = useState<null | EventSuccessData[]>(null);
	const [page, setPage] = useState(1);
	const [limit, setLimit] = useState(6);
	const [isLoading, setIsLoading] = useState(false);

	const fetchEvents = useCallback(async () => {
		setIsLoading(true);
		const query = new URLSearchParams({
			page: page.toString(),
			limit: limit.toString(),
		});

		const result = await apiClient(`/event?${query}`);
		const parsedResult = (await result.json()) as ApiResponse<
			EventSuccessData[]
		>;
		setData(Array.isArray(parsedResult.data) ? parsedResult.data : []);
		setIsLoading(false);
		return parsedResult.data;
	}, [page, limit]);

	useEffect(() => {
		fetchEvents();
	}, [fetchEvents]);

	return {
		data,
		refetch: fetchEvents,
		isLoading,
		params: {
			page,
			limit,
			setPage,
			setLimit,
		},
	};
}

export function useGetEventById() {
	const [data, setData] = useState<null | EventSuccessData[]>(null);
	const [id, setId] = useState<number | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [page, setPage] = useState(1);
	const [limit, setLimit] = useState(5);

	const fetchEventById = useCallback(async () => {
		if (!id) throw new Error("Event ID is required");
		setIsLoading(true);
		const query = new URLSearchParams({
			page: page.toString(),
			limit: limit.toString(),
		});
		const result = await apiClient(`/event/${id}${query}`);
		const parsedResult = (await result.json()) as ApiResponse<
			EventSuccessData[]
		>;
		setData(Array.isArray(parsedResult.data) ? parsedResult.data : []);
		setIsLoading(false);
		return parsedResult.data;
	}, [page, limit, id]);

	useEffect(() => {
		if (id !== null) {
			fetchEventById();
		}
	}, [fetchEventById, id]);

	return {
		data,
		refetch: fetchEventById,
		isLoading,
		params: {
			id,
			setId,
			page,
			limit,
			setPage,
			setLimit,
		},
	};
}

export function useGetEventByGenre() {
	const [data, setData] = useState<null | EventSuccessData[]>(null);
	const [genre, setGenre] = useState<string>("");
	const [isLoading, setIsLoading] = useState(false);
	const [page, setPage] = useState(1);
	const [limit, setLimit] = useState(5);

	const fetchEventByGenre = useCallback(async () => {
		if (!genre) throw new Error("Genre is required");
		setIsLoading(true);
		const query = new URLSearchParams({
			page: page.toString(),
			limit: limit.toString(),
		});
		const result = await apiClient(`/event/genre/${genre}?${query}`);
		const parsedResult = (await result.json()) as ApiResponse<EventSuccessData>;
		setData(Array.isArray(parsedResult.data) ? parsedResult.data : []);
		if (!parsedResult.data) {
			setData([]);
			setIsLoading(false);
			return null;
		}
		setIsLoading(false);
		return parsedResult.data;
	}, [genre, page, limit]);

	useEffect(() => {
		if (genre) {
			fetchEventByGenre();
		}
	}, [fetchEventByGenre, genre]);

	return {
		data,
		refetch: fetchEventByGenre,
		isLoading,
		params: {
			genre,
			setGenre,
			page,
			setPage,
			limit,
			setLimit,
		},
	};
}

export function useGetEventByName() {
	const [data, setData] = useState<null | EventSuccessData[]>(null);
	const [name, setName] = useState<string>("");
	const [isLoading, setIsLoading] = useState(false);
	const [page, setPage] = useState(1);
	const [limit, setLimit] = useState(5);

	const fetchEventByName = useCallback(async () => {
		if (!name) throw new Error("Event name is required");
		setIsLoading(true);
		const query = new URLSearchParams({
			page: page.toString(),
			limit: limit.toString(),
		});
		const result = await apiClient(`/event/name/${name}?${query}`);
		const parsedResult = (await result.json()) as ApiResponse<EventSuccessData>;
		setData(Array.isArray(parsedResult.data) ? parsedResult.data : []);
		if (!parsedResult.data) {
			setData([]);
			setIsLoading(false);
			return null;
		}
		setIsLoading(false);
		return parsedResult.data;
	}, [name, page, limit]);

	useEffect(() => {
		if (name) {
			fetchEventByName();
		}
	}, [fetchEventByName, name]);

	return {
		data,
		refetch: fetchEventByName,
		isLoading,
		params: {
			name,
			setName,
			page,
			limit,
			setPage,
			setLimit,
		},
	};
}

export function useCreateEvent() {
	const [data, setData] = useState<null | EventSuccessData>(null);
	const [isLoading, setIsLoading] = useState(false);

	async function execute(input: CreateEventInput) {
		setIsLoading(true);
		try {
			const result = await apiClient(`/event/new`, {
				method: "POST",
				body: JSON.stringify(input),
			});
			const parsedResult = (await result.json()) as EventSuccessresponse;
			if (parsedResult.status === "error") {
				setData(null);
				toast.error(parsedResult.message);
				throw new Error(parsedResult.message);
			}
			setData(parsedResult.data ? parsedResult.data : null);
			return parsedResult.data;
		} finally {
			setIsLoading(false);
		}
	}

	return {
		data,
		isLoading,
		execute,
	};
}

export function useDeleteEvent() {
	const [isLoading, setIsLoading] = useState(false);

	async function execute(eventId: number) {
		setIsLoading(true);
		try {
			const result = await apiClient(`/event/${eventId}`, {
				method: "DELETE",
				body: JSON.stringify({ eventId }),
			});
			const parsedResult = (await result.json()) as ApiResponse<null>;
			if (parsedResult.status === "error") {
				toast.error(parsedResult.data as unknown as string);
				throw new Error(parsedResult.data as unknown as string);
			}
			toast.success("Event deleted successfully");
		} finally {
			setIsLoading(false);
		}
	}

	return {
		isLoading,
		execute,
	};
}

export function useBookEvent() {
	const [isLoading, setIsLoading] = useState(false);

	async function execute(eventId: number, tickets: number) {
		if (tickets < 1) {
			toast.error("Ticket count must be at least 1");
			throw new Error("Ticket count must be at least 1");
		}

		setIsLoading(true);
		try {
			const result = await apiClient(`/event/booking`, {
				method: "POST",
				body: JSON.stringify({ eventid: eventId, ticketcount: tickets }),
			});
			const parsedResult = (await result.json()) as
				| ApiResponse<unknown>
				| { status: "error"; message?: string };

			if (!result.ok || parsedResult.status === "error") {
				const message =
					"message" in parsedResult
						? (parsedResult.message ?? "Booking failed")
						: "Booking failed";
				toast.error(message);
				throw new Error(message);
			}
			toast.success("Event booked successfully");
			if ("data" in parsedResult) {
				return parsedResult.data;
			}
			return null;
		} finally {
			setIsLoading(false);
		}
	}

	return {
		isLoading,
		execute,
	};
}

export function useMakePayment() {
	const [isLoading, setIsLoading] = useState(false);

	async function execute(input: MakePaymentInput) {
		if (input.amount <= 0) {
			toast.error("Payment amount must be greater than zero");
			throw new Error("Payment amount must be greater than zero");
		}

		setIsLoading(true);
		try {
			const result = await apiClient(`/event/payment`, {
				method: "POST",
				body: JSON.stringify(input),
			});
			const parsedResult = (await result.json()) as
				| ApiResponse<unknown>
				| { status: "error"; message?: string };

			if (!result.ok || parsedResult.status === "error") {
				const message =
					"message" in parsedResult
						? (parsedResult.message ?? "Payment failed")
						: "Payment failed";
				toast.error(message);
				throw new Error(message);
			}

			toast.success("Payment completed successfully");
			return "data" in parsedResult ? parsedResult.data : null;
		} finally {
			setIsLoading(false);
		}
	}

	return {
		isLoading,
		execute,
	};
}
