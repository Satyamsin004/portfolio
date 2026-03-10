import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function ScrollProgress() {
    const [progress, setProgress] = useState(0);
    const scaleX = useSpring(0, { stiffness: 100, damping: 30 });

    useEffect(() => {
        const onScroll = () => {
            const total = document.documentElement.scrollHeight - window.innerHeight;
            const current = window.scrollY;
            const pct = total > 0 ? current / total : 0;
            setProgress(pct);
            scaleX.set(pct);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [scaleX]);

    return (
        <motion.div
            style={{ scaleX, transformOrigin: "0%" }}
            className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-gradient-to-r from-primary via-accent to-neon-purple"
        />
    );
}
