import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Loader } from "@/components/custom/Loader";
import { ThemeToggle } from "@/components/custom/ThemeToggle";
import { Button } from "@/components/ui/button";
import { fetchMe, useAuth } from "@/hooks/api/use-auth";
import type { EventSuccessData } from "@/hooks/api/use-event";
import { useEvents } from "@/hooks/api/use-event";
import { GoToDashboardButton } from "@/routes/-comp/buttons/GoToDashboard";
import { EventGrid } from "@/routes/-comp/landing/EventGrid";
import { HeroSlideshow } from "@/routes/-comp/landing/HeroSlideshow";
import { SearchBar } from "@/routes/-comp/landing/SearchBar";

type SearchMode = "name" | "genre";

function searchEvents(
	events: EventSuccessData[],
	query: string,
	mode: SearchMode,
) {
	const normalizedQuery = query.trim().toLowerCase();
	if (!normalizedQuery) {
		return events;
	}

	return events.filter((event) => {
		const haystack = mode === "name" ? event.title : event.genre;
		return haystack.toLowerCase().includes(normalizedQuery);
	});
}

export const Route = createFileRoute("/test")({
	loader: async () => {
		try {
			return await fetchMe();
		} catch {
			throw redirect({ to: "/auth" });
		}
	},
	component: ProtectedHomeRoute,
	pendingComponent: Loader,
});

function ProtectedHomeRoute() {
	const { logout } = useAuth();
	const navigate = useNavigate({ from: "/test" });
	const { getAllEvents } = useEvents();
	const [searchMode, setSearchMode] = useState<SearchMode>("name");
	const [searchQuery, setSearchQuery] = useState("");

	useEffect(() => {
		if (getAllEvents.params.limit !== 100) {
			getAllEvents.params.setLimit(100);
		}
	}, [getAllEvents.params]);

	const landingEvents = useMemo(() => {
		return Array.isArray(getAllEvents.data) ? getAllEvents.data : [];
	}, [getAllEvents.data]);

	const visibleEvents = useMemo(
		() => searchEvents(landingEvents, searchQuery, searchMode),
		[landingEvents, searchMode, searchQuery],
	);

	async function handleLogout() {
		try {
			await logout.execute();
			await navigate({ to: "/auth" });
		} catch {
			return;
		}
	}

	return (
		<div className="app-page relative">
			<div className="absolute right-4 top-4 z-20 sm:right-6 sm:top-6">
				<ThemeToggle />
			</div>

			<div className="app-shell space-y-8">
				<HeroSlideshow>
					<div className="space-y-5">
						<div className="space-y-3">
							<h1 className="font-serif text-4xl font-semibold leading-[0.94] tracking-[-0.03em] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.95)] sm:text-6xl">
								Discover Events Near You
							</h1>
							<p className="mx-auto max-w-2xl text-base leading-7 text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-lg">
								Scroll through featured events, switch between name and genre
								search, and find what you want from the landing page.
							</p>
						</div>

						<SearchBar
							mode={searchMode}
							query={searchQuery}
							onModeChange={setSearchMode}
							onQueryChange={setSearchQuery}
						/>
					</div>
				</HeroSlideshow>

				<div className="flex items-center justify-between gap-4">
					<p className="text-sm text-muted-foreground">
						{searchQuery.trim()
							? `Showing ${visibleEvents.length} matching events`
							: `Showing all ${visibleEvents.length} events`}
					</p>
					<button type="button" className="app-inline-note">
						VIEW <span className="ml-1 font-bold">12 per page</span>
					</button>
				</div>

				{getAllEvents.isLoading ? (
					<div className="rounded-[28px] border border-border bg-card p-6 text-sm text-muted-foreground">
						Loading events...
					</div>
				) : (
					<EventGrid events={visibleEvents} />
				)}

				{/* Footer */}
				<div className="app-section-divider flex flex-col items-center gap-4">
					<GoToDashboardButton />
					<Button
						onClick={() => void handleLogout()}
						disabled={logout.isLoading}
						variant="outline"
					>
						{logout.isLoading ? "Logging out..." : "Logout"}
					</Button>
				</div>
			</div>
		</div>
	);
}
