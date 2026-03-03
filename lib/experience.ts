export type ExperienceEntry = {
  title: string;
  company: string;
  date: string;
  description: string;
  challenges?: string;
  learnings?: string;
  achievements?: string[];
  metrics?: string[];
};

export const experienceTabData: ExperienceEntry[] = [
  {
    title: "Front-end Developer and UX Designer",
    company: "Normi",
    date: "2024 — Present",
    description:
      "I contribute as a full-stack developer with a frontend specialization, delivering end-to-end features from intuitive user interfaces to API integration and data-layer implementation.",
    challenges:
      "The main challenge was to ensure a seamless user experience across multiple devices and browsers while maintaining performance and accessibility standards.",
    learnings:
      "This experience reinforced the importance of user-centric design and the need for continuous testing and optimization to deliver a high-quality product that meets user needs and expectations.",
    achievements: [
      "Successfully launched the new user interface, resulting in a 20% increase in user engagement and positive feedback from users.",
      "Implemented a new feature that allowed users to customize their dashboard, leading to a 15% increase in user retention.",
      "Collaborated with the backend team to optimize API performance, reducing load times by 30% and improving overall user experience.",
    ],
    metrics: [
      "Increased user engagement by 20% after launching the new user interface.",
    ],
  },
  {
    title: "Frontend-utvikler & UX Designer",
    company: "STEM-ABCS AS",
    date: "2023 — 2024",
    description:
      "Designed and developed web applications and delivered consulting services in web development. Performed accessibility evaluations to ensure websites were usable and inclusive for people with diverse abilities.",
    challenges:
      "Placeholder — describe a challenge you faced here, e.g. balancing client expectations with technical constraints.",
    learnings:
      "Placeholder — what did you learn or grow from in this role? e.g. deepened understanding of accessibility standards and consulting communication.",
    achievements: [
      "Placeholder — add a specific achievement here",
      "Placeholder — add another achievement here",
    ],
    metrics: ["Placeholder — e.g. Delivered 3 client projects on time and within scope"],
  },
  {
    title: "Operations & Technology Leadership",
    company: "HDFC Bank & ICICI Bank",
    date: "2006 — 2012",
    description:
      "Developed strategies, set operational guidelines, and adjusted plans based on data and market insights. Reviewed and approved credit card applications in compliance with banking policies and procedures.",
    challenges:
      "Placeholder — e.g. Managing high-volume operations while maintaining accuracy and compliance across two large banking institutions.",
    learnings:
      "Placeholder — e.g. Developed strong analytical thinking, attention to detail, and the ability to make data-driven decisions under pressure.",
    achievements: [
      "Placeholder — add a specific achievement here",
      "Placeholder — add another achievement here",
    ],
    metrics: ["Placeholder — e.g. Reviewed and processed X applications per month with Y% accuracy"],
  },
  {
    title: "Sales Coordinator & Customer Care Executive",
    company: "Mother Dairy India Ltd & The World of Titan",
    date: "2003 — 2007",
    description:
      "Across both roles, I built strong foundations in operations, data management, and customer relations. At Mother Dairy, I generated daily, weekly, and monthly sales reports, monitored stock and supply chain points, coordinated HR matters with head office, and presented detailed sales performance and competitor analyses at ASM meetings. At Titan, I managed billing and stock updates, handled customer complaints with professionalism, and maintained business and bank correspondence.",
    challenges:
      "Placeholder — e.g. Handling customer complaints professionally while maintaining smooth daily operations and accurate reporting.",
    learnings:
      "Placeholder — e.g. Built strong communication, organisational, and data management skills that formed the foundation of my professional career.",
    achievements: [
      "Placeholder — add a specific achievement here",
      "Placeholder — add another achievement here",
    ],
    metrics: ["Placeholder — e.g. Maintained X% customer satisfaction score"],
  },
];
