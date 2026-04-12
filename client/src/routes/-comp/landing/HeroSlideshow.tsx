import type { ReactNode, TouchEvent, WheelEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useThemeMode } from "@/hooks/use-theme-mode";
import landingBlackVideoTwo from "../img/landing b 2.mp4";
import landingBlackVideo from "../img/landing black.mp4";
import landingWhiteVideo from "../img/landing white.mp4";
import landingWhiteVideoTwo from "../img/lannding w 2.mp4";

type HeroSlideshowProps = {
	children: ReactNode;
};

export function HeroSlideshow({ children }: HeroSlideshowProps) {
	const { isDark } = useThemeMode();
	const videos = useMemo(
		() =>
			isDark
				? [landingBlackVideo, landingBlackVideoTwo]
				: [landingWhiteVideo, landingWhiteVideoTwo],
		[isDark],
	);
	const [activeIndex, setActiveIndex] = useState(0);
	const [ready, setReady] = useState(false);
	const touchStartX = useRef<number | null>(null);
	const lastWheelAt = useRef(0);
	const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

	useEffect(() => {
		const timer = window.setInterval(() => {
			setActiveIndex((current) => (current + 1) % videos.length);
		}, 4000);

		return () => window.clearInterval(timer);
	}, [videos.length]);

	useEffect(() => {
		const activeVideo = videoRefs.current[activeIndex];
		if (!activeVideo) {
			return;
		}

		for (const [index, video] of videoRefs.current.entries()) {
			if (!video) {
				continue;
			}

			if (index !== activeIndex) {
				video.pause();
				continue;
			}

			video.currentTime = 0;
			void video.play().catch(() => {
				return;
			});
		}
	}, [activeIndex]);

	function goNext() {
		setReady(false);
		setActiveIndex((current) => (current + 1) % videos.length);
	}

	function goPrev() {
		setReady(false);
		setActiveIndex((current) => (current - 1 + videos.length) % videos.length);
	}

	function handleWheel(event: WheelEvent<HTMLDivElement>) {
		const now = Date.now();
		if (now - lastWheelAt.current < 650) {
			return;
		}

		if (Math.abs(event.deltaY) < 14 && Math.abs(event.deltaX) < 14) {
			return;
		}

		event.preventDefault();
		lastWheelAt.current = now;
		const motion =
			Math.abs(event.deltaX) > Math.abs(event.deltaY)
				? event.deltaX
				: event.deltaY;

		if (motion > 0) {
			goNext();
			return;
		}

		goPrev();
	}

	function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
		touchStartX.current = event.touches[0]?.clientX ?? null;
	}

	function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
		if (touchStartX.current === null) {
			return;
		}

		const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
		const deltaX = endX - touchStartX.current;
		touchStartX.current = null;

		if (Math.abs(deltaX) < 40) {
			return;
		}

		if (deltaX < 0) {
			goNext();
			return;
		}

		goPrev();
	}

	function goToSlide(index: number) {
		setReady(false);
		setActiveIndex(index);
	}

	return (
		<section className="relative w-full overflow-hidden rounded-[36px] border border-border bg-card shadow-[0_24px_64px_rgba(0,0,0,0.16)]">
			<div
				className="relative h-[78vh] min-h-140 w-full bg-black"
				onWheel={handleWheel}
				onTouchStart={handleTouchStart}
				onTouchEnd={handleTouchEnd}
			>
				{videos.map((src, index) => {
					const offset = index - activeIndex;
					return (
						<video
							key={src}
							ref={(el) => {
								videoRefs.current[index] = el;
							}}
							className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out ${index === activeIndex ? "opacity-100" : "opacity-0"} ${
								offset === 0
									? "translate-x-0"
									: offset > 0
										? "translate-x-12"
										: "-translate-x-12"
							}`}
							autoPlay
							muted
							loop
							playsInline
							preload="auto"
							onLoadStart={() => {
								if (index === activeIndex) {
									setReady(false);
								}
							}}
							onCanPlay={() => {
								if (index === activeIndex) {
									setReady(true);
								}
							}}
							src={src}
							aria-hidden={index !== activeIndex}
						/>
					);
				})}

				<div
					className={`absolute inset-0 bg-black transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-25"}`}
					aria-hidden
				/>

				<div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.20),rgba(0,0,0,0.60))]" />
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16),transparent_55%)]" />

				<div className="absolute inset-0 flex items-center justify-center px-4">
					<div className="w-full max-w-4xl px-4 py-6 text-center text-white sm:px-8 sm:py-10">
						{children}
					</div>
				</div>

				<div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-2">
					{videos.map((video, index) => (
						<button
							key={`${video}-dot`}
							type="button"
							onClick={() => goToSlide(index)}
							className={`h-2.5 rounded-full transition-all duration-300 ${index === activeIndex ? "w-8 bg-white" : "w-2.5 bg-white/45 hover:bg-white/70"}`}
							aria-label={`Go to slide ${index + 1}`}
						/>
					))}
				</div>
			</div>
		</section>
	);
}
