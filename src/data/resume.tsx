import { Icons } from "@/components/icons";
import { BookOpenText, Instagram } from "lucide-react";
import type { ReactNode } from "react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";

export const DATA = {
  name: "Sahil",
  initials: "S",
  url: "https://devbysahil.com",
  location: "Chennai, India",
  locationLink:
    "https://www.google.com/maps/search/?api=1&query=Chennai%2C+Tamil+Nadu%2C+India",
  description:
    "Software Development Engineer building scalable backend and distributed systems, real-time platforms, and AI-enabled products.",
  summary:
    "I am a Computer Science and Engineering graduate and Software Development Engineer building production-grade backend systems, financial platforms, and AI-enabled products. I work across Django/DRF, FastAPI, Node.js, PostgreSQL, Redis, WebSockets, React, Next.js, Docker, Linux, AWS, and CI/CD. I enjoy turning complex requirements into secure, resilient, and practical products, from real-time workflows to end-to-end user experiences. Alongside engineering, I contribute to open source and support developer communities.",
  avatarUrl: "/profile_photo_clean.webp",
  resumeUrl: "/sahil-resume.pdf",
  skills: [
    { name: "Backend Engineering" },
    { name: "Distributed Systems" },
    { name: "System Design" },
    { name: "Software Architecture" },
    { name: "API Design" },
    { name: "Security & Authentication" },
    { name: "TypeScript" },
    { name: "JavaScript" },
    { name: "Python", icon: Python },
    { name: "C++" },
    { name: "SQL" },
    { name: "React.js", icon: ReactLight },
    { name: "Next.js" },
    { name: "React Native (Expo)", icon: ReactLight },
    { name: "Tailwind CSS" },
    { name: "Redux" },
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js" },
    { name: "FastAPI" },
    { name: "Django / DRF" },
    { name: "HTML/CSS" },
    { name: "PostgreSQL" },
    { name: "Redis" },
    { name: "MongoDB" },
    { name: "MySQL" },
    { name: "Celery" },
    { name: "Firebase / FCM" },
    { name: "REST APIs" },
    { name: "WebSockets" },
    { name: "JWT / OAuth" },
    { name: "RBAC" },
    { name: "2FA / OTP" },
    { name: "Git" },
    { name: "GitHub" },
    { name: "GitHub Actions" },
    { name: "Docker" },
    { name: "Linux" },
    { name: "Shell / Bash" },
    { name: "AWS" },
    { name: "AWS EC2" },
    { name: "AWS Lambda" },
    { name: "AWS CLI" },
    { name: "Nginx" },
    { name: "PM2" },
    { name: "PgBouncer" },
    { name: "CI/CD" },
    { name: "Vercel" },
    { name: "Postman" },
    { name: "Figma" },
  ],
  contact: {
    email: "contact@devbysahil.com",
    personalEmail: "sahilk64555@gmail.com",
    tel: "+91 9427725180",
    location: "Chennai, India",
    locationLink:
      "https://www.google.com/maps/search/?api=1&query=Chennai%2C+Tamil+Nadu%2C+India",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Sahilll94",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/sahilll94/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "Twitter / X",
        url: "https://x.com/Sa_hilll94",
        icon: Icons.x,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/sa_hilll94/",
        icon: Instagram,
        navbar: true,
      },
      Medium: {
        name: "Medium",
        url: "https://medium.com/@sa_hilll94",
        icon: BookOpenText,
        navbar: false,
      },
      email: {
        name: "Email",
        url: "mailto:contact@devbysahil.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "PinSec.Ai",
      href: "https://www.pinsec.ai/",
      badges: [],
      location: "Chennai, India",
      logoUrl: "/pinsec-icon.webp",
      roles: [
        {
          title: "Software Development Engineer",
          employmentType: "Full-time",
          start: "April 2026",
          links: [{ label: "Ira – Advisory Platform", href: "https://ira.pinsec.ai/" }],
          highlight:
            "Built an end-to-end B2C wealth platform | 7-stage KYC-to-Account Aggregator workflow | LLM and multilingual speech orchestration",
          description:
            "Owned end-to-end development of a distributed, voice-first digital wealth advisory platform using React, TypeScript, FastAPI, PostgreSQL, Redis, and Docker. Built a 17-stage financial workflow, LLM conversation orchestration, multilingual speech interfaces, financial data pipelines, and resilient integrations for KYC, Account Aggregation, e-signatures, and consent management. Productionized the platform with authentication, encryption, RBAC, audit logging, rate limiting, health checks, migrations, and automated testing.",
        },
        {
          title: "Full Stack Developer Intern",
          employmentType: "Internship",
          start: "December 2025",
          end: "April 2026",
          links: [{ label: "Quant Dashboard", href: "https://dashboard.pinsec.ai/" }],
          highlight:
            "Built a real-time quant trading dashboard with live P&L tracking across 40+ strategies | WebSockets and Redis Pub/Sub for real-time positions | 2FA, RBAC, async exports, and Linux/Nginx deployments",
          description:
            "Built a real-time quant trading dashboard with React, TypeScript, Django/DRF, WebSockets, Redis pub/sub, and Celery for live P&L and position tracking across 40+ strategies. Implemented OTP, TOTP-based 2FA, JWT sessions, RBAC, performance analytics, live-vs-backtest comparisons, asynchronous exports, and secure Linux/Nginx/PgBouncer deployments.",
        },
      ],
    },
    {
      company: "Kalvium",
      href: "https://kalvium.com/",
      badges: [],
      location: "Bengaluru, India",
      title: "Project Engineer Intern",
      logoUrl: "/kalvium-icon.webp",
      start: "May 2025",
      end: "December 2025",
      highlight:
        "Led a six-member team | designed CampusLeet contests and Dojo tracks | authored interview-grade DSA problems",
      description:
        "Led a six-member team through sprint planning, task distribution, progress tracking, and mentoring. Designed and curated DSA problems for CampusLeet contests and Dojo practice tracks, and collaborated on improvements to an in-house LeetCode-style learning platform.",
    },
    {
      company: "Dhobi G",
      href: "https://dhobig.com/",
      badges: [],
      location: "Chennai, India",
      title: "Technical (Software Development)",
      logoUrl: "/dhobig-icon.webp",
      start: "February 2025",
      end: "April 2025",
      highlight:
        "Built Django and FCM push notifications for logistics | validated delivery with Expo and React Native | contributed to backend and mobile workflows",
      description:
        "Designed and implemented a Django and Firebase Cloud Messaging (FCM) push-notification system for logistics workflows, then built the React Native frontend with Expo to test notification delivery across mobile workflows. Collaborated with the technical team to support real-time operational needs.",
    },
  ],
  openSource: [
    {
      company: "GirlScript Summer of Code",
      href: "https://github.com/Sahilll94/Travel-Book",
      badges: [],
      location: "India",
      title: "Project Admin",
      logoUrl: "/gssoc-icon.webp",
      start: "June 2025",
      end: "October 2025",
      description: (
        <>
          Open-sourced{" "}
          <a
            href="https://travelbook.devbysahil.com/"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground underline decoration-muted-foreground/60 underline-offset-2 transition-colors hover:text-primary"
          >
            Travel-Book
          </a>
          , onboarded contributors, reviewed and merged pull requests, and
          guided contributors on Git, GitHub workflows, branching strategies,
          and pull-request best practices while managing issues and milestones.
        </>
      ),
    },
    {
      company: "Data Science Club, VIT Bhopal University",
      href: "https://vitbhopal.ac.in/",
      badges: [],
      location: "Bhopal, India",
      title: "Winter of Code - Project Admin",
      logoUrl: "/vit-bhopal-icon.webp",
      dateLabel: "January 15, 2026",
      start: "January 2026",
      end: "January 2026",
      pdfUrl: "/certificates/winter-dsc-open-source.pdf",
      pdfTitle: "Winter of Code certificate",
      pdfLabel: "View certificate",
      description:
        "Participated as a Project Admin in the Winter of Code organized by the Data Science Club, VIT Bhopal University, on January 15, 2026. The programme strengthened my experience with project coordination, collaborative learning, and applying technical concepts in an open-source community setting.",
    },
  ],
  leadership: [
    {
      company: "Codezilla Club",
      href: "https://www.codezillaclub.tech/",
      badges: [],
      location: "SRM IST, Chennai",
      title: "Technical Head",
      logoUrl: "/codezilla-icon.webp",
      start: "June 2024",
      end: "May 2025",
      description:
        "Led the technical team of SRM IST's official tech club. Organized coding workshops, hands-on sessions, and Git/GitHub training; mentored students in DSA, web development, and project building; and supported coding competitions, technical talks, and inter-college events.",
    },
    {
      company: "Codezilla Club",
      href: "https://www.codezillaclub.tech/",
      badges: [],
      location: "SRM IST, Chennai",
      title: "Design Team Member",
      logoUrl: "/codezilla-icon.webp",
      start: "March 2023",
      end: "June 2024",
      description:
        "Contributed to the club's design team through Figma-based UI/UX work, promotional creatives, and event communication materials.",
    },
    {
      company: "GDSC SRMIST Ramapuram Campus",
      href: "https://www.linkedin.com/in/dsc-srm-ramapuram/",
      badges: [],
      location: "SRM IST, Chennai",
      title: "Design Team Member",
      logoUrl: "/companies/gdsc.webp",
      start: "October 2023",
      end: "January 2024",
      description:
        "Contributed to the GDSC design team through Figma and UI/UX work, created event materials, and conducted informative sessions that supported innovation and peer learning.",
    },
  ],
  additional: [
    {
      company: "Indian Institute of Technology, Kanpur",
      href: "https://www.iitk.ac.in/",
      badges: [],
      location: "Kanpur, India",
      title: "Winter Trainee - Python for Data Science",
      logoUrl: "/iit-kanpur-icon.webp",
      start: "December 2023",
      end: "February 2024",
      description:
        "Completed the Python for Data Science program, building a foundation in Python and data science concepts through a rigorous, blockchain-verified training experience.",
    },
  ],
  education: [
    {
      school: "SRM Institute of Science and Technology",
      href: "https://www.srmist.edu.in/",
      degree: "B.Tech. in Computer Science and Engineering",
      logoUrl: "/srmist-icon.webp",
      start: "June 2022",
      end: "May 2026",
      specialization: "Internet of Things (IoT)",
      campus: "Chennai, India",
      cgpa: "8.68 / 10",
      aggregate: "86.80%",
      overview:
        "Developed a strong foundation in computer science, software engineering, distributed systems, networking, and IoT through coursework, engineering projects, internships, technical leadership, and open-source contributions.",
      coursework: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Database Management Systems",
        "Computer Networks",
        "Software Engineering",
        "Internet of Things",
      ],
      academicHighlights: [
        "Technical Club Contributor - Department of IoT & CSBS",
        "Selected for PRIME IAS UPSC-CSE Fellowship, 2024",
      ],
    },
  ],
  milestones: [
    {
      company: "Indian Army SSC (Tech)-68",
      href: "https://www.joinindianarmy.nic.in/",
      badges: [],
      location: "Selection Centre South, Bengaluru",
      title: "SSB Candidate",
      logoUrl: "/ssb-army-emblem.webp",
      start: "26 December 2026",
      end: "30 December 2026",
      highlight:
        "First SSB attempt | progressed through the assessment stages to the final conference | Conference out | SSC (Tech)-68",
      description:
        "This was my first SSB attempt for the Indian Army's 68th Short Service Commission (Technical) entry at Selection Centre South, Bengaluru. I progressed through the assessment stages until the final conference, where I was conference out (not recommended) for this entry.",
    },
  ],
  projects: [
    {
      title: "Travel-Book",
      category: "Full-stack Products",
      href: "https://travelbook.devbysahil.com/",
      description:
        "An end-to-end travel journal for preserving places, photos, and stories. Users can manage travel memories, organize story content, and share travel profiles through a MERN application with authentication and AWS-backed deployment.",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "AWS EC2", "PM2"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/Travel-Book",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://travelbook.devbysahil.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Docs",
          href: "https://travelbook-api-docs.devbysahil.com/travel-book-api-documentation",
          icon: <BookOpenText className="size-3" />,
        },
      ],
      image: "/projects/previews/travel-book.webp",
      video: "/videos/travel-book.webm",
    },
    {
      title: "Stock Market Portfolio Tracker",
      category: "Full-stack Products",
      href: "https://portfoliotrack.devbysahil.com/",
      description:
        "A full-stack wealth-management application for tracking Indian stock investments, transactions, holdings, portfolio performance, distribution, and real-time market data in one responsive dashboard.",
      technologies: ["React.js", "Node.js", "MongoDB", "Real-time Data", "Docker"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/Stock-Market-Portfolio-Tracker",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://portfoliotrack.devbysahil.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/previews/stock-market-portfolio-tracker.webp",
      video: "/videos/stock-market-portfolio-tracker.webm",
    },
    {
      title: "Article App",
      category: "Full-stack Products",
      href: "https://article.devbysahil.com/",
      description:
        "A full-stack publishing platform for writing, previewing, publishing, and discovering articles. It includes drafts, featured images, tags, categories, SEO-ready article pages, user profiles, and social connections between writers.",
      technologies: ["React.js", "Node.js", "MongoDB", "Markdown", "Cloudinary"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/Article-App",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://article.devbysahil.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/previews/article-app.webp",
      video: "/videos/article-app.webm",
    },
    {
      title: "ELD Trip Planner",
      category: "Full-stack Products",
      href: "https://eld.devbysahil.com/",
      description:
        "A browser-based trip-planning tool for drivers and dispatchers. It generates provider-backed routes, pickup and drop-off plans, fuel and rest activities, duty-status timelines, daily logs, and an hours-of-service review before a trip begins.",
      technologies: ["Python", "React.js", "Route Planning", "Interactive Maps"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/spotter-eld-trip-planner",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://eld.devbysahil.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/previews/eld-trip-planner.webp",
      video: "/videos/eld-trip-planner.webm",
    },
    {
      title: "Rajasthan Leap",
      category: "Full-stack Products",
      href: "https://job-portal-frontend-ju4r.vercel.app/",
      description:
        "An interactive job and internship platform for students in Rajasthan's technical education ecosystem. Students can create profiles and discover opportunities while employers and institutions can publish and manage openings.",
      technologies: ["React.js", "Tailwind CSS", "Redux", "REST API", "Vercel"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/Job-Portal-Frontend",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://job-portal-frontend-ju4r.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/previews/rajasthan-leap.webp",
      video: "/videos/rajasthan-leap.webm",
    },
    {
      title: "AI Fitness Coach",
      category: "AI & Machine Learning",
      href: "https://fitness.devbysahil.com/",
      description:
        "An AI fitness assistant that creates personalized workout and diet plans, adds voice narration and generated visuals, and supports PDF export, dark mode, and persistent user preferences.",
      technologies: ["Next.js", "Google Gemini", "ElevenLabs", "Replicate"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/AI-Fitness-Coach-App",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://fitness.devbysahil.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/previews/ai-fitness-coach.webp",
      video: "/videos/ai-fitness-coach.webm",
    },
    {
      title: "Movie Recommendation System",
      category: "AI & Machine Learning",
      href: "https://movie-recommendation-sahil.streamlit.app/",
      description:
        "A content-based recommendation system that suggests similar movies using plot descriptions, genres, and directors, with filters for title, year, rating, genre, and director plus interactive data visualizations.",
      technologies: ["Python", "Streamlit", "Machine Learning", "Data Visualization"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/Movie-Recommendation-System",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://movie-recommendation-sahil.streamlit.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/previews/movie-recommendation-system.webp",
      video: "/videos/movie-recommendation-system.webm",
    },
    {
      title: "Crop Recommendation System",
      category: "AI & Machine Learning",
      href: "https://crop-recommendation-system-sahil.streamlit.app/",
      description:
        "A machine-learning application that recommends suitable crops from soil nutrients and environmental conditions including nitrogen, phosphorus, potassium, temperature, humidity, pH, and rainfall.",
      technologies: ["Python", "Streamlit", "Machine Learning", "Agricultural Data"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/Crop-Recommendation-System",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://crop-recommendation-system-sahil.streamlit.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/previews/crop-recommendation-system.webp",
      video: "/videos/crop-recommendation-system.webm",
    },
    {
      title: "Car Type Prediction",
      category: "AI & Machine Learning",
      href: "https://github.com/Sahilll94/Car-type-prediction-using-Decision-Tree",
      description:
        "A supervised-learning project that uses a decision-tree classifier to predict car categories such as supercar and SUV from features including horsepower and number of seats, using a self-created dataset.",
      technologies: ["Python", "Jupyter Notebook", "Decision Trees", "Machine Learning"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/Car-type-prediction-using-Decision-Tree",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/sa-car-type-prediction.svg",
    },
    {
      title: "WriteRight",
      category: "Developer Tools",
      href: "https://github.com/Sahilll94/WriteRight/releases",
      description:
        "A cross-platform desktop writing assistant that uses Gemini to correct grammar and improve readability from a lightweight keyboard-driven workflow, with downloadable releases for desktop platforms.",
      technologies: ["Electron.js", "Gemini API", "JavaScript", "Desktop App"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/WriteRight",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Download",
          href: "https://github.com/Sahilll94/WriteRight/releases",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/writeright.webp",
    },
    {
      title: "CodeClock",
      category: "Developer Tools",
      href: "https://github.com/Sahilll94/CodeClock/releases/tag/v2",
      description:
        "A Chrome extension that tracks time spent across websites, stores usage logs locally with Chrome Storage, and presents the results in a compact dark-themed popup with simple controls.",
      technologies: ["JavaScript", "Chrome Extension", "HTML/CSS", "Chrome Storage"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/CodeClock",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Release",
          href: "https://github.com/Sahilll94/CodeClock/releases/tag/v2",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/sa-codeclock.svg",
    },
    {
      title: "devtrack CLI",
      category: "Developer Tools",
      href: "https://www.npmjs.com/package/devtrack-cli",
      description:
        "A lightweight Node.js command-line task manager for adding, listing, completing, and removing tasks with local JSON storage, published as an NPM package.",
      technologies: ["Node.js", "CLI", "NPM", "JavaScript"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/devtrack-CLI",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "NPM",
          href: "https://www.npmjs.com/package/devtrack-cli",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/devtrack.webp",
    },
    {
      title: "Codezilla Club Website",
      category: "Community & Leadership",
      href: "https://codezilla.devbysahil.com/",
      description:
        "The official SRMIST Codezilla Club website, built to present the student community, its events, contributors, and technical initiatives in one public-facing platform.",
      technologies: ["React.js", "Vite", "JavaScript", "Community Platform"],
      links: [
        {
          type: "Source",
          href: "https://github.com/Sahilll94/Codezilla",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live",
          href: "https://codezilla.devbysahil.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/previews/codezilla-club.webp",
      video: "/videos/codezilla-club.webm",
    },
  ],
  codingPractice: {
    checkedOn: "30–31 December 2026",
    leetcodeStatsImage:
      "https://leetcard.jacoblin.cool/sa_hilll94?font=Encode%20Sans%20Semi%20Expanded&ext=heatmap",
    platforms: [
      {
        name: "LeetCode",
        color: "#E5A000",
        username: "sa_hilll94",
        href: "https://leetcode.com/u/sa_hilll94/",
        solved: 320,
        summary: "111 easy · 182 medium · 27 hard",
      },
      {
        name: "CodeChef",
        color: "#996A4D",
        username: "sa_hilll94",
        href: "https://www.codechef.com/users/sa_hilll94",
        solved: 126,
        summary: "11 contests · rating 1,010",
      },
      {
        name: "GeeksforGeeks",
        color: "#24945B",
        username: "sa_hilll94",
        href: "https://www.geeksforgeeks.org/profile/sa_hilll94?tab=activity",
        solved: 72,
        summary: "Score 231 · 42 POTDs solved",
      },
      {
        name: "Code360 (Coding Ninjas)",
        color: "#597CE9",
        username: "Sahilll",
        href: "https://www.naukri.com/code360/profile/Sahilll",
        solved: 52,
        summary: "50 easy · 2 moderate",
      },
    ],
  },
  achievements: [
    {
      title: "Practice milestones",
      badges: [
        { days: 100, date: "2025-07-20", image: "/achievements/100-days-2025.webp" },
        { days: 50, date: "2025-02-20", image: "/achievements/50-days-2025.webp" },
        { days: 100, date: "2024-11-27", image: "/achievements/100-days-2024.webp" },
        { days: 50, date: "2024-10-07", image: "/achievements/50-days-2024.webp" },
      ],
    },
    {
      title: "Monthly challenges",
      badges: [
        { date: "2025-02-28", image: "/achievements/february-2025.webp" },
        { date: "2025-01-31", image: "/achievements/january-2025.webp" },
        { date: "2024-12-31", image: "/achievements/december-2024.webp" },
        { date: "2024-11-30", image: "/achievements/november-2024.webp" },
        { date: "2024-10-31", image: "/achievements/october-2024.webp" },
      ],
    },
  ],
  credentials: {
    certifications: [
      {
        title: "Full-Stack Web Development",
        detail: "100xDevs",
        href: "https://drive.google.com/file/d/1lTvywCGM0Ui8hLuIZ-KQbyBdQXeKf5ex/view",
      },
      {
        title: "Database Management Systems",
        detail: "Great Learning Academy",
        href: "https://drive.google.com/file/d/1sWTk7mkqCyl0-ELFMfOffuZ_nc3sMM6t/view",
      },
      {
        title: "Demystifying Networking",
        detail: "NPTEL",
        href: "https://drive.google.com/file/d/1xhKjhwkBZ6P_0c2yxIJNOnO0FY8A8p45/view",
      },
      { title: "CODERED 2.0", detail: "Python" },
      { title: "Agile Way of Working", detail: "Workshop" },
    ],
    googleSkills: {
      profile: "https://www.skills.google/public_profiles/29368754-c08e-42ce-b1f0-8a5b482d385f",
      groups: [
        {
          title: "Cloud infrastructure",
          badges: [
            {
              id: "6277634",
              label: "Security",
              title: "Understanding Google Cloud Security and Operations",
              earned: "2023-11-23",
            },
            {
              id: "6256757",
              label: "Infrastructure",
              title: "Infrastructure and Application Modernization with Google Cloud",
              earned: "2023-11-22",
            },
            {
              id: "4311131",
              label: "Compute",
              title: "The Basics of Google Cloud Compute",
              earned: "2023-07-14",
            },
          ],
        },
        {
          title: "Apps & AI",
          badges: [
            {
              id: "4270333",
              label: "App Engine",
              title: "App Engine: 3 Ways",
              earned: "2023-07-10",
            },
            {
              id: "6256475",
              label: "Gen AI",
              title: "Introduction to Generative AI",
              earned: "2023-11-22",
            },
            {
              id: "6256409",
              label: "LLMs",
              title: "Introduction to Large Language Models",
              earned: "2023-11-22",
            },
          ],
        },
        {
          title: "Development & data",
          badges: [
            {
              id: "4270666",
              label: "Go",
              title: "Getting Started with Go on Google Cloud",
              earned: "2023-07-10",
            },
            {
              id: "6256687",
              label: "Data",
              title: "Innovating with Data and Google Cloud",
              earned: "2023-11-22",
            },
            {
              id: "6256589",
              label: "Digital",
              title: "Digital Transformation with Google Cloud",
              earned: "2023-11-22",
            },
            {
              id: "4420927",
              label: "AppDev",
              title: "Level 1: AppDev and Infrastructure",
              earned: "2023-07-25",
            },
          ],
        },
        {
          title: "Deprecated",
          deprecated: true,
          badges: [
            {
              id: "6256502",
              label: "Responsible AI",
              title: "Introduction to Responsible AI",
              earned: "2023-11-22",
            },
            {
              id: "4420494",
              label: "Networking",
              title: "Networking Fundamentals on Google Cloud",
              earned: "2023-07-25",
            },
            {
              id: "4452999",
              label: "Trivia",
              title: "Qwiklabs Trivia July 2023",
              earned: "2023-07-27",
            },
          ],
        },
      ],
    },
    recognition: [
      {
        title: "PRIME IAS Academy UPSC-CSE Fellowship",
        detail: "Fully funded scholarship co-sponsored by SRM University in 2024.",
      },
      {
        title: "Technical Club Contributor",
        detail: "Department of IoT & CSBS, SRM Institute of Science and Technology",
      },
    ],
  },
  articles: [
    {
      title: "Designing Scalable Database Connections: How PgBouncer can Save Your System",
      date: "2026-05-02",
      description:
        "A production connection-limit problem under real-time load, and how PgBouncer pooling on Linux stabilized PostgreSQL by reusing a smaller set of database connections.",
      href: "https://medium.com/@sa_hilll94/designing-scalable-database-connections-how-pgbouncer-can-save-your-system-72d6e3aa78c2",
    },
    {
      title: "Travel-Book",
      date: "2025-01-31",
      description:
        "A walkthrough of Travel-Book, a MERN digital travel journal for documenting stories, photos, dates, and locations, then organizing and sharing them through profiles, maps, privacy controls, and offline support.",
      href: "https://medium.com/@sa_hilll94/travel-book-d9435771e23e",
    },
    {
      title: "Travel-Book API Documentation",
      date: "2025-01-31",
      description:
        "A practical API reference covering JWT authentication, user and profile flows, travel-story CRUD, search and filtering, public profiles, image uploads, health checks, data models, rate limits, and deployment.",
      href: "https://travelbook-api-docs.devbysahil.com/travel-book-api-documentation",
    },
    {
      title: "Introduction to Express.js",
      date: "2024-07-11",
      description:
        "A step-by-step beginner tutorial for setting up an Express.js server, defining a GET route, listening on port 3000, and testing the endpoint with Postman.",
      href: "https://medium.com/@sa_hilll94/introduction-to-express-js-8ebdbd57c849",
    },
    {
      title: "Procrastination or Consistency?",
      date: "2024-03-09",
      description:
        "An exploration of procrastination as an emotional challenge, and how smaller consistent actions, habits, clear goals, discipline, and self-trust can make progress easier.",
      href: "https://medium.com/@sa_hilll94/procrastination-or-consistency-5ec81aff1930",
    },
  ],
} as const;
