import type { Dispatch, SetStateAction } from "react";
import { Button } from "@/components/ui/button";

export function PaginationControls(params: {
	page: number;
	limit: number;
	setPage: Dispatch<SetStateAction<number>>;
	setLimit: Dispatch<SetStateAction<number>>;
}) {
	const { page, setPage } = params;

	return (
		<div className="flex items-center gap-4">
			<Button onClick={() => setPage(page - 1)} disabled={page <= 1}>
				Previous
			</Button>
			<span>{page}</span>
			<Button onClick={() => setPage(page + 1)}>Next</Button>
		</div>
	);
}
