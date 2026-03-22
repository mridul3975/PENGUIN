import type { EventSuccessData } from "@/hooks/api/use-event";

export function EventComponent(params: { event: EventSuccessData }) {
	const { event } = params;
	return (
		<div key={event.eventid} className="border w-full p-4 bg-muted rounded-2xl">
			<h3 className="font-bold">{event.title}</h3>
			<p>Genre: {event.genre}</p>
			<p>Price: ${event.price}</p>
			<p>Total Tickets: {event.totaltickets}</p>
		</div>
	);
}
