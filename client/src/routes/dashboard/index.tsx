import { Link, createFileRoute } from "@tanstack/react-router";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchMe } from "@/hooks/api/use-auth";
import type { EventSuccessData } from "@/hooks/api/use-event";
import { apiClient } from "@/lib/api-client";
import { EventComponent } from "@/routes/-comp/EventComponent";

export const Route = createFileRoute("/dashboard/")({
    component: RouteComponent,
});

function RouteComponent() {
    const [myEvents, setMyEvents] = useState<EventSuccessData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        void (async () => {
            try {
                await fetchMe();
                const response = await apiClient("/event/mine", {
                    method: "GET",
                });
                const parsed = (await response.json()) as {
                    status: string;
                    data: EventSuccessData[];
                };

                if (!response.ok || parsed.status !== "success") {
                    throw new Error("Failed to load your events");
                }

                setMyEvents(Array.isArray(parsed.data) ? parsed.data : []);
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load your events");
            } finally {
                setIsLoading(false);
            }
        })();
    }, []);

    return (
        <Card className="border shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between gap-4">
                <CardTitle>My Events</CardTitle>
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                        void (async () => {
                            setIsLoading(true);
                            try {
                                const response = await apiClient("/event/mine", {
                                    method: "GET",
                                });
                                const parsed = (await response.json()) as {
                                    status: string;
                                    data: EventSuccessData[];
                                };

                                if (!response.ok || parsed.status !== "success") {
                                    throw new Error("Failed to load your events");
                                }

                                setMyEvents(Array.isArray(parsed.data) ? parsed.data : []);
                            } catch (err) {
                                setError(err instanceof Error ? err.message : "Failed to load your events");
                            } finally {
                                setIsLoading(false);
                            }
                        })();
                    }}
                >
                    Refresh
                </Button>
            </CardHeader>
            <CardContent className="space-y-4">
                {isLoading ? (
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Loader className="animate-spin" /> Loading your events...
                    </div>
                ) : error ? (
                    <p className="text-red-600">{error}</p>
                ) : myEvents.length > 0 ? (
                    myEvents.map((event) => (
                        <div key={event.eventid} className="space-y-3 rounded-lg border p-4">
                            <EventComponent event={event} />
                            <div className="flex flex-wrap gap-2">
                                <Button asChild variant="outline">
                                    <Link to="/event/$eventID" params={{ eventID: String(event.eventid) }}>
                                        View Details
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-muted-foreground">You have not created any events yet.</p>
                )}
            </CardContent>
        </Card>
    );
}
