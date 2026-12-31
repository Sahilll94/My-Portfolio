"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ResumeEntryHeader from "@/components/resume-entry-header";
import { PdfModal } from "@/components/resume-modal";
import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Employer = {
  company: string;
  logoUrl: string;
};

type Role = {
  title: string;
  start: string;
  end?: string;
  dateLabel?: string;
  highlight?: string;
  pdfUrl?: string;
  pdfTitle?: string;
  pdfLabel?: string;
  links?: readonly { label: string; href: string }[];
};

type SingleRole = Employer & Role & { description: ReactNode };
type CareerRole = Role & {
  employmentType: string;
  description: ReactNode;
};

type Career = Employer & {
  location: string;
  href: string;
  roles: readonly [CareerRole, CareerRole, ...CareerRole[]];
};

type ExperienceRow = Employer & Role & {
  description: ReactNode;
};

interface WorkSectionProps {
  entries: readonly (Career | SingleRole)[];
}

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);
  const fallbackLabel = alt
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  if (!src || imageError) {
    return (
      <span
        aria-hidden
        className="flex size-8 flex-none items-center justify-center rounded-full border border-border bg-muted text-[9px] font-semibold tracking-wide text-muted-foreground shadow ring-2 ring-border md:size-10"
      >
        {fallbackLabel}
      </span>
    );
  }

  return (
    <span className="relative isolate flex size-8 flex-none items-center justify-center rounded-full border border-slate-200 bg-white shadow ring-2 ring-border md:size-10">
      <span className="absolute inset-1 flex items-center justify-center overflow-hidden rounded-full bg-white">
        <Image
          src={src}
          alt={alt}
          width={32}
          height={32}
          className="size-full object-contain p-0.5"
          onError={() => setImageError(true)}
        />
      </span>
    </span>
  );
}

export function ExperienceRow({ entry }: { entry: ExperienceRow }) {
  return (
    <AccordionItem
      value={`${entry.company}-${entry.title}-${entry.start}`}
      className="grid w-full min-w-0 grid-cols-1 gap-2 border-b-0"
    >
      <AccordionTrigger className="group min-w-0 cursor-pointer rounded-none p-0 hover:no-underline">
        <span className="w-full min-w-0 text-left">
          <ResumeEntryHeader
            logo={<LogoImage src={entry.logoUrl} alt={entry.company} />}
            subtitle={entry.title}
            start={entry.start}
            end={entry.end}
            dateLabel={entry.dateLabel}
          >
            <span>{entry.company}</span>
            <span className="relative inline-flex size-3.5 flex-none items-center">
              <ChevronRight
                aria-hidden
                className={cn(
                  "absolute size-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                  "translate-x-0 opacity-0",
                  "group-hover:translate-x-1 group-hover:opacity-100",
                  "group-data-[state=open]:translate-x-0 group-data-[state=open]:opacity-0",
                )}
              />
              <ChevronDown
                aria-hidden
                className={cn(
                  "absolute size-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                  "rotate-0 opacity-0",
                  "group-data-[state=open]:rotate-180 group-data-[state=open]:opacity-100",
                )}
              />
            </span>
          </ResumeEntryHeader>
          {entry.highlight && (
            <span className="mt-1 block text-[13px] font-medium leading-[18px] text-foreground sm:ml-11 sm:text-sm sm:leading-5 md:ml-13">
              {entry.highlight}
            </span>
          )}
        </span>
      </AccordionTrigger>
      {entry.links && entry.links.length > 0 && (
        <div className="flex flex-wrap gap-2 sm:ml-11 md:ml-13">
          {entry.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-9 items-center gap-1.5 rounded-lg border bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary/40 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm"
            >
              {link.label}
              <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" aria-hidden />
            </a>
          ))}
        </div>
      )}
      <AccordionContent className="p-0 text-[13px] leading-5 text-muted-foreground sm:ml-11 sm:text-sm md:ml-13">
        <div>{entry.description}</div>
        {entry.pdfUrl && (
          <div className="pt-3">
            <PdfModal
              file={entry.pdfUrl}
              title={entry.pdfTitle ?? "Certificate"}
              buttonLabel={entry.pdfLabel ?? "View certificate"}
            />
          </div>
        )}
      </AccordionContent>
    </AccordionItem>
  );
}

function flattenEntries(entries: readonly (Career | SingleRole)[]): ExperienceRow[] {
  return entries.flatMap((entry) => {
    if (!("roles" in entry)) {
      return [entry];
    }

    return entry.roles.map((role) => ({
      company: entry.company,
      logoUrl: entry.logoUrl,
      title: role.title,
      start: role.start,
      end: role.end,
      dateLabel: role.dateLabel,
      highlight: role.highlight,
      pdfUrl: role.pdfUrl,
      pdfTitle: role.pdfTitle,
      pdfLabel: role.pdfLabel,
      links: role.links,
      description: role.description,
    }));
  });
}

export default function WorkSection({ entries }: WorkSectionProps) {
  return (
    <Accordion type="single" collapsible className="grid w-full grid-cols-1 gap-[var(--role-gap,1.5rem)]">
      {flattenEntries(entries).map((entry) => (
        <ExperienceRow
          key={`${entry.company}-${entry.title}-${entry.start}`}
          entry={entry}
        />
      ))}
    </Accordion>
  );
}
