import { PaginationControls } from "@/components/custom/Pagination";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { useEvents } from "@/hooks/api/use-event";
import { EventComponent } from "./EventComponent";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { DeleteEventComponent } from "./buttons/delete_event";

export function GetEventByGenre() {
	const { getByGenre } = useEvents();
	const { data, params } = getByGenre;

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
							<Button>
								<DeleteEventComponent eventId={event.eventid} />
							</Button>
						</div>
					))}
				</CardFooter>
			</CardFooter>
		</Card>
	);
}
