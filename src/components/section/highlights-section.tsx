import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ArticleList from "@/components/article-list";
import GoogleSkillsBadges from "@/components/google-skills-badges";
import LeetCodeBadge from "@/components/leetcode-badge";
import { DATA } from "@/data/resume";

const badgeCount = DATA.achievements.reduce((total, group) => total + group.badges.length, 0);
const highlightCard = "rounded-xl border bg-background p-4 sm:p-5";

export default function HighlightsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <div className="flex flex-col gap-y-4 items-center justify-center">
        <div className="flex items-center w-full">
          <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
          <div className="border bg-primary z-10 rounded-xl px-4 py-1">
            <span className="text-background text-sm font-medium">Highlights</span>
          </div>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <div className="flex flex-col gap-y-3 items-center justify-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Consistency beyond the code
          </h2>
          <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
            My coding practice, published articles, and professional development.
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        <Link
          href={DATA.leetcode.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${highlightCard} group grid items-center gap-4 transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-4 sm:grid-cols-[2fr_3fr] sm:gap-5`}
        >
          <div className="space-y-4 sm:space-y-5">
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <h3 className="font-semibold">LeetCode</h3>
              <span className="text-sm text-muted-foreground">@{DATA.leetcode.username}</span>
            </div>
            <p className="flex items-center gap-3 sm:block">
              <span className="block text-4xl font-semibold tracking-tighter sm:text-5xl">
                {DATA.leetcode.solved}
              </span>
              <span className="block text-sm font-medium sm:mt-2 sm:text-base">
                Problems solved
                <span className="block text-sm font-normal text-muted-foreground">
                  across coding platforms
                </span>
              </span>
            </p>
            <span className="inline-flex h-9 items-center gap-2 rounded-lg bg-black px-4 text-sm font-medium text-white transition-opacity group-hover:opacity-90 dark:bg-white dark:text-black">
              View profile
              <ArrowUpRight className="size-3.5" aria-hidden />
            </span>
          </div>
          <div className="min-w-0">
            {(["light", "dark"] as const).map((theme) => (
              <Image
                key={theme}
                src={`${DATA.leetcode.statsImage}&theme=${theme}`}
                alt="LeetCode problems solved by difficulty and activity over the last 52 weeks"
                width={500}
                height={320}
                className={`h-auto w-full rounded-lg ${theme === "dark" ? "hidden dark:block" : "dark:hidden"}`}
                unoptimized
              />
            ))}
          </div>
        </Link>

        <div className={highlightCard}>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-semibold">Coding achievements</h3>
            <span className="shrink-0 text-sm text-muted-foreground">
              {badgeCount} badges
            </span>
          </div>
          <div className="mt-4 grid gap-4 divide-y sm:grid-cols-[4fr_5fr] sm:divide-x sm:divide-y-0">
            {DATA.achievements.map((group) => (
              <div key={group.title} className="min-w-0 first:pb-4 sm:first:pr-4 sm:first:pb-0">
                <h4 className="text-sm text-muted-foreground">{group.title}</h4>
                <ul className="mt-3 grid auto-cols-fr grid-flow-col gap-1">
                  {group.badges.map((badge) => (
                    <li key={badge.image} className="min-w-0">
                      <LeetCodeBadge {...badge} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <section className={highlightCard}>
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold">Articles &amp; documentation</h3>
            <Link
              href="/blog"
              className="group -my-2 inline-flex items-center gap-1 rounded-md py-2 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              View blog
              <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
          <ArticleList compact />
        </section>

        <section className={highlightCard}>
          <h3 className="font-semibold">Certifications &amp; training</h3>
          <ul className="mt-2 divide-y text-sm">
            {DATA.credentials.certifications.map((item) => (
              <li key={item.title} className="relative grid gap-0.5 py-3 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-4">
                {"href" in item ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-medium underline decoration-muted-foreground/40 underline-offset-4 after:absolute after:inset-0 after:rounded-md hover:decoration-foreground focus-visible:outline-none focus-visible:after:outline-2"
                  >
                    <span className="sr-only">View certificate for </span>
                    {item.title}
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden />
                  </a>
                ) : (
                  <span className="font-medium">{item.title}</span>
                )}
                <span className="text-xs text-muted-foreground sm:text-right sm:text-sm">{item.detail}</span>
              </li>
            ))}
          </ul>
          <GoogleSkillsBadges />
        </section>

        <section className={highlightCard}>
          <h3 className="font-semibold">Recognition</h3>
          <ul className="mt-4 grid gap-4 text-sm">
            {DATA.credentials.recognition.map((item) => (
              <li key={item.title}>
                <p className="font-medium">{item.title}</p>
                <p className="mt-0.5 text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
