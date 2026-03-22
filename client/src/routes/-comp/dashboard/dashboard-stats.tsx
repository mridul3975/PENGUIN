import { Calendar, CheckCircle2, CircleDollarSign, Ticket } from "lucide-react";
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
	const stats = [
		{
			title: "Total Events",
			value: data?.totalEvents ?? 0,
			icon: <Calendar className="text-blue-500" />,
		},
		{
			title: "Total Tickets Sold",
			value: data?.totalTickets ?? 0,
			icon: <Ticket className="text-green-500" />,
		},
		{
			title: "Total Revenue",
			value: `$${data?.totalRevenue.toFixed(2) ?? "0.00"}`,
			icon: <CircleDollarSign className="text-yellow-500" />,
		},
	];

	return (
		<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
			{stats.map((stat) => (
				<Card key={stat.title}>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
						{stat.icon}
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{stat.value}</div>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
