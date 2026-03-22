import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { useCreateEvent } from "@/hooks/api/use-event";

export const Route = createFileRoute("/dashboard/create-event")({
	component: RouteComponent,
});

function RouteComponent() {
	const { execute, isLoading } = useCreateEvent();
	const [title, setTitle] = useState("");
	const [genre, setGenre] = useState("");
	const [price, setPrice] = useState<number | "">("");
	const [tickets, setTickets] = useState<number | "">("");
	const navigate = useNavigate({ from: "/dashboard/create-event" });

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		if (!title || !genre || price === "" || tickets === "") {
			toast.error("Please fill all fields");
			return;
		}

		try {
			const createdEvent = await execute({
				title,
				genre,
				price: Number(price),
				tickets: Number(tickets),
			});

			if (!createdEvent) {
				toast.error("Failed to create event");
				return;
			}

			toast.success("Event created successfully");
			await navigate({
				to: "/dashboard/EventCard",
				search: { eventId: createdEvent.eventid },
			});
		} catch {
			toast.error("Failed to create event");
		}
	}

	return (
		<div className="p-4 flex flex-col gap-4 min-h-screen justify-center items-center">
			<form className="space-y-6" onSubmit={handleSubmit}>
				<div className="space-y-2">
					<label htmlFor="eventName" className="text-sm font-medium">
						Event Name
					</label>
					<Input
						id="eventName"
						name="eventName"
						type="text"
						placeholder="Enter event name"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
					/>
				</div>

				<div className="space-y-2">
					<label htmlFor="eventGenre" className="text-sm font-medium">
						Genre
					</label>
					<Input
						id="eventGenre"
						name="eventGenre"
						type="text"
						placeholder="Enter genre"
						value={genre}
						onChange={(e) => setGenre(e.target.value)}
					/>
				</div>

				<div className="space-y-2">
					<label htmlFor="eventPrice" className="text-sm font-medium">
						Price
					</label>
					<Input
						id="eventPrice"
						name="eventPrice"
						type="number"
						placeholder="Enter ticket price"
						value={price}
						onChange={(e) =>
							setPrice(e.target.value === "" ? "" : Number(e.target.value))
						}
					/>
				</div>

				<div className="space-y-2">
					<label htmlFor="eventTickets" className="text-sm font-medium">
						Tickets
					</label>
					<Input
						id="eventTickets"
						name="eventTickets"
						type="number"
						placeholder="Total tickets"
						value={tickets}
						onChange={(e) =>
							setTickets(e.target.value === "" ? "" : Number(e.target.value))
						}
					/>
				</div>

				<div className="flex gap-4 justify-center">
					<button
						type="submit"
						disabled={isLoading}
						className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
					>
						{isLoading ? "Creating..." : "Create Event"}
					</button>
					<button
						type="button"
						onClick={() => navigate({ to: ".." })}
						className="rounded-md bg-gray-200 px-4 py-2 text-black hover:bg-gray-300"
					>
						Back
					</button>
				</div>
			</form>
		</div>
	);
}
