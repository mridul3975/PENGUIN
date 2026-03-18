import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export function AboutCard() {
	return (
		<Card>
			<CardHeader>
				<CardTitle>About PENGUIN</CardTitle>
				<CardDescription>
					This is the about page of the PENGUIN project.
				</CardDescription>
			</CardHeader>
			<CardContent>Mai toh pagal hu</CardContent>
			<CardFooter>Sabka baap ek, mai.</CardFooter>
		</Card>
	);
}
