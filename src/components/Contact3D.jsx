import { useState, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
    FiMail,
    FiGithub,
    FiLinkedin,
    FiSend,
    FiExternalLink,
    FiPhone,
} from "react-icons/fi";
import { profile } from "../data/profile";

// ---- 3D Decorative Element ----
function ContactSphere() {
    const ref = useRef();

    useFrame(({ clock }) => {
        if (ref.current) {
            ref.current.rotation.y = clock.getElapsedTime() * 0.3;
            ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.2) * 0.2;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
            <Sphere ref={ref} args={[1.5, 32, 32]}>
                <MeshDistortMaterial
                    color="#06b6d4"
                    distort={0.4}
                    speed={2}
                    roughness={0.2}
                    metalness={0.8}
                    emissive="#06b6d4"
                    emissiveIntensity={0.1}
                    wireframe
                />
            </Sphere>
        </Float>
    );
}

const contactLinks = [
    {
        icon: <FiMail size={22} />,
        label: "Email",
        value: profile.contact.email,
        href: `mailto:${profile.contact.email}`,
        color: "#6366f1", // primary-like
    },
    {
        icon: <FiGithub size={22} />,
        label: "GitHub",
        value: "Satyamsin004",
        href: profile.contact.github,
        color: "#a855f7", // purple
    },
    {
        icon: <FiLinkedin size={22} />,
        label: "LinkedIn",
        value: "Satyam Kumar",
        href: profile.contact.linkedin,
        color: "#0a66c2",
    },
    {
        icon: <FiExternalLink size={22} />,
        label: "LeetCode",
        value: "Roaringsatyam",
        href: profile.contact.leetcode,
        color: "#f59e0b",
    },
    {
        icon: <FiPhone size={22} />,
        label: "Phone",
        value: profile.contact.phone,
        href: `tel:${profile.contact.phone}`,
        color: "#22c55e",
    },
];

export default function Contact3D() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Open mailto with form data
        const subject = encodeURIComponent(
            `Portfolio Contact from ${formData.name}`
        );
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
        );
        window.open(
            `mailto:${profile.contact.email}?subject=${subject}&body=${body}`
        );
    };

    return (
        <div className="section-container" ref={ref}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="mb-16 md:mb-24 text-center"
            >
                <p className="text-accent text-sm md:text-base font-semibold tracking-widest uppercase mb-4 font-mono">
                    // Let's Connect
                </p>
                <h2 className="text-4xl md:text-6xl font-bold font-heading text-text-main mb-6 leading-tight">
                    Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Touch</span>
                </h2>
                <p className="text-text-muted text-lg max-w-xl mx-auto">
                    I'm always open to discussing new projects, creative ideas, or
                    opportunities to be part of something amazing.
                </p>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
                {/* Left: Contact Info + 3D */}
                <div className="lg:col-span-5 h-full flex flex-col">
                    {/* 3D Element */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-[250px] lg:h-[300px] rounded-3xl overflow-hidden glass-strong border border-black/5 dark:border-white/10 mb-8 w-full shrink-0 shadow-lg relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
                        <Canvas camera={{ position: [0, 0, 4], fov: 50 }} className="bg-bg-200">
                            <ambientLight intensity={0.4} />
                            <pointLight position={[5, 5, 5]} intensity={1} color="#06b6d4" />
                            <pointLight
                                position={[-5, -5, 5]}
                                intensity={0.5}
                                color="#6366f1"
                            />
                            <Suspense fallback={null}>
                                <ContactSphere />
                            </Suspense>
                        </Canvas>
                    </motion.div>

                    {/* Contact Links */}
                    <div className="space-y-4 flex-grow">
                        {contactLinks.map((link, i) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                target={link.href.startsWith("http") ? "_blank" : undefined}
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: -20 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                                className="flex items-center gap-5 bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-2xl p-4 hover:border-black/10 dark:hover:border-white/20 transition-all group shadow-sm hover:shadow-md"
                            >
                                <div
                                    className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                                    style={{
                                        backgroundColor: `${link.color}15`,
                                        color: link.color,
                                    }}
                                >
                                    {link.icon}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs text-text-muted font-bold uppercase tracking-wider mb-1">
                                        {link.label}
                                    </p>
                                    <p className="text-text-main text-sm md:text-base font-bold truncate group-hover:text-accent transition-colors">
                                        {link.value}
                                    </p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center text-text-muted group-hover:bg-accent/10 group-hover:text-accent transition-colors shrink-0">
                                    <FiExternalLink />
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Right: Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="lg:col-span-7"
                >
                    <form
                        onSubmit={handleSubmit}
                        className="bg-bg-100 border border-black/5 dark:border-white/10 shadow-2xl rounded-3xl p-8 md:p-12 relative overflow-hidden"
                    >
                        <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/10 blur-3xl rounded-full" />
                        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-accent/10 blur-3xl rounded-full" />

                        <h3 className="text-2xl md:text-3xl font-bold text-text-main font-heading mb-8 relative z-10 flex items-center gap-3">
                            <span className="w-8 h-[2px] bg-primary"></span>
                            Send me a message
                        </h3>

                        <div className="space-y-6 relative z-10">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-text-muted uppercase tracking-wider mb-2">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        className="w-full px-5 py-4 rounded-xl bg-bg-200 border border-black/5 dark:border-white/5 text-text-main text-base placeholder-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-text-muted uppercase tracking-wider mb-2">
                                        Your Email
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                        className="w-full px-5 py-4 rounded-xl bg-bg-200 border border-black/5 dark:border-white/5 text-text-main text-base placeholder-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-medium"
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-text-muted uppercase tracking-wider mb-2">
                                    Message
                                </label>
                                <textarea
                                    value={formData.message}
                                    onChange={(e) =>
                                        setFormData({ ...formData, message: e.target.value })
                                    }
                                    rows={6}
                                    className="w-full px-5 py-4 rounded-xl bg-bg-200 border border-black/5 dark:border-white/5 text-text-main text-base placeholder-text-muted/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all font-medium resize-none"
                                    placeholder="Tell me about your project..."
                                    required
                                />
                            </div>

                            <motion.button
                                type="submit"
                                className="w-full flex items-center justify-center gap-3 px-8 py-5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-bold text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-shadow mt-4"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <FiSend className="mb-0.5" />
                                Send Message
                            </motion.button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
