import dummy_profile from './dummy_profile.png'


  export const dummyResumeData = [
    {
        // ---------------------- Resume 1 ----------------------
        personal_info: {
            full_name: "Kumari Khushbu",
            email: "khushbu.dev@gmail.com",
            phone: "9876543210",
            location: "Jabalpur, India",
            linkedin: "https://www.linkedin.com/in/khushbu",
            website: "https://khushbu.dev",
            profession: "Full Stack Developer",
            image: dummy_profile
        },
        _id: "1",
        userId: "u1",
        title: "Khushbu's Resume",
        public: true,
        professional_summary:
            "Motivated Full Stack Developer skilled in building scalable web applications using React, Node.js, and MongoDB. Passionate about problem-solving and modern web technologies.",
        skills: ["JavaScript", "React", "Node.js", "MongoDB", "Express", "Git", "Tailwind CSS"],
        experience: [
            {
                company: "TechNova Solutions",
                position: "Full Stack Developer Intern",
                start_date: "2024-01",
                end_date: "Present",
                description: "Built responsive web apps and REST APIs, improving performance by 30%.",
                is_current: true,
                _id: "e1"
            }
        ],
        education: [
            {
                institution: "RGPV University",
                degree: "B.Tech",
                field: "Computer Science",
                graduation_date: "2026",
                gpa: "8.5",
                _id: "ed1"
            }
        ],
        template: "minimal-image",
        accent_color: "#3B82F6",
        project: [
            {
                name: "CampusCloset",
                type: "Marketplace Web App",
                description: "A platform for students to buy/sell second-hand items using React and Node.js.",
                _id: "p1"
            }
        ]
    },

    {
        // ---------------------- Resume 2 ----------------------
        personal_info: {
            full_name: "Ayush Sharma",
            email: "ayush.sharma@gmail.com",
            phone: "9123456780",
            location: "Bhopal, India",
            linkedin: "https://linkedin.com/in/ayush",
            website: "https://ayush.dev",
            profession: "Frontend Developer",
            image: dummy_profile
        },
        _id: "2",
        userId: "u2",
        title: "Ayush's Resume",
        public: true,
        professional_summary:
            "Creative Frontend Developer with strong expertise in React and UI/UX design, focused on building user-friendly applications.",
        skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind", "Figma"],
        experience: [
            {
                company: "PixelCraft Labs",
                position: "Frontend Developer",
                start_date: "2023-06",
                end_date: "Present",
                description: "Developed reusable UI components and improved UX.",
                is_current: true,
                _id: "e2"
            }
        ],
        education: [
            {
                institution: "LNCT Bhopal",
                degree: "B.Tech",
                field: "IT",
                graduation_date: "2025",
                gpa: "8.2",
                _id: "ed2"
            }
        ],
        template: "minimal-image",
        accent_color: "#6366F1",
        project: [
            {
                name: "Portfolio Website",
                type: "Personal Website",
                description: "Modern responsive portfolio built with React and Tailwind.",
                _id: "p2"
            }
        ]
    },

    {
        // ---------------------- Resume 3 ----------------------
        personal_info: {
            full_name: "Dimple Verma",
            email: "dimple.verma@gmail.com",
            phone: "9012345678",
            location: "Indore, India",
            linkedin: "https://linkedin.com/in/dimple",
            website: "https://dimple.dev",
            profession: "Backend Developer",
            image: dummy_profile
        },
        _id: "3",
        userId: "u3",
        title: "Dimple's Resume",
        public: true,
        professional_summary:
            "Backend Developer experienced in building secure APIs and scalable systems using Node.js and MongoDB.",
        skills: ["Node.js", "Express", "MongoDB", "SQL", "Docker"],
        experience: [
            {
                company: "DataCore Systems",
                position: "Backend Developer",
                start_date: "2022-07",
                end_date: "Present",
                description: "Developed REST APIs and optimized database queries.",
                is_current: true,
                _id: "e3"
            }
        ],
        education: [
            {
                institution: "DAVV University",
                degree: "B.Sc",
                field: "Computer Science",
                graduation_date: "2024",
                gpa: "8.0",
                _id: "ed3"
            }
        ],
        template: "minimal-image",
        accent_color: "#F59E0B",
        project: [
            {
                name: "API Monitoring Tool",
                type: "Dev Tool",
                description: "Tool for monitoring API performance and uptime.",
                _id: "p3"
            }
        ]
    },

    {
        // ---------------------- Resume 4 ----------------------
        personal_info: {
            full_name: "Ananya Gupta",
            email: "ananya.gupta@gmail.com",
            phone: "9988776655",
            location: "Delhi, India",
            linkedin: "https://linkedin.com/in/ananya",
            website: "https://ananya.dev",
            profession: "Software Engineer",
            image: dummy_profile
        },
        _id: "4",
        userId: "u4",
        title: "Ananya's Resume",
        public: true,
        professional_summary:
            "Aspiring Software Engineer with strong DSA and problem-solving skills, aiming to build efficient and scalable systems.",
        skills: ["C++", "DSA", "JavaScript", "React", "SQL"],
        experience: [
            {
                company: "CodeTech Pvt Ltd",
                position: "Software Engineer Intern",
                start_date: "2024-05",
                end_date: "Present",
                description: "Worked on frontend features and improved performance.",
                is_current: true,
                _id: "e4"
            }
        ],
        education: [
            {
                institution: "Delhi Technical University",
                degree: "B.Tech",
                field: "CSE",
                graduation_date: "2026",
                gpa: "8.8",
                _id: "ed4"
            }
        ],
        template: "minimal-image",
        accent_color: "#EC4899",
        project: [
            {
                name: "Resume Analyzer",
                type: "AI Tool",
                description: "A tool that analyzes resumes and provides scoring and suggestions.",
                _id: "p4"
            }
        ]
    }
];