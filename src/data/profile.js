// ============================================
// Profile Data — Sourced from LinkedIn + Resume
// ============================================

export const profile = {
    name: "Satyam Kumar",
    firstName: "Satyam",
    lastName: "Kumar",
    headline: "Aspiring Software Developer | Pre-Final Year CS Student",
    taglines: [
        "Software Developer",
        "ML Enthusiast",
        "Full-Stack Builder",
        "Problem Solver",
    ],
    location: "Bengaluru, Karnataka, India",
    summary:
        "Computer Science student with a strong foundation in software development, data structures, algorithms, and machine learning. Passionate about building scalable web applications and intelligent data-driven systems. Dedicated to continuous growth and contributing to impactful projects.",
    avatar: "/images/avatar.jpg", // ✅ Avatar added

    // ---- Contact & Social ----
    contact: {
        email: "satyamsin004@gmail.com",
        phone: "+91-9162751530",
        linkedin: "https://www.linkedin.com/in/satyam-kumar-020283248/",
        github: "https://github.com/Satyamsin004",
        leetcode: "https://leetcode.com/Roaringsatyam",
    },

    // ---- Skills (grouped by category) ----
    skills: [
        { name: "Python", category: "Languages", level: 90, iconName: "SiPython" },
        { name: "Java", category: "Languages", level: 85, iconName: "SiOpenjdk" },
        { name: "C/C++", category: "Languages", level: 80, iconName: "SiCplusplus" },
        { name: "JavaScript", category: "Languages", level: 88, iconName: "SiJavascript" },
        { name: "React.js", category: "Frontend", level: 90, iconName: "SiReact" },
        { name: "HTML5", category: "Frontend", level: 92, iconName: "SiHtml5" },
        { name: "CSS3", category: "Frontend", level: 90, iconName: "SiCss3" },
        { name: "REST APIs", category: "Backend", level: 85, iconName: "SiFastapi" }, // General representation
        { name: "MySQL", category: "Databases", level: 78, iconName: "SiMysql" },
        { name: "SQL", category: "Databases", level: 80, iconName: "SiPostgresql" },
        { name: "Scikit-learn", category: "ML / AI", level: 82, iconName: "SiScikitlearn" },
        { name: "TensorFlow", category: "ML / AI", level: 70, iconName: "SiTensorflow" },
        { name: "Pandas", category: "ML / AI", level: 85, iconName: "SiPandas" },
        { name: "NumPy", category: "ML / AI", level: 85, iconName: "SiNumpy" },
        { name: "Git", category: "Tools", level: 88, iconName: "SiGit" },
        { name: "Figma", category: "Tools", level: 70, iconName: "SiFigma" },
        { name: "VS Code", category: "Tools", level: 95, iconName: "SiVisualstudiocode" },
        { name: "Data Structures", category: "CS Fundamentals", level: 88, iconName: "SiLevelsdotfyi" },
        { name: "Algorithms", category: "CS Fundamentals", level: 85, iconName: "SiLeetcode" },
        { name: "OOP", category: "CS Fundamentals", level: 88, iconName: "SiCodereview" },
    ],

    // ---- Education ----
    education: [
        {
            institution: "Atria Institute of Technology",
            degree: "Bachelor of Engineering",
            field: "Computer Science",
            location: "Bengaluru",
            startDate: "Aug 2023",
            endDate: "Aug 2027",
            grade: "8.78 / 10.0 CGPA",
            description: "Pre-final year student pursuing BE in Computer Science.",
        },
        {
            institution: "Sainik School Nalanda",
            degree: "Matriculation & Intermediate",
            field: "PCM (Physics, Chemistry, Mathematics)",
            location: "Nalanda, Bihar",
            startDate: "2015",
            endDate: "2022",
            grade: "",
            description:
                "Completed schooling with focus on discipline, academics, and extracurricular excellence.",
        },
    ],

    // ---- Projects ----
    projects: [
        {
            title: "Soil Analysis & Crop Recommendation System",
            tech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
            year: "2025",
            description:
                "End-to-end ML pipeline that classifies soil types and recommends optimal crops using agricultural datasets.",
            highlights: [
                "Improved prediction accuracy by 18% via feature engineering & hyperparameter tuning",
                "Processed and analyzed 10,000+ dataset samples",
                "Evaluated multiple supervised learning algorithms with cross-validation",
            ],
            link: null,
            image: "/images/soil.png", // ✅
            color: "#22c55e",
        },
        {
            title: "Smart Waste Segregation Dashboard",
            tech: ["Python", "React.js", "Machine Learning", "REST APIs"],
            year: "2025",
            description:
                "AI-powered waste classification dashboard integrating ML predictions with a React-based frontend.",
            highlights: [
                "Reduced API request latency by 35% through optimized request handling",
                "Built backend REST APIs in Python for classification results",
                "Designed modular UI components and responsive layouts",
            ],
            link: null,
            image: "/images/waste.png", // ✅
            color: "#3b82f6",
        },
        {
            title: "Bangalore Escape — Travel Guide Web App",
            tech: ["React.js", "JavaScript", "HTML5", "CSS3"],
            year: "2023",
            description:
                "Travel recommendation web app featuring curated destinations and interactive UI components.",
            highlights: [
                "Implemented dynamic routing and reusable React components",
                "Integrated map-based navigation and location filtering",
                "Optimized frontend rendering and state management",
            ],
            link: null,
            image: "/images/travel.png", // ✅
            color: "#f59e0b",
        },
    ],

    // ---- Certifications ----
    certifications: [
        {
            title: "Programming using Java",
            issuer: "Infosys Springboard",
            date: "Oct 2024",
        },
        {
            title: "Programming in C",
            issuer: "Infosys",
            date: "2024",
        },
    ],

    // ---- Experience / Volunteering ----
    experience: [
        {
            role: "NCC Cadet — 'A' & 'B' Certificate Holder",
            organization: "National Cadet Corps (NCC), India",
            startDate: "May 2015",
            endDate: "Jun 2022",
            description:
                "Demonstrated leadership, discipline, and teamwork through rigorous training and national-level camps.",
            type: "volunteering",
        },
        {
            role: "Student Volunteer",
            organization: "Ek Bharat Shreshtha Bharat (EBSB) Club",
            startDate: "Jun 2019",
            endDate: "Jul 2019",
            description:
                "Participated in cultural exchange programs promoting national integration.",
            type: "volunteering",
        },
    ],

    // ---- Achievements ----
    achievements: [
        "Solved 100+ Data Structures and Algorithms problems on LeetCode",
        "Earned NCC 'A' and 'B' Certificates — leadership, discipline, teamwork",
        "Represented Sainik School Nalanda in the Central Zone Hockey Championship — Secured 2nd place",
    ],
};
