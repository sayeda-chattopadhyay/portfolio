import eCommerceWebsite from "@/public/eCommerce.jpg";
import hotelWebsite from "@/public/holidaze.jpg";
import AiSkillVita from "@/public/AiSillVita.png";

export const normi = [
  {
    name: "Normi",
    company: "Normi",
    location: "Trondheim, Norway",
    website:"https://normi.no/",
    jobTitle: "Full-Stack Developer (Frontend Specialisation)",
    duration: "May 2024 – Present",
    description:
      "Working as a full-stack developer with a frontend focus, building internal tools and dashboards that support organisational workflows at scale.",
    responsibilities: [
      "Architected organisational dashboards with real-time metrics, team management, AI usage analytics, and role-based access control (RBAC).",
      "Built an AI-powered Job Spec Builder — users upload rough notes and the tool generates structured job listings using the OpenAI API and Vercel AI SDK.",
      "Designed and owned the database schema and Prisma ORM layer, writing optimised queries and managing PostgreSQL migrations.",
      "Built a scalable reusable component library with ShadCN and Tailwind CSS, improving development velocity and design consistency.",
      "Implemented authentication and session management using NextAuth.js (OAuth 2.0 / JWT) with role-based access control.",
      "Refactored legacy codebases for improved performance, maintainability, and type safety using TypeScript best practices.",
      "Collaborated in an agile team — sprint planning, code reviews, and technical decision-making with designers, backend engineers, and product managers.",
    ],
    technologies: [
      "Next.js 15",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Styled Components",
      "PostgreSQL",
      "Prisma ORM",
      "OpenAI API",
      "Vercel AI SDK",
      "NextAuth.js",
      "Vercel",
      "Bitbucket",
    ],
  },
] as const;

export const links = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About",
    path: "/about",
  },

  {
    name: "Projects",
    path: "/projects",
  },
  {
    name: "Contact",
    path: "/contact",
  },
] as const;

export const projectsData = [
  {
    title: "AISkillVita",
    about:
      "An AI-powered tool that helps job seekers create tailored CVs and cover letters by analysing job postings and matching them against their existing skills.",
    description:
      "AISkillVita is a personal project I built to explore real-world AI integration. Users upload their PDF CV once and the app parses and structures their professional information, then analyses any job posting to produce a fit score, highlight skill matches, and flag gaps. From there, it generates a customised CV and cover letter for that specific role, with in-browser editing and one-click PDF download. Building this gave me hands-on experience with PDF processing, streaming AI responses, and designing a smooth end-to-end user flow around generative AI.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vercel AI SDK",
      "Google Gemini API",
      "PDF Processing",
    ],
    imageUrl: AiSkillVita,
    gitHubUrl: "https://github.com/sayeda-chattopadhyay/aiskillvita",
    liveUrl: "https://aiskillvita.vercel.app/",
  },
  {
    title: "Project Four",
    about: "Placeholder — replace with your project description once ready.",
    description:
      "Full description coming soon. This project will showcase another piece of your work.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    imageUrl: eCommerceWebsite,
    gitHubUrl: "https://github.com/sayeda-chattopadhyay",
    liveUrl: "#",
  },
  {
    title: "Project Five",
    about: "Placeholder — replace with your project description once ready.",
    description:
      "Full description coming soon. This project will showcase another piece of your work.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    imageUrl: hotelWebsite,
    gitHubUrl: "https://github.com/sayeda-chattopadhyay",
    liveUrl: "#",
  },
  {
    title: "la-boutique",
    about:
      "This e-commerce website delivers a user-friendly experience, allowing seamless product exploration, search, and purchase.",
    description:
      "As part of a Noroff assignment, I created la-Boutique, an intuitive, functional, and responsive eCommerce website using React. Users can effortlessly add items to their cart and enjoy flexibility with options to add or remove selected products. The site is styled with Bootstrap and styled components, ensuring a seamless user experience. To enhance data validation, I incorporated a validated contact form utilizing Yup and react-hook-form. This project marked my initiation into React application development, and its implementation presented a valuable learning experience.",
    tags: ["JavaScript", "React", "Bootstrap", "styled-components", "Yup"],
    imageUrl: eCommerceWebsite,
    gitHubUrl: "https://github.com/sayeda-chattopadhyay/la-boutique",
    liveUrl: "https://la-boutique.netlify.app",
  },
  {
    title: "Holidaze",
    about:
      "This dual-purpose vacation website allows users to lease their own venues as well as reserve accommodations for their holidays.",
    description:
      "Holidaze, my final project for Noroff's front-end development course, introduces a new front-end application for an accommodation booking site. It features a user-friendly interface for booking holidays and an admin panel for venue registration and booking management. The project embraces modern front-end workflows, utilizing Gantt charts, Kanban boards, and mid-fidelity prototypes in Figma. Crafted with React.js and styled with Tailwind CSS, the website boasts a seamless user experience. Formik handles state management and form validation, while the integration of React Date Picker adds a sophisticated calendar feature. This comprehensive endeavor reflects not just technical proficiency but also a genuine enjoyment of the creative process, marking a milestone in my front-end development journey.",
    tags: ["javascript", "React", "Taiwind", "Formik"],
    imageUrl: hotelWebsite,
    gitHubUrl: "https://github.com/sayeda-chattopadhyay/holidaze",
    liveUrl: "https://enjoy-holidaze.netlify.app/",
  },
] as const;

