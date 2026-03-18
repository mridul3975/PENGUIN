import { Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/hooks/api/use-auth";

type AuthComponentProps = {
	onAuthSuccess?: (email: string) => void;
};

export default function AuthComponent({ onAuthSuccess }: AuthComponentProps) {
	const { login, signup } = useAuth();

	return (
		<Card>
			<CardHeader>
				<CardTitle>Auth Test</CardTitle>
				<CardDescription>Testing login & Signup</CardDescription>
			</CardHeader>
			<CardContent className="flex flex-col gap-4 min-w-xs">
				<Button
					onClick={() => {
						const signupInput = {
							name: "test1",
							email: "test11@gmail.com",
							password: "123456",
							age: 24,
						};

						void (async () => {
							try {
								await signup.execute(signupInput);
								onAuthSuccess?.(signupInput.email);
							} catch {
								return;
							}
						})();
					}}
					disabled={signup.isLoading}
				>
					{signup.isLoading && <Loader className="animate-spin" />}
					{signup.isLoading ? "Signing up" : "Sign up"}
				</Button>
				<Button
					onClick={() => {
						const loginInput = {
							email: "test11@gmail.com",
							password: "123456",
						};

						void (async () => {
							try {
								await login.execute(loginInput);
								onAuthSuccess?.(loginInput.email);
							} catch {
								return;
							}
						})();
					}}
				>
					Login
				</Button>
			</CardContent>
		</Card>
	);
}
