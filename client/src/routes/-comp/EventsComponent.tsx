"use client";

import { GetAllEvent } from "./GetAllEvents";
import { GetEventByGenre } from "./GetEventByGenre";
import { GetEventById } from "./GetEventById";
import { GetEventByName } from "./GetEventByName";

interface EventsComponentProps {
	activeFilter: string;
	searchQuery?: string;
}

export default function EventsComponent({
	activeFilter,
	searchQuery,
}: EventsComponentProps) {
	return (
		<>
			{activeFilter === "all" && <GetAllEvent />}
			{activeFilter === "genre" && (
				<GetEventByGenre searchQuery={searchQuery} hideInput />
			)}
			{activeFilter === "id" && <GetEventById />}
			{activeFilter === "name" && (
				<GetEventByName searchQuery={searchQuery} hideInput />
			)}
		</>
	);
}
