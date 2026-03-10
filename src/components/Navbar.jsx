import { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { profile } from "../data/profile";
import { ThemeContext } from "../App";

const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
];

export default function Navbar() {
    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { theme, toggleTheme } = useContext(ThemeContext);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 50);

            // Determine active section
            for (const link of [...navLinks].reverse()) {
                const el = document.getElementById(link.id);
                if (el && el.getBoundingClientRect().top <= 150) {
                    setActive(link.id);
                    break;
                }
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setMobileOpen(false);
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? "glass-strong shadow-lg backdrop-blur-md border-b"
                : "bg-transparent border-transparent"
                }`}
            style={{
                borderColor: scrolled ? "var(--glass-border)" : "transparent"
            }}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo and Desktop Links Container */}
                <div className="flex items-center gap-8">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <motion.button
                            onClick={() => scrollTo("home")}
                            className="relative group text-2xl font-bold font-heading"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">S</span>
                            <span className="text-text-main">K</span>
                        </motion.button>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-2 bg-black/5 dark:bg-white/5 rounded-full px-3 py-1.5 border border-black/5 dark:border-white/10 shadow-sm backdrop-blur-md">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => scrollTo(link.id)}
                                className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${active === link.id
                                    ? "text-text-main"
                                    : "text-text-muted hover:text-text-main"
                                    }`}
                            >
                                {active === link.id && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 rounded-full bg-black/10 dark:bg-white/10 shadow-sm"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{link.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Side (Theme Toggle + CTA) */}
                <div className="hidden md:flex items-center gap-4">
                    <motion.button
                        onClick={toggleTheme}
                        className="w-10 h-10 rounded-full flex items-center justify-center border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-text-main"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
                    </motion.button>

                    <motion.a
                        href={`mailto:${profile.contact.email}`}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-primary to-accent text-white shadow-lg hover:shadow-xl transition-all duration-300 transform"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Let's Talk
                    </motion.a>
                </div>

                {/* Mobile Hamburger */}
                <div className="md:hidden flex items-center gap-4">
                    <motion.button
                        onClick={toggleTheme}
                        className="w-10 h-10 rounded-full flex items-center justify-center border border-black/10 dark:border-white/10 text-text-main"
                    >
                        {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
                    </motion.button>

                    <button
                        className="flex flex-col gap-1.5 p-2"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        <motion.span
                            animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                            className="block w-6 h-0.5 bg-white"
                        />
                        <motion.span
                            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                            className="block w-6 h-0.5 bg-white"
                        />
                        <motion.span
                            animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                            className="block w-6 h-0.5 bg-white"
                        />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass-strong border-t border-white/5"
                    >
                        <div className="px-6 py-4 flex flex-col gap-2">
                            {navLinks.map((link, i) => (
                                <motion.button
                                    key={link.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    onClick={() => scrollTo(link.id)}
                                    className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${active === link.id
                                        ? "text-white bg-white/5"
                                        : "text-gray-400 hover:text-white"
                                        }`}
                                >
                                    {link.label}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
