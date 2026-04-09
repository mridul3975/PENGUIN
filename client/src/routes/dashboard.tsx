import {
	createFileRoute,
	Link,
	Outlet,
	redirect,
	useNavigate,
	useRouteContext,
} from "@tanstack/react-router";
import { Bell, Plus, Search, Settings, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Loader } from "@/components/custom/Loader";
import { fetchMe } from "@/hooks/api/use-auth";
import type { EventSuccessData } from "@/hooks/api/use-event";
import { useEvents } from "@/hooks/api/use-event";
import { DashboardStats } from "./-comp/dashboard/dashboard-stats";
import { fetchEventStats } from "./-comp/dashboard/event-stats";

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
	}, [searchInput, getByName.data]);
	return (
		<div className="min-h-screen bg-[#f5efe8] px-4 py-4 font-sans text-[#111111] sm:px-6">
			<div className="mx-auto w-full max-w-full space-y-6">
				{/* Top nav */}
				<div className="flex flex-col gap-4 rounded-[28px] border border-black/10 bg-white/45 px-5 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.03)] backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
					<div className="flex items-center gap-8">
						<div className="text-[30px] font-serif font-semibold tracking-tight text-[#111111]">
							Booker
						</div>

						<nav className="hidden items-center gap-7 md:flex">
							<a
								href="#"
								className="border-b border-black pb-1 text-sm font-serif font-medium text-[#111111]"
							>
								Dashboard
							</a>
							<button
								type="button"
								onClick={() => navigate2({ to: "/test" })}
								className="text-sm font-medium text-[#8a8178] transition hover:text-[#111111]"
							>
								Events
							</button>
							<a
								href="#"
								className="text-sm font-medium text-[#8a8178] transition hover:text-[#111111]"
							>
								Analytics
							</a>
						</nav>
					</div>

					<div className="flex items-center gap-3">
						<div className="relative hidden lg:flex">
							<div className="flex items-center gap-2 rounded-full border border-black/10 bg-white/50 px-4 py-2 text-sm text-[#8a8178] transition focus-within:border-black/30 focus-within:bg-white/70">
								<Search className="h-4 w-4" />
								<input
									type="text"
									placeholder="Search events by name..."
									value={searchInput}
									onChange={(e) => setSearchInput(e.target.value)}
									className="w-48 bg-transparent font-sans outline-none placeholder:text-[#8a8178] text-[#111111]"
								/>
								{searchInput && (
									<button
										type="button"
										onClick={() => setSearchInput("")}
										className="ml-1 p-1 hover:text-[#111111]"
									>
										<X className="h-4 w-4" />
									</button>
								)}
							</div>

							{showSearchResults && searchResults.length > 0 && (
								<div className="absolute top-full left-0 mt-2 w-96 max-h-80 overflow-y-auto rounded-2xl border border-black/10 bg-white/95 shadow-[0_8px_24px_rgba(0,0,0,0.08)] z-50">
									<div className="sticky top-0 px-4 py-3 border-b border-black/10 bg-white/95 font-medium text-sm text-[#111111]">
										Search Results ({searchResults.length})
									</div>
									<div className="p-3 space-y-2">
										{searchResults.map((event) => (
											<div
												key={event.eventid}
												className="p-3 rounded-lg border border-black/8 bg-[#fbf7f0] hover:border-black/20 transition"
											>
												<h4 className="font-semibold text-[#111111] text-sm">
													{event.title}
												</h4>
												<p className="text-xs text-[#8a8178] mt-1">
													{event.genre}
												</p>
												<p className="text-xs text-[#6f665f] mt-1">
													₹{event.price} • {event.totaltickets} tickets
												</p>
												<Link
													to="/event/$eventID"
													params={{ eventID: String(event.eventid) }}
													className="mt-2 inline-flex h-8 items-center justify-center rounded-lg border border-black/10 bg-[#111111] px-3 text-xs font-medium text-white transition hover:bg-black/90"
												>
													View Details
												</Link>
											</div>
										))}
									</div>
								</div>
							)}
						</div>

						<button
							type="button"
							className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white/50 text-[#111111] transition hover:bg-white/80"
						>
							<Bell className="h-4 w-4" />
						</button>

						<button
							type="button"
							className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white/50 text-[#111111] transition hover:bg-white/80"
						>
							<Settings className="h-4 w-4" />
						</button>

						<div className="h-10 w-10 rounded-full bg-[linear-gradient(135deg,#1f2937,#111827)] ring-2 ring-white/70" />
					</div>
				</div>

				{/* Hero */}
				<div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
					<div className="max-w-3xl">
						<h2 className="text-5xl font-semibold tracking-tight text-[#111111] sm:text-6xl">
							Dashboard
						</h2>
						<p className="mt-3 max-w-2xl text-base leading-7 text-[#6f665f] sm:text-[17px]">
							Manage events, monitor performance, and grow your audience within
							the industrial ecosystem.
						</p>
					</div>

					<div className="flex flex-wrap gap-3">
						<button
							type="button"
							onClick={() => navigate2({ to: "/test" })}
							className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-black/10 bg-white/50 px-5 text-sm font-medium text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.04)] transition hover:bg-white/80"
						>
							<Search className="h-4 w-4" />
							Search Events
						</button>

						<button
							type="button"
							onClick={() => navigate1({ to: "/dashboard/create-event" })}
							className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#111111] px-5 text-sm font-medium text-white shadow-[0_10px_24px_rgba(0,0,0,0.14)] transition hover:bg-black/90"
						>
							<Plus className="h-4 w-4" />
							Create New Event
						</button>
					</div>
				</div>

				{/* Stats */}
				<div className="rounded-[28px] border border-black/10 bg-white/45 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.03)] sm:p-5">
					<DashboardStats data={Data.stats} />
				</div>

				{/* Main content */}
				<div className="grid gap-6 xl:grid-cols-[1.45fr_0.75fr]">
					{/* Graph card */}
					<div className="overflow-hidden rounded-[32px] border border-black/10 bg-[#fbf7f0] shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
						<div className="flex flex-col gap-4 px-6 pt-6 sm:flex-row sm:items-start sm:justify-between">
							<div>
								<p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8c8278]">
									Overview
								</p>
								<h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#111111]">
									Revenue vs Events Attended
								</h3>
								<p className="mt-2 text-sm text-[#6f665f]">
									Track growth across revenue and attendance over time.
								</p>
							</div>

							<div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#6f665f]">
								<span className="inline-flex items-center gap-2">
									<span className="h-2.5 w-2.5 rounded-full bg-[#111111]" />
									Revenue
								</span>
								<span className="inline-flex items-center gap-2">
									<span className="h-2.5 w-2.5 rounded-full bg-[#c8733b]" />
									Events
								</span>
							</div>
						</div>

						<div className="px-4 pb-4 pt-4 sm:px-6 sm:pb-6">
							<div className="rounded-[26px] border border-black/8 bg-[#fffaf3] p-3 sm:p-5">
								<svg viewBox="0 0 1000 460" className="h-80 w-full">
									<defs>
										<linearGradient
											id="revenueFill"
											x1="0"
											y1="0"
											x2="0"
											y2="1"
										>
											<stop
												offset="0%"
												stopColor="#111111"
												stopOpacity="0.10"
											/>
											<stop offset="100%" stopColor="#111111" stopOpacity="0" />
										</linearGradient>
									</defs>

									{/* Grid */}
									<g stroke="#dfd6ca" strokeWidth="1" opacity="0.85">
										<line x1="70" y1="70" x2="930" y2="70" />
										<line x1="70" y1="140" x2="930" y2="140" />
										<line x1="70" y1="210" x2="930" y2="210" />
										<line x1="70" y1="280" x2="930" y2="280" />
										<line x1="70" y1="350" x2="930" y2="350" />
									</g>

									{/* Revenue area */}
									<path
										d="M70 330 C160 300, 210 285, 280 250 S420 200, 500 185 S650 155, 740 130 S860 110, 930 95 L930 380 L70 380 Z"
										fill="url(#revenueFill)"
									/>

									{/* Revenue line */}
									<path
										d="M70 330 C160 300, 210 285, 280 250 S420 200, 500 185 S650 155, 740 130 S860 110, 930 95"
										fill="none"
										stroke="#111111"
										strokeWidth="4"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>

									{/* Events attended line */}
									<path
										d="M70 360 C160 350, 220 340, 280 325 S430 300, 500 285 S650 255, 740 230 S860 205, 930 190"
										fill="none"
										stroke="#c8733b"
										strokeWidth="4"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>

									{/* Points */}
									{[
										[70, 330],
										[280, 250],
										[500, 185],
										[740, 130],
										[930, 95],
									].map(([x, y], i) => (
										<circle
											key={`rev-${i}`}
											cx={x}
											cy={y}
											r="5"
											fill="#111111"
											stroke="#fffaf3"
											strokeWidth="3"
										/>
									))}

									{[
										[70, 360],
										[280, 325],
										[500, 285],
										[740, 230],
										[930, 190],
									].map(([x, y], i) => (
										<circle
											key={`evt-${i}`}
											cx={x}
											cy={y}
											r="5"
											fill="#c8733b"
											stroke="#fffaf3"
											strokeWidth="3"
										/>
									))}

									{/* X labels */}
									<g fill="#7d746d" fontSize="14" fontWeight="500">
										<text x="70" y="418" textAnchor="middle">
											Jan
										</text>
										<text x="240" y="418" textAnchor="middle">
											Feb
										</text>
										<text x="410" y="418" textAnchor="middle">
											Mar
										</text>
										<text x="580" y="418" textAnchor="middle">
											Apr
										</text>
										<text x="750" y="418" textAnchor="middle">
											May
										</text>
										<text x="930" y="418" textAnchor="middle">
											Jun
										</text>
									</g>
								</svg>
							</div>
						</div>
					</div>

					{/* My Events */}
					<aside className="space-y-4">
						<div className="flex items-center justify-between px-2">
							<h3 className="text-2xl font-semibold tracking-tight text-[#111111]">
								My Events
							</h3>
							<button
								type="button"
								className="text-sm font-medium text-[#7a6f67] transition hover:text-[#111111]"
							>
								See all
							</button>
						</div>

						<div className="rounded-[28px] border border-black/10 bg-[#fbf7f0] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.03)]">
							<Outlet />
						</div>
					</aside>
				</div>
			</div>
		</div>
	);
}
