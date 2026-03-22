import { PaginationControls } from "@/components/custom/Pagination";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import { useEvents } from "@/hooks/api/use-event";
import { EventComponent } from "./EventComponent";

export function GetEventById() {
	const { getById } = useEvents();
	const { data, params } = getById;

	return (
		<>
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
				<CardFooter></CardFooter>
			</Card>
			<Carousel>
				<CarouselContent>
					{data?.map((event) => (
						<CarouselItem key={event.eventid}>
							<EventComponent event={event} />
						</CarouselItem>
					))}
				</CarouselContent>
				<CarouselPrevious />
				<CarouselNext />
			</Carousel>
		</>
	);
}
