import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

const publicationMonth = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function ArticleList({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={cn("divide-y", compact ? "-mb-3" : "-mt-5")}>
      {DATA.articles.map((article, index) => (
        <li key={article.href}>
          <a
            href={article.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]",
              compact ? "py-3" : "py-5",
            )}
          >
            <span
              className={cn(
                "decoration-muted-foreground/60 underline-offset-4 group-hover:underline",
                compact && index > 0 ? "text-sm font-medium" : "font-semibold leading-snug tracking-tight",
              )}
            >
              {article.title}
            </span>
            <time
              dateTime={article.date}
              className="col-start-1 row-start-2 whitespace-nowrap text-xs leading-5 text-muted-foreground tabular-nums sm:col-start-2 sm:row-start-1"
            >
              {publicationMonth.format(new Date(article.date))}
            </time>
            <ArrowUpRight
              aria-hidden
              className="col-start-2 row-start-1 mt-0.5 size-4 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 sm:col-start-3"
            />
            <span className="col-span-full mt-1 text-sm leading-relaxed text-muted-foreground">
              {article.description}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
