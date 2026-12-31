import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";

const { platforms, checkedOn, leetcodeStatsImage } = DATA.codingPractice;
const totalSolved = platforms.reduce<number>((total, platform) => total + platform.solved, 0);

let cumulative = 0;
const segments = platforms.map(({ color, solved }) => {
  const start = cumulative;
  cumulative += solved;
  return `${color} ${(start / totalSolved) * 100}% ${(cumulative / totalSolved) * 100}%`;
});
const chartBackground = totalSolved
  ? `conic-gradient(from -90deg, ${segments.join(", ")})`
  : "var(--muted)";
const leetcode = platforms.find(({ name }) => name === "LeetCode");

export default function CodingPractice() {
  return (
    <section
      aria-labelledby="coding-practice-title"
      className="rounded-xl border bg-background p-4 sm:p-5"
    >
      <div>
        <h3 id="coding-practice-title" className="font-semibold">
          Coding practice
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Data structures, algorithms and competitive programming.
        </p>
      </div>

      <div className="mt-5 grid items-center gap-5 rounded-xl border bg-card p-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-5 sm:p-5">
        <div className="flex flex-col items-center gap-3">
          <div className="relative flex size-40 shrink-0 items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full"
              style={{ background: chartBackground }}
            />
            <div className="absolute inset-[14px] flex flex-col items-center justify-center rounded-full bg-card">
              <span className="text-4xl font-semibold tracking-tighter tabular-nums">
                {totalSolved.toLocaleString("en-IN")}
              </span>
              <span className="mt-0.5 text-xs font-medium text-muted-foreground">
                Total solved
              </span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Across {platforms.length} platforms
          </p>
        </div>

        <ul className="min-w-0 divide-y divide-border/70">
          {platforms.map((platform) => (
            <li key={platform.name}>
              <a
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${platform.name} profile — ${platform.solved} problems solved`}
                className="group -mx-2 grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg px-2 py-3 transition-colors hover:bg-accent/70 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <div className="min-w-0">
                  <div className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1 size-2.5 shrink-0 rounded-full" style={{ backgroundColor: platform.color }} />
                    <h4 className="text-sm font-semibold leading-5">{platform.name}</h4>
                  </div>
                  <p className="mt-0.5 break-words pl-[18px] text-xs text-muted-foreground">
                    @{platform.username}
                  </p>
                  <p className="mt-1 pl-[18px] text-xs leading-relaxed text-muted-foreground">
                    {platform.summary}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-2xl font-semibold leading-none tracking-tight tabular-nums">
                    {platform.solved}
                  </span>
                  <span className="inline-flex items-center gap-0.5 whitespace-nowrap text-xs text-muted-foreground group-hover:text-foreground">
                    View profile
                    <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Counts checked {checkedOn}. Platform totals may include overlapping problems.
      </p>

      <div className="mt-5 border-t pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-medium">LeetCode activity</h4>
          {leetcode && (
            <a
              href={leetcode.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-sm text-xs text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              View profile
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          )}
        </div>
        <div className="mx-auto mt-3 max-w-[500px]">
          {(["light", "dark"] as const).map((theme) => (
            <Image
              key={theme}
              src={`${leetcodeStatsImage}&theme=${theme}`}
              alt="LeetCode problems solved by difficulty and recent activity"
              width={500}
              height={320}
              className={`h-auto w-full rounded-lg ${theme === "dark" ? "hidden dark:block" : "dark:hidden"}`}
              unoptimized
            />
          ))}
        </div>
      </div>
    </section>
  );
}
