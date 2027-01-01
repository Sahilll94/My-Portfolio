<p align="center">
  <a href="https://devbysahil.com/">
    <img src="./public/profile_photo_clean.webp" alt="Sahil" width="112" />
  </a>
</p>

<h1 align="center">Dev by Sahil</h1>

<p align="center">
  <strong>Software Development Engineer</strong><br />
  Backend engineering, real-time systems and full-stack products
</p>

<p align="center">
  <a href="https://devbysahil.com/"><strong>devbysahil.com</strong></a>
  &nbsp;|&nbsp;
  <a href="https://devbysahil.com/resume">Resume</a>
  &nbsp;|&nbsp;
  <a href="https://www.linkedin.com/in/sahilll94/">LinkedIn</a>
  &nbsp;|&nbsp;
  <a href="mailto:contact@devbysahil.com">Email</a>
</p>

## About me

I am a Software Development Engineer at PinSec.AI in Chennai, India, and a Computer Science and Engineering graduate from SRM Institute of Science and Technology.

I build backend services, real-time financial platforms and full-stack applications. My work includes secure API development, database design, WebSockets, financial data integrations, local LLMs and production deployments. I also contribute to open-source projects and mentor developers.

## Selected projects

A few of the applications featured on the portfolio. Select a preview to visit the project.

| Travel-Book | Stock Market Portfolio Tracker |
| :--- | :--- |
| [![Travel-Book application preview](./public/projects/previews/travel-book.webp)](https://travelbook.devbysahil.com/) | [![Stock Market Portfolio Tracker application preview](./public/projects/previews/stock-market-portfolio-tracker.webp)](https://portfoliotrack.devbysahil.com/) |
| An open-source travel journal with stories, media, profiles, authentication and offline support. Built with React, Node.js, MongoDB and AWS EC2. | A stock investment tracker with holdings, transactions, live market prices and portfolio analytics. Built with React, Node.js, MongoDB and Docker. |
| [Live demo](https://travelbook.devbysahil.com/) · [Source](https://github.com/Sahilll94/Travel-Book) · [API docs](https://travelbook-api-docs.devbysahil.com/travel-book-api-documentation) | [Live demo](https://portfoliotrack.devbysahil.com/) · [Source](https://github.com/Sahilll94/Stock-Market-Portfolio-Tracker) |

| Article App | ELD Trip Planner |
| :--- | :--- |
| [![Article App application preview](./public/projects/previews/article-app.webp)](https://article.devbysahil.com/) | [![ELD Trip Planner application preview](./public/projects/previews/eld-trip-planner.webp)](https://eld.devbysahil.com/) |
| A publishing platform with a Markdown editor, public profiles, feeds, media uploads and REST APIs. Built with React, Node.js and MongoDB. | A route and duty-schedule planning tool for drivers and dispatchers, including stop planning and daily logs. Built with Python and React. |
| [Live demo](https://article.devbysahil.com/) · [Source](https://github.com/Sahilll94/Article-App) | [Live demo](https://eld.devbysahil.com/) · [Source](https://github.com/Sahilll94/spotter-eld-trip-planner) |

[Explore all projects on the portfolio](https://devbysahil.com/)

## Professional experience

**PinSec.AI | Chennai, India**  
Software Development Engineer (Apr 2026–Present)  
Full Stack Development Intern (Dec 2025–Apr 2026)

- Developed a real-time Quant Dashboard for quantitative research, development and trading operations, with strategy-level and client-level MTM, performance analytics and Redis Pub/Sub-powered WebSockets.
- Built backend services for Ira, a digital wealth-management platform, covering KYC/KRA onboarding, DigiLocker, e-signatures and Account Aggregator integrations.
- Integrated multilingual speech-to-text, text-to-speech and local LLMs, and implemented authentication, access control and production deployments.

**Kalvium | Bengaluru, India**  
Project Engineer Intern (May 2025–Dec 2025)

- Led a six-member team and managed sprint planning, technical reviews and delivery.
- Built React Native/Expo learning modules and GenAI-powered internal tools.
- Developed DSA problems, test cases and solutions for CampusLeet and Dojo.

**Dhobi G | Chennai, India**  
Software Development Intern (Feb 2025–Apr 2025)

- Built a Django and Firebase Cloud Messaging notification service for logistics.
- Developed React Native/Expo mobile and admin interfaces integrated with Django APIs.

## Education and leadership

- **B.Tech, Computer Science and Engineering (IoT)** — SRM Institute of Science and Technology, 2022–2026. CGPA: **8.68/10**.
- **Project Admin and Maintainer, Travel-Book** — managed open-source contributions, reviewed pull requests and supported contributors.
- **Technical Head, Codezilla Club** — led technical initiatives, workshops and student mentoring.

## Technical skills

| Area | Technologies |
| :--- | :--- |
| Backend | Django/DRF, FastAPI, Node.js, Express.js, REST APIs |
| Frontend | React, Next.js, TypeScript, JavaScript, React Native, Tailwind CSS |
| Databases and real-time systems | PostgreSQL, MongoDB, MySQL, Redis, WebSockets |
| Infrastructure | Linux, AWS EC2, Docker, Nginx, PgBouncer, GitLab CI/CD |
| AI engineering | Ollama, Gemma, Qwen, LoRA/PEFT, STT/TTS |

## About this repository

This repository contains the source code for my personal portfolio, including experience, education, projects, credentials, technical articles and a downloadable resume.

Built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS**, **shadcn/ui** and **Motion**. Deployed on Vercel at [devbysahil.com](https://devbysahil.com/).

### Run locally

Use Node.js 22 LTS and pnpm.

```bash
git clone https://github.com/Sahilll94/My-Portfolio.git
cd My-Portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Progressive Web App

The production site supports native browser installation as a standalone portfolio app. The browser's address bar or menu handles installation; there are no custom installation prompts or offline status controls on the website. The app saves the public resume PDF, essential offline resources, and lightweight project and credential previews after a successful online visit. Previously viewed small project clips may also be cached; external links and uncached content need a connection.

The service worker is generated by `pnpm build` and registered only in production. Each build has a versioned cache and activates automatically without prompting or forcibly reloading open pages. Videos are never bulk-precached, and API/RSC requests and third-party content are not cached.

### Production checks

```bash
pnpm lint
pnpm test:pwa
pnpm build
```

Portfolio content is maintained in [src/data/resume.tsx](./src/data/resume.tsx). Static assets, project visuals and the current resume are in [public/](./public/).

## License

The source code is distributed under the [MIT License](./LICENSE).
