import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { fetchMe } from "@/hooks/api/use-auth";
import AuthComponent from "@/routes/-comp/AuthComponent";

export const Route = createFileRoute("/auth")({
	beforeLoad: async () => {
		try {
			await fetchMe();
			throw redirect({ to: "/dashboard" });
		} catch {
			return;
		}
	},
	component: AuthRoute,
});

function AuthRoute() {
	const navigate = useNavigate({ from: "/auth" });

	return (
		<div className="min-h-screen flex items-center justify-center bg-[#0b0b0b] px-4">
			<AuthComponent onAuthSuccess={() => navigate({ to: "/dashboard" })} />
		</div>
	);
}
