import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";

const { platforms, checkedOn, leetcodeStatsImage } = DATA.codingPractice;
const verifiedPlatforms = platforms.filter(({ solved }) => solved !== null);
const unverifiedPlatforms = platforms.filter(({ solved }) => solved === null);
const leetcode = platforms.find(({ name }) => name === "LeetCode");
const verifiedSolves = verifiedPlatforms.reduce(
  (total, { solved }) => total + (solved ?? 0),
  0,
);

export default function CodingPractice() {
  return (
    <section
      aria-labelledby="coding-practice-title"
      className="rounded-xl border bg-background p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 id="coding-practice-title" className="font-semibold">
            Coding practice
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Data structures, algorithms and competitive programming.
          </p>
        </div>
        <div className="flex flex-col">
          <span className="text-4xl font-semibold tracking-tighter tabular-nums">
            {verifiedSolves}
          </span>
          <span className="mt-1 text-xs text-muted-foreground">
            Recorded solves across {verifiedPlatforms.length} platforms
          </span>
        </div>
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {platforms.map((platform) => (
          <li key={platform.name} className="min-w-0">
            <a
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col gap-3 rounded-lg border bg-card p-3.5 transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold">{platform.name}</h4>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    @{platform.username}
                  </p>
                </div>
                <ArrowUpRight
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                  aria-hidden
                />
              </div>

              <div className="mt-auto">
                {platform.solved !== null ? (
                  <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-2xl font-semibold tracking-tight tabular-nums">
                      {platform.solved}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Problems solved
                    </span>
                  </p>
                ) : (
                  <p className="text-sm font-medium">View coding profile</p>
                )}
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {platform.summary}
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Counts checked {checkedOn}.{" "}
        {unverifiedPlatforms.length > 0 && (
          <>
            {unverifiedPlatforms.map(({ name }) => name).join(", ")} not included
            until the solved count is confirmed.{" "}
          </>
        )}
        Platform totals may include overlapping problems.
      </p>

      <div className="mt-5 border-t pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-medium">LeetCode activity</h4>
          <a
            href={leetcode?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-sm text-xs text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            View profile
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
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
