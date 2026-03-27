import { createFileRoute } from '@tanstack/react-router'
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { EventSuccessData } from "@/hooks/api/use-event";
import { apiClient } from "@/lib/api-client";
import { useNavigate } from '@tanstack/react-router';
import { EventComponent } from './-comp/EventComponent';


export const Route = createFileRoute('/event/$eventID')({
    component: EventDetailsPage,
})

function EventDetailsPage() {
    const { eventID } = Route.useParams();
    const navigate = useNavigate({ from: "/dashboard/event/$eventId" });
    const [event, setEvent] = useState<EventSuccessData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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
                <Button onClick={() => navigate({ to: "/test" })}>Back To Events</Button>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col items-center gap-6 p-8">
            <h1 className="text-2xl font-bold">Event Details</h1>
            <div className="w-full max-w-2xl">
                <EventComponent event={event} />
            </div>
            <Button onClick={() => navigate({ to: "/test" })}>Back To Events</Button>
        </div>
    );
}



