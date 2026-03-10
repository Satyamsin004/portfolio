import { useRef, useMemo, useState, useEffect, Suspense, useContext } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, Stars } from "@react-three/drei";
import { motion } from "framer-motion";
import { profile } from "../data/profile";
import * as THREE from "three";
import { ThemeContext } from "../App";

// ---- 3D Floating Sphere / Globe ----
function AnimatedSphere({ isDark }) {
    const meshRef = useRef();

    useFrame(({ clock }) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = clock.getElapsedTime() * 0.15;
            meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.1) * 0.1;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1}>
            <Sphere ref={meshRef} args={[1.8, 64, 64]}>
                <MeshDistortMaterial
                    color={isDark ? "#6366f1" : "#e0e7ff"}
                    attach="material"
                    distort={0.3}
                    speed={1.5}
                    roughness={0.2}
                    metalness={0.8}
                    emissive={isDark ? "#6366f1" : "#a5b4fc"}
                    emissiveIntensity={isDark ? 0.15 : 0.05}
                    transparent
                    opacity={isDark ? 0.9 : 0.2}
                />
            </Sphere>
        </Float>
    );
}

// ---- Orbiting particles ----
function OrbitingParticles({ count = 200, isDark }) {
    const ref = useRef();
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const theta = (Math.PI * 2) * (Math.random());
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 2.5 + Math.random() * 1.5;
            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            pos[i * 3 + 2] = r * Math.cos(phi);
        }
        return pos;
    }, [count]);

    useFrame(({ clock }) => {
        if (ref.current) {
            ref.current.rotation.y = clock.getElapsedTime() * 0.08;
            ref.current.rotation.x = clock.getElapsedTime() * 0.04;
        }
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.02}
                color={isDark ? "#06b6d4" : "#3b82f6"}
                transparent
                opacity={isDark ? 0.8 : 0.5}
                sizeAttenuation
            />
        </points>
    );
}

// ---- Ring ----
function GlowRing({ radius = 3, color = "#6366f1", opacity = 0.3 }) {
    const ref = useRef();

    useFrame(({ clock }) => {
        if (ref.current) {
            ref.current.rotation.x = Math.PI / 2 + Math.sin(clock.getElapsedTime() * 0.3) * 0.2;
            ref.current.rotation.z = clock.getElapsedTime() * 0.1;
        }
    });

    return (
        <mesh ref={ref}>
            <torusGeometry args={[radius, 0.01, 16, 100]} />
            <meshBasicMaterial color={color} transparent opacity={opacity} />
        </mesh>
    );
}

// ---- 3D Scene ----
function HeroScene({ isDark }) {
    return (
        <>
            <ambientLight intensity={isDark ? 0.3 : 0.6} />
            <pointLight position={[10, 10, 10]} intensity={isDark ? 1 : 0.8} color="#6366f1" />
            <pointLight position={[-10, -10, -5]} intensity={isDark ? 0.5 : 0.3} color="#06b6d4" />

            {/* Dark mode has bright sphere, Light mode has very faint transparent sphere */}
            <AnimatedSphere isDark={isDark} />
            <OrbitingParticles isDark={isDark} />
            <GlowRing radius={3} color="#6366f1" opacity={isDark ? 0.3 : 0.1} />
            <GlowRing radius={3.5} color="#06b6d4" opacity={isDark ? 0.3 : 0.1} />

            {/* Show stars only in dark mode */}
            {isDark && <Stars radius={50} depth={50} count={1000} factor={3} fade speed={1} />}
        </>
    );
}

// ---- Typewriter component ----

function TypewriterText({ words }) {
    const [text, setText] = useState("");
    const [wordIndex, setWordIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex];
        let timeout;

        if (!isDeleting && text === currentWord) {
            timeout = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && text === "") {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
        } else {
            timeout = setTimeout(
                () => {
                    setText(
                        isDeleting
                            ? currentWord.substring(0, text.length - 1)
                            : currentWord.substring(0, text.length + 1)
                    );
                },
                isDeleting ? 60 : 100
            );
        }

        return () => clearTimeout(timeout);
    }, [text, isDeleting, wordIndex, words]);

    return (
        <span className="gradient-text">
            {text}
            <span className="animate-pulse text-accent">|</span>
        </span>
    );
}

// ---- Hero3D Main Component ----
export default function Hero3D() {
    const { theme } = useContext(ThemeContext);
    const isDark = theme === "dark";

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-100">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-bg-100/30 via-bg-100/60 to-bg-100 z-10 pointer-events-none" />

            {/* 3D Canvas */}
            <div className="absolute inset-0 z-0">
                <Canvas
                    camera={{ position: [0, 0, 8], fov: 60 }}
                    dpr={[1, 2]}
                    gl={{ antialias: true, alpha: true }}
                >
                    <Suspense fallback={null}>
                        <HeroScene isDark={isDark} />
                    </Suspense>
                </Canvas>
            </div>

            {/* Text content */}
            <div className="relative z-20 text-center max-w-5xl px-6 mt-16 md:mt-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                >
                    <p className="text-accent text-sm md:text-base font-semibold tracking-widest uppercase mb-6 font-mono">
                        // Digital Craftsman & Engineer
                    </p>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    className="text-6xl md:text-8xl lg:text-[7rem] font-bold font-heading text-text-main mb-6 leading-[1.1] tracking-tight"
                >
                    Hi, I'm <br className="md:hidden" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent relative inline-block">
                        {profile.firstName}
                        <motion.span
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 1, delay: 1 }}
                            className="absolute -bottom-2 md:-bottom-4 left-0 right-0 h-2 md:h-4 bg-accent/20 round-full -z-10 origin-left"
                        />
                    </span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
                    className="text-2xl md:text-4xl lg:text-5xl font-heading text-text-muted mb-8 h-12 md:h-16 font-medium tracking-tight"
                >
                    <TypewriterText words={profile.taglines} />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.9 }}
                    className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    {profile.summary}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.1 }}
                    className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                    <motion.a
                        href="#projects"
                        className="px-8 py-4 md:px-10 md:py-5 rounded-full bg-text-main text-bg-100 font-bold text-sm md:text-base hover:scale-105 transition-transform flex items-center gap-2 group border border-transparent shadow-xl"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ color: 'var(--bg-100)', backgroundColor: 'var(--text-main)' }}
                    >
                        View My Work
                        <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </motion.a>
                    <motion.a
                        href="#contact"
                        className="px-8 py-4 md:px-10 md:py-5 rounded-full border-2 border-text-muted/30 text-text-main font-bold text-sm md:text-base hover:border-text-main hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Get In Touch
                    </motion.a>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:block"
                >
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-8 h-14 rounded-full border-2 border-text-muted/30 flex items-start justify-center p-2"
                    >
                        <div className="w-1.5 h-3 rounded-full bg-text-muted" />
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