export const skillsTabData = [
  {
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind",
      "Bootstrap",
      "Styled-components",
      "Framer Motion",
      "React Query",
      "Recharts",
      "React Router",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Next.js API Routes",
      "Authentication",
      "JWT",
      "Zod",
    ],
  },
  {
    title: "Database",
    items: ["MongoDB", "PostgreSQL", "Prisma"],
  },
  {
    title: "AI",
    items: [
      "Vercel AI SDK",
      "Google Gemini API",
      "LLM Integration",
      "PDF Processing",
      "Prompt Engineering",
      "Streaming Responses",
    ],
  },
  {
    title: "UX / UI",
    items: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "User Research",
      "Usability Testing",
      "Accessibility (WCAG)",
      "Responsive Design",
      "Design Systems",
    ],
  },
  {
    title: "Others",
    items: ["Git & GitHub", "Debugging & Testing", "Agile / Scrum", "jspdf"],
  },
] as const;

export const educationTabData = [
  {
    degree: "Front-End Development",
    institution: "Noroff School of technology and digital media, Norway",
    date: "2021 — 2023",
  },
  {
    degree: "UX Design",
    institution: "Noroff School of technology and digital media, Norway",
    date: "2020 — 2021",
  },
  {
    degree: "Bachelor of Science Degree",
    institution: "University of Calcutta, India",
    date: "2000 — 2003",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Research",
    description: "Understanding users, their needs, and the problem space.",
  },
  {
    step: "02",
    title: "Design",
    description: "Wireframes & prototypes to visualize the solution.",
  },
  {
    step: "03",
    title: "Develop",
    description: "Clean, responsive code that brings designs to life.",
  },
  {
    step: "04",
    title: "Test",
    description: "Usability testing & iteration to refine the product.",
  },
] as const;

export const caseStudies = [
  {
    title: "Holidaze — Booking Platform",
    summary:
      "Redesigned the booking experience to improve usability and conversion rates.",
    tags: ["UX Research", "Figma", "React"],
    image: "/placeholder-case1.jpg",
  },
  {
    title: "La Boutique — E-Commerce",
    summary:
      "Improved the checkout flow to reduce cart abandonment and enhance the shopping experience.",
    tags: ["User Testing", "Wireframing", "UI Design"],
    image: "/placeholder-case2.jpg",
  },
] as const;

export const beyondCode = [
  {
    label: "Home Baker",
    icon: "cake",
    tagline: "Stress bakes. Always experimenting with flavours.",
  },
  { label: "Painting", icon: "palette", tagline: "Where ideas become colour." },
  {
    label: "Badminton",
    icon: "badminton",
    tagline: "Fast, focused, and a bit competitive.",
  },
  {
    label: "Learning Norwegian",
    icon: "language",
    tagline: "Slowly but surely — og jeg elsker det.",
  },
  {
    label: "Reading",
    icon: "book",
    tagline: "Always something on the nightstand.",
  },
  {
    label: "Art & Craft",
    icon: "scissors",
    tagline: "Making things with hands keeps me grounded.",
  },
];

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/sayeda-chattopadhyay",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/sayeda-chattopadhyay/",
  },
  {
    name: "Email",
    url: "mailto:sayeda.chattopadhyay@gmail.com",
  },
] as const;
