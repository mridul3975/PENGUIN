import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { Loader } from "@/components/custom/Loader";
import { Button } from "@/components/ui/button";
import { fetchMe, useAuth } from "@/hooks/api/use-auth";
import EventsComponent from "@/routes/-comp/EventsComponent";
import { GoToDashboardButton } from "@/routes/-comp/buttons/GoToDashboard";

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
	const me = Route.useLoaderData();

	async function handleLogout() {
		try {
			await logout.execute();
			await navigate({ to: "/auth" });
		} catch {
			return;
		}
	}


	return (
		<div className="flex min-h-screen flex-col items-center gap-8 p-8">
			<div className="flex flex-col items-center gap-3 text-center text-muted-foreground">
				<p>{me.email ? `Logged in as ${me.email}.` : `Logged in.`}</p>
				<Button onClick={() => void handleLogout()} disabled={logout.isLoading}>
					{logout.isLoading ? "Logging out..." : "Logout"}
				</Button>
			</div>
			<EventsComponent />
			<Button className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
				<GoToDashboardButton />
			</Button>

		</div>

	);
}
