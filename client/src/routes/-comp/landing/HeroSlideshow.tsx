import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import imageOne from "../img/1.jpg";
import imageTwo from "../img/2.jpg";
import imageThree from "../img/3.jpg";
import whiteImageOne from "../img/w1.jpg";
import whiteImageTwo from "../img/w2.jpg";
import whiteImageThree from "../img/w3.jpg";
import { useThemeMode } from "@/hooks/use-theme-mode";

type Slide = {
    src: string;
    alt: string;
    caption: string;
};

const darkSlides: Slide[] = [
    { src: imageOne, alt: "Featured event focus", caption: "Focus" },
    { src: imageTwo, alt: "Featured event energy", caption: "Energy" },
    { src: imageThree, alt: "Featured event atmosphere", caption: "Atmosphere" },
];

const lightSlides: Slide[] = [
    { src: whiteImageOne, alt: "Featured event focus light", caption: "Focus Light" },
    { src: whiteImageTwo, alt: "Featured event energy light", caption: "Energy Light" },
    { src: whiteImageThree, alt: "Featured event atmosphere light", caption: "Atmosphere Light" },
];

type HeroSlideshowProps = {
    children: ReactNode;
};

export function HeroSlideshow({ children }: HeroSlideshowProps) {
    const { isDark } = useThemeMode();
    const slides = isDark ? darkSlides : lightSlides;
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveIndex((current) => (current + 1) % slides.length);
        }, 4000);

        return () => window.clearInterval(timer);
    }, []);

    function goToSlide(index: number) {
        setActiveIndex((index + slides.length) % slides.length);
    }

    return (
        <section className="relative w-full overflow-hidden rounded-[36px] border border-border bg-card shadow-[0_24px_64px_rgba(0,0,0,0.16)]">
            <div className="relative h-[78vh] min-h-140 w-full">
                {slides.map((slide, index) => {
                    const isActive = index === activeIndex;
                    return (
                        <div
                            key={slide.caption}
                            className={`absolute inset-0 transition-all duration-700 ease-in-out ${isActive
                                ? "opacity-100 translate-x-0"
                                : index < activeIndex
                                    ? "opacity-0 -translate-x-8"
                                    : "opacity-0 translate-x-8"
                                }`}
                            aria-hidden={!isActive}
                        >
                            <img
                                src={slide.src}
                                alt={slide.alt}
                                className="h-full w-full object-cover"
                            />
                        </div>
                    );
                })}

                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.20),rgba(0,0,0,0.60))]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16),transparent_55%)]" />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4 sm:px-6">
                    <button
                        type="button"
                        onClick={() => goToSlide(activeIndex - 1)}
                        className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition hover:bg-black/35"
                        aria-label="Previous slide"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                        type="button"
                        onClick={() => goToSlide(activeIndex + 1)}
                        className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition hover:bg-black/35"
                        aria-label="Next slide"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>

                <div className="absolute inset-0 flex items-center justify-center px-4">
                    <div className="w-full max-w-4xl px-4 py-6 text-center text-white sm:px-8 sm:py-10">
                        {children}
                    </div>
                </div>

                <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.caption}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            className={`h-2.5 rounded-full transition-all duration-300 ${index === activeIndex ? "w-8 bg-white" : "w-2.5 bg-white/45 hover:bg-white/70"}`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}