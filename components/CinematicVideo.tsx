"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/animations";

interface CinematicVideoProps {
  src: string;
  poster?: string;
  className?: string;
  overlayClassName?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  priority?: boolean;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
}

export default function CinematicVideo({
  src,
  poster = "/images/exterior/hero-front.jpg",
  className = "",
  overlayClassName = "bg-gradient-to-t from-ktm-black via-ktm-black/30 to-ktm-black/80",
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  priority = false,
  onTimeUpdate,
}: CinematicVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    setIsReduced(prefersReducedMotion());

    const video = videoRef.current;
    if (!video) return;

    // IntersectionObserver to pause offscreen video and optimize performance
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isReduced) {
            video.play().then(() => setIsPlaying(true)).catch(() => {
              // Autoplay policy fallback
            });
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [isReduced]);

  const handleTimeUpdate = () => {
    if (videoRef.current && onTimeUpdate) {
      onTimeUpdate(videoRef.current.currentTime, videoRef.current.duration || 1);
    }
  };

  return (
    <div ref={containerRef} className={`relative w-full h-full overflow-hidden ${className}`}>
      {/* Background Poster (Instant load) */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{
          backgroundImage: `url(${poster})`,
          opacity: isLoaded ? 0 : 1,
        }}
      />

      {/* HTML5 Cinematic Video */}
      {!isReduced && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay={autoPlay}
          loop={loop}
          muted={muted}
          playsInline={playsInline}
          preload={priority ? "auto" : "metadata"}
          onLoadedData={() => setIsLoaded(true)}
          onTimeUpdate={handleTimeUpdate}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Cinematic Gradient / Vignette Overlay */}
      <div className={`absolute inset-0 pointer-events-none ${overlayClassName}`} />
    </div>
  );
}
