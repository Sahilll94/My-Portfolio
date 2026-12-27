import ArticleList from "@/components/article-list";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Articles on Backend Engineering & Software Development",
  description:
    "Technical writing by Sahil on backend engineering, real-time systems, software projects, and consistent learning.",
  alternates: {
    canonical: `${DATA.url}/blog`,
  },
  openGraph: {
    title: "Articles on Backend Engineering & Software Development",
    description:
      "Technical writing by Sahil on backend engineering, real-time systems, software projects, and consistent learning.",
    url: `${DATA.url}/blog`,
    type: "website",
    images: [
      {
        url: "/blog/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sahil's software engineering articles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Articles on Backend Engineering & Software Development",
    description:
      "Technical writing by Sahil on backend engineering, real-time systems, software projects, and consistent learning.",
    images: ["/blog/opengraph-image"],
  },
};

export default function BlogPage() {
  return (
    <main className="min-h-dvh flex flex-col gap-8">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to portfolio
      </Link>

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

      <ArticleList />
    </main>
  );
}
