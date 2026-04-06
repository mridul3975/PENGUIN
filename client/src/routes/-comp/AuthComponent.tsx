import { useState } from "react";
import { Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
	const [mode, setMode] = useState<"signup" | "login">("signup");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const isSignup = mode === "signup";
	const isBusy = isSignup ? signup.isLoading : login.isLoading;

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();

		try {
			if (isSignup) {
				await signup.execute({
					name,
					email,
					password,
				});
			} else {
				await login.execute({ email, password });
			}

			onAuthSuccess?.(email);
		} catch {
			return;
		}
	}

	return (
		<Card>
			<CardHeader>
				<CardTitle>{isSignup ? "Create account" : "Welcome back"}</CardTitle>
				<CardDescription>
					Use any email address, including Gmail, to sign up or log in.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div className="mb-4 flex gap-2">
					<Button
						type="button"
						variant={isSignup ? "default" : "outline"}
						onClick={() => setMode("signup")}
					>
						Sign up
					</Button>
					<Button
						type="button"
						variant={isSignup ? "outline" : "default"}
						onClick={() => setMode("login")}
					>
						Login
					</Button>
				</div>

				<form className="flex min-w-xs flex-col gap-4" onSubmit={handleSubmit}>
					{isSignup && (
						<Input
							name="name"
							placeholder="Full name"
							value={name}
							onChange={(event) => setName(event.target.value)}
							required
						/>
					)}
					<Input
						name="email"
						type="email"
						placeholder="Email or Gmail address"
						value={email}
						onChange={(event) => setEmail(event.target.value)}
						required
					/>
					<Input
						name="password"
						type="password"
						placeholder="Password"
						value={password}
						onChange={(event) => setPassword(event.target.value)}
						required
						minLength={6}
					/>
					<p className="text-sm text-muted-foreground">
						{isSignup
							? "You can register with any valid email, including Gmail."
							: "Enter the same email and password you used when signing up."}
					</p>
					<Button type="submit" disabled={isBusy}>
						{isBusy && <Loader className="animate-spin" />}
						{isBusy ? (isSignup ? "Signing up" : "Logging in") : isSignup ? "Sign up" : "Login"}
					</Button>
				</form>
			</CardContent>
		</Card>
	);
}
