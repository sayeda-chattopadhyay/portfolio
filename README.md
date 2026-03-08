# Sayeda Chattopadhyay — Portfolio

![Homepage Preview](public/sayedaPortfolio.png)

Personal portfolio website built with Next.js 15, showcasing my work as a Full-Stack Developer with a background in UX design.

🌐 **Live site:** [sayedachattopadhyay.com](https://sayedachattopadhyay.com/)

---

## Table of Contents

- [About](#about)
- [Functionalities](#functionalities)
- [Pages](#pages)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [Contact](#contact)

---

## About

This is my personal portfolio — a space to share who I am, what I've built, and how I work. It covers my professional and personal experience, projects, skills, and a way to get in touch.

---

## Functionalities

- Five projects displayed as cards with GitHub and live site links
- Featured project highlighted at the top, remaining projects in a grid
- View and download CV
- Contact via email, LinkedIn, or GitHub

---

## Pages

| Route       | Description                                                       |
| ----------- | ----------------------------------------------------------------- |
| `/`         | Home — introduction, skills, current work, and a link to projects |
| `/about`    | Background, journey, process, and CV download                     |
| `/projects` | Featured project (AISkillVita) + grid of all projects             |
| `/contact`  | Contact methods — email, LinkedIn, GitHub                         |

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
