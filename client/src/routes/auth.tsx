import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { ThemeToggle } from "@/components/custom/ThemeToggle";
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
		<div className="auth-shell relative flex items-center justify-center">
			<div className="absolute right-4 top-4 sm:right-6 sm:top-6">
				<ThemeToggle />
			</div>
			<AuthComponent onAuthSuccess={() => navigate({ to: "/dashboard" })} />
		</div>
	);
}
