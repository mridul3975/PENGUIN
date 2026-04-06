import { Link } from "@tanstack/react-router";
import { Loader } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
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
import { fetchMe } from "@/hooks/api/use-auth";
import { useEvents } from "@/hooks/api/use-event";
import { DeleteEventComponent } from "./buttons/delete_event";
import { EventComponent } from "./EventComponent";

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
						{currentUserId === event.hostid && (
							<DeleteEventComponent eventId={event.eventid} />
						)}
					</div>
				))}
			</CardFooter>
		</Card>
	);
}
