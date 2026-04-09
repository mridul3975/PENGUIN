import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	type EventSuccessData,
	useBookEvent,
	useMakePayment,
} from "@/hooks/api/use-event";
import { apiClient } from "@/lib/api-client";
import { EventComponent } from "./-comp/EventComponent";

export const Route = createFileRoute("/event/$eventID")({
	component: EventDetailsPage,
});

function EventDetailsPage() {
	const { eventID } = Route.useParams();
	const navigate = useNavigate({ from: "/event/$eventID" });
	const [event, setEvent] = useState<EventSuccessData | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [ticketCount, setTicketCount] = useState(1);
	const bookEvent = useBookEvent();
	const makePayment = useMakePayment();

	useEffect(() => {
		let mounted = true;

		const fetchEvent = async () => {
			setIsLoading(true);
			setError(null);

			try {
				const response = await apiClient(`/event/${eventID}`);
				const parsed = (await response.json()) as {
					status: string;
					data: EventSuccessData[];
				};

				if (!response.ok || parsed.status !== "success") {
					throw new Error("Failed to load event details");
				}

				const foundEvent = Array.isArray(parsed.data) ? parsed.data[0] : null;
				if (!foundEvent) {
					throw new Error("Event not found");
				}

				if (mounted) {
					setEvent(foundEvent);
				}
			} catch (err) {
				if (mounted) {
					setError(err instanceof Error ? err.message : "Unable to load event");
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
	}, [eventID]);

	if (isLoading) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<Loader className="animate-spin" />
			</div>
		);
	}

	if (error || !event) {
		return (
			<div className="flex min-h-screen flex-col items-center justify-center gap-4 text-red-600">
				<p>{error ?? "Unable to load event details"}</p>
				<Button onClick={() => navigate({ to: "/test" })}>
					Back To Events
				</Button>
			</div>
		);
	}

	const currentEvent = event;
	const isTicketCountInvalid =
		ticketCount < 1 || ticketCount > currentEvent.totaltickets;

	async function handleBookEvent() {
		if (isTicketCountInvalid) {
			return;
		}

		await bookEvent.execute(currentEvent.eventid, ticketCount);
		await makePayment.execute({
			amount: currentEvent.price * ticketCount,
			method: "UPI",
		});

		setEvent((previous) => {
			if (!previous) return previous;
			return {
				...previous,
				totaltickets: previous.totaltickets - ticketCount,
			};
		});
		setTicketCount(1);
	}

	return (
		<div className="flex min-h-screen flex-col items-center gap-6 p-8">
			<h1 className="text-2xl font-bold">Event Details</h1>
			<div className="w-full max-w-2xl">
				<EventComponent event={currentEvent} />
			</div>

			<div className="w-full max-w-2xl rounded-lg border p-4">
				<h2 className="mb-3 text-lg font-semibold">Book Tickets</h2>
				<div className="flex flex-col gap-3 sm:flex-row sm:items-end">
					<div className="w-full sm:max-w-xs">
						<label className="mb-2 block text-sm font-medium" htmlFor="tickets">
							Tickets
						</label>
						<Input
							id="tickets"
							type="number"
							min={1}
							max={currentEvent.totaltickets}
							value={ticketCount}
							onChange={(e) => setTicketCount(Number(e.target.value))}
						/>
					</div>
					<Button
						onClick={() => {
							void handleBookEvent();
						}}
						disabled={
							bookEvent.isLoading ||
							makePayment.isLoading ||
							isTicketCountInvalid
						}
					>
						{bookEvent.isLoading || makePayment.isLoading
							? "Processing..."
							: "Book now"}
					</Button>
				</div>
				<p className="mt-2 text-sm text-muted-foreground">
					Available tickets: {currentEvent.totaltickets}
				</p>
				{isTicketCountInvalid && (
					<p className="mt-1 text-sm text-red-600">
						Enter a ticket count between 1 and {currentEvent.totaltickets}.
					</p>
				)}
			</div>
			<Button onClick={() => navigate({ to: "/test" })}>Back To Events</Button>
		</div>
	);
}
