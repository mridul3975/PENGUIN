import { AnimatePresence, motion } from "framer-motion";
import { Loader } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/api/use-auth";

type AuthComponentProps = {
	onAuthSuccess?: (email: string) => void;
};

export default function AuthComponent({ onAuthSuccess }: AuthComponentProps) {
	// --- ORIGINAL LOGIC ---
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

	// --- 3D ANIMATION STATES & HANDLERS ---
	const [spin, setSpin] = useState(0);
	const [tilt, setTilt] = useState({ x: 0, y: 0 });

	const handleModeSwitch = (newMode: "signup" | "login") => {
		if (mode === newMode) return;
		setMode(newMode);
		// Triggers the 360-degree turn: Spins left for signup, right for login
		setSpin((prev) => prev + (newMode === "signup" ? -360 : 360));
	};

	const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
		const card = e.currentTarget;
		const box = card.getBoundingClientRect();
		const x = e.clientX - box.left;
		const y = e.clientY - box.top;
		const centerX = box.width / 2;
		const centerY = box.height / 2;

		// Gentle 3D tilt effect mapped to mouse position
		const rotateX = ((y - centerY) / centerY) * -5;
		const rotateY = ((x - centerX) / centerX) * 5;

		setTilt({ x: rotateX, y: rotateY });
	};

	const handleMouseLeave = () => {
		setTilt({ x: 0, y: 0 });
	};

	return (
		// Outer container establishes the 3D perspective
		<div
			style={{ perspective: "1200px" }}
			className="w-full max-w-md mx-auto p-4"
		>
			{/* Wrapper that handles the 360-degree spin on mode change */}
			<motion.div
				animate={{ rotateY: spin }}
				transition={{ type: "spring", bounce: 0.3, duration: 0.8 }}
				style={{ transformStyle: "preserve-3d" }}
			>
				{/* Wrapper that handles the mouse tracking 3D tilt */}
				<motion.div
					onMouseMove={handleMouseMove}
					onMouseLeave={handleMouseLeave}
					animate={{ rotateX: tilt.x, rotateY: tilt.y }}
					transition={{ type: "spring", stiffness: 300, damping: 30 }}
					style={{ transformStyle: "preserve-3d" }}
				>
					<Card className="relative shadow-2xl border-border/50 bg-background/80 backdrop-blur-xl overflow-hidden">
						{/* Ambient decorative glowing orbs for 2.5D depth */}
						<div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
						<div className="absolute -bottom-24 -left-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

						{/* Content layer pushed forward in 3D space */}
						<div
							style={{ transform: "translateZ(40px)" }}
							className="relative z-10"
						>
							<CardHeader>
								<CardTitle className="text-2xl font-bold tracking-tight">
									{isSignup ? "Create account" : "Welcome back"}
								</CardTitle>
								<CardDescription>
									Use any email address, including Gmail, to sign up or log in.
								</CardDescription>
							</CardHeader>

							<CardContent>
								{/* Upgraded Mode Toggle Group */}
								<div className="mb-6 flex gap-2 p-1 bg-muted/40 rounded-lg">
									<Button
										type="button"
										variant={isSignup ? "default" : "ghost"}
										className="w-full transition-all duration-300"
										onClick={() => handleModeSwitch("signup")}
									>
										Sign up
									</Button>
									<Button
										type="button"
										variant={!isSignup ? "default" : "ghost"}
										className="w-full transition-all duration-300"
										onClick={() => handleModeSwitch("login")}
									>
										Login
									</Button>
								</div>

								{/* Replaced gap-4 with pb-4 on children for flawless Framer height collapse */}
								<form
									className="flex min-w-[20rem] flex-col"
									onSubmit={handleSubmit}
								>
									<AnimatePresence mode="popLayout" initial={false}>
										{isSignup && (
											<motion.div
												initial={{ opacity: 0, height: 0, scale: 0.95 }}
												animate={{ opacity: 1, height: "auto", scale: 1 }}
												exit={{ opacity: 0, height: 0, scale: 0.95 }}
												transition={{ duration: 0.3, ease: "easeInOut" }}
												className="overflow-hidden"
											>
												<div className="pb-4">
													<div className="transition-transform duration-300 focus-within:scale-[1.02] focus-within:shadow-sm rounded-md">
														<Input
															name="name"
															placeholder="Full name"
															value={name}
															onChange={(event) => setName(event.target.value)}
															required
															className="bg-background/50 backdrop-blur-sm"
														/>
													</div>
												</div>
											</motion.div>
										)}
									</AnimatePresence>

									<div className="pb-4 transition-transform duration-300 focus-within:scale-[1.02] focus-within:shadow-sm rounded-md">
										<Input
											name="email"
											type="email"
											placeholder="Email or Gmail address"
											value={email}
											onChange={(event) => setEmail(event.target.value)}
											required
											className="bg-background/50 backdrop-blur-sm"
										/>
									</div>

									<div className="pb-4 transition-transform duration-300 focus-within:scale-[1.02] focus-within:shadow-sm rounded-md">
										<Input
											name="password"
											type="password"
											placeholder="Password"
											value={password}
											onChange={(event) => setPassword(event.target.value)}
											required
											minLength={6}
											className="bg-background/50 backdrop-blur-sm"
										/>
									</div>

									<p className="pb-4 text-sm text-muted-foreground">
										{isSignup
											? "You can register with any valid email, including Gmail."
											: "Enter the same email and password you used when signing up."}
									</p>

									<Button
										type="submit"
										disabled={isBusy}
										className="w-full relative overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-primary/20"
									>
										{isBusy && <Loader className="mr-2 h-4 w-4 animate-spin" />}
										{isBusy
											? isSignup
												? "Signing up..."
												: "Logging in..."
											: isSignup
												? "Sign up"
												: "Login"}
									</Button>
								</form>
							</CardContent>
						</div>
					</Card>
				</motion.div>
			</motion.div>
		</div>
	);
}
