import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import * as React from "react";
import { useThemeMode } from "@/hooks/use-theme-mode";

export const Route = createRootRoute({
	component: RootComponent,
});

function RootComponent() {
	function ThemeSync() {
		useThemeMode();
		return null;
	}

	return (
		<React.Fragment>
			<ThemeSync />
			<Outlet />
			<TanStackRouterDevtools />
		</React.Fragment>
	);
}
