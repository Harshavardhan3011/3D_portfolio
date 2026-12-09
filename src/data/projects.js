// src/data/projects.js
// Images live in public/assets/projects so they're served as-is.
const img = (name) => `/assets/projects/${name}`;
const hrms1 = img("HRMS1.jpg");
const hrms2 = img("HRMS2.jpg");
const hrms3 = img("HRMS3.jpg");
const hrms4 = img("HRMS4.jpg");
const hrms5 = img("HRMS5.jpg");
const hrms6 = img("HRMS6.jpg");
const hrms7 = img("HRMS7.jpg");
const portfolioImg = img("portfolioimg.png");
const group1 = img("group1.png");
const group2 = img("group2.png");
const todo1 = img("Todo1.png");
const todo2 = img("Todo2.png");

export const projects = [
{
  "slug": "researchmind",
  "title": "RESEARCHMIND",
  "shortDesc": "Academic paper discovery and PDF analysis",
  "desc": "Academic paper discovery and PDF analysis. Hybrid retrieval and structured study comparison. Evidence-linked research gap hypotheses and report generation.",
  "features": [
    "Academic paper discovery and PDF analysis",
    "Hybrid retrieval and structured study comparison",
    "Evidence-linked research gap hypotheses and report generation"
  ],
  "tech": [
    "React",
    "FastAPI",
    "Python",
    "SQLite",
    "RAG"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/RESEARCHMIND",
  "year": 2026,
  "type": "AI / ML",
  "status": "Completed",
  "featured": true,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Integrated academic release; future direction: broader evaluation and source coverage."
},
{
  "slug": "janaseva",
  "title": "JANASEVA AI",
  "shortDesc": "Government scheme and certificate discovery",
  "desc": "Government scheme and certificate discovery. Official-source explanations and application links. Citizen workspace and source-validation administration.",
  "features": [
    "Government scheme and certificate discovery",
    "Official-source explanations and application links",
    "Citizen workspace and source-validation administration"
  ],
  "tech": [
    "AI",
    "Web APIs"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/JANASEVA-AI",
  "year": 2026,
  "type": "AI / ML",
  "status": "In Progress",
  "featured": true,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Expanding verified regional coverage and production ingestion."
},
{
  "slug": "risklens",
  "title": "RiskLens AI",
  "shortDesc": "Synthetic transaction generation and validation",
  "desc": "Synthetic transaction generation and validation. Explainable rule-based alerts and authenticated analyst API. Case workflows and immutable audit history.",
  "features": [
    "Synthetic transaction generation and validation",
    "Explainable rule-based alerts and authenticated analyst API",
    "Case workflows and immutable audit history"
  ],
  "tech": [
    "React",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Python"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/Risklen-ai",
  "year": 2026,
  "type": "AI / ML",
  "status": "In Progress",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Prototype implementation; further operational testing and deployment validation."
},
{
  "slug": "dragon-up",
  "title": "Dragon Up",
  "shortDesc": "Gaming community interface, news and guild management",
  "desc": "Gaming community interface, news and guild management. YouTube integration and administrative modules. Migration preview with isolated staging schema.",
  "features": [
    "Gaming community interface, news and guild management",
    "YouTube integration and administrative modules",
    "Migration preview with isolated staging schema"
  ],
  "tech": [
    "Next.js",
    "React",
    "PostgreSQL",
    "Prisma"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/Dragon_community",
  "year": 2026,
  "type": "Web App",
  "status": "In Progress",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Data migration, integration configuration and production verification remain."
},
{
  "slug": "skill-gap",
  "title": "SkillGap Analyzer",
  "shortDesc": "Resume and job description skill extraction",
  "desc": "Resume and job description skill extraction. Weighted match scoring and missing-skill prioritization. Learning roadmap and analysis history.",
  "features": [
    "Resume and job description skill extraction",
    "Weighted match scoring and missing-skill prioritization",
    "Learning roadmap and analysis history"
  ],
  "tech": [
    "Python",
    "Flask",
    "SQLite"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/skill_Gap_Analyzer",
  "year": 2026,
  "type": "AI / ML",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Working rule-based application; potential future semantic matching."
},
{
  "slug": "placement",
  "title": "Student Placement Prediction",
  "shortDesc": "Student registration and interview evaluation",
  "desc": "Student registration and interview evaluation. Placement probability and recommendations. Analytics and model metrics.",
  "features": [
    "Student registration and interview evaluation",
    "Placement probability and recommendations",
    "Analytics and model metrics"
  ],
  "tech": [
    "React",
    "Node.js",
    "Express",
    "Python"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/placement-prediction",
  "year": 2026,
  "type": "AI / ML",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Implemented full-stack application; future model validation."
},
{
  "slug": "mystery",
  "title": "AI Mystery Room",
  "shortDesc": "AI-generated mystery cases",
  "desc": "AI-generated mystery cases. Clue discovery, hints and scoring. Backend validation and unit tests.",
  "features": [
    "AI-generated mystery cases",
    "Clue discovery, hints and scoring",
    "Backend validation and unit tests"
  ],
  "tech": [
    "React",
    "Express",
    "MongoDB",
    "Gemini"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/ai-mystery-room",
  "year": 2026,
  "type": "AI / ML",
  "status": "In Progress",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Live integration and production configuration require verification."
},
{
  "slug": "macrosnap",
  "title": "MacroSnap",
  "shortDesc": "Meal photo or text interpretation",
  "desc": "Meal photo or text interpretation. Conversation context. WhatsApp summary integration.",
  "features": [
    "Meal photo or text interpretation",
    "Conversation context",
    "WhatsApp summary integration"
  ],
  "tech": [
    "Python",
    "Streamlit",
    "Gemini",
    "Twilio"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/ai-chatbot",
  "year": 2026,
  "type": "AI / ML",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Documented application; external integrations require configured credentials."
},
{
  "slug": "novaedge",
  "title": "NovaEdge Academy",
  "shortDesc": "Responsive academy website",
  "desc": "Responsive academy website. Program tracks and course catalog. Inquiry forms and reusable components.",
  "features": [
    "Responsive academy website",
    "Program tracks and course catalog",
    "Inquiry forms and reusable components"
  ],
  "tech": [
    "Next.js",
    "TypeScript",
    "Tailwind CSS"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/NovaEdge",
  "year": 2026,
  "type": "Web App",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Frontend implementation; backend integration is a possible extension."
},
{
  "slug": "studybot",
  "title": "StudyBot Notifications",
  "shortDesc": "Recurring task scheduling",
  "desc": "Recurring task scheduling. Desktop and Telegram notifications. Priority and history management.",
  "features": [
    "Recurring task scheduling",
    "Desktop and Telegram notifications",
    "Priority and history management"
  ],
  "tech": [
    "Python",
    "SQLite",
    "APScheduler"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/StudyBot_notifications",
  "year": 2026,
  "type": "Tool",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Documented scheduler implementation; future enhancements optional."
},
{
  "slug": "ryu",
  "title": "Ryu Instagram Notify",
  "shortDesc": "Profile monitoring and Discord notifications",
  "desc": "Profile monitoring and Discord notifications. Media relay and duplicate handling.",
  "features": [
    "Profile monitoring and Discord notifications",
    "Media relay and duplicate handling"
  ],
  "tech": [
    "Python",
    "Discord"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/Ryu_insta_notify",
  "year": 2026,
  "type": "Tool",
  "status": "Completed",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Documented bot implementation; ongoing integration reliability depends on external services."
},
{
  "slug": "rudra",
  "title": "RUDRA Discord Bot",
  "shortDesc": "Modular command and event architecture",
  "desc": "Modular command and event architecture. Server management and security modules. Database abstraction.",
  "features": [
    "Modular command and event architecture",
    "Server management and security modules",
    "Database abstraction"
  ],
  "tech": [
    "TypeScript",
    "Discord.js",
    "SQLite"
  ],
  "images": [],
  "link": null,
  "github": "https://github.com/Harshavardhan3011/Rudrabot-god-mode",
  "year": 2026,
  "type": "Tool",
  "status": "In Progress",
  "featured": false,
  "emoji": "◆",
  "accentColor": "#00ff88",
  "next": "Boilerplate and modules; end-to-end command coverage needs verification."
},
  {
    slug: "3d-portfolio",
    title: "3D Gamer × Developer Portfolio",
    shortDesc: "A scroll-driven WebGL journey: one 3D world that reshapes itself as you move through every section.",
    desc: "This site. A single continuous scroll experience where a live Three.js world — a crystal core orbited by three blade-like light rings — morphs, recolours and warps in sync with each section, layered under GSAP-choreographed content.",
    features: [
      "Sliced-screen cinematic intro",
      "Scroll-synced 3D world with bloom post-processing",
      "Skill globe rendered inside the scene",
      "Pinned horizontal project gallery with 3D card rotation",
      "Scroll-rotated 3D game carousel with a clip player",
      "Lenis smooth scrolling + GSAP ScrollTrigger",
      "Lighter rendering path for mobile devices",
      "Deep links for every section",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Three.js", "React Three Fiber", "Drei", "GSAP", "Lenis"],
    images: [portfolioImg],
    link: "https://3-d-portfolio-zeta-seven.vercel.app/",
    github: "https://github.com/Harshavardhan3011/3D_portfolio",
    year: 2025,
    type: "3D Portfolio",
    status: "Completed",
    featured: true,
    emoji: "🌐",
    accentColor: "#00ff88",
  },
  {
    slug: "hrms",
    title: "HRMS — Human Resource Management System",
    shortDesc: "Full-featured HRMS dashboard with admin, HR, employee roles, attendance, leave, and payroll.",
    desc: "A complete Human Resource Management System with role-based navigation for Admin, HR, and Employee. Includes attendance management, leave requests, payroll simulation, and department tracking.",
    features: [
      "Admin, HR & Employee role-based dashboards",
      "Attendance tracking system",
      "Leave management & approvals",
      "Payroll simulation module",
      "Responsive design for all screen sizes",
      "Clean UI with Tailwind CSS",
    ],
    tech: ["React", "Tailwind CSS", "Vite"],
    images: [hrms1, hrms2, hrms3, hrms4, hrms5, hrms6, hrms7],
    link: "https://human-resource-management-system-gold.vercel.app/login",
    github: "https://github.com/Harshavardhan3011/HRMS",
    year: 2025,
    type: "Web App",
    status: "Completed",
    featured: true,
    emoji: "📊",
    accentColor: "#06b6d4",
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio Website",
    shortDesc: "Responsive portfolio showcasing projects, skills, and resume with clean modern UI.",
    desc: "A personal portfolio website built with React and Tailwind CSS to showcase projects, skills, education, and contact information. Features smooth animations, responsive design, and modern card layouts.",
    features: [
      "Animated hero section",
      "Project showcase with filters",
      "Skills progress display",
      "Education timeline",
      "Contact form with EmailJS",
      "Fully responsive layout",
    ],
    tech: ["React", "Tailwind CSS", "Vite"],
    images: [portfolioImg],
    link: null,
    github: "https://github.com/Harshavardhan3011/portfolio",
    year: 2025,
    type: "Portfolio",
    status: "Completed",
    featured: false,
    emoji: "🚀",
    accentColor: "#a78bfa",
  },
  {
    slug: "feedback-form",
    title: "Feedback Form Website",
    shortDesc: "Modern feedback form with validation, clean UI, and real-time error handling.",
    desc: "A feature-rich feedback form application with form validation using Formik and Yup, responsive design, and clean user experience.",
    features: [
      "Real-time form validation",
      "Formik + Yup schema validation",
      "Responsive feedback UI",
      "Success/error state handling",
      "Clean Bootstrap styling",
    ],
    tech: ["React", "Formik", "Yup", "Bootstrap"],
    images: [group1, group2],
    link: "https://feedback-form-iota-fawn.vercel.app/",
    github: "https://github.com/Harshavardhan3011/Feedback_form",
    year: 2025,
    type: "Form / UI",
    status: "Completed",
    featured: false,
    emoji: "📝",
    accentColor: "#34d399",
  },
  {
    slug: "todo",
    title: "To Do List App",
    shortDesc: "Clean productivity task manager with add, delete, and complete functionality.",
    desc: "A productivity-focused To Do List application with task management features including add, delete, and mark complete. Built with React and clean UI.",
    features: [
      "Add, edit, and delete tasks",
      "Mark tasks as complete",
      "Local state management",
      "Clean minimalist UI",
      "Mobile responsive",
    ],
    tech: ["React", "Tailwind CSS"],
    images: [todo1, todo2],
    link: "https://to-do-list-nine-rosy-67.vercel.app/",
    github: "https://github.com/Harshavardhan3011/to_do_list",
    year: 2024,
    type: "Tool",
    status: "Completed",
    featured: false,
    emoji: "✅",
    accentColor: "#fbbf24",
  },
];
