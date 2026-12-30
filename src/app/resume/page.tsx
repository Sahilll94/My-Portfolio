import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import ResumePageViewer from "@/components/resume-page-viewer";
import { DATA } from "@/data/resume";

export const metadata: Metadata = {
  title: "Resume",
  description: "View and download Sahil's software development engineer resume.",
  alternates: {
    canonical: `${DATA.url}/resume`,
  },
  openGraph: {
    title: "Sahil | Resume",
    description: "View and download Sahil's software development engineer resume.",
    url: `${DATA.url}/resume`,
  },
};

export default function ResumePage() {
  return (
    <main className="flex flex-col gap-6">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to portfolio
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Resume</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sahil · Software Development Engineer
          </p>
        </div>
        <a
          href={DATA.resumeUrl}
          download
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <Download className="size-4" aria-hidden />
          Download PDF
        </a>
      </div>

      <ResumePageViewer file={DATA.resumeUrl} />
    </main>
  );
}
