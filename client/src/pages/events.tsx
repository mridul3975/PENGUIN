"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GetAllEvent } from "./components/GetAllEvents";
import { GetEventByGenre } from "./components/GetEventByGenre";
import { GetEventById } from "./components/GetEventById";
import { GetEventByName } from "./components/GetEventByName";

export default function EventsPage() {
	const [activeFilter, setActiveFilter] = useState("all");

	return (
		<div className="flex flex-col min-h-screen p-8 gap-8">
			<header className="flex flex-col gap-4 border-b pb-6">
				<h1 className="text-2xl font-bold">Event Management</h1>

				{/* Filter Menu */}
				<Tabs
					defaultValue="all"
					onValueChange={setActiveFilter}
					className="w-100"
				>
					<TabsList>
						<TabsTrigger value="all">All Events</TabsTrigger>
						<TabsTrigger value="genre">By Genre</TabsTrigger>
						<TabsTrigger value="id">By ID</TabsTrigger>
						<TabsTrigger value="name">By Name</TabsTrigger>
					</TabsList>

					<div className="mt-4">
						<TabsContent value="all">
							<p className="text-sm text-muted-foreground"></p>
						</TabsContent>
						<TabsContent value="genre">
							<GetEventByGenre />
						</TabsContent>
						<TabsContent value="id">
							<GetEventById />
						</TabsContent>
						<TabsContent value="name">
							<GetEventByName />
						</TabsContent>
					</div>
				</Tabs>
			</header>

			<main className="flex-1">
				{activeFilter === "all" && <GetAllEvent />}
			</main>
		</div>
	);
}
