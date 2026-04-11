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
			icon: <Calendar className="h-4 w-4 text-foreground" />,
		},
		{
			title: "Your Tickets Sold",
			value: data?.totalTickets ?? 0,
			icon: <Ticket className="h-4 w-4 text-foreground" />,
		},
		{
			title: "Your Revenue",
			value: revenueLabel,
			icon: <CircleDollarSign className="h-4 w-4 text-foreground" />,
		},
	];

	if (!data) {
		return (
			<div className="rounded-3xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
				Unable to load stats.
			</div>
		);
	}

	return (
		<div className="grid w-full gap-4 md:grid-cols-3">
			{stats.map((stat) => (
				<Card
					key={stat.title}
					className="rounded-4xl border border-border bg-card shadow-none"
				>
					<CardHeader className="pb-3">
						<CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
							<span className="rounded-[10px] border border-border bg-secondary p-2">
								{stat.icon}
							</span>
							{stat.title}
						</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-semibold tracking-tight text-foreground">
							{stat.value}
						</p>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
