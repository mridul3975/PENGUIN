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
		<div className="mx-auto w-full max-w-3xl px-2 py-2">
			<form
				className="rounded-[24px] border border-white/10 bg-[#141414] px-5 py-6 shadow-[0_14px_30px_rgba(0,0,0,0.3)] sm:px-6"
				onSubmit={handleSubmit}
			>
				<div className="mb-6">
					<h3 className="text-2xl font-semibold tracking-tight text-white">
						Create Event
					</h3>
					<p className="mt-2 text-sm text-white/55">
						Publish a new event with pricing and ticket details.
					</p>
				</div>

				<div className="grid gap-5 sm:grid-cols-2">
					<div className="space-y-2">
						<label
							htmlFor="eventName"
							className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45"
						>
							Event Name
						</label>
						<Input
							id="eventName"
							name="eventName"
							type="text"
							placeholder="Enter event name"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							disabled={isLoading}
							className="h-12 rounded-[14px] border-white/10 bg-[#101010] text-white placeholder:text-white/25 focus:border-gray-500/70 focus:ring-violet-500/20"
						/>
					</div>

					<div className="space-y-2">
						<label
							htmlFor="eventGenre"
							className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45"
						>
							Genre
						</label>
						<Input
							id="eventGenre"
							name="eventGenre"
							type="text"
							placeholder="Enter genre"
							value={genre}
							onChange={(e) => setGenre(e.target.value)}
							disabled={isLoading}
							className="h-12 rounded-[14px] border-white/10 bg-[#101010] text-white placeholder:text-white/25 focus:border-gray-500/70 focus:ring-violet-500/20"
						/>
					</div>

					<div className="space-y-2">
						<label
							htmlFor="eventPrice"
							className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45"
						>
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
							disabled={isLoading}
							className="h-12 rounded-[14px] border-white/10 bg-[#101010] text-white placeholder:text-white/25 focus:border-gray-500/70 focus:ring-violet-500/20"
						/>
					</div>

					<div className="space-y-2">
						<label
							htmlFor="eventTickets"
							className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45"
						>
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
							disabled={isLoading}
							className="h-12 rounded-[14px] border-white/10 bg-[#101010] text-white placeholder:text-white/25 focus:border-gray-500/70 focus:ring-violet-500/20"
						/>
					</div>
				</div>

				<div className="mt-7 flex flex-wrap gap-3">
					<button
						type="submit"
						disabled={isLoading}
						className="h-11 rounded-2xl bg-gray-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-gray-500 disabled:cursor-not-allowed disabled:opacity-70"
					>
						{isLoading ? "Creating..." : "Create Event"}
					</button>
					<button
						type="button"
						disabled={isLoading}
						onClick={() => navigate({ to: ".." })}
						className="h-11 rounded-2xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-70"
					>
						Back
					</button>
				</div>
			</form>
		</div>
	);
}
