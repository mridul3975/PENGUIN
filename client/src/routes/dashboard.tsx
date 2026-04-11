import {
	createFileRoute,
	Link,
	Outlet,
	redirect,
	useNavigate,
	useRouteContext,
} from "@tanstack/react-router";
import { Plus, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Loader } from "@/components/custom/Loader";
import { ThemeToggle } from "@/components/custom/ThemeToggle";
import { fetchMe } from "@/hooks/api/use-auth";
import type { EventSuccessData } from "@/hooks/api/use-event";
import { useEvents } from "@/hooks/api/use-event";
import { useThemeMode } from "@/hooks/use-theme-mode";
import { DashboardStats } from "./-comp/dashboard/dashboard-stats";
import { fetchEventStats } from "./-comp/dashboard/event-stats";
import graphBlackVideo from "./-comp/img/graph black.mp4";
import graphWhiteVideo from "./-comp/img/graph white.mp4";

export type DashboardData = {
	me: { id: number; email: string; role: string; age: number };
	stats?: { totalEvents: number; totalTickets: number; totalRevenue: number };
};

export const Route = createFileRoute("/dashboard")({
	beforeLoad: async () => {
		let me;
		try {
			me = await fetchMe();
		} catch {
			throw redirect({ to: "/auth" });
		}

		let stats;
		try {
			stats = await fetchEventStats();
		} catch {
			stats = undefined;
		}
		return { me, stats } as DashboardData;
	},
	component: DashboardLayout,
	pendingComponent: Loader,
});

