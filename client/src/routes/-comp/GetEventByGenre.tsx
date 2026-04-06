import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useState } from "react";
import { PaginationControls } from "@/components/custom/Pagination";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { fetchMe } from "@/hooks/api/use-auth";
import { useEvents } from "@/hooks/api/use-event";
import { DeleteEventComponent } from "./buttons/delete_event";
import { EventComponent } from "./EventComponent";

export function GetEventByGenre() {
	const { getByGenre } = useEvents();
	const [currentUserId, setCurrentUserId] = useState<number | null>(null);
	const { data, params } = getByGenre;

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
				<CardTitle>Events By Genre</CardTitle>
			</CardHeader>
			<CardContent className="flex flex-col gap-4 min-w-full min-h-5">
				<Input
					type="text"
					placeholder="Event Genre"
					value={params.genre ?? ""}
					onChange={(e) => params.setGenre(e.target.value)}
				/>
				<PaginationControls
					page={params.page}
					limit={params.limit}
					setPage={params.setPage}
					setLimit={params.setLimit}
				/>
			</CardContent>
			<CardFooter>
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
			</CardFooter>
		</Card>
	);
}
