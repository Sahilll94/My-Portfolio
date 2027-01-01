import type { Metadata } from "next";
import { ArrowLeft, Download } from "lucide-react";
import ResumePageViewer from "@/components/resume-page-viewer";
import { ResumePwaControls } from "@/components/pwa-provider";
import { DATA } from "@/data/resume";

export const metadata: Metadata = {
  title: "Resume | Software Development Engineer",
  description: "View, download, or install Sahil’s Software Development Engineer resume. Backend engineering, distributed systems, full-stack development, and AI-enabled products.",
  alternates: {
    canonical: `${DATA.url}/resume`,
  },
  openGraph: {
    title: "Sahil | Software Development Engineer Resume",
    description: "View, download, or install Sahil’s Software Development Engineer resume. Backend engineering, distributed systems, full-stack development, and AI-enabled products.",
    url: `${DATA.url}/resume`,
    type: "website",
    siteName: "Dev by Sahil",
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Sahil — Software Development Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahil | Software Development Engineer Resume",
    description: "View or download Sahil’s resume, including experience, skills and projects.",
    images: ["/opengraph-image"],
    creator: "@sa_hilll94",
  },
};

export default function ResumePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "Sahil — Software Development Engineer Resume",
    url: `${DATA.url}/resume`,
    mainEntity: {
      "@type": "Person",
      "@id": `${DATA.url}/#person`,
      name: DATA.name,
      url: DATA.url,
      jobTitle: "Software Development Engineer",
      description: DATA.description,
      image: `${DATA.url}${DATA.avatarUrl}`,
      subjectOf: {
        "@type": "DigitalDocument",
        name: "Sahil's resume",
        url: `${DATA.url}${DATA.resumeUrl}`,
        encodingFormat: "application/pdf",
      },
    },
  };
  return (
    <main className="flex flex-col gap-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      {/* Full navigation allows the service worker to serve its offline HTML snapshot. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/"
        className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to portfolio
      </a>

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

      <ResumePwaControls />
      <ResumePageViewer file={DATA.resumeUrl} />
    </main>
  );
}
