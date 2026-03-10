import { useState, useEffect, createContext } from "react";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import Hero3D from "./components/Hero3D";
import About from "./components/About";
import SkillsGalaxy from "./components/SkillsGalaxy";
import ExperienceTimeline from "./components/ExperienceTimeline";
import ProjectShowcase from "./components/ProjectShowcase";
import Contact3D from "./components/Contact3D";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import LoadingScreen from "./components/LoadingScreen";

// Create context for global theme state
export const ThemeContext = createContext();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState("dark");

  // Initialize lenis for smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Simulate loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  // Theme effect
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'dark bg-bg-100' : 'bg-bg-100'} text-text-main font-body`}>
        <CustomCursor />
        <ScrollProgress />

        <AnimatePresence mode="wait">
          {isLoading && <LoadingScreen key="loader" />}
        </AnimatePresence>

        {!isLoading && (
          <>
            <Navbar />
            <main>
              <Hero3D />
              <About />
              <SkillsGalaxy />
              <ExperienceTimeline />
              <ProjectShowcase />
              <Contact3D />
            </main>
            <Footer />
          </>
        )}
      </div>
    </ThemeContext.Provider>
  );
}
