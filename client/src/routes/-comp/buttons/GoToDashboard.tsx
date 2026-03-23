import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function GoToDashboardButton() {
    const navigate = useNavigate();

    return (
        <Button
            onClick={() => navigate({ to: "/dashboard" })}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
            Go to Dashboard
        </Button>
    );
}