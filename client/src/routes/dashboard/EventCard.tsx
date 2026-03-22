import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { EventSuccessData } from "@/hooks/api/use-event";
import { apiClient } from "@/lib/api-client";

const searchSchema = z.object({
	eventId: z.coerce.number().int().positive(),
});

export const Route = createFileRoute("/dashboard/EventCard")({
	validateSearch: searchSchema,
	component: RouteComponent,
});

export function EventCard({ event }: { event: EventSuccessData }) {
	return (
		<Card className="mx-auto mt-6 w-full max-w-md px-4">
			<CardHeader>
				<CardTitle>{event.title}</CardTitle>
			</CardHeader>
			<CardContent className="space-y-1">
				<p>
					<strong>Event ID:</strong> {event.eventid}
				</p>
				<p>
					<strong>Genre:</strong> {event.genre}
				</p>
				<p>
					<strong>Price:</strong> INR {event.price}
				</p>
				<p>
					<strong>Tickets:</strong> {event.totaltickets}
				</p>
			</CardContent>
		</Card>
	);
}

function RouteComponent() {
	const { eventId } = Route.useSearch();
	const navigate = useNavigate({ from: "/dashboard/EventCard" });
	const [event, setEvent] = useState<EventSuccessData | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let mounted = true;

		const fetchEvent = async () => {
			setIsLoading(true);
			setError(null);

			try {
				const response = await apiClient(`/event/${eventId}`);
				const parsed = (await response.json()) as {
					status: string;
					data: EventSuccessData[];
				};

				const foundEvent = Array.isArray(parsed.data) ? parsed.data[0] : null;
				if (!foundEvent) {
					throw new Error("Event not found");
				}

				if (mounted) {
					setEvent(foundEvent);
				}
			} catch {
				if (mounted) {
					setError("Unable to load event card");
				}
			} finally {
				if (mounted) {
					setIsLoading(false);
				}
			}
		};

		void fetchEvent();
		return () => {
			mounted = false;
		};
	}, [eventId]);

	if (isLoading) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<Loader className="animate-spin" />
			</div>
		);
	}

	if (error || !event) {
		return (
			<div className="flex min-h-screen items-center justify-center text-red-600">
				{error ?? "Unable to load event"}
			</div>
		);
	}

	return (
		<div className="mx-auto mt-6 w-full max-w-md px-4">
			<EventCard event={event} />

			<button
				type="button"
				onClick={() => navigate({ to: ".." })}
				className="mb-4 rounded-md bg-gray-200 px-4 py-2 text-black hover:bg-gray-300"
			>
				Back
			</button>
		</div>
	);
}
