import { MoonStar, SunMedium } from "lucide-react";
import { useThemeMode } from "@/hooks/use-theme-mode";

type ThemeToggleProps = {
    className?: string;
    showLabel?: boolean;
};

export function ThemeToggle({ className = "", showLabel = false }: ThemeToggleProps) {
    const { isDark, toggleTheme } = useThemeMode();

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className={`inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition hover:bg-secondary ${className}`}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
            {isDark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
            {showLabel && <span>{isDark ? "Light" : "Dark"}</span>}
        </button>
    );
}