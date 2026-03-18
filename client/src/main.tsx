import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import ErrorBoundary from "./components/custom/ErrorBoundary.tsx";
import "./index.css";
import { Toaster } from "sonner";
import Home from "./pages/index.tsx";

const root = document.getElementById("root");
if (!root) throw new Error("Root element not found");

createRoot(root).render(
	<StrictMode>
		<ErrorBoundary>
			<Home />
			<Toaster position="top-center" theme="dark" richColors />
		</ErrorBoundary>
	</StrictMode>,
);
