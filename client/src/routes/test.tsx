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
					<h1 className="app-display">Event Management</h1>
					<p className="app-body">
						Curating industrial experiences through precision logistics and architectural clarity.
					</p>
				</div>

				{/* Filters and Search */}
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
						<button
							onClick={() => setActiveFilter("genre")}
							className={`app-chip ${activeFilter === "genre"
									? "app-chip-active"
									: ""
								}`}
						>
							By Genre
						</button>
						<button
							onClick={() => setActiveFilter("id")}
							className={`app-chip ${activeFilter === "id"
									? "app-chip-active"
									: ""
								}`}
						>
							By ID
						</button>
						<button
							onClick={() => setActiveFilter("name")}
							className={`app-chip ${activeFilter === "name"
									? "app-chip-active"
									: ""
								}`}
						>
							By Name
						</button>
					</div>

					<div className="flex items-center gap-4">
						<div className="app-search-wrap">
							<Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
							<input
								type="text"
								placeholder="Search parameters..."
								className="app-search-input"
							/>
						</div>
						<button className="app-inline-note">
							VIEW <span className="ml-1 font-bold">12 per page</span>
						</button>
					</div>
				</div>

				{/* Events */}
				<EventsComponent activeFilter={activeFilter} />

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
