import { Link } from "@tanstack/react-router";
import { Loader } from "lucide-react";
import { PaginationControls } from "@/components/custom/Pagination";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { useEvents } from "@/hooks/api/use-event";
import { EventComponent } from "./EventComponent";
import { DeleteEventComponent } from "./buttons/delete_event";

export function GetAllEvent() {
	const { getAllEvents } = useEvents();
	const { data, refetch, params } = getAllEvents;

	return (
		<Card>
			<CardHeader>
				<CardTitle>Events Test</CardTitle>
				<CardDescription>Testing Events Routes</CardDescription>
			</CardHeader>
			<CardContent className="flex flex-col gap-4 min-w-xs">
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
			</CardContent>
			<CardFooter className="flex flex-col gap-4">
				{data?.map((event) => (
					<div
						key={event.eventid}
						className="flex items-center justify-between"
					>
						<EventComponent event={event} />
						<Button asChild>
							<Link
								to="/event/$eventID"
								params={{ eventID: String(event.eventid) }}
							>
								View Details
							</Link>
						</Button>
						<Button>
							<DeleteEventComponent eventId={event.eventid} />
							Delete Event

						</Button>
					</div>
				))}
			</CardFooter>
		</Card>
	);
}
