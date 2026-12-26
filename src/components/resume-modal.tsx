"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Eye, FileText, Minus, Plus, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useLayoutEffect, useRef, useState } from "react";
import { DATA } from "@/data/resume";

const loadPdfViewer = () => import("./resume-pdf-viewer");
const ResumePdfViewer = dynamic(loadPdfViewer, { ssr: false });

function prepareViewer() {
  void loadPdfViewer().catch(() => undefined);
}

type LaunchPoint = { x: number; y: number };

export type PdfModalProps = {
  file: string;
  title: string;
  buttonLabel: string;
  downloadLabel?: string;
};

const iconButton =
  "inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40";

function ZoomControls({
  disabled,
  zoom,
  setZoom,
}: {
  disabled: boolean;
  zoom: number;
  setZoom: (zoom: number) => void;
}) {
  return (
    <div role="group" aria-label="PDF zoom" className="flex items-center rounded-xl border bg-muted/40">
      <button
        type="button"
        aria-label="Zoom out"
        className={iconButton}
        disabled={disabled || zoom <= 75}
        onClick={() => setZoom(Math.max(75, zoom - 10))}
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <button
        type="button"
        aria-label="Reset zoom"
        title="Reset zoom"
        disabled={disabled}
        onClick={() => setZoom(100)}
        className="h-9 w-11 cursor-pointer rounded-md text-xs font-medium tabular-nums hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {zoom}%
      </button>
      <button
        type="button"
        aria-label="Zoom in"
        className={iconButton}
        disabled={disabled || zoom >= 200}
        onClick={() => setZoom(Math.min(200, zoom + 10))}
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}

function OpeningSheets({ label }: { label: string }) {
  return (
    <div aria-hidden className="pointer-events-none contents">
      {[-1, 1].map((side) => (
        <motion.div
          key={side}
          className="absolute inset-0 origin-[50%_90%] rounded-lg border border-neutral-300 bg-gradient-to-tr from-neutral-300 to-white shadow-2xl"
          initial={{ rotate: 0, y: 0 }}
          animate={{
            rotate: [0, side * 13, side * 3, 0],
            y: [0, -38, 6, 0],
            opacity: [1, 1, 0.8, 0],
          }}
          transition={{ duration: 0.46, delay: side > 0 ? 0.045 : 0, times: [0, 0.48, 0.8, 1] }}
        />
      ))}
      <motion.div
        className="absolute inset-0 z-10 flex flex-col items-center gap-[3%] overflow-hidden rounded-lg bg-white p-[8%] shadow-2xl"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 0.35, duration: 0.18 }}
      >
        <span className="font-serif text-[min(7vw,8vh)] leading-none tracking-widest text-neutral-900">
          {label.toUpperCase()}
        </span>
        <span className="h-[1.5%] w-3/4 bg-neutral-400" />
        {[37, 52, 44].map((width, index) => (
          <motion.div
            key={width}
            className="flex w-full flex-1 origin-left flex-col gap-[10%]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.04 + index * 0.045, duration: 0.18 }}
          >
            <span className="h-[12%] bg-neutral-700" style={{ width: `${width}%` }} />
            <span className="h-[6%] bg-neutral-400" />
            <span className="h-[6%] w-11/12 bg-neutral-300" />
            <span className="h-[6%] w-4/5 bg-neutral-300" />
          </motion.div>
        ))}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/5"
          initial={{ x: "-40%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 0.5 }}
        />
      </motion.div>
    </div>
  );
}

function PdfDialog({
  origin,
  dismiss,
  file,
  title,
  downloadLabel,
}: PdfModalProps & { origin: LaunchPoint; dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();
  const [unfolded, setUnfolded] = useState(false);
  const [sheetScaleX] = useState(() =>
    Math.min(0.42, (0.2 * Math.min(window.innerHeight, 1050)) / Math.min(window.innerWidth, 1024)),
  );
  const [pages, setPages] = useState<number | null>(null);
  const [zoom, setZoom] = useState(100);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const previousOverflow = document.body.style.overflow;
    const previousGutter = document.documentElement.style.scrollbarGutter;
    document.documentElement.style.scrollbarGutter = "stable";
    document.body.style.overflow = "hidden";
    element.showModal();

    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.scrollbarGutter = previousGutter;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="pdf-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-foreground backdrop:bg-transparent"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.32, ease: "easeIn" } }}
        transition={{ duration: 0.16 }}
        className="flex h-full items-center justify-center bg-black/55 perspective-[1500px] sm:p-6 dark:bg-black/75"
        onClick={(event) => {
          if (event.target === event.currentTarget) dismiss();
        }}
      >
        <motion.div
          initial={reduceMotion ? false : {
            ...origin, scaleX: sheetScaleX * 0.3, scaleY: 0.08, rotate: -14, rotateX: 36, rotateY: -18,
          }}
          animate={reduceMotion ? {} : {
            x: [origin.x, origin.x * 0.17, 0, 0],
            y: [origin.y, Math.min(-44, origin.y * 0.5 - 32), 5, 0],
            rotate: [-14, 5, -0.4, 0],
            rotateX: [36, -12, 1, 0],
            rotateY: [-18, 9, -1, 0],
            scaleX: [sheetScaleX * 0.3, sheetScaleX, 0.985, 1],
            scaleY: [0.08, 0.26, 0.985, 1],
          }}
          transition={{
            duration: 0.6,
            times: [0, 0.39, 0.83, 1],
            ease: [[0.16, 0.72, 0.36, 1], [0.38, 0, 0.18, 1], [0.22, 1, 0.36, 1]],
          }}
          onAnimationComplete={() => setUnfolded(true)}
          exit={reduceMotion ? undefined : {
            ...origin, scaleX: sheetScaleX * 0.35, scaleY: 0.09,
            rotate: -10, rotateX: 28, rotateY: -15,
            transition: { duration: 0.33, ease: [0.55, 0, 0.8, 0.4] },
          }}
          className="relative h-full w-full max-w-5xl sm:max-h-[1050px]"
        >
          {!reduceMotion && !unfolded && <OpeningSheets label={title} />}
          <div className="relative flex h-full flex-col overflow-hidden border bg-card shadow-2xl sm:rounded-2xl">
            <header className="flex shrink-0 items-center justify-between gap-1 border-b px-2 py-2 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-5 sm:py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <FileText className="hidden size-5 text-muted-foreground sm:block" aria-hidden />
                <div>
                  <h2 id="pdf-dialog-title" className="text-sm font-semibold">{title}</h2>
                  <p className="hidden text-xs text-muted-foreground sm:block">
                    {pages ? `PDF - ${pages} ${pages === 1 ? "page" : "pages"}` : "PDF"}
                  </p>
                </div>
              </div>
              <ZoomControls zoom={zoom} setZoom={setZoom} disabled={!pages} />
              <div className="flex items-center justify-end gap-1 sm:gap-2">
                <a
                  href={file}
                  download
                  aria-label={`Download ${downloadLabel ?? title} PDF`}
                  className="inline-flex size-9 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:w-auto sm:px-3"
                >
                  <Download className="size-4" aria-hidden />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <button type="button" onClick={dismiss} aria-label={`Close ${title}`} className={iconButton}>
                  <X className="size-5" aria-hidden />
                </button>
              </div>
            </header>
            <div className="relative flex min-h-0 flex-1 overflow-hidden bg-muted">
              {pages === null && (
                <div role="status" className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-sm text-muted-foreground">
                  <FileText className="size-8 motion-safe:animate-pulse" aria-hidden />
                  Opening {title}...
                </div>
              )}
              <ResumePdfViewer
                file={file}
                zoom={zoom / 100}
                onReady={setPages}
                visible={Boolean(pages && (reduceMotion || unfolded))}
                documentLabel={title}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </dialog>
  );
}

export function PdfModal({ file, title, buttonLabel, downloadLabel }: PdfModalProps) {
  const [origin, setOrigin] = useState<LaunchPoint | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <motion.button
        type="button"
        aria-haspopup="dialog"
        whileTap={reduceMotion ? undefined : { scale: 0.96, y: 1 }}
        whileHover={reduceMotion ? undefined : { y: -2 }}
        transition={{ type: "spring", stiffness: 440, damping: 22 }}
        onPointerEnter={prepareViewer}
        onFocus={prepareViewer}
        onClick={(event) => {
          const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
          setOrigin({
            x: left + width / 2 - window.innerWidth / 2,
            y: top + height / 2 - window.innerHeight / 2,
          });
        }}
        className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Eye className="mr-2 size-4" aria-hidden />
        {buttonLabel}
      </motion.button>
      <AnimatePresence>
        {origin && (
          <PdfDialog
            origin={origin}
            dismiss={() => setOrigin(null)}
            file={file}
            title={title}
            buttonLabel={buttonLabel}
            downloadLabel={downloadLabel}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default function ResumeModal() {
  return (
    <PdfModal
      file={DATA.resumeUrl}
      title="Sahil's resume"
      buttonLabel="View resume"
      downloadLabel="resume"
    />
  );
}
