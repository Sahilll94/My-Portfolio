import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { DATA } from "@/data/resume";
import Image from "next/image";
import ContactSection from "@/components/section/contact-section";
import HighlightsSection from "@/components/section/highlights-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection, { ExperienceRow } from "@/components/section/work-section";
import EducationDetails from "@/components/section/education-details";
import ResumeModal from "@/components/resume-modal";
import { Accordion } from "@/components/ui/accordion";
import SmoothScrollLink from "@/components/smooth-scroll-link";

const BLUR_FADE_DELAY = 0.04;
const SECTION_REVEAL_DELAY = 0.06;

const SKILL_GROUPS = [
  {
    name: "Engineering",
    skills: [
      "Backend Engineering",
      "Distributed Systems",
      "System Design",
      "Software Architecture",
      "API Design",
      "Security & Authentication",
    ],
  },
  { name: "Languages", skills: ["TypeScript", "JavaScript", "Python", "C++", "SQL"] },
  {
    name: "Frontend",
    skills: ["React.js", "Next.js", "React Native (Expo)", "Tailwind CSS", "Redux", "HTML/CSS"],
  },
  {
    name: "Backend & Data",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Django / DRF",
      "REST APIs",
      "WebSockets",
      "PostgreSQL",
      "Redis",
      "MongoDB",
      "MySQL",
      "Celery",
      "Firebase / FCM",
    ],
  },
  {
    name: "Cloud & Infrastructure",
    skills: [
      "AWS",
      "AWS EC2",
      "AWS Lambda",
      "AWS CLI",
      "Docker",
      "Linux",
      "Shell / Bash",
      "Nginx",
      "PM2",
      "PgBouncer",
      "CI/CD",
      "Vercel",
    ],
  },
  {
    name: "Tools & Collaboration",
    skills: ["JWT / OAuth", "RBAC", "2FA / OTP", "Git", "GitHub", "GitHub Actions", "Postman", "Figma"],
  },
] as const;

const SKILL_LOGOS: Record<string, string> = {
  TypeScript: "/skills/typescript.svg",
  JavaScript: "/skills/javascript.svg",
  "C++": "/skills/cplusplus.svg",
  "React.js": "/skills/react.svg",
  "Next.js": "/skills/nextdotjs.svg",
  "React Native (Expo)": "/skills/expo.svg",
  "Tailwind CSS": "/skills/tailwindcss.svg",
  Redux: "/skills/redux.svg",
  "HTML/CSS": "/skills/html5.svg",
  "Node.js": "/skills/nodedotjs.svg",
  "Express.js": "/skills/express.svg",
  FastAPI: "/skills/fastapi.svg",
  "Django / DRF": "/skills/django.svg",
  PostgreSQL: "/skills/postgresql.svg",
  Redis: "/skills/redis.svg",
  MongoDB: "/skills/mongodb.svg",
  MySQL: "/skills/mysql.svg",
  Celery: "/skills/celery.svg",
  "Firebase / FCM": "/skills/firebase.svg",
  AWS: "/skills/amazonwebservices.svg",
  "AWS EC2": "/skills/amazonwebservices.svg",
  "AWS Lambda": "/skills/amazonwebservices.svg",
  "AWS CLI": "/skills/amazonwebservices.svg",
  Docker: "/skills/docker.svg",
  Linux: "/skills/linux.svg",
  "Shell / Bash": "/skills/gnubash.svg",
  Nginx: "/skills/nginx.svg",
  PM2: "/skills/pm2.svg",
  Vercel: "/skills/vercel.svg",
  Git: "/skills/git.svg",
  GitHub: "/skills/github.svg",
  "GitHub Actions": "/skills/githubactions.svg",
  Postman: "/skills/postman.svg",
  Figma: "/skills/figma.svg",
};

