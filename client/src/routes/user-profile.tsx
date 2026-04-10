import {
	createFileRoute,
	redirect,
	useNavigate,
	useRouteContext,
} from "@tanstack/react-router";

import { HelpCircle, LogOut, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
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
			} catch (error) {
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
		<div className="app-page py-6">
			<div className="app-shell space-y-6">
				<div className="app-card matte-surface-soft p-6 sm:p-8">
					<div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
						<div className="flex items-start gap-4">
							<div className="grid h-14 w-14 place-items-center rounded-full border border-black/10 bg-white/60 text-[#111111]">
								<UserRound className="h-6 w-6" />
							</div>

							<div className="space-y-1">
								<h1 className="text-3xl font-semibold tracking-tight text-[#111111]">
									{routeContext.me.name}
								</h1>
								<p className="text-sm text-[#6f665f]">{routeContext.me.email}</p>
								<p className="text-xs uppercase tracking-wide text-[#8a8178]">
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

							<Button type="button" onClick={handleLogout} className="rounded-full">
								<LogOut className="h-4 w-4" />
								Log Out
							</Button>
						</div>
					</div>
				</div>

				<div className="grid gap-6 lg:grid-cols-2">
					<section className="app-card matte-surface p-5 sm:p-6">
						<h2 className="text-xl font-semibold text-[#111111]">Your Events</h2>
						<p className="mt-1 text-sm text-[#6f665f]">
							Events you created as a host.
						</p>

						<div className="mt-4 space-y-3">
							{isLoadingEvents && (
								<div className="rounded-2xl border border-black/10 bg-white/60 p-4 text-sm text-[#6f665f]">
									Loading your events...
								</div>
							)}

							{!isLoadingEvents && myEvents.length === 0 && (
								<div className="rounded-2xl border border-black/10 bg-white/60 p-4 text-sm text-[#6f665f]">
									No events found.
								</div>
							)}

							{!isLoadingEvents &&
								myEvents.map((event) => (
									<div
										key={event.eventid}
										className="rounded-2xl border border-black/10 bg-white/65 p-4"
									>
										<div className="flex items-start justify-between gap-4">
											<div>
												<p className="font-semibold text-[#111111]">{event.title}</p>
												<p className="mt-1 text-sm text-[#6f665f]">{event.genre}</p>
											</div>
											<div className="text-right">
												<p className="font-semibold text-[#111111]">₹{event.price}</p>
												<p className="text-xs text-[#8a8178]">
													{event.totaltickets} tickets
												</p>
											</div>
										</div>
									</div>
								))}
						</div>
					</section>
					<section className="app-card matte-surface p-5 sm:p-6">
						<h2 className="text-xl font-semibold text-[#111111]">Booked Events</h2>
						<p className="mt-1 text-sm text-[#6f665f]">
							Events you have booked.
						</p>

						<div className="mt-4 rounded-2xl border border-black/10 bg-white/60 p-4 text-sm text-[#6f665f]">
							Booked events list UI is ready.
							<br />
							Connect this section when a booked-events read endpoint is exposed.
						</div>
					</section>
				</div>
			</div>
		</div>
	);
}

