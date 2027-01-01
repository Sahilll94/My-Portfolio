"use client";

import { ArrowUpRight, RotateCw, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";

type Badge = {
  issuer: string;
  title: string;
  image: string;
  date: string;
  verificationUrl?: string;
  deprecated?: boolean;
};

type AchievementBadgeProps = Badge & {
  children: ReactNode;
  label: string;
  dateLabel: string;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export default function AchievementBadge({
  children, label, dateLabel, ...badge
}: AchievementBadgeProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`Preview ${badge.title}`}
        aria-haspopup="dialog"
        title={badge.title}
        onClick={() => setOpen(true)}
        className="group w-full cursor-pointer rounded-lg text-center text-xs focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <span className="relative mx-auto mb-2 block aspect-square w-full max-w-14 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1 sm:max-w-13">
          {children}
        </span>
        <span className="block font-medium text-balance">{label}</span>
        <time dateTime={badge.date} className="text-muted-foreground">{dateLabel}</time>
      </button>
      {open && <BadgePreview {...badge} dismiss={() => setOpen(false)} />}
    </>
  );
}

function BadgePreview({
  image, date, title, issuer, verificationUrl, deprecated, dismiss,
}: Badge & { dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion();
  const [turns, setTurns] = useState(0);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={dismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-2xl bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="relative rounded-2xl border px-6 pt-7 pb-5 text-center motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95">
        <button
          type="button"
          aria-label="Close badge preview"
          onClick={dismiss}
          className="absolute top-2 right-2 grid size-10 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2"
        >
          <X className="size-5" aria-hidden />
        </button>
        <p className="text-sm font-medium text-muted-foreground">
          {issuer}{deprecated && " · Deprecated"}
        </p>
        <button
          type="button"
          aria-label="Rotate badge"
          onClick={() => setTurns((count) => count + 1)}
          className="mx-auto my-5 block cursor-pointer rounded-xl drop-shadow-lg perspective-[800px] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <motion.span
            initial={false}
            animate={{ rotateY: turns * 360 }}
            transition={{ duration: 1.35, ease: [0.3, 0, 0.15, 1] }}
            className={`relative block transform-3d ${verificationUrl ? "size-[min(17rem,68vw,40dvh)]" : "size-[min(12rem,55vw,40dvh)]"}`}
          >
            <Image
              src={image}
              alt=""
              width={verificationUrl ? 288 : 192}
              height={verificationUrl ? 288 : 192}
              loading="eager"
              unoptimized={/\.(?:webp|svg)$/i.test(image)}
              fetchPriority="high"
              onLoad={() => { if (!reduceMotion) setTurns(1); }}
              className="size-full object-contain backface-hidden"
            />
            <Image
              src={image}
              alt=""
              width={verificationUrl ? 288 : 192}
              height={verificationUrl ? 288 : 192}
              loading="eager"
              unoptimized={/\.(?:webp|svg)$/i.test(image)}
              className="absolute inset-0 size-full rotate-y-180 object-contain backface-hidden"
            />
          </motion.span>
        </button>
        <h4 id={titleId} className="text-xl font-semibold tracking-tight text-balance">{title}</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          Earned on <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm font-medium">
          {verificationUrl && (
            <a
              href={verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-3 text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Verify on Google Skills
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          )}
          <button
            type="button"
            onClick={() => setTurns((count) => count + 1)}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg px-3 hover:bg-muted focus-visible:outline-2"
          >
            <RotateCw className="size-4" aria-hidden />
            {turns ? "Spin again" : "Spin badge"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
