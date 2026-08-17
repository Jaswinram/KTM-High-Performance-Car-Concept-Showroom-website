"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailing, setTrailing] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Detect touch device
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("button") ||
        target?.closest("a") ||
        target?.closest(".interactive-target") ||
        target?.closest("input") ||
        target?.closest("select")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    let animationFrameId: number;
    const updateTrailing = () => {
      setTrailing((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.15,
        y: prev.y + (position.y - prev.y) * 0.15,
      }));
      animationFrameId = requestAnimationFrame(updateTrailing);
    };
    animationFrameId = requestAnimationFrame(updateTrailing);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [position, isVisible]);

  if (isTouch || !isVisible) return null;

  return (
    <>
      {/* Precision Dot */}
      <div
        className="fixed pointer-events-none z-50 rounded-full bg-ktm-orange transition-transform duration-75 ease-out"
        style={{
          width: isHovered ? "8px" : "6px",
          height: isHovered ? "8px" : "6px",
          transform: `translate3d(${position.x - (isHovered ? 4 : 3)}px, ${
            position.y - (isHovered ? 4 : 3)
          }px, 0)`,
          boxShadow: "0 0 10px rgba(255, 102, 0, 0.8)",
        }}
      />
      {/* Outer Halo */}
      <div
        className="fixed pointer-events-none z-50 rounded-full border border-ktm-orange/40 transition-all duration-200 ease-out"
        style={{
          width: isHovered ? "48px" : "28px",
          height: isHovered ? "48px" : "28px",
          transform: `translate3d(${trailing.x - (isHovered ? 24 : 14)}px, ${
            trailing.y - (isHovered ? 24 : 14)
          }px, 0)`,
          backgroundColor: isHovered ? "rgba(255, 102, 0, 0.08)" : "transparent",
        }}
      />
    </>
  );
}
