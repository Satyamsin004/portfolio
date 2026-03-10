import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
    FiMapPin,
    FiCode,
    FiAward,
    FiBookOpen,
    FiGithub
} from "react-icons/fi";
import { profile } from "../data/profile";

const stats = [
    { icon: <FiCode />, label: "Projects", value: profile.projects.length + "+" },
    { icon: <FiAward />, label: "Certifications", value: profile.certifications.length },
    { icon: <FiBookOpen />, label: "Skills", value: profile.skills.length + "+" },
    { icon: <FiGithub />, label: "LeetCode", value: "100+" },
];

export default function About() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <div className="section-container" ref={ref}>
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                    className="mb-12 md:mb-20"
                >
                    <p className="text-accent text-sm md:text-base font-semibold tracking-widest uppercase mb-4 font-mono">
                        // About Me
                    </p>
                    <h2 className="text-4xl md:text-6xl font-bold font-heading text-text-main mb-8 leading-tight">
                        Crafting digital experiences with <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                            purpose and precision.
                        </span>
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-12 gap-12 items-start">
                    {/* Left Column - Image & Quick Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="md:col-span-5 relative group"
                    >
                        <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/5] bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 shadow-xl transition-transform duration-500 group-hover:scale-[1.02]">
                            {profile.avatar ? (
                                <img
                                    src={profile.avatar}
                                    alt={profile.name}
                                    className="w-full h-full object-cover filter contrast-110"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                                    <span className="text-8xl font-bold text-text-main opacity-50">
                                        {profile.firstName[0]}{profile.lastName[0]}
                                    </span>
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                            <div className="absolute bottom-0 left-0 right-0 p-8 pb-12">
                                <h3 className="text-2xl font-bold text-white font-heading mb-1 shadow-sm">
                                    {profile.name}
                                </h3>
                                <div className="flex items-center gap-2 text-white/80 text-sm drop-shadow-md">
                                    <FiMapPin className="text-accent" />
                                    {profile.location}
                                </div>
                            </div>
                        </div>

                        {/* Floating Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -right-4 -bottom-6 md:-right-6 md:-bottom-6 glass-strong p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-black/5 dark:border-white/10"
                        >
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl">
                                🎓
                            </div>
                            <div>
                                <p className="text-xs text-text-muted font-medium uppercase tracking-wider mb-0.5">Education</p>
                                <p className="text-sm font-bold text-text-main leading-tight">{profile.education[0].degree}</p>
                                <p className="text-xs text-primary font-semibold mt-0.5">CGPA: {profile.education[0].grade}</p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Column - Story & Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="md:col-span-7 flex flex-col justify-center pt-8 md:pt-0 pl-0 md:pl-10 gap-10"
                    >
                        <div className="prose prose-lg dark:prose-invert text-text-muted">
                            <p className="text-lg md:text-xl leading-relaxed">
                                {profile.summary}
                            </p>
                        </div>

                        {/* Modern Ribbon Stats Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                                    className="flex flex-col justify-between items-start p-6 rounded-3xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 hover:border-black/10 dark:hover:border-white/10 transition-all hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="text-2xl text-primary mb-4 p-3 bg-primary/10 rounded-2xl">
                                        {stat.icon}
                                    </div>
                                    <div className="flex flex-col">
                                        <p className="text-3xl md:text-4xl font-bold text-text-main font-heading mb-2">
                                            {stat.value}
                                        </p>
                                        <p className="text-[10px] md:text-xs font-semibold text-text-muted tracking-widest uppercase">
                                            {stat.label}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Achievements List */}
                        <div className="bg-black/5 dark:bg-white/5 rounded-3xl p-8 md:p-10 border border-black/5 dark:border-white/5 shadow-inner">
                            <h4 className="text-sm md:text-base font-bold text-text-main uppercase tracking-widest mb-8 flex items-center gap-4">
                                <span className="w-12 h-[2px] bg-primary"></span>
                                Key Achievements
                            </h4>
                            <ul className="space-y-6">
                                {profile.achievements.map((a, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={inView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                                        className="flex items-start gap-5 text-text-muted"
                                    >
                                        <div className="mt-2.5 w-2 h-2 rounded-full bg-accent shrink-0 shadow-[0_0_10px_var(--accent)]" />
                                        <span className="leading-relaxed text-base md:text-lg">{a}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
