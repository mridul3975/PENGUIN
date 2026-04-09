import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, Loader } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { fetchMe } from "@/hooks/api/use-auth";
import type { EventSuccessData } from "@/hooks/api/use-event";
import { apiClient } from "@/lib/api-client";
import { EventComponent } from "@/routes/-comp/EventComponent";

export const Route = createFileRoute("/dashboard/")({
	component: RouteComponent,
});

function RouteComponent() {
	const [myEvents, setMyEvents] = useState<EventSuccessData[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [isExpanded, setIsExpanded] = useState(false);
	const [page, setPage] = useState(1);
	const [limit, setLimit] = useState(5);

	const totalPages = Math.max(1, Math.ceil(myEvents.length / limit));
	const pagedEvents = useMemo(() => {
		const start = (page - 1) * limit;
		return myEvents.slice(start, start + limit);
	}, [myEvents, page, limit]);

	useEffect(() => {
		if (page > totalPages) {
			setPage(totalPages);
		}
	}, [page, totalPages]);

	useEffect(() => {
		void (async () => {
			try {
				await fetchMe();
				const response = await apiClient("/event/mine", {
					method: "GET",
				});
				const parsed = (await response.json()) as {
					status: string;
					data: EventSuccessData[];
				};

				if (!response.ok || parsed.status !== "success") {
					throw new Error("Failed to load your events");
				}

				setMyEvents(Array.isArray(parsed.data) ? parsed.data : []);
				setPage(1);
				setError(null);
			} catch (err) {
				setError(
					err instanceof Error ? err.message : "Failed to load your events",
				);
			} finally {
				setIsLoading(false);
			}
		})();
	}, []);

	return (
		<Card className="app-card">
			<CardHeader className="flex flex-row items-center justify-between gap-4 border-b border-border pb-5">
				<div>
					<CardTitle className="text-2xl font-semibold text-foreground">
						My Events
					</CardTitle>
					<p className="mt-1 text-sm text-muted-foreground">
						Track and manage all events you have published.
					</p>
				</div>
				<div className="flex items-center gap-2">
					<Button
						type="button"
						variant="outline"
						onClick={() => {
							void (async () => {
								setIsLoading(true);
								try {
									const response = await apiClient("/event/mine", {
										method: "GET",
									});
									const parsed = (await response.json()) as {
										status: string;
										data: EventSuccessData[];
									};

									if (!response.ok || parsed.status !== "success") {
										throw new Error("Failed to load your events");
									}

									setMyEvents(Array.isArray(parsed.data) ? parsed.data : []);
									setPage(1);
									setError(null);
								} catch (err) {
									setError(
										err instanceof Error
											? err.message
											: "Failed to load your events",
									);
								} finally {
									setIsLoading(false);
								}
							})();
						}}
						className="h-10 px-4"
					>
						Refresh
					</Button>

					<Button
						type="button"
						variant="outline"
						onClick={() => setIsExpanded((prev) => !prev)}
						className="h-10 px-3"
					>
						<span className="mr-2 text-sm">{isExpanded ? "Hide" : "Show"}</span>
						<ChevronDown
							className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : "rotate-0"
								}`}
						/>
					</Button>
				</div>
			</CardHeader>
			<CardContent
				className={`space-y-4 overflow-hidden transition-all duration-300 ${isExpanded
						? "max-h-[72vh] pt-6 opacity-100"
						: "max-h-0 pt-0 opacity-0"
					}`}
			>
				{isLoading ? (
					<div className="flex items-center gap-2 text-muted-foreground">
						<Loader className="animate-spin" /> Loading your events...
					</div>
				) : error ? (
					<p className="rounded-2xl border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive">
						{error}
					</p>
				) : myEvents.length > 0 ? (
					<>
						<div className="max-h-[52vh] space-y-4 overflow-y-auto pr-1">
							{pagedEvents.map((event) => (
								<div
									key={event.eventid}
									className="space-y-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:bg-secondary"
								>
									<EventComponent event={event} />
									<div className="flex flex-wrap gap-2">
										<Button
											asChild
											variant="outline"
											className="rounded-full"
										>
											<Link
												to="/event/$eventID"
												params={{ eventID: String(event.eventid) }}
											>
												View Details
											</Link>
										</Button>
									</div>
								</div>
							))}
						</div>

						<div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3">
							<p className="text-sm text-muted-foreground">
								Page {page} of {totalPages}
							</p>
							<div className="flex flex-wrap items-center gap-2">
								<Button
									type="button"
									variant="outline"
									onClick={() => setPage((prev) => Math.max(1, prev - 1))}
									disabled={page <= 1}
									className="rounded-full disabled:opacity-50"
								>
									Previous
								</Button>
								<Button
									type="button"
									variant="outline"
									onClick={() =>
										setPage((prev) => Math.min(totalPages, prev + 1))
									}
									disabled={page >= totalPages}
									className="rounded-full disabled:opacity-50"
								>
									Next
								</Button>
								<Select
									value={String(limit)}
									onValueChange={(value) => {
										setLimit(Number(value));
										setPage(1);
									}}
								>
									<SelectTrigger className="w-36 rounded-full border-border bg-card text-foreground">
										<SelectValue placeholder="Per page" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="5">5 / page</SelectItem>
										<SelectItem value="10">10 / page</SelectItem>
										<SelectItem value="15">15 / page</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>
					</>
				) : (
					<p className="rounded-3xl border border-border bg-card px-4 py-4 text-sm text-muted-foreground">
						You have not created any events yet.
					</p>
				)}
			</CardContent>
		</Card>
	);
}
