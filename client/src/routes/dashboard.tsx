import { createFileRoute, Outlet, redirect, useRouteContext } from "@tanstack/react-router";
import { Loader } from "@/components/custom/Loader";
import { fetchMe } from "@/hooks/api/use-auth";
import { DashboardStats } from "./-comp/dashboard/dashboard-stats";

export const Route = createFileRoute("/dashboard")({
	beforeLoad: async () => {
		try {
			return await fetchMe();
		} catch {
			throw redirect({ to: "/auth" });
		}
	},
	component: DashboardLayout,
	pendingComponent: Loader,
});

function DashboardLayout() {
	const authData = useRouteContext({ from: "/dashboard" });
	return (
		<div className="flex-1 space-y-4 p-8 pt-6">
			<div className="flex items-center justify-between space-y-2">
				<h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
			</div>

			<DashboardStats data={authData} />

			<div className="pt-4">
				<Outlet />
			</div>
		</div>
	)
}
