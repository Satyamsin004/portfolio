import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiCalendar, FiMapPin, FiBriefcase, FiBookOpen } from "react-icons/fi";
import { profile } from "../data/profile";

// Merge education + experience into a single timeline
const timelineItems = [
    ...profile.education.map((e) => ({
        type: "education",
        title: e.degree + " — " + e.field,
        organization: e.institution,
        startDate: e.startDate,
        endDate: e.endDate,
        description: e.description,
        grade: e.grade,
        location: e.location,
        icon: <FiBookOpen />,
    })),
    ...profile.experience.map((e) => ({
        type: "experience",
        title: e.role,
        organization: e.organization,
        startDate: e.startDate,
        endDate: e.endDate,
        description: e.description,
        icon: <FiBriefcase />,
    })),
    ...profile.certifications.map((c) => ({
        type: "certification",
        title: c.title,
        organization: c.issuer,
        startDate: c.date,
        endDate: "",
        description: "",
        icon: <FiCalendar />,
    })),
].sort((a, b) => {
    // Sort by start year (newest first)
    const yearA = parseInt(a.startDate.match(/\d{4}/)?.[0] || "0");
    const yearB = parseInt(b.startDate.match(/\d{4}/)?.[0] || "0");
    return yearB - yearA;
});

const typeColors = {
    education: { bg: "bg-primary/10", border: "border-primary/20", text: "text-primary", dot: "bg-primary", glow: "shadow-primary/20" },
    experience: { bg: "bg-accent/10", border: "border-accent/20", text: "text-accent", dot: "bg-accent", glow: "shadow-accent/20" },
    certification: { bg: "bg-neon-green/10", border: "border-neon-green/20", text: "text-neon-green", dot: "bg-neon-green", glow: "shadow-neon-green/20" },
};

function TimelineCard({ item, index }) {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
    const isLeft = index % 2 === 0;
    const colors = typeColors[item.type] || typeColors.education; // Fallback

    return (
        <div ref={ref} className="relative flex items-center mb-16 last:mb-0 group">
            {/* Desktop layout */}
            <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] gap-10 items-center w-full">
                {/* Left side content/spacer */}
                <div className={isLeft ? "" : "order-3"}>
                    <motion.div
                        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                        className={`bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-3xl p-8 hover:bg-black/10 dark:hover:bg-white/10 transition-colors duration-500 relative overflow-hidden ${isLeft ? "text-right" : "text-left"
                            }`}
                    >
                        {/* Subtle background glow on hover */}
                        <div className={`absolute top-0 ${isLeft ? 'right-0' : 'left-0'} w-32 h-32 blur-3xl rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500`} style={{ backgroundColor: `var(--color-${item.type === 'experience' ? 'accent' : 'primary'})` }} />

                        <span
                            className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold ${colors.bg} ${colors.text} border ${colors.border} mb-4 tracking-wider uppercase`}
                        >
                            {item.type}
                        </span>

                        <h3 className="text-2xl font-bold text-text-main font-heading mb-2">
                            {item.title}
                        </h3>

                        <p className="text-text-muted text-lg font-medium mb-4">
                            {item.organization}
                        </p>

                        <div
                            className={`flex items-center gap-4 text-sm font-medium text-text-muted/80 mb-4 ${isLeft ? "justify-end" : "justify-start"
                                }`}
                        >
                            <span className="flex items-center gap-1.5 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-md">
                                <FiCalendar className="text-accent" />
                                {item.startDate}
                                {item.endDate ? ` – ${item.endDate}` : ""}
                            </span>
                        </div>

                        {item.description && (
                            <p className="text-text-muted text-base leading-relaxed">
                                {item.description}
                            </p>
                        )}

                        {item.grade && (
                            <p className="text-primary text-sm font-bold mt-4 inline-block bg-primary/10 px-3 py-1 rounded-md">
                                {item.grade}
                            </p>
                        )}
                    </motion.div>
                </div>

                {/* Center dot */}
                <div className="flex flex-col items-center order-2 relative">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={inView ? { scale: 1 } : {}}
                        transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                        className={`w-14 h-14 rounded-full ${colors.dot} flex items-center justify-center text-white text-xl shadow-xl ${colors.glow} relative z-10 border-4 border-bg-100 group-hover:scale-110 transition-transform duration-500`}
                    >
                        {item.icon}
                    </motion.div>
                </div>

                {/* Spacer on the other side */}
                <div className={!isLeft ? "" : "order-3"} />
            </div>

            {/* Mobile layout */}
            <div className="lg:hidden flex gap-6 w-full group">
                <div className="flex flex-col items-center relative z-10">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={inView ? { scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className={`w-12 h-12 rounded-full ${colors.dot} flex items-center justify-center text-white text-lg shadow-lg ${colors.glow} border-4 border-bg-100 shrink-0 group-hover:scale-110 transition-transform duration-500`}
                    >
                        {item.icon}
                    </motion.div>
                    {index < timelineItems.length - 1 && (
                        <div className="w-0.5 h-full bg-black/10 dark:bg-white/10 mt-2" />
                    )}
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-2xl p-6 flex-1 hover:bg-black/10 dark:hover:bg-white/10 transition-colors pb-8"
                >
                    <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${colors.bg} ${colors.text} border ${colors.border} mb-3 uppercase tracking-wider`}
                    >
                        {item.type}
                    </span>
                    <h3 className="text-xl font-bold text-text-main font-heading mb-1">
                        {item.title}
                    </h3>
                    <p className="text-text-muted text-sm font-medium mb-3">{item.organization}</p>
                    <div className="bg-black/5 dark:bg-white/5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs text-text-muted/80 font-medium mb-4">
                        <FiCalendar className="text-accent" />
                        {item.startDate}
                        {item.endDate ? ` – ${item.endDate}` : ""}
                    </div>
                    {item.description && (
                        <p className="text-text-muted text-sm leading-relaxed mb-3">
                            {item.description}
                        </p>
                    )}
                    {item.grade && (
                        <p className="text-primary text-xs font-bold inline-block bg-primary/10 px-2 py-1 rounded-md">
                            {item.grade}
                        </p>
                    )}
                </motion.div>
            </div>
        </div>
    );
}

export default function ExperienceTimeline() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <div className="section-container" ref={ref}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="mb-16 md:mb-24 text-center"
            >
                <p className="text-accent text-sm md:text-base font-semibold tracking-widest uppercase mb-4 font-mono">
                    // My Journey
                </p>
                <h2 className="text-4xl md:text-6xl font-bold font-heading text-text-main mb-6 leading-tight">
                    Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Education</span>
                </h2>
            </motion.div>

            <div className="relative max-w-5xl mx-auto px-4 md:px-0">
                {/* Center line (desktop) */}
                <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-0.5 bg-black/10 dark:bg-white/10 -translate-x-1/2" />

                {timelineItems.map((item, i) => (
                    <TimelineCard key={i} item={item} index={i} />
                ))}
            </div>
        </div>
    );
}
