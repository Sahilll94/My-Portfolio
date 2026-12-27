import {
  AppWindow, ArrowUpRight, Boxes, Braces, ChartNoAxesCombined, ChevronDown,
  CircleHelp, Cpu, Database, Layers, MessageSquareText, Network, Scale,
  ShieldCheck, Sparkles, type LucideIcon,
} from "lucide-react";
import AchievementBadge from "@/components/achievement-badge";
import { DATA } from "@/data/resume";

const { profile, groups } = DATA.credentials.googleSkills;
type Group = (typeof groups)[number];
type Topic = Group["badges"][number]["label"];

const topics = {
  Security: [ShieldCheck, "text-blue-600 dark:text-blue-400"],
  Infrastructure: [Layers, "text-indigo-600 dark:text-indigo-400"],
  Compute: [Cpu, "text-emerald-600 dark:text-emerald-400"],
  "App Engine": [AppWindow, "text-amber-600 dark:text-amber-400"],
  "Gen AI": [Sparkles, "text-violet-600 dark:text-violet-400"],
  LLMs: [MessageSquareText, "text-sky-600 dark:text-sky-400"],
  Go: [Braces, "text-cyan-600 dark:text-cyan-400"],
  Data: [Database, "text-blue-600 dark:text-blue-400"],
  Digital: [ChartNoAxesCombined, "text-emerald-600 dark:text-emerald-400"],
  AppDev: [Boxes, "text-orange-600 dark:text-orange-400"],
  "Responsible AI": [Scale, "text-violet-600 dark:text-violet-400"],
  Networking: [Network, "text-teal-600 dark:text-teal-400"],
  Trivia: [CircleHelp, "text-rose-600 dark:text-rose-400"],
} satisfies Record<Topic, [LucideIcon, string]>;

const earnedMonth = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function TopicIcon({ topic }: { topic: Topic }) {
  const [Icon, color] = topics[topic];

  return (
    <span aria-hidden className={`grid size-full place-items-center ${color}`}>
      <svg viewBox="0 0 56 56" className="absolute inset-0 size-full" fill="currentColor">
        <path
          d="M24 3a8 8 0 0 1 8 0l16 9a8 8 0 0 1 4 7v18a8 8 0 0 1-4 7l-16 9a8 8 0 0 1-8 0L8 44a8 8 0 0 1-4-7V19a8 8 0 0 1 4-7Z"
          fillOpacity=".1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity=".7"
        />
        <path d="M8 35v2q0 2.5 2 3.5l16 9q2 1.2 4 0l16-9q2-1 2-3.5v-2L28 46Z" fillOpacity=".35" />
      </svg>
      <Icon className="size-[45%] -translate-y-0.5" strokeWidth={1.9} />
    </span>
  );
}

function BadgeGroups({ items }: { items: readonly Group[] }) {
  return (
    <div className="mt-4 grid gap-4 divide-y sm:grid-cols-2 sm:divide-x sm:divide-y-0">
      {items.map((group) => (
        <div key={group.title} className="min-w-0 first:pb-4 sm:first:pr-4 sm:first:pb-0">
          <h5 className="text-sm text-muted-foreground">{group.title}</h5>
          <ul className="mt-3 grid auto-cols-fr grid-flow-col gap-1">
            {group.badges.map((badge) => (
              <li key={badge.id} className="min-w-0">
                <AchievementBadge
                  issuer="Google Skills"
                  title={badge.title}
                  label={badge.label}
                  date={badge.earned}
                  dateLabel={earnedMonth.format(new Date(badge.earned))}
                  image={`/badges/google/${badge.id}.webp`}
                  verificationUrl={`${profile}/badges/${badge.id}`}
                  deprecated={"deprecated" in group && group.deprecated}
                >
                  <TopicIcon topic={badge.label} />
                </AchievementBadge>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const featured = groups.slice(0, 2);
const remaining = groups.slice(2);
const countBadges = (items: readonly Group[]) =>
  items.reduce((count, group) => count + group.badges.length, 0);

export default function GoogleSkillsBadges() {
  return (
    <section id="google-skills" className="mt-1 scroll-mt-6 border-t pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-semibold">Google Cloud &amp; AI</h4>
        <a
          href={profile}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-sm text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <span className="sr-only">View all</span>
          {countBadges(groups)} badges
          <span className="sr-only">on Google Skills</span>
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
      <BadgeGroups items={featured} />
      {remaining.length > 0 && (
        <details className="group/more mt-3">
          <summary className="mx-auto -mb-2 flex min-h-10 w-fit cursor-pointer list-none items-center gap-1 rounded-lg px-3 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
            <span className="group-open/more:hidden">Show {countBadges(remaining)} more badges</span>
            <span className="hidden group-open/more:inline">Show fewer badges</span>
            <ChevronDown aria-hidden className="size-4 group-open/more:rotate-180 motion-safe:transition-transform" />
          </summary>
          <BadgeGroups items={remaining} />
        </details>
      )}
    </section>
  );
}