function DashboardLayout() {
	const Data = useRouteContext({ from: "/dashboard" }) as {
		me: { id: number; email: string; role: string; age: number };
		stats?: { totalEvents: number; totalTickets: number; totalRevenue: number };
	};
	const navigate1 = useNavigate({ from: "/dashboard" });
	const navigate2 = useNavigate({ from: "/dashboard" });
	const { theme, isDark } = useThemeMode();

	const { getByName } = useEvents();
	const [searchInput, setSearchInput] = useState("");
	const [showSearchResults, setShowSearchResults] = useState(false);
	const [searchResults, setSearchResults] = useState<EventSuccessData[]>([]);

	useEffect(() => {
		if (searchInput.trim()) {
			getByName.params.setName(searchInput);
			setSearchResults(getByName.data || []);
			setShowSearchResults(true);
		} else {
			setShowSearchResults(false);
			setSearchResults([]);
		}
	}, [searchInput, getByName.data, getByName.params.setName]);

	const graphVideoSrc = isDark ? graphBlackVideo : graphWhiteVideo;

	return (
		<div className="dashboard-shell app-page py-4" data-theme={theme}>
			<div className="app-shell space-y-6">
				{/* Top nav */}
				<div className="app-card flex flex-col gap-4 px-5 py-4 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
					<div className="flex items-center gap-8">
						<div className="text-[30px] font-serif font-semibold tracking-tight text-foreground">
							Booker
						</div>

						<nav className="hidden items-center gap-7 md:flex">
							<button
								type="button"
								className="border-b border-current pb-1 text-sm font-serif font-medium text-foreground"
							>
								Dashboard
							</button>
							<button
								type="button"
								onClick={() => navigate2({ to: "/test" })}
								className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
							>
								Events
							</button>
						</nav>
					</div>

					<div className="flex items-center gap-3">
						<div className="relative hidden lg:flex">
							<div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition focus-within:border-ring focus-within:bg-card">
								<Search className="h-4 w-4" />
								<input
									type="text"
									placeholder="Search events by name..."
									value={searchInput}
									onChange={(e) => setSearchInput(e.target.value)}
									className="w-48 bg-transparent font-sans outline-none placeholder:text-muted-foreground/75 text-foreground"
								/>
								{searchInput && (
									<button
										type="button"
										onClick={() => setSearchInput("")}
										className="ml-1 p-1 hover:text-foreground"
									>
										<X className="h-4 w-4" />
									</button>
								)}
							</div>

							{showSearchResults && searchResults.length > 0 && (
								<div className="absolute top-full left-0 z-50 mt-2 max-h-80 w-96 overflow-y-auto rounded-2xl border border-border bg-popover/95 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
									<div className="sticky top-0 border-b border-border bg-popover/95 px-4 py-3 text-sm font-medium text-foreground">
										Search Results ({searchResults.length})
									</div>
									<div className="p-3 space-y-2">
										{searchResults.map((event) => (
											<div
												key={event.eventid}
												className="rounded-lg border border-border bg-card p-3 transition hover:border-ring"
											>
												<h4 className="text-sm font-semibold text-foreground">
													{event.title}
												</h4>
												<p className="mt-1 text-xs text-muted-foreground">
													{event.genre}
												</p>
												<p className="mt-1 text-xs text-muted-foreground">
													₹{event.price} • {event.totaltickets} tickets
												</p>
												<Link
													to="/event/$eventID"
													params={{ eventID: String(event.eventid) }}
													className="mt-2 inline-flex h-8 items-center justify-center rounded-lg border border-border bg-primary px-3 text-xs font-medium text-primary-foreground transition hover:opacity-90"
												>
													View Details
												</Link>
											</div>
										))}
									</div>
								</div>
							)}
						</div>

						<ThemeToggle showLabel className="px-3" />

						<Link
							to="/user-profile"
							className="block h-10 w-10 rounded-full bg-[linear-gradient(135deg,rgba(255,255,255,0.88),rgba(222,222,222,0.88))] ring-2 ring-border transition hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-ring"
							aria-label="Open profile"
						/>
					</div>
				</div>

				{/* Hero */}
				<div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
					<div className="max-w-3xl">
						<h2 className="font-serif text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
							Dashboard
						</h2>
						<p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground sm:text-[17px]">
							Manage events, monitor performance, and grow your audience within
							the industrial ecosystem.
						</p>
					</div>

					<div className="flex flex-wrap gap-3">
						<button
							type="button"
							onClick={() => navigate2({ to: "/test" })}
							className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground shadow-[0_4px_14px_rgba(0,0,0,0.04)] transition hover:bg-secondary"
						>
							<Search className="h-4 w-4" />
							Search Events
						</button>

						<button
							type="button"
							onClick={() => navigate1({ to: "/dashboard/create-event" })}
							className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[0_10px_24px_rgba(0,0,0,0.14)] transition hover:opacity-90"
						>
							<Plus className="h-4 w-4" />
							Create New Event
						</button>
					</div>
				</div>

				{/* Stats */}
				<div className="app-card p-4 sm:p-5">
					<DashboardStats data={Data.stats} />
				</div>

				{/* Main content */}
				<div className="grid gap-6 xl:grid-cols-[1.45fr_0.75fr]">
					{/* Graph card */}
					<div className="overflow-hidden rounded-[32px] border border-border bg-card shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
						<div className="flex flex-col gap-4 px-6 pt-6 sm:flex-row sm:items-start sm:justify-between">
							<div>
								<p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
									Overview
								</p>
								<h3 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
									Revenue vs Events Attended
								</h3>
								<p className="mt-2 text-sm text-muted-foreground">
									Track growth across revenue and attendance over time.
								</p>
							</div>

							<div className="text-xs font-medium text-muted-foreground">
								Theme graph preview
							</div>
						</div>

						<div className="px-4 pb-4 pt-4 sm:px-6 sm:pb-6">
							<div className="overflow-hidden rounded-[26px] border border-border bg-secondary">
								<video
									key={graphVideoSrc}
									src={graphVideoSrc}
									autoPlay
									loop
									muted
									playsInline
									className="h-80 w-full object-cover"
								/>
							</div>
						</div>
					</div>

					{/* My Events */}
					<aside className="space-y-4">
						<div className="flex items-center justify-between px-2">
							<h3 className="text-2xl font-semibold tracking-tight text-foreground">
								My Events
							</h3>
							<button
								type="button"
								className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
							>
								See all
							</button>
						</div>

						<div className="rounded-[28px] border border-border bg-card p-4 shadow-[0_8px_24px_rgba(0,0,0,0.03)]">
							<Outlet />
						</div>
					</aside>
				</div>
			</div>
		</div>
	);
}
