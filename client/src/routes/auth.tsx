import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { fetchMe } from "@/hooks/api/use-auth";
import AuthComponent from "@/routes/-comp/AuthComponent";

export const Route = createFileRoute("/auth")({
    beforeLoad: async () => {
        try {
            await fetchMe();
            throw redirect({ to: "/test" });
        } catch {
            return;
        }
    },
    component: AuthRoute,
});

function AuthRoute() {
    const navigate = useNavigate({ from: "/auth" });

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-6">
            <div className="flex flex-col items-center gap-3 text-center text-muted-foreground">
                <p>Please login or signup to view events.</p>
                <AuthComponent
                    onAuthSuccess={() => {
                        void navigate({ to: "/test" });
                    }}
                />
            </div>
        </div>
    );
}
