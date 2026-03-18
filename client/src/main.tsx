import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { Toaster } from "sonner";
import ErrorBoundary from "./components/custom/ErrorBoundary.tsx";
import { routeTree } from "./routeTree.gen";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}

const root = document.getElementById("root");
if (!root) throw new Error("Root element not found");

createRoot(root).render(
	<StrictMode>
		<ErrorBoundary>
			<RouterProvider router={router} />
			<Toaster position="top-center" theme="dark" richColors />
		</ErrorBoundary>
	</StrictMode>,
);
