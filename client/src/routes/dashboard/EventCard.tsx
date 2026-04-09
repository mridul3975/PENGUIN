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
		<Card className="mx-auto w-full max-w-xl rounded-[24px] border-white/10 bg-[#181818] shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
			<CardHeader className="border-b border-white/10 pb-4">
				<CardTitle className="text-2xl font-semibold tracking-tight text-white">
					{event.title}
				</CardTitle>
			</CardHeader>
			<CardContent className="space-y-2 pt-5 text-sm text-white/70">
				<p>
					<strong className="text-white">Event ID:</strong> {event.eventid}
				</p>
				<p>
					<strong className="text-white">Genre:</strong> {event.genre}
				</p>
				<p>
					<strong className="text-white">Price:</strong> INR {event.price}
				</p>
				<p>
					<strong className="text-white">Tickets:</strong> {event.totaltickets}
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
			<div className="flex min-h-[60vh] items-center justify-center text-white/60">
				<Loader className="animate-spin" />
			</div>
		);
	}

	if (error || !event) {
		return (
			<div className="flex min-h-[60vh] items-center justify-center rounded-3xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
				{error ?? "Unable to load event"}
			</div>
		);
	}

	return (
		<div className="mx-auto w-full max-w-xl space-y-4">
			<EventCard event={event} />

			<button
				type="button"
				onClick={() => navigate({ to: ".." })}
				className="h-11 rounded-2xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
			>
				Back
			</button>
		</div>
	);
}
