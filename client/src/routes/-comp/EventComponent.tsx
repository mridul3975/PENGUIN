import type { EventSuccessData } from "@/hooks/api/use-event";

export function EventComponent(params: { event: EventSuccessData }) {
	const { event } = params;
	return (
		<div
			key={event.eventid}
			className="w-full rounded-[16px] border border-white/10 bg-[#101010] p-4"
		>
			<h3 className="text-lg font-semibold tracking-tight text-white">
				{event.title}
			</h3>
			<div className="mt-3 grid gap-2 text-sm text-white/65 sm:grid-cols-3">
				<p>
					Genre: <span className="text-white">{event.genre}</span>
				</p>
				<p>
					Price: <span className="text-white">${event.price}</span>
				</p>
				<p>
					Total Tickets:{" "}
					<span className="text-white">{event.totaltickets}</span>
				</p>
			</div>
		</div>
	);
}
