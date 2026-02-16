import { Component, type ReactNode } from "react";

type ErrorBoundaryProps = {
	children: ReactNode;
};

type ErrorBoundaryState = {
	hasError: boolean;
	message?: string;
};

export default class ErrorBoundary extends Component<
	ErrorBoundaryProps,
	ErrorBoundaryState
> {
	state: ErrorBoundaryState = { hasError: false };

	static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
		const message = error instanceof Error ? error.message : "Unknown error";
		return { hasError: true, message };
	}

	render() {
		if (this.state.hasError) {
			return (
				<div
					role="alert"
					className="flex flex-col items-center justify-center gap-4 p-4 bg-zinc-900 min-h-screen"
				>
					<p className="text-red-500 text-2xl">{this.state.message}</p>
				</div>
			);
		}

		return this.props.children;
	}
}