export default function Page() {
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${DATA.url}/#person`,
        name: DATA.name,
        url: DATA.url,
        image: `${DATA.url}${DATA.avatarUrl}`,
        jobTitle: "Software Development Engineer",
        description: DATA.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chennai",
          addressCountry: "IN",
        },
        sameAs: Object.values(DATA.contact.social)
          .map((social) => social.url)
          .filter((url) => !url.startsWith("mailto:")),
        knowsAbout: DATA.skills.map((skill) => skill.name),
      },
      {
        "@type": "WebSite",
        "@id": `${DATA.url}/#website`,
        url: DATA.url,
        name: "Dev by Sahil",
        description: DATA.description,
        publisher: { "@id": `${DATA.url}/#person` },
        inLanguage: "en-IN",
      },
      {
        "@type": "ProfilePage",
        "@id": `${DATA.url}/#profile`,
        url: DATA.url,
        name: `${DATA.name} | Software Development Engineer`,
        mainEntity: { "@id": `${DATA.url}/#person` },
        isPartOf: { "@id": `${DATA.url}/#website` },
      },
    ],
  }).replace(/</g, "\\u003c");

  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <div className="portfolio-overview">
        <section id="hero" className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 sm:gap-y-2">
          <BlurFadeText
            delay={BLUR_FADE_DELAY}
            className="text-3xl font-semibold tracking-tighter sm:text-[44px] sm:leading-[48px]"
            yOffset={8}
            text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
          />
          <BlurFade delay={BLUR_FADE_DELAY * 2} className="col-start-2 row-span-2 row-start-1 sm:row-end-4">
            <Image
              src={DATA.avatarUrl}
              alt={DATA.name}
              width={128}
              height={128}
              sizes="(min-width: 768px) 128px, (min-width: 640px) 112px, 80px"
              preload
              className="size-20 rounded-full border bg-muted/20 object-contain shadow-lg ring-4 ring-muted sm:size-28 md:size-32"
            />
          </BlurFade>
          <BlurFadeText
            className="text-[15px] leading-5 text-muted-foreground sm:text-lg sm:leading-[26px]"
            delay={BLUR_FADE_DELAY * 2}
            text={DATA.description}
          />
          <BlurFade delay={BLUR_FADE_DELAY * 3} className="col-span-full sm:col-span-1">
            <div className="flex flex-wrap items-center gap-2 pt-1 sm:gap-3">
              <ResumeModal file={DATA.resumeUrl} />
              <a href="/resume" className="inline-flex h-9 items-center justify-center rounded-lg border border-border px-3 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Offline resume
              </a>
              <SmoothScrollLink
                href="#projects"
                className="inline-flex h-9 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Explore projects
              </SmoothScrollLink>
            </div>
          </BlurFade>
        </section>
        <section id="about">
          <div className="flex min-h-0 flex-col gap-y-2">
            <BlurFade inView delay={SECTION_REVEAL_DELAY}>
              <h2 className="text-xl font-bold">About</h2>
            </BlurFade>
            <BlurFade inView delay={SECTION_REVEAL_DELAY * 2}>
              <p className="text-pretty text-[15px] leading-[22px] text-muted-foreground">
                {DATA.summary}
              </p>
            </BlurFade>
          </div>
        </section>
        <section id="experience">
          <div className="flex min-h-0 flex-col gap-y-3">
            <BlurFade inView delay={SECTION_REVEAL_DELAY}>
              <h2 className="text-xl font-bold">Work Experience</h2>
            </BlurFade>
            <BlurFade inView delay={SECTION_REVEAL_DELAY * 2}>
              <WorkSection entries={DATA.work} />
            </BlurFade>
          </div>
        </section>
      </div>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade inView delay={SECTION_REVEAL_DELAY}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          <Accordion type="single" collapsible className="grid w-full grid-cols-1 gap-[var(--role-gap,1.5rem)]">
            {DATA.education.map((education, index) => (
              <BlurFade
                key={education.school}
                inView
                delay={SECTION_REVEAL_DELAY * 2 + index * 0.05}
              >
                <ExperienceRow
                  entry={{
                    company: education.school,
                    logoUrl: education.logoUrl,
                    title: education.degree,
                    start: education.start,
                    end: education.end,
                    description: (
                      <EducationDetails
                        specialization={education.specialization}
                        campus={education.campus}
                        cgpa={education.cgpa}
                        aggregate={education.aggregate}
                        overview={education.overview}
                        coursework={education.coursework}
                        academicHighlights={education.academicHighlights}
                      />
                    ),
                  }}
                />
              </BlurFade>
            ))}
          </Accordion>
        </div>
      </section>
      <section id="open-source">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade inView delay={SECTION_REVEAL_DELAY}>
            <div>
              <h2 className="text-xl font-bold">Open Source Contributions</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Project administration, contributor collaboration, and practical open-source learning.
              </p>
            </div>
          </BlurFade>
          <BlurFade inView delay={SECTION_REVEAL_DELAY * 2}>
            <WorkSection entries={DATA.openSource} />
          </BlurFade>
        </div>
      </section>
      <section id="leadership">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade inView delay={SECTION_REVEAL_DELAY}>
            <div>
              <h2 className="text-xl font-bold">Campus Leadership &amp; Involvement</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Technical leadership and design contributions through student communities at SRM IST.
              </p>
            </div>
          </BlurFade>
          <BlurFade inView delay={SECTION_REVEAL_DELAY * 2}>
            <WorkSection entries={DATA.leadership} />
          </BlurFade>
        </div>
      </section>
      <section id="additional-experience">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade inView delay={SECTION_REVEAL_DELAY}>
            <div>
              <h2 className="text-xl font-bold">Additional Experience</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Selected training that strengthened my engineering foundation.
              </p>
            </div>
          </BlurFade>
          <BlurFade inView delay={SECTION_REVEAL_DELAY * 2}>
            <WorkSection entries={DATA.additional} />
          </BlurFade>
        </div>
      </section>
      <section id="milestones">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade inView delay={SECTION_REVEAL_DELAY}>
            <div>
              <h2 className="text-xl font-bold">Defence &amp; Personal Milestones</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Experiences that reflect discipline, resilience, and commitment beyond engineering.
              </p>
            </div>
          </BlurFade>
          <BlurFade inView delay={SECTION_REVEAL_DELAY * 2}>
            <WorkSection entries={DATA.milestones} />
          </BlurFade>
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade inView delay={SECTION_REVEAL_DELAY}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-col divide-y divide-border/60">
            {SKILL_GROUPS.map((group, groupId) => (
              <BlurFade
                key={group.name}
                inView
                delay={SECTION_REVEAL_DELAY * 2 + groupId * 0.05}
                className="grid gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-start sm:gap-5"
              >
                <h3 className="pt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {group.name}
                </h3>
                <div className="flex min-w-0 flex-wrap gap-2">
                  {group.skills.map((skillName) => {
                    const skill = DATA.skills.find((item) => item.name === skillName);

                    if (!skill) return null;

                    return (
                      <span
                        key={skill.name}
                        className="inline-flex min-h-8 max-w-full items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-1.5 ring-1 ring-border/20 transition-colors hover:bg-accent"
                      >
                        {"icon" in skill && skill.icon ? (
                          <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-sm bg-white p-0.5">
                            <skill.icon className="size-full object-contain" />
                          </span>
                        ) : SKILL_LOGOS[skill.name] ? (
                          <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-sm bg-white p-0.5">
                            <Image
                              src={SKILL_LOGOS[skill.name]}
                              alt=""
                              aria-hidden="true"
                              width={16}
                              height={16}
                              sizes="16px"
                              className="size-full object-contain"
                            />
                          </span>
                        ) : null}
                        <span className="break-words text-sm font-medium text-foreground">
                          {skill.name}
                        </span>
                      </span>
                    );
                  })}
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="projects">
        <BlurFade inView>
          <ProjectsSection />
        </BlurFade>
      </section>
      <section id="highlights">
        <BlurFade inView>
          <HighlightsSection />
        </BlurFade>
      </section>
      <section id="contact">
        <BlurFade inView>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
