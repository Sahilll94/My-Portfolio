"use client";

import { RotateCw, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useId, useLayoutEffect, useRef, useState } from "react";

type BadgeProps = {
  image: string;
  date: string;
  days?: number;
};

const monthFormat = new Intl.DateTimeFormat("en", { month: "long", timeZone: "UTC" });
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

export default function LeetCodeBadge({ image, date, days }: BadgeProps) {
  const [open, setOpen] = useState(false);
  const month = monthFormat.format(new Date(date));
  const year = date.slice(0, 4);
  const title = days ? `${days} Days Badge ${year}` : `${month} LeetCoding Challenge ${year}`;

  return (
    <>
      <button
        type="button"
        aria-label={`Preview ${title}`}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="group w-full cursor-pointer rounded-lg text-center text-xs focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <Image
          src={image}
          alt=""
          width={64}
          height={64}
          className="mx-auto mb-2 aspect-square w-full max-w-14 object-contain motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1 sm:max-w-13"
        />
        <span className="block font-medium">{days ? `${days} days` : month.slice(0, 3)}</span>
        <time dateTime={date} className="text-muted-foreground">{year}</time>
      </button>
      {open && (
        <BadgePreview image={image} date={date} title={title} dismiss={() => setOpen(false)} />
      )}
    </>
  );
}

function BadgePreview({
  image, date, title, dismiss,
}: BadgeProps & { title: string; dismiss: () => void }) {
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
        <p className="text-sm font-medium text-muted-foreground">LeetCode</p>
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
            className="relative block size-[min(12rem,55vw,40dvh)] transform-3d"
          >
            <Image
              src={image}
              alt=""
              width={192}
              height={192}
              loading="eager"
              onLoad={() => { if (!reduceMotion) setTurns(1); }}
              className="size-full object-contain backface-hidden"
            />
            <Image
              src={image}
              alt=""
              width={192}
              height={192}
              loading="eager"
              className="absolute inset-0 size-full rotate-y-180 object-contain backface-hidden"
            />
          </motion.span>
        </button>
        <h4 id={titleId} className="text-xl font-semibold tracking-tight text-balance">{title}</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          Earned on <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
        </p>
        <button
          type="button"
          onClick={() => setTurns((count) => count + 1)}
          className="mt-4 inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm font-medium hover:bg-muted focus-visible:outline-2"
        >
          <RotateCw className="size-4" aria-hidden />
          {turns ? "Spin again" : "Spin badge"}
        </button>
      </div>
    </dialog>
  );
}
