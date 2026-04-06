import { Link } from "@tanstack/react-router";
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
import { useEvents } from "@/hooks/api/use-event";
import { DeleteEventComponent } from "./buttons/delete_event";
import { EventComponent } from "./EventComponent";

export function GetEventById() {
	const { getById } = useEvents();
	const { data, params } = getById;

	return (
		<Card>
			<CardHeader>
				<CardTitle>Events By ID</CardTitle>
			</CardHeader>
			<CardContent className="flex flex-col gap-4 min-w-full min-h-5">
				<Input
					type="number"
					placeholder="Event ID"
					value={params.id ?? ""}
					onChange={(e) => params.setId(Number(e.target.value))}
				/>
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
						</Button>
					</div>
				))}
			</CardFooter>
		</Card>
	);
}
