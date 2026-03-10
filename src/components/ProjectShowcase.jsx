import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiExternalLink, FiX, FiChevronRight } from "react-icons/fi";
import { profile } from "../data/profile";

function ProjectCard({ project, index, onClick }) {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

    const isEven = index % 2 === 0;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center mb-24 md:mb-32 ${isEven ? "" : "md:flex-row-reverse"
                }`}
        >
            {/* Image Section */}
            <div className="w-full md:w-1/2 relative group">
                <div
                    className="absolute inset-0 bg-gradient-to-tr opacity-20 group-hover:opacity-40 transition-opacity duration-700 blur-2xl rounded-3xl"
                    style={{ backgroundImage: `linear-gradient(to top right, ${project.color}, transparent)` }}
                />
                <div className="relative rounded-3xl overflow-hidden glass border border-black/5 dark:border-white/10 aspect-[4/3] transform transition-transform duration-700 hover:scale-[1.02] shadow-2xl z-10">
                    {project.image ? (
                        <div className="absolute inset-0">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-transparent" />
                        </div>
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/5 dark:bg-white/5">
                            <span className="text-4xl text-text-muted opacity-30 font-heading font-bold">{project.title[0]}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Content Section */}
            <div className="w-full md:w-1/2">
                <div className="flex items-center gap-3 mb-4">
                    <span
                        className="px-3 py-1 rounded-full text-xs font-semibold border"
                        style={{
                            color: project.color,
                            borderColor: `${project.color}40`,
                            backgroundColor: `${project.color}15`,
                        }}
                    >
                        {project.year}
                    </span>
                    {project.link && (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-muted hover:text-text-main transition-colors"
                        >
                            <FiExternalLink size={18} />
                        </a>
                    )}
                </div>

                <h3 className="text-3xl lg:text-5xl font-bold font-heading text-text-main mb-6 leading-tight">
                    {project.title}
                </h3>

                <p className="text-text-muted text-base lg:text-lg leading-relaxed mb-8 max-w-xl">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                        <span
                            key={t}
                            className="px-4 py-1.5 rounded-full text-xs font-medium bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-text-main"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <motion.button
                    onClick={() => onClick(project)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300"
                    style={{
                        backgroundColor: `${project.color}15`,
                        color: project.color,
                        border: `1px solid ${project.color}30`
                    }}
                    whileHover={{ scale: 1.05, backgroundColor: `${project.color}25` }}
                    whileTap={{ scale: 0.95 }}
                >
                    Case Study
                    <FiChevronRight className="mt-0.5" />
                </motion.button>
            </div>
        </motion.div>
    );
}

function ProjectModal({ project, onClose }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            onClick={onClose}
        >
            <div className="absolute inset-0 bg-bg-100/90 dark:bg-bg-100/90 backdrop-blur-md" />

            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="relative bg-bg-200 border border-black/5 dark:border-white/10 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl scrollbar-hide"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md hover:bg-black/40 transition-colors"
                >
                    <FiX size={20} />
                </button>

                {/* Hero Image inside modal */}
                <div className="relative h-64 sm:h-96 w-full">
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-200 to-transparent z-10" />
                    {project.image && (
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>

                <div className="relative z-20 px-6 sm:px-12 pb-12 -mt-20">
                    <span
                        className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
                        style={{
                            color: project.color,
                            backgroundColor: `${project.color}20`,
                            backdropFilter: "blur(10px)"
                        }}
                    >
                        {project.year}
                    </span>

                    <h2 className="text-4xl sm:text-6xl font-bold font-heading text-text-main mb-6">
                        {project.title}
                    </h2>

                    <div className="grid md:grid-cols-3 gap-12 mt-12">
                        <div className="md:col-span-2 space-y-8">
                            <div>
                                <h3 className="text-xl font-bold text-text-main mb-4 font-heading">Overview</h3>
                                <p className="text-text-muted leading-relaxed text-lg">
                                    {project.description}
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-text-main mb-4 font-heading">Key Highlights</h3>
                                <ul className="space-y-4">
                                    {project.highlights.map((h, i) => (
                                        <li key={i} className="flex flex-col sm:flex-row items-start gap-4 p-4 rounded-xl bg-bg-100 border border-black/5 dark:border-white/5">
                                            <span
                                                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold"
                                                style={{ backgroundColor: `${project.color}20`, color: project.color }}
                                            >
                                                {i + 1}
                                            </span>
                                            <span className="text-text-muted mt-1">{h}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="p-6 rounded-2xl bg-bg-100 border border-black/5 dark:border-white/5">
                                <h3 className="text-sm font-bold text-text-main uppercase tracking-widest mb-4">Tech Stack</h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="px-3 py-1.5 rounded-lg text-sm font-medium bg-bg-200 border border-black/5 dark:border-white/5 text-text-main"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {project.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full text-center py-4 rounded-xl font-bold text-white transition-opacity hover:opacity-90"
                                    style={{ backgroundColor: project.color }}
                                >
                                    View Live Project
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function ProjectShowcase() {
    const [selectedProject, setSelectedProject] = useState(null);
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <div className="section-container" ref={ref}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="mb-20 md:mb-32"
            >
                <p className="text-accent text-sm md:text-base font-semibold tracking-widest uppercase mb-4 font-mono">
                    // Selected Works
                </p>
                <h2 className="text-4xl md:text-6xl font-bold font-heading text-text-main mb-6 leading-tight max-w-3xl">
                    Transforming ideas into <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                        powerful solutions.
                    </span>
                </h2>
            </motion.div>

            <div className="flex flex-col">
                {profile.projects.map((project, i) => (
                    <ProjectCard
                        key={project.title}
                        project={project}
                        index={i}
                        onClick={setSelectedProject}
                    />
                ))}
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
