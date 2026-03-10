import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";
import { profile } from "../data/profile";

export default function Footer() {
    return (
        <footer className="relative border-t border-black/5 dark:border-white/5 bg-bg-100">
            {/* Gradient glow */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />

            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Logo */}
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold font-heading text-lg shadow-lg">
                            {profile.firstName.charAt(0)}{profile.lastName ? profile.lastName.charAt(0) : ''}
                        </div>
                        <div>
                            <p className="text-text-main font-bold text-base font-heading">
                                {profile.name}
                            </p>
                            <p className="text-text-muted text-sm font-medium">
                                {profile.headline.split("|")[0].trim()}
                            </p>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-3">
                        {[
                            {
                                icon: <FiGithub size={20} />,
                                href: profile.contact.github,
                                label: "GitHub"
                            },
                            {
                                icon: <FiLinkedin size={20} />,
                                href: profile.contact.linkedin,
                                label: "LinkedIn"
                            },
                            {
                                icon: <FiMail size={20} />,
                                href: `mailto:${profile.contact.email}`,
                                label: "Email"
                            },
                        ].map((link, i) => (
                            <motion.a
                                key={i}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={link.label}
                                className="w-12 h-12 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-text-muted hover:text-text-main hover:bg-black/10 dark:hover:bg-white/10 border border-transparent hover:border-black/5 dark:hover:border-white/10 transition-all shadow-sm"
                                whileHover={{ scale: 1.1, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {link.icon}
                            </motion.a>
                        ))}
                    </div>

                    {/* Copyright */}
                    <div className="flex flex-col items-center md:items-end gap-1">
                        <p className="text-text-muted text-sm font-medium flex items-center gap-1.5">
                            Built with
                            <motion.span
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                            >
                                <FiHeart className="text-red-500 fill-red-500/20" size={14} />
                            </motion.span>
                            by {profile.firstName}
                        </p>
                        <p className="text-text-muted/60 text-xs">
                            © {new Date().getFullYear()} All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
