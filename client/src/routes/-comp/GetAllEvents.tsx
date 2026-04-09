import { Link } from "@tanstack/react-router";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { PaginationControls } from "@/components/custom/Pagination";
import { Button } from "@/components/ui/button";
import { fetchMe } from "@/hooks/api/use-auth";
import { useEvents } from "@/hooks/api/use-event";
import { DeleteEventComponent } from "./buttons/delete_event";
import { EventComponent } from "./EventComponent";

const IMAGE_URLS = ["/images/1.png", "/images/2.jpg", "/images/3.jpg", "/images/4.jpg", "/images/5.jpg"];

export function GetAllEvent() {
	const { getAllEvents } = useEvents();
	const [currentUserId, setCurrentUserId] = useState<number | null>(null);
	const { data, refetch, params } = getAllEvents;

	useEffect(() => {
		void (async () => {
			try {
				const me = await fetchMe();
				setCurrentUserId(me.id);
			} catch {
				setCurrentUserId(null);
			}
		})();
	}, []);

	return (
		<div className="event-list-layout">
			<div className="flex flex-wrap gap-4">
				<Button onClick={refetch} disabled={getAllEvents.isLoading}>
					{getAllEvents.isLoading ? (
						<Loader className="animate-spin" />
					) : (
						"Fetch Events"
					)}
				</Button>

				<PaginationControls
					page={params.page}
					limit={params.limit}
					setPage={params.setPage}
					setLimit={params.setLimit}
				/>
			</div>

			<div className="event-grid">
				{data?.map((event, index) => (
					<div key={event.eventid} className="flex flex-col gap-4">
						<EventComponent
							event={{
								...event,
								imageUrl: IMAGE_URLS[index % IMAGE_URLS.length],
							}}
						/>

						<div className="flex gap-3">
							<Button asChild className="flex-1">
								<Link to="/event/$eventID" params={{ eventID: String(event.eventid) }}>
									View Details
								</Link>
							</Button>

							{currentUserId === event.hostid && (
								<DeleteEventComponent eventId={event.eventid} />
							)}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}