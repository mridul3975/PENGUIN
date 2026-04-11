import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/api/use-auth";
import AuthComponent from "../routes/-comp/AuthComponent";
import EventsComponent from "../routes/-comp/EventsComponent";

export default function Home() {
	const { logout } = useAuth();
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [email, setEmail] = useState<string>("");
	const [authVersion, setAuthVersion] = useState(0);

	async function handleLogout() {
		try {
			await logout.execute();
			setIsAuthenticated(false);
			setEmail("");
			setAuthVersion((prev) => prev + 1);
		} catch {
			return;
		}
	}

	return (
		<div className="relative min-h-screen">
			<div
				className={`flex min-h-screen flex-col items-center p-8 gap-8 transition-all ${
					!isAuthenticated ? "pointer-events-none blur-sm" : ""
				}`}
			>
				{isAuthenticated ? (
					<>
						<div className="text-center text-muted-foreground flex flex-col items-center gap-3">
							<p>Logged in as {email}.</p>
							<Button
								onClick={() => void handleLogout()}
								disabled={logout.isLoading}
							>
								{logout.isLoading ? "Logging out..." : "Logout"}
							</Button>
						</div>
						<EventsComponent key={authVersion} activeFilter={""} />
					</>
				) : (
					<div className="flex min-h-screen w-full items-center justify-center text-center text-muted-foreground">
						Session ended. Protected event data is hidden.
					</div>
				)}
			</div>

			{!isAuthenticated && (
				<div className="absolute inset-0 z-10 flex items-center justify-center bg-background/70 backdrop-blur-sm p-6">
					<div className="text-center text-muted-foreground flex flex-col items-center gap-3">
						<p>Please login or signup to view events.</p>
						<AuthComponent
							onAuthSuccess={(confirmedEmail) => {
								setEmail(confirmedEmail);
								setIsAuthenticated(true);
								setAuthVersion((prev) => prev + 1);
							}}
						/>
					</div>
				</div>
			)}
		</div>
	);
}
