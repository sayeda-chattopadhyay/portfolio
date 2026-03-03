import eCommerceWebsite from "@/public/eCommerce.jpg";
import hotelWebsite from "@/public/holidaze.jpg";

export const links = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About",
    path: "/about",
  },

  // {
  //   name: "Skills",
  //   hash: "#skills",
  // },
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
