import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function GoToDashboardButton() {
	const navigate = useNavigate();

	return (
		<Button
			onClick={() => navigate({ to: "/dashboard" })}
			variant="outline"
			className="rounded-full px-4 py-2"
		>
			Go to Dashboard
		</Button>
	);
}
