import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
    const cursorRef = useRef(null);
    const dotRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const pos = useRef({ x: 0, y: 0 });
    const dotPos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        // Hide on touch devices
        if (window.matchMedia("(pointer: coarse)").matches) return;

        const onMove = (e) => {
            pos.current = { x: e.clientX, y: e.clientY };
            dotPos.current = { x: e.clientX, y: e.clientY };
            if (!isVisible) setIsVisible(true);
        };

        const onEnter = () => setIsVisible(true);
        const onLeave = () => setIsVisible(false);

        // Track hoverable elements
        const addHoverListeners = () => {
            const hoverables = document.querySelectorAll(
                "a, button, [role='button'], input, textarea, .hoverable"
            );
            hoverables.forEach((el) => {
                el.addEventListener("mouseenter", () => setIsHovering(true));
                el.addEventListener("mouseleave", () => setIsHovering(false));
            });
        };

        window.addEventListener("mousemove", onMove);
        document.addEventListener("mouseenter", onEnter);
        document.addEventListener("mouseleave", onLeave);

        // Initial + observe DOM changes
        addHoverListeners();
        const observer = new MutationObserver(addHoverListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        // Smooth animation loop
        let animId;
        const animate = () => {
            if (cursorRef.current) {
                const dx = pos.current.x - parseFloat(cursorRef.current.style.left || 0);
                const dy = pos.current.y - parseFloat(cursorRef.current.style.top || 0);
                cursorRef.current.style.left = `${parseFloat(cursorRef.current.style.left || 0) + dx * 0.15}px`;
                cursorRef.current.style.top = `${parseFloat(cursorRef.current.style.top || 0) + dy * 0.15}px`;
            }
            if (dotRef.current) {
                dotRef.current.style.left = `${dotPos.current.x}px`;
                dotRef.current.style.top = `${dotPos.current.y}px`;
            }
            animId = requestAnimationFrame(animate);
        };
        animId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseenter", onEnter);
            document.removeEventListener("mouseleave", onLeave);
            observer.disconnect();
            cancelAnimationFrame(animId);
        };
    }, [isVisible]);

    // Don't render on touch devices
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
        return null;
    }

    return (
        <>
            {/* Outer ring */}
            <div
                ref={cursorRef}
                className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
                style={{
                    width: isHovering ? 60 : 36,
                    height: isHovering ? 60 : 36,
                    borderRadius: "50%",
                    border: `2px solid ${isHovering ? "rgba(99,102,241,0.8)" : "rgba(255,255,255,0.5)"}`,
                    transition: "width 0.3s, height 0.3s, border-color 0.3s",
                    opacity: isVisible ? 1 : 0,
                    boxShadow: isHovering
                        ? "0 0 20px rgba(99,102,241,0.3), 0 0 60px rgba(99,102,241,0.1)"
                        : "none",
                }}
            />
            {/* Inner dot */}
            <div
                ref={dotRef}
                className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
                style={{
                    width: isHovering ? 8 : 5,
                    height: isHovering ? 8 : 5,
                    borderRadius: "50%",
                    backgroundColor: isHovering ? "#6366f1" : "#fff",
                    transition: "width 0.2s, height 0.2s, background-color 0.2s",
                    opacity: isVisible ? 1 : 0,
                }}
            />
        </>
    );
}
