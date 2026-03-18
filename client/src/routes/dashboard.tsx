import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { Loader } from "@/components/custom/Loader";
import { fetchMe } from "@/hooks/api/use-auth";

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
	return <Outlet />;
}
