import {
	createFileRoute,
	redirect,
	useNavigate,
	useRouteContext,
} from "@tanstack/react-router";

import { HelpCircle, LogOut, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ThemeToggle } from "@/components/custom/ThemeToggle";
import { Button } from "@/components/ui/button";
import { fetchMe, type UserProfile, useAuth } from "@/hooks/api/use-auth";
import type { EventSuccessData } from "@/hooks/api/use-event";
import { apiClient } from "@/lib/api-client";

type MyEventResponse = {
	status: string;
	data?: EventSuccessData[];
};

export const Route = createFileRoute("/user-profile")({
	beforeLoad: async () => {
		try {
			const me = await fetchMe();
			return { me };
		} catch {
			throw redirect({ to: "/auth" });
		}
	},
	component: UserProfilePage,
});

function UserProfilePage() {
	const navigate = useNavigate({ from: "/user-profile" });
	const { logout } = useAuth();
	const routeContext = useRouteContext({ from: "/user-profile" }) as {
		me: UserProfile;
	};

	const [myEvents, setMyEvents] = useState<EventSuccessData[]>([]);
	const [isLoadingEvents, setIsLoadingEvents] = useState(true);

	useEffect(() => {
		void (async () => {
			try {
				const response = await apiClient("/event/mine", {
					method: "GET",
				});
				const parsed = (await response.json()) as MyEventResponse;

				if (!response.ok || parsed.status !== "success" || !parsed.data) {
					throw new Error("Failed to load your events");
				}

				setMyEvents(Array.isArray(parsed.data) ? parsed.data : []);
				setIsLoadingEvents(false);
			} catch (_error) {
				toast.error("Failed to load your events. Please try again.");
				setIsLoadingEvents(false);
			}
		})();
	}, []);

	const handleLogout = async () => {
		try {
			await logout.execute();
			void navigate({ to: "/auth" });
		} catch {
			toast.error("Failed to logout. Please try again.");
		}
	};

	const handleHelp = () => {
		window.location.href =
			"mailto:developers@penguin.app?subject=Need%20Help%20With%20My%20Account";
	};

	const handleGoBackToDashboard = () => {
		void navigate({ to: "/dashboard" });
	};

	return (
		<div className="app-page relative py-6">
			<div className="absolute right-4 top-4 sm:right-6 sm:top-6">
				<ThemeToggle />
			</div>

			<div className="app-shell space-y-6">
				<div className="app-card p-6 sm:p-8">
					<div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
						<div className="flex items-start gap-4">
							<div className="grid h-14 w-14 place-items-center rounded-full border border-border bg-secondary text-foreground">
								<UserRound className="h-6 w-6" />
							</div>

							<div className="space-y-1">
								<h1 className="text-3xl font-semibold tracking-tight text-foreground">
									{routeContext.me.name}
								</h1>
								<p className="text-sm text-muted-foreground">
									{routeContext.me.email}
								</p>
								<p className="text-xs uppercase tracking-wide text-muted-foreground">
									{routeContext.me.role}
								</p>
							</div>
						</div>

						<div className="flex flex-wrap gap-2">
							<Button
								type="button"
								variant="outline"
								onClick={handleGoBackToDashboard}
								className="rounded-full"
							>
								Go Back to Dashboard
							</Button>

							<Button
								type="button"
								variant="outline"
								onClick={handleHelp}
								className="rounded-full"
							>
								<HelpCircle className="h-4 w-4" />
								Help
							</Button>

							<Button
								type="button"
								onClick={handleLogout}
								className="rounded-full"
							>
								<LogOut className="h-4 w-4" />
								Log Out
							</Button>
						</div>
					</div>
				</div>

				<div className="grid gap-6 lg:grid-cols-2">
					<section className="app-card p-5 sm:p-6">
						<h2 className="text-xl font-semibold text-foreground">
							Your Events
						</h2>
						<p className="mt-1 text-sm text-muted-foreground">
							Events you created as a host.
						</p>

						<div className="mt-4 space-y-3">
							{isLoadingEvents && (
								<div className="rounded-2xl border border-border bg-secondary p-4 text-sm text-muted-foreground">
									Loading your events...
								</div>
							)}

							{!isLoadingEvents && myEvents.length === 0 && (
								<div className="rounded-2xl border border-border bg-secondary p-4 text-sm text-muted-foreground">
									No events found.
								</div>
							)}

							{!isLoadingEvents &&
								myEvents.map((event) => (
									<div
										key={event.eventid}
										className="rounded-2xl border border-border bg-card p-4"
									>
										<div className="flex items-start justify-between gap-4">
											<div>
												<p className="font-semibold text-foreground">
													{event.title}
												</p>
												<p className="mt-1 text-sm text-muted-foreground">
													{event.genre}
												</p>
											</div>
											<div className="text-right">
												<p className="font-semibold text-foreground">
													₹{event.price}
												</p>
												<p className="text-xs text-muted-foreground">
													{event.totaltickets} tickets
												</p>
											</div>
										</div>
									</div>
								))}
						</div>
					</section>
					<section className="app-card p-5 sm:p-6">
						<h2 className="text-xl font-semibold text-foreground">
							Booked Events
						</h2>
						<p className="mt-1 text-sm text-muted-foreground">
							Events you have booked.
						</p>

						<div className="mt-4 rounded-2xl border border-border bg-secondary p-4 text-sm text-muted-foreground">
							Booked events list UI is ready.
							<br />
							Connect this section when a booked-events read endpoint is
							exposed.
						</div>
					</section>
				</div>
			</div>
		</div>
	);
}
