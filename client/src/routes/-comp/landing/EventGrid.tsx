import type { EventSuccessData } from "@/hooks/api/use-event";
import { useThemeMode } from "@/hooks/use-theme-mode";
import { EventCard } from "./EventCard";
import imageOne from "../img/1.jpg";
import imageTwo from "../img/2.jpg";
import imageThree from "../img/3.jpg";
import whiteImageOne from "../img/w1.jpg";
import whiteImageTwo from "../img/w2.jpg";
import whiteImageThree from "../img/w3.jpg";

const DARK_IMAGE_URLS = [imageOne, imageTwo, imageThree];
const LIGHT_IMAGE_URLS = [whiteImageOne, whiteImageTwo, whiteImageThree];

function formatLandingDate(index: number) {
    const date = new Date(2026, 3, 11 + index * 2);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

function getLandingLocation(event: EventSuccessData, index: number) {
    const locations = ["Focus Hall", "City Atrium", "Open Grounds", "Grand Pavilion"];
    return `${locations[index % locations.length]} · ${event.genre}`;
}

type EventGridProps = {
    events: EventSuccessData[];
};

export function EventGrid({ events }: EventGridProps) {
    const { isDark } = useThemeMode();
    const imageUrls = isDark ? DARK_IMAGE_URLS : LIGHT_IMAGE_URLS;

    return (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {events.map((event, index) => (
                <EventCard
                    key={event.eventid}
                    event={event}
                    imageSrc={imageUrls[index % imageUrls.length]}
                    date={formatLandingDate(index)}
                    location={getLandingLocation(event, index)}
                />
            ))}
        </div>
    );
}