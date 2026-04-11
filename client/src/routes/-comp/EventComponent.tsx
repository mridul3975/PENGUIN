import { Calendar, Music } from "lucide-react";
import type { EventSuccessData } from "@/hooks/api/use-event";

interface EventComponentProps {
	event: EventSuccessData & { imageUrl?: string };
}

export function EventComponent({ event }: EventComponentProps) {
	return (
		<div key={event.eventid} className="event-card">
			{/* Event Image */}
			{event.imageUrl ? (
				<img
					src={event.imageUrl}
					alt={event.title}
					className="event-card-image"
				/>
			) : (
				<div className="event-card-image bg-linear-to-br from-secondary to-muted" />
			)}

			{/* Event Details */}
			<div className="event-card-body">
				<div>
					<h3 className="event-card-title">{event.title}</h3>
					<p className="event-card-price">
						${event.price}
						<span className="event-card-price-label">Starting price</span>
					</p>
				</div>

				<div className="event-card-meta">
					<p>ID: {event.eventid}</p>
				</div>

				<div className="event-card-divider">
					<div className="flex items-center gap-2">
						<Music className="h-4 w-4" />
						Genre: <span className="font-medium">{event.genre}</span>
					</div>
					<div className="flex items-center gap-2">
						<Calendar className="h-4 w-4" />
						Tickets: <span className="font-medium">{event.totaltickets}</span>
					</div>
				</div>
			</div>
		</div>
	);
}
