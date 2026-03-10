import { motion } from "framer-motion";

export default function LoadingScreen() {
    return (
        <motion.div
            key="loader"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-dark-900"
        >
            {/* Animated background orbs */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse delay-500" />
            </div>

            {/* Logo */}
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                className="relative mb-8"
            >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/30">
                    <span className="text-3xl font-bold font-(family-name:--font-heading) text-white">
                        SK
                    </span>
                </div>
            </motion.div>

            {/* Name */}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-2xl font-bold font-(family-name:--font-heading) text-white mb-2"
            >
                Satyam Kumar
            </motion.h2>
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="text-gray-400 text-sm mb-10"
            >
                Loading Experience...
            </motion.p>

            {/* Progress Bar */}
            <div className="w-48 h-1 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2.4, ease: "easeInOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-neon-purple"
                />
            </div>
        </motion.div>
    );
}
