import { useRef, useMemo, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import * as THREE from "three";
import { profile } from "../data/profile";
import {
    SiReact, SiHtml5, SiFastapi, SiMysql, SiPostgresql,
    SiScikitlearn, SiTensorflow, SiPandas, SiNumpy,
    SiGit, SiFigma, SiLevelsdotfyi, SiCplusplus
} from "react-icons/si";

import {
    FaPython, FaJava, FaJsSquare, FaCss3Alt, FaLaptopCode, FaCubes, FaLaptopMedical
} from "react-icons/fa";

const IconMap = {
    SiPython: FaPython,
    SiOpenjdk: FaJava,
    SiCplusplus: SiCplusplus,
    SiJavascript: FaJsSquare,
    SiReact,
    SiHtml5,
    SiCss3: FaCss3Alt,
    SiFastapi,
    SiMysql,
    SiPostgresql,
    SiScikitlearn,
    SiTensorflow,
    SiPandas,
    SiNumpy,
    SiGit,
    SiFigma,
    SiVisualstudiocode: FaLaptopCode,
    SiLevelsdotfyi,
    SiLeetcode: FaCubes,
    SiCodereview: FaLaptopMedical
};

// Skill categories with colors
const categoryColors = {
    Languages: "#6366f1",
    Frontend: "#06b6d4",
    Backend: "#22c55e",
    Databases: "#f59e0b",
    "ML / AI": "#a855f7",
    Tools: "#ec4899",
    "CS Fundamentals": "#f97316",
};

// ---- Single Skill Planet ----
function SkillPlanet({ skill, index, total, onHover, onUnhover, isHovered }) {
    const ref = useRef();

    // Calculate orbital mechanics and styling
    const { angle, radius, speed, offset, color, size } = useMemo(() => {
        return {
            angle: (index / total) * Math.PI * 2,
            radius: 3 + (index % 3) * 0.8,
            speed: 0.1 + Math.random() * 0.05,
            offset: Math.random() * Math.PI * 2,
            color: categoryColors[skill.category] || "#6366f1",
            size: 0.15 + (skill.level / 100) * 0.2
        };
    }, [index, total, skill]);

    useFrame(({ clock }) => {
        if (ref.current) {
            const t = clock.getElapsedTime() * speed + offset;
            ref.current.position.x = Math.cos(t + angle) * radius;
            ref.current.position.z = Math.sin(t + angle) * radius;
            ref.current.position.y = Math.sin(t * 1.5 + offset) * 0.5;

            // Make the text face the camera
            if (ref.current.children[0]?.children[1]) {
                ref.current.children[0].children[1].quaternion.copy(
                    ref.current.parent?.parent?.camera?.quaternion || new THREE.Quaternion()
                );
            }
        }
    });

    return (
        <group ref={ref}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <Sphere
                    args={[size, 16, 16]}
                    onPointerOver={(e) => {
                        e.stopPropagation();
                        onHover(skill);
                    }}
                    onPointerOut={(e) => {
                        e.stopPropagation();
                        onUnhover();
                    }}
                >
                    <meshStandardMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={isHovered ? 0.8 : 0.3}
                        roughness={0.3}
                        metalness={0.7}
                    />
                </Sphere>
                <Text
                    position={[0, -size - 0.25, 0]}
                    fontSize={0.25}
                    color="#ffffff"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.02}
                    outlineColor="#000000"
                    fillOpacity={isHovered ? 1 : 0.7}
                >
                    {skill.name}
                </Text>
            </Float>
        </group>
    );
}

// ---- Core sphere ----
function CoreSphere() {
    const ref = useRef();

    useFrame(({ clock }) => {
        if (ref.current) {
            ref.current.rotation.y = clock.getElapsedTime() * 0.2;
        }
    });

    return (
        <Sphere ref={ref} args={[0.8, 32, 32]}>
            <MeshDistortMaterial
                color="#1e1e35"
                emissive="#6366f1"
                emissiveIntensity={0.2}
                distort={0.2}
                speed={2}
                roughness={0.4}
                metalness={0.8}
                wireframe
            />
        </Sphere>
    );
}

// ---- Orbital rings ----
function OrbitalRing({ radius, color = "#fff", opacity = 0.1 }) {
    const ref = useRef();
    useFrame(({ clock }) => {
        if (ref.current) {
            ref.current.rotation.x = Math.PI / 2 + Math.sin(clock.getElapsedTime() * 0.2) * 0.1;
        }
    });

    return (
        <mesh ref={ref}>
            <torusGeometry args={[radius, 0.005, 16, 100]} />
            <meshBasicMaterial color={color} transparent opacity={opacity} />
        </mesh>
    );
}

