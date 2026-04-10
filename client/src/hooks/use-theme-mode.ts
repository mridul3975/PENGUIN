import { useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "penguin-theme";
const THEME_EVENT = "penguin-theme-change";

function getStoredTheme(): ThemeMode {
    if (typeof window === "undefined") {
        return "light";
    }

    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
        ? "dark"
        : "light";
}

export function useThemeMode() {
    const [theme, setTheme] = useState<ThemeMode>(getStoredTheme);

    useEffect(() => {
        const onThemeEvent = (event: Event) => {
            const nextTheme = (event as CustomEvent<ThemeMode>).detail;
            if (nextTheme === "dark" || nextTheme === "light") {
                setTheme((current) => (current === nextTheme ? current : nextTheme));
            }
        };

        const onStorageChange = (event: StorageEvent) => {
            if (event.key !== THEME_STORAGE_KEY) {
                return;
            }

            const nextTheme = event.newValue === "dark" ? "dark" : "light";
            setTheme((current) => (current === nextTheme ? current : nextTheme));
        };

        window.addEventListener(THEME_EVENT, onThemeEvent as EventListener);
        window.addEventListener("storage", onStorageChange);

        return () => {
            window.removeEventListener(THEME_EVENT, onThemeEvent as EventListener);
            window.removeEventListener("storage", onStorageChange);
        };
    }, []);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
        window.dispatchEvent(new CustomEvent<ThemeMode>(THEME_EVENT, { detail: theme }));
    }, [theme]);

    return {
        theme,
        isDark: theme === "dark",
        toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
        setTheme,
    };
}