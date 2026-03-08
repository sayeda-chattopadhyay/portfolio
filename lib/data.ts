import eCommerceWebsite from "@/public/eCommerce.jpg";
import hotelWebsite from "@/public/holidaze.jpg";
import AiSkillVita from "@/public/AiSillVita.png";
import dashboardWebpage from "@/public/dashboardWebpage.png";
import gamehub from "@/public/gamehub.png";

export const normi = [
  {
    name: "Normi",
    company: "Normi",
    location: "Trondheim, Norway",
    website: "https://normi.no/",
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
      "One place, one upload — AI analyses the job, matches your skills, and generates a tailored CV and cover letter. Efficient, focused, and no back and forth.",
    description:
      "AISkillVita was driven by one question: how does AI actually work under the hood? I wanted to build something real enough to find out. The idea was to make job applications more intentional — upload your CV once, paste a job description, and let the app handle the analysis. It parses your PDF, extracts your experience and skills, scores the match against the role, surfaces gaps, and generates a customised CV and cover letter you can edit in-browser and download as a PDF. Everything stays in one place. What I really gained from building this was everything underneath that flow: how to engineer prompts that produce consistent, structured output, how streaming responses work, how to process PDFs server-side, and how to design an experience around AI that feels reliable rather than unpredictable. It was the first project where I owned every layer end-to-end, and it gave me a solid foundation for integrating AI into real products.",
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
    title: "Holidaze",
    about:
      "My final exam project at Noroff where I built a full accommodation booking platform where travellers can discover and book venues, and hosts can list and manage their properties.",
    description:
      "Holidaze was the project that made everything click. It was my graduation exam at Noroff, and I wanted to build something that felt real — not just a college project. The platform works on two levels: travellers can browse and book venues with a calendar date picker, and registered venue managers get a full admin panel to create, update, and manage their listings and bookings. I designed the full UX in Figma first — wireframes, a style guide, mid-fidelity prototypes — before writing a single line of code. That design-first approach shaped how I build to this day. On the dev side, I used React with Tailwind CSS for styling, and React Date Picker for the calendar. Managing the two distinct user roles and keeping the experience clean for both was the biggest challenge, and one I'm genuinely proud of solving.",
    tags: ["JavaScript", "React", "Tailwind CSS", "React Date Picker", "Figma"],
    imageUrl: hotelWebsite,
    gitHubUrl: "https://github.com/sayeda-chattopadhyay/holidaze",
    liveUrl: "https://enjoy-holidaze.netlify.app/",
  },
  {
    title: "la-boutique",
    about:
      "My first React project — a fully functional eCommerce store where I learned to think in components, manage state, and build something a real user could actually shop from.",
    description:
      "la-boutique was the project where React stopped feeling foreign and started feeling like home. It was a Noroff assignment, but I treated it like a real store. I built out product browsing, search, a shopping cart with add and remove functionality, and a checkout flow. Styling was done with Bootstrap and styled-components, and I used Yup with react-hook-form to make the contact form properly validated — not just cosmetically. Looking back, this project was more about learning how to think in React than about any specific feature. Every bug I hit, every re-render I had to debug, every component I had to redesign — it all built the foundation I still rely on.",
    tags: [
      "JavaScript",
      "React",
      "Bootstrap",
      "Styled Components",
      "Yup",
      "React Hook Form",
    ],
    imageUrl: eCommerceWebsite,
    gitHubUrl: "https://github.com/sayeda-chattopadhyay/la-boutique",
    liveUrl: "https://la-boutique.netlify.app",
  },
  {
    title: "Crypto Dashboard",
    about:
      "A customisable cryptocurrency dashboard I built to learn data visualisation, real-time market data, interactive charts, and drag-and-drop widgets you can rearrange and save.",
    description:
      "This project came out of curiosity about data visualisation and state management. I wanted to go beyond simple list-based UIs and build something that actually moved — charts that updated, widgets that could be dragged around and saved across sessions. I used the CoinGecko API with React Query for efficient data fetching and caching, Recharts for bar, line, and pie charts, and DnD Kit for the drag-and-drop layout. Widget configurations persist in localStorage, so the dashboard remembers your setup on reload. It was also my first serious project with TypeScript, and the discipline it forced me into — thinking through data shapes before writing components — quietly changed how I approach every project since.",
    tags: [
      "React",
      "TypeScript",
      "Recharts",
      "React Query",
      "DnD Kit",
      "CoinGecko API",
    ],
    imageUrl: dashboardWebpage,
    gitHubUrl: "https://github.com/sayeda-chattopadhyay/dashboard",
    liveUrl: "https://chart-dashx.netlify.app/",
  },
  {
    title: "Game Hub",
    about:
      "A game discovery app I built for fun, browse thousands of games, filter by genre or platform, and find your next obsession.",
    description:
      "Game Hub was a purely fun project, but it taught me a lot. I built it to get comfortable with TypeScript in a low-stakes environment — somewhere I could experiment without the pressure of a school deadline or a client. The app pulls from the RAWG API and lets you browse a large catalogue of games, filter by genre, platform, or rating, and search for something specific. The UI is clean and fast, built with Vite for a snappy development experience. What I took away from this project wasn't just the TypeScript practice — it was learning how to structure an app around external API data: how to handle loading states gracefully, keep the UI responsive, and avoid the kind of data-fetching spaghetti that makes projects hard to maintain.",
    tags: ["TypeScript", "React", "Vite", "RAWG API", "CSS Modules"],
    imageUrl: gamehub,
    gitHubUrl: "https://github.com/sayeda-chattopadhyay/video-game-hub",
    liveUrl: "https://video-game-hub-wu6g.vercel.app/",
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
    url: "https://www.linkedin.com/in/sayedac/",
  },
  {
    name: "Email",
    url: "mailto:sayeda.chattopadhyay@gmail.com",
  },
] as const;
