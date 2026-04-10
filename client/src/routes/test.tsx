import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/custom/ThemeToggle";
import { Loader } from "@/components/custom/Loader";
import { Button } from "@/components/ui/button";
import { fetchMe, useAuth } from "@/hooks/api/use-auth";
import { GoToDashboardButton } from "@/routes/-comp/buttons/GoToDashboard";
import EventsComponent from "@/routes/-comp/EventsComponent";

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
	const [activeFilter, setActiveFilter] = useState("all");
	const [searchMode, setSearchMode] = useState<"name" | "genre">("name");
	const [searchQuery, setSearchQuery] = useState("");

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
			<div className="absolute right-4 top-4 sm:right-6 sm:top-6">
				<ThemeToggle />
			</div>

			<div className="app-shell">
				{/* Header */}
				<div className="app-hero">
					<h1 className="app-display font-serif">Event </h1>
					<p className="app-body">
						Curating industrial experiences through precision logistics and architectural clarity.
					</p>
				</div>

				{/* Search */}
				<div className="space-y-3">
					<div className="inline-flex items-center rounded-full border border-border bg-card p-1">
						<button
							type="button"
							onClick={() => {
								setSearchMode("name");
								setActiveFilter(searchQuery.trim() ? "name" : "all");
							}}
							className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${searchMode === "name"
								? "bg-primary text-primary-foreground"
								: "text-muted-foreground hover:text-foreground"
								}`}
						>
							GetEventByName
						</button>
						<button
							type="button"
							onClick={() => {
								setSearchMode("genre");
								setActiveFilter(searchQuery.trim() ? "genre" : "all");
							}}
							className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${searchMode === "genre"
								? "bg-primary text-primary-foreground"
								: "text-muted-foreground hover:text-foreground"
								}`}
						>
							GetEventByGenre
						</button>
					</div>

					<div className="app-search-wrap min-w-0 w-full max-w-4xl lg:w-full">
						<Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
						<input
							type="text"
							placeholder={
								searchMode === "name"
									? "Search by event name..."
									: "Search by event genre..."
							}
							value={searchQuery}
							onChange={(e) => {
								const value = e.target.value;
								setSearchQuery(value);
								if (!value.trim()) {
									setActiveFilter("all");
									return;
								}
								setActiveFilter(searchMode);
							}}
							className="app-search-input"
						/>
					</div>
				</div>

				{/* Filters */}
				<div className="app-toolbar">
					<div className="app-chip-group">
						<button
							onClick={() => setActiveFilter("all")}
							className={`app-chip ${activeFilter === "all"
								? "app-chip-active"
								: ""
								}`}
						>
							All Events
						</button>
					</div>

					<div className="flex items-center gap-3">
						<button className="app-inline-note">
							VIEW <span className="ml-1 font-bold">12 per page</span>
						</button>
					</div>
				</div>

				{/* Events */}
				<EventsComponent activeFilter={activeFilter} searchQuery={searchQuery} />

				{/* Footer */}
				<div className="app-section-divider flex flex-col items-center gap-4">
					<GoToDashboardButton />
					<Button onClick={() => void handleLogout()} disabled={logout.isLoading} variant="outline">
						{logout.isLoading ? "Logging out..." : "Logout"}
					</Button>
				</div>
			</div>
		</div>
	);
}
