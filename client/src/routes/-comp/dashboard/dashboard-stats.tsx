import { Calendar, CircleDollarSign, Ticket } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DashboardStats({
	data,
}: {
	data:
		| {
				totalEvents: number;
				totalTickets: number;
				totalRevenue: number;
		  }
		| undefined;
}) {
	const revenue = data?.totalRevenue;
	const revenueLabel =
		typeof revenue === "number" ? `$${revenue.toFixed(2)}` : "$0.00";

	const stats = [
		{
			title: "Your Events",
			value: data?.totalEvents ?? 0,
			icon: <Calendar className="h-4 w-4 text-sky-300" />,
		},
		{
			title: "Your Tickets Sold",
			value: data?.totalTickets ?? 0,
			icon: <Ticket className="h-4 w-4 text-emerald-300" />,
		},
		{
			title: "Your Revenue",
			value: revenueLabel,
			icon: <CircleDollarSign className="h-4 w-4 text-amber-300" />,
		},
	];

	if (!data) {
		return (
			<div className="rounded-3xl border border-white/10 bg-[#181818] px-4 py-3 text-sm text-white/55">
				Unable to load stats.
			</div>
		);
	}

	return (
		<div className="grid w-full gap-4 md:grid-cols-3">
			{stats.map((stat) => (
				<Card
					key={stat.title}
					className="rounded-4xl border border-white/10 bg-[#181818] shadow-none"
				>
					<CardHeader className="pb-3">
						<CardTitle className="flex items-center gap-2 text-sm font-medium text-white/70">
							<span className="rounded-[10px] border border-white/10 bg-white/5 p-2">
								{stat.icon}
							</span>
							{stat.title}
						</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-semibold tracking-tight text-white">
							{stat.value}
						</p>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
