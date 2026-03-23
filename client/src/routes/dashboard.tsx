import {
	createFileRoute,
	Outlet,
	redirect,
	useRouteContext,
} from "@tanstack/react-router";
import { Loader } from "@/components/custom/Loader";
import { fetchMe } from "@/hooks/api/use-auth";
import { DashboardStats } from "./-comp/dashboard/dashboard-stats";
import { fetchEventStats } from "./-comp/dashboard/event-stats";

export type DashboardData = {
	me: { id: number; email: string; role: string; age: number };
	stats?: { totalEvents: number; totalTickets: number; totalRevenue: number };
};

export const Route = createFileRoute("/dashboard")({
	beforeLoad: async () => {
		// biome-ignore lint/suspicious/noImplicitAnyLet: <explanation>
		let me;
		try {
			me = await fetchMe();
		} catch {
			throw redirect({ to: "/auth" });
		}

		// biome-ignore lint/suspicious/noImplicitAnyLet: <explanation>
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
	return (
		<div className="flex-1 space-y-4 p-8 pt-6">
			<div className="flex items-center justify-between space-y-2">
				<h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
			</div>

			<DashboardStats data={Data.stats} />

			<div className="pt-4">
				<Outlet />
			</div>
		</div>
	);
}