// ---- Galaxy Scene ----
function GalaxyScene({ onHover, onUnhover, hoveredSkill }) {
    const skills = profile.skills;

    return (
        <>
            <ambientLight intensity={0.4} />
            <pointLight position={[5, 5, 5]} intensity={1} color="#6366f1" />
            <pointLight position={[-5, -5, 5]} intensity={0.5} color="#06b6d4" />

            <CoreSphere />

            {[3, 3.8, 4.6].map((r, i) => (
                <OrbitalRing key={i} radius={r} color="#6366f1" opacity={0.05 + i * 0.02} />
            ))}

            {skills.map((skill, i) => (
                <SkillPlanet
                    key={skill.name}
                    skill={skill}
                    index={i}
                    total={skills.length}
                    onHover={onHover}
                    onUnhover={onUnhover}
                    isHovered={hoveredSkill?.name === skill.name}
                />
            ))}
        </>
    );
}

// ---- Main Component ----
export default function SkillsGalaxy() {
    const [hoveredSkill, setHoveredSkill] = useState(null);
    const [sectionRef, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    const categories = useMemo(() => {
        const cats = {};
        profile.skills.forEach((s) => {
            if (!cats[s.category]) cats[s.category] = [];
            cats[s.category].push(s);
        });
        return cats;
    }, []);

    return (
        <div className="section-container" ref={sectionRef}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="mb-16 md:mb-24"
            >
                <p className="text-accent text-sm md:text-base font-semibold tracking-widest uppercase mb-4 font-mono">
                    // Technical Arsenal
                </p>
                <h2 className="text-4xl md:text-6xl font-bold font-heading text-text-main mb-6 leading-tight max-w-2xl">
                    Mastering technologies to build <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                        exceptional products.
                    </span>
                </h2>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-12 items-start">
                {/* 3D Galaxy Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="lg:col-span-6 h-[400px] lg:h-[600px] rounded-3xl overflow-hidden glass-strong shadow-2xl relative border border-black/5 dark:border-white/10"
                >
                    <Canvas camera={{ position: [0, 3, 8], fov: 50 }} className="bg-bg-200">
                        <Suspense fallback={null}>
                            <GalaxyScene
                                onHover={setHoveredSkill}
                                onUnhover={() => setHoveredSkill(null)}
                                hoveredSkill={hoveredSkill}
                            />
                        </Suspense>
                    </Canvas>

                    <AnimatePresence>
                        {hoveredSkill && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-bg-100/90 backdrop-blur-md rounded-2xl px-8 py-4 text-center border border-black/5 dark:border-white/10 shadow-xl pointer-events-none min-w-[200px]"
                            >
                                <p className="text-text-main font-bold text-lg mb-1">{hoveredSkill.name}</p>
                                <p className="text-text-muted text-xs uppercase tracking-widest font-semibold">{hoveredSkill.category}</p>
                                <div className="w-full h-1.5 rounded-full bg-black/10 dark:bg-white/10 mt-3 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${hoveredSkill.level}%` }}
                                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Skills Taxonomy */}
                <div className="lg:col-span-6 grid sm:grid-cols-2 gap-x-6 gap-y-10">
                    {Object.entries(categories).map(([cat, skills], ci) => (
                        <motion.div
                            key={cat}
                            initial={{ opacity: 0, x: 20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.4 + ci * 0.1 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <span className="w-8 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
                                <h3 className="text-text-main font-bold text-sm tracking-wider uppercase">
                                    {cat}
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => {
                                    const Icon = IconMap[skill.iconName];
                                    return (
                                        <motion.span
                                            key={skill.name}
                                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium bg-bg-200 border border-black/5 dark:border-white/5 text-text-muted hover:text-text-main cursor-default transition-colors shadow-sm"
                                            whileHover={{ scale: 1.05 }}
                                            onMouseEnter={() => setHoveredSkill(skill)}
                                            onMouseLeave={() => setHoveredSkill(null)}
                                            style={{
                                                borderColor:
                                                    hoveredSkill?.name === skill.name
                                                        ? `${categoryColors[cat]}50`
                                                        : undefined,
                                                color:
                                                    hoveredSkill?.name === skill.name
                                                        ? categoryColors[cat]
                                                        : undefined,
                                                backgroundColor:
                                                    hoveredSkill?.name === skill.name
                                                        ? `${categoryColors[cat]}10`
                                                        : undefined,
                                            }}
                                        >
                                            {Icon && <Icon className="text-lg" />}
                                            {skill.name}
                                        </motion.span>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
