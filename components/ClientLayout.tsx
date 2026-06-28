"use client";

import { motion, useSpring, useMotionValue } from "framer-motion";
import { useEffect, useState } from "react";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<"default" | "link" | "text" | "button">("default");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const cursorX = useSpring(mouseX, { damping: 25, stiffness: 250, mass: 0.5 });
  const cursorY = useSpring(mouseY, { damping: 25, stiffness: 250, mass: 0.5 });
  const ringX = useSpring(mouseX, { damping: 20, stiffness: 150, mass: 0.8 });
  const ringY = useSpring(mouseY, { damping: 20, stiffness: 150, mass: 0.8 });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const tag = target.tagName;
      const isLink = tag === "A" || !!target.closest("a");
      const isBtn = tag === "BUTTON" || !!target.closest("button") || target.getAttribute("role") === "button";
      const isInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (isLink) setCursorVariant("link");
      else if (isBtn) setCursorVariant("button");
      else if (isInput) setCursorVariant("text");
      else setCursorVariant("default");

      setIsHovering(isLink || isBtn);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  if (!mounted) return <>{children}</>;

  const ringScale = cursorVariant === "link" ? 1.8 : cursorVariant === "button" ? 1.4 : 1;
  const ringBorderColor = cursorVariant === "link" ? "var(--accent)" : cursorVariant === "button" ? "rgba(96, 165, 250, 0.6)" : "rgba(201, 185, 154, 0.3)";

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[9999] w-1.5 h-1.5 rounded-full"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 8 : 6,
          height: isHovering ? 8 : 6,
          backgroundColor: isHovering ? "var(--accent)" : "rgba(201, 185, 154, 0.6)",
          boxShadow: isHovering ? "0 0 20px rgba(96, 165, 250, 0.6)" : "0 0 10px rgba(201, 185, 154, 0.2)",
        }}
        transition={{ duration: 0.15 }}
      />

      <motion.div
        className="pointer-events-none fixed z-[9999] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          border: "1.5px solid",
        }}
        animate={{
          scale: ringScale,
          width: isHovering ? 44 : 32,
          height: isHovering ? 44 : 32,
          borderColor: ringBorderColor,
          backgroundColor: cursorVariant === "link" ? "rgba(96, 165, 250, 0.05)" : "transparent",
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />

      <style>{`
        @media (max-width: 768px) {
          .pointer-events-none.fixed.z-\\[9999\\] { display: none; }
        }
      `}</style>

      <main className="relative z-10">{children}</main>
    </>
  );
}
