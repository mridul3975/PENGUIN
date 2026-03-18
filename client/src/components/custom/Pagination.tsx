import type { Dispatch, SetStateAction } from "react";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export function PaginationControls(params: {
	page: number;
	limit: number;
	setPage: Dispatch<SetStateAction<number>>;
	setLimit: Dispatch<SetStateAction<number>>;
}) {
	const { page, limit, setPage, setLimit } = params;

	return (
		<div className="flex items-center gap-4">
			<Button onClick={() => setPage(page - 1)} disabled={page <= 1}>
				Previous
			</Button>
			<span>{page}</span>
			<Button onClick={() => setPage(page + 1)}>Next</Button>
			<Select
				value={limit.toString()}
				onValueChange={(value) => setLimit(Number.parseInt(value, 10))}
			>
				<SelectTrigger className="ml-4 w-35">
					<SelectValue placeholder="Select limit" />
				</SelectTrigger>
				<SelectContent position="popper">
					<SelectItem value="5">5 per page</SelectItem>
					<SelectItem value="10">10 per page</SelectItem>
					<SelectItem value="20">20 per page</SelectItem>
				</SelectContent>
			</Select>
		</div>
	);
}
