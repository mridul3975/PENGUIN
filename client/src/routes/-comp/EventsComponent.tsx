"use client";

import { GetAllEvent } from "./GetAllEvents";
import { GetEventByGenre } from "./GetEventByGenre";
import { GetEventById } from "./GetEventById";
import { GetEventByName } from "./GetEventByName";

interface EventsComponentProps {
	activeFilter: string;
}

export default function EventsComponent({ activeFilter }: EventsComponentProps) {
	return (
		<>
			{activeFilter === "all" && <GetAllEvent />}
			{activeFilter === "genre" && <GetEventByGenre />}
			{activeFilter === "id" && <GetEventById />}
			{activeFilter === "name" && <GetEventByName />}
		</>
	);
}
