# Sayeda Chattopadhyay — Portfolio

![Homepage Preview](public/sayedaPortfolio.png)

Personal portfolio website built with Next.js 15, showcasing my work as a Full-Stack Developer with a background in UX design.

🌐 **Live site:** [sayedachattopadhyay.com](https://sayedachattopadhyay.com/)

---

## Table of Contents

- [About](#about)
- [Pages](#pages)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Features](#features)
- [Contact](#contact)

---

## About

This is my personal portfolio — a space to share who I am, what I've built, and how I work. It covers my professional experience at Normi, personal and school projects, skills, and a way to get in touch.

---

## Pages

| Route       | Description                                                                |
| ----------- | -------------------------------------------------------------------------- |
| `/`         | Home — introduction, skills, current work at Normi, and a link to projects |
| `/about`    | Background, journey, process, and CV download                              |
| `/projects` | Featured project (AISkillVita) + grid of all projects                      |
| `/contact`  | Contact methods — email, LinkedIn, GitHub                                  |

---

## Tech Stack

| Category   | Tool                           |
| ---------- | ------------------------------ |
| Framework  | Next.js 15 (App Router)        |
| Language   | TypeScript 5                   |
| Styling    | Tailwind CSS v4                |
| Animations | Framer Motion (`motion/react`) |
| Icons      | React Icons                    |
| Linting    | ESLint 9                       |
| Deployment | Vercel                         |

---

## Project Structure

```
├── app/
│   ├── components/       # Reusable UI components
│   ├── about/            # About page
│   ├── projects/         # Projects page
│   ├── contact/          # Contact page
│   ├── layout.tsx        # Root layout (header, footer, theme switch)
│   └── page.tsx          # Home page
│
├── lib/
│   └── data.ts           # All site content (projects, skills, experience, links)
│
└── public/               # Static assets (images, CV)
```

> All content lives in `lib/data.ts` — to update projects, skills, or experience, edit that file.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Features

- Dark mode support
- Fully responsive — mobile first
- Scroll-based animations
- Featured + grid layout for projects
- Expandable project detail cards
- CV download

---

## Contact

- LinkedIn: [sayeda-chattopadhyay](https://www.linkedin.com/in/sayedac/)
- Email: sayeda.chattopadhyay@gmail.com
- GitHub: [sayeda-chattopadhyay](https://github.com/sayeda-chattopadhyay)
