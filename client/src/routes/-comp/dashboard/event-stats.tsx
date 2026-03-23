import { apiClient } from "@/lib/api-client";

export type EventStats = {
	totalEvents: number;
	totalTickets: number;
	totalRevenue: number;
};

export async function fetchEventStats(): Promise<EventStats> {
	const res = await apiClient("/event/stats", {
		method: "GET",
	});
	const parsed = await res.json();
	if (!res.ok || parsed.status !== "success") {
		throw new Error("Failed to fetch event stats");
	}
	return parsed.data as EventStats;
}
