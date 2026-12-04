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
    github: null,
    year: 2025,
    type: "3D Portfolio",
    status: "Latest",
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
    github: null,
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
    link: "https://3-d-portfolio-zeta-seven.vercel.app/",
    github: null,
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
    github: null,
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
    github: null,
    year: 2024,
    type: "Tool",
    status: "Completed",
    featured: false,
    emoji: "✅",
    accentColor: "#fbbf24",
  },
];
