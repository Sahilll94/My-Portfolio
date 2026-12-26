import ArticleList from "@/components/article-list";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Articles",
  description: `Articles by ${DATA.name}`,
};

export default function BlogPage() {
  return (
    <main className="min-h-dvh flex flex-col gap-8">
      <BlurFade>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to portfolio
        </Link>
      </BlurFade>

      <BlurFade delay={0.04}>
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">Articles</h1>
          <p className="text-muted-foreground">
            I write about backend engineering, my projects, and learning habits, and I publish selected project documentation. My writing is on{" "}
            <a
              href={DATA.contact.social.Medium.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-muted-foreground/60 underline-offset-4 hover:decoration-foreground"
            >
              Medium
            </a>.
          </p>
        </div>
      </BlurFade>

      <BlurFade delay={0.08}>
        <ArticleList />
      </BlurFade>
    </main>
  );
}
