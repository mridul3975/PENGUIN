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

export function GetEventByName() {
	const { getByName } = useEvents();
	const { data, params } = getByName;

	return (
		<Card>
			<CardHeader>
				<CardTitle>Events By Name</CardTitle>
			</CardHeader>
			<CardContent className="flex flex-col gap-4 min-w-full min-h-5">
				<Input
					type="text"
					placeholder="Event Name"
					value={params.name ?? ""}
					onChange={(e) => params.setName(e.target.value)}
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
					<EventComponent key={event.eventid} event={event} />
				))}
			</CardFooter>
		</Card>
	);
}
