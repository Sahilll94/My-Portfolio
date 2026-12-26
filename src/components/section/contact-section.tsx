import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  const linkedIn = DATA.contact.social.LinkedIn;

  return (
    <div className="relative isolate rounded-xl border bg-background p-6 shadow-sm sm:p-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 overflow-hidden rounded-xl">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          maxOpacity={0.18}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 rounded-xl border bg-primary px-4 py-1">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Get in Touch
        </h2>
        <p className="mx-auto max-w-xl text-balance text-muted-foreground">
          Interested in working together or discussing an opportunity? Feel free to{" "}
          <Link
            href={linkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
          >
            connect with me on LinkedIn
          </Link>{" "}
          For professional inquiries, collaborations, or opportunities, you can reach me at{" "}
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80"
          >
            {DATA.contact.email}
          </Link>
        </p>
      </div>
    </div>
  );
}
