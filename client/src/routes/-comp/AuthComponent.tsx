import { useState } from "react";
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
		<form onSubmit={handleSubmit} className="mx-auto w-full max-w-107.5 px-4">
			<div className="auth-card">
				{/* Header */}
				<div className="text-center">
					<h2 className="text-[32px] font-semibold tracking-tight text-foreground">
						{isSignup ? "Create account" : "Welcome back"}
					</h2>
					<p className="mt-3 text-sm text-muted-foreground">
						{isSignup
							? "Join our premium SaaS platform today."
							: "Use your email and password to log in."}
					</p>
				</div>

				{/* Mode switch */}
				<div className="auth-segment">
					<span
						aria-hidden="true"
						className={`auth-segment-slider ${
							isSignup ? "translate-x-0" : "translate-x-full"
						}`}
					/>
					<button
						type="button"
						onClick={() => setMode("signup")}
						disabled={isBusy}
						className={`relative z-10 rounded-full py-2 text-sm font-semibold transition-colors duration-300 ${
							isSignup
								? "text-primary-foreground"
								: "text-muted-foreground hover:text-foreground"
						}`}
					>
						Sign up
					</button>

					<button
						type="button"
						onClick={() => setMode("login")}
						disabled={isBusy}
						className={`relative z-10 rounded-full py-2 text-sm font-semibold transition-colors duration-300 ${
							!isSignup
								? "text-primary-foreground"
								: "text-muted-foreground hover:text-foreground"
						}`}
					>
						Login
					</button>
				</div>

				{/* Form fields */}
				<div className="mt-6 space-y-4">
					<div
						className={`grid transition-all duration-300 ease-out ${
							isSignup
								? "grid-rows-[1fr] opacity-100"
								: "grid-rows-[0fr] opacity-0"
						}`}
					>
						<div className="overflow-hidden">
							<div
								className={`space-y-2 pb-4 transition-all duration-300 ease-out ${
									isSignup ? "translate-y-0" : "-translate-y-1"
								}`}
							>
								<label
									htmlFor="username"
									className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
								>
									Username
								</label>
								<input
									type="text"
									id="username"
									value={name}
									onChange={(e) => setName(e.target.value)}
									placeholder="johndoe"
									disabled={isBusy || !isSignup}
									className="auth-input"
								/>
							</div>
						</div>
					</div>

					<div className="space-y-2">
						<label
							htmlFor="email"
							className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
						>
							Email address
						</label>
						<input
							type="email"
							id="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="hello@ethereal.ai"
							disabled={isBusy}
							className="auth-input"
						/>
					</div>

					<div className="space-y-2">
						<label
							htmlFor="password"
							className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
						>
							Password
						</label>
						<input
							type="password"
							id="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="••••••••••••"
							disabled={isBusy}
							minLength={6}
							className="auth-input"
						/>
					</div>

					<p className="pt-1 text-sm text-muted-foreground">
						{isSignup
							? "Create an account with your name, email, and password."
							: "Log in with the email and password you used to sign up."}
					</p>

					{/* Continue button */}
					<button
						type="submit"
						disabled={isBusy}
						className="mt-1 flex h-12 w-full items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground transition duration-200 hover:scale-[1.02] hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
					>
						{isBusy
							? isSignup
								? "Signing up..."
								: "Logging in..."
							: "Continue"}
					</button>
				</div>
			</div>
		</form>
	);
}
