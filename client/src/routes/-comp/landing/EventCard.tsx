import { Link } from "@tanstack/react-router";
import type { EventSuccessData } from "@/hooks/api/use-event";

type LandingEventCardProps = {
    event: EventSuccessData;
    imageSrc: string;
    date: string;
    location: string;
};

export function EventCard({ event, imageSrc, date, location }: LandingEventCardProps) {
    return (
        <article className="overflow-hidden rounded-[28px] border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.06)] transition-transform duration-200 hover:-translate-y-1">
            <img src={imageSrc} alt={event.title} className="h-56 w-full object-cover" />
            <div className="space-y-4 p-5">
                <div>
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                        {event.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{date}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{location}</p>
                </div>

                <Link
                    to="/event/$eventID"
                    params={{ eventID: String(event.eventid) }}
                    className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-secondary px-4 text-sm font-medium text-foreground transition hover:bg-muted"
                >
                    View Event
                </Link>
            </div>
        </article>
    );
}