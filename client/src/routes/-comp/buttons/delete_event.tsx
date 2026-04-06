import { Button } from "@/components/ui/button";
import { useDeleteEvent } from "@/hooks/api/use-event";

export function DeleteEventComponent({ eventId }: { eventId: number }) {
	const { execute, isLoading } = useDeleteEvent();
	return (
		<Button
			variant="destructive"
			onClick={async () => {
				try {
					await execute(eventId);
				} catch (error) {
					console.error("Error deleting event:", error);
				}
			}}
			disabled={isLoading}
		>
			Delete Event
		</Button>
	);
}
