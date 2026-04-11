import { Search } from "lucide-react";

type SearchMode = "name" | "genre";

type SearchBarProps = {
    mode: SearchMode;
    query: string;
    onModeChange: (mode: SearchMode) => void;
    onQueryChange: (query: string) => void;
};

export function SearchBar({ mode, query, onModeChange, onQueryChange }: SearchBarProps) {
    return (
        <div className="space-y-4">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/6 p-1">
                <button
                    type="button"
                    onClick={() => onModeChange("name")}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition ${mode === "name"
                        ? "bg-white text-[#111111]"
                        : "text-white/75 hover:text-white"
                        }`}
                >
                    By Name
                </button>
                <button
                    type="button"
                    onClick={() => onModeChange("genre")}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition ${mode === "genre"
                        ? "bg-white text-[#111111]"
                        : "text-white/75 hover:text-white"
                        }`}
                >
                    By Genre
                </button>
            </div>

            <div className="mx-auto flex w-full max-w-4xl items-center gap-3 rounded-full border border-white/10 bg-white/8 px-4 py-3 text-left">
                <Search className="h-4 w-4 shrink-0 text-white/75" />
                <input
                    type="text"
                    value={query}
                    onChange={(event) => onQueryChange(event.target.value)}
                    placeholder={mode === "name" ? "Search by event name..." : "Search by event genre..."}
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/65"
                />
            </div>
        </div>
    );
}