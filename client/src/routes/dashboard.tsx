import {
	createFileRoute,
	Outlet,
	redirect,
	useNavigate,
	useRouteContext,
} from "@tanstack/react-router";
import { Loader } from "@/components/custom/Loader";
import { Button } from "@/components/ui/button";
import { fetchMe } from "@/hooks/api/use-auth";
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
	return (
		<div className="min-h-screen bg-[#111111] px-4 py-8 sm:px-6">
			<div className="mx-auto w-full max-w-6xl space-y-6">
				<div className="rounded-[28px] border border-white/10 bg-[#181818] px-6 py-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
					<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
						<div>
							<h2 className="text-3xl font-semibold tracking-tight text-white">Dashboard</h2>
							<p className="mt-2 text-sm text-white/55">Manage events, monitor performance, and grow your audience.</p>
						</div>
						<div className="flex flex-wrap gap-3">
							<Button
								onClick={() => navigate1({ to: "/dashboard/create-event" })}
								className="h-11 rounded-2xl bg-gray-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-gray-500"
							>
								Create New Event
							</Button>
							<Button
								onClick={() => navigate2({ to: "/test" })}
								className="h-11 rounded-2xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
							>
								Search Events
							</Button>
						</div>
					</div>
				</div>

				<DashboardStats data={Data.stats} />

				<div className="rounded-[28px] border border-white/10 bg-[#181818] px-6 py-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
					<Outlet />
				</div>
			</div>
		</div>
	);
}
