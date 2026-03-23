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
            value: revenueLabel,
            icon: <CircleDollarSign className="text-yellow-500" />,
        },
    ];

    if (!data) {
        return (
            <div className="text-muted-foreground">Unable to load stats.</div>
        );
    }

    return (
        //A card that returns the stats in a horizontal layout with icons
        <div className="grid w-full gap-4 md:grid-cols-3">
            {stats.map((stat) => (
                <Card key={stat.title} className="border">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-sm font-medium">
                            {stat.icon}
                            {stat.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-semibold">{stat.value}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
