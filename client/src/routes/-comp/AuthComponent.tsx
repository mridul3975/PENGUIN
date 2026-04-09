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
		<form onSubmit={handleSubmit} className="mx-auto w-full max-w-[390px] px-4">
			<div className="rounded-[28px] border border-white/10 bg-[#181818] px-6 py-8 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
				{/* Header */}
				<div className="text-center">
					<h2 className="text-[32px] font-semibold tracking-tight text-white">
						{isSignup ? "Create account" : "Welcome back"}
					</h2>
					<p className="mt-3 text-sm text-white/55">
						{isSignup
							? "Join our premium SaaS platform today."
							: "Use your email and password to log in."}
					</p>
				</div>

				{/* Mode switch */}
				<div className="relative mt-7 grid grid-cols-2 rounded-[14px] border border-white/10 bg-[#141414] p-1">
					<span
						aria-hidden="true"
						className={`pointer-events-none absolute bottom-1 top-1 w-[calc(50%-0.25rem)] rounded-[10px] bg-gray-600 transition-transform duration-300 ease-out ${
							isSignup ? "translate-x-0" : "translate-x-full"
						}`}
					/>
					<button
						type="button"
						onClick={() => setMode("signup")}
						disabled={isBusy}
						className={`relative z-10 rounded-[10px] py-2 text-sm font-semibold transition-colors duration-300 ${
							isSignup ? "text-white" : "text-white/55 hover:text-white"
						}`}
					>
						Sign up
					</button>

					<button
						type="button"
						onClick={() => setMode("login")}
						disabled={isBusy}
						className={`relative z-10 rounded-[10px] py-2 text-sm font-semibold transition-colors duration-300 ${
							!isSignup ? "text-white" : "text-white/55 hover:text-white"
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
								<label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
									Username
								</label>
								<input
									type="text"
									value={name}
									onChange={(e) => setName(e.target.value)}
									placeholder="johndoe"
									disabled={isBusy || !isSignup}
									className="h-12 w-full rounded-[14px] border border-white/10 bg-[#141414] px-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-gray-500/70 focus:ring-2 focus:ring-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60"
								/>
							</div>
						</div>
					</div>

					<div className="space-y-2">
						<label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
							Email address
						</label>
						<input
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="hello@ethereal.ai"
							disabled={isBusy}
							className="h-12 w-full rounded-[14px] border border-white/10 bg-[#141414] px-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-gray-600/70 focus:ring-2 focus:ring-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60"
						/>
					</div>

					<div className="space-y-2">
						<label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
							Password
						</label>
						<input
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="••••••••••••"
							disabled={isBusy}
							minLength={6}
							className="h-12 w-full rounded-[14px] border border-white/10 bg-[#141414] px-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-gray-600/70 focus:ring-2 focus:ring-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60"
						/>
					</div>

					<p className="pt-1 text-sm text-white/50">
						{isSignup
							? "Create an account with your name, email, and password."
							: "Log in with the email and password you used to sign up."}
					</p>

					{/* Continue button */}
					<button
						type="submit"
						disabled={isBusy}
						className="mt-1 flex h-12 w-full items-center justify-center rounded-[14px] bg-gray-600 text-sm font-semibold text-white transition hover:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-70"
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
