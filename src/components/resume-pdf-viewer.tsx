"use client";

import * as pdfjsLib from "pdfjs-dist";
import "pdfjs-dist/web/pdf_viewer.css";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

interface ResumePdfViewerProps {
  file: string;
  zoom: number;
  visible: boolean;
  onReady: (pages: number) => void;
  documentLabel?: string;
}

type PdfDocument = Awaited<ReturnType<typeof pdfjsLib.getDocument>["promise"]>;

function PaperCorner() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className="resume-paper-corner pointer-events-none absolute top-0 right-0 z-10 overflow-visible"
    >
      <defs>
        <linearGradient id="resume-curl-light" gradientUnits="userSpaceOnUse" x1="50" y1="50" x2="0" y2="100">
          <stop stopColor="#b6bbc2" />
          <stop offset="0.09" stopColor="#f4f5f6" />
          <stop offset="0.28" stopColor="#fff" />
          <stop offset="0.7" stopColor="#eeeff1" />
          <stop offset="1" stopColor="#c8cbd0" />
        </linearGradient>
      </defs>
      <path
        d="M0 0 L100 100 Q58 87 5 96 Q14 39 0 0Z"
        fill="url(#resume-curl-light)"
        stroke="#000"
        strokeOpacity="0.09"
        strokeWidth="0.4"
      />
    </svg>
  );
}

export default function ResumePdfViewer({
  file,
  zoom,
  visible,
  onReady,
  documentLabel = "PDF",
}: ResumePdfViewerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [settled, setSettled] = useState(false);
  const [pdfDocument, setPdfDocument] = useState<PdfDocument | null>(null);
  const numPages = pdfDocument?.numPages ?? 0;
  const [containerWidth, setContainerWidth] = useState(0);
  const [basePageWidth, setBasePageWidth] = useState(612);
  const [error, setError] = useState(false);
  const viewerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef(new Map<number, HTMLDivElement>());

  useEffect(() => {
    if (!viewerRef.current) return;

    const viewer = viewerRef.current;
    const updateWidth = () => {
      const styles = window.getComputedStyle(viewer);
      const horizontalPadding =
        Number.parseFloat(styles.paddingLeft) + Number.parseFloat(styles.paddingRight);

      setContainerWidth(Math.max(0, viewer.clientWidth - horizontalPadding));
    };
    const observer = new ResizeObserver(updateWidth);

    updateWidth();
    observer.observe(viewer);
    window.addEventListener("resize", updateWidth);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loadingTask = pdfjsLib.getDocument({ url: file });

    loadingTask.promise
      .then(async (document) => {
        if (cancelled) return;
        const firstPage = await document.getPage(1);
        if (cancelled) return;
        setBasePageWidth(firstPage.getViewport({ scale: 1 }).width);
        setPdfDocument(document);
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          onReady(0);
        }
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [file, onReady]);

  const fitScale = containerWidth
    ? Math.min(896, containerWidth) / basePageWidth
    : 0;
  const renderScale = fitScale * zoom;

  useEffect(() => {
    if (!pdfDocument || !numPages || !renderScale) return;

    let cancelled = false;
    const activeRenderTasks = new Set<{
      promise: Promise<void>;
      cancel: () => void;
    }>();

    const renderPages = async () => {
      try {
        for (let pageNumber = 1; pageNumber <= numPages; pageNumber += 1) {
          const pageContainer = pageRefs.current.get(pageNumber);
          if (!pageContainer) continue;

          const page = await pdfDocument.getPage(pageNumber);
          if (cancelled) return;
          const viewport = page.getViewport({ scale: renderScale });
          const outputScale = Math.min(
            Math.max(2, window.devicePixelRatio || 1),
            Math.sqrt(12_000_000 / (viewport.width * viewport.height)),
          );
          const canvas = document.createElement("canvas");
          const canvasContext = canvas.getContext("2d", { alpha: false });

          if (!canvasContext) throw new Error("Canvas is unavailable");

          canvas.width = Math.round(viewport.width * outputScale);
          canvas.height = Math.round(viewport.height * outputScale);
          canvas.style.width = `${viewport.width}px`;
          canvas.style.height = `${viewport.height}px`;
          canvas.className = "block";

          const textLayerContainer = document.createElement("div");
          textLayerContainer.className = "textLayer";
          textLayerContainer.style.setProperty("--total-scale-factor", `${renderScale}`);
          textLayerContainer.style.setProperty("--scale-factor", `${renderScale}`);

          const renderTask = page.render({
            canvas,
            canvasContext,
            viewport,
            transform: [canvas.width / viewport.width, 0, 0, canvas.height / viewport.height, 0, 0],
          });
          activeRenderTasks.add(renderTask);
          const [, textContent, annotations] = await Promise.all([
            renderTask.promise,
            page.getTextContent(),
            page.getAnnotations({ intent: "display" }),
          ]);
          activeRenderTasks.delete(renderTask);
          if (cancelled) return;

          const textLayer = new pdfjsLib.TextLayer({
            textContentSource: textContent,
            container: textLayerContainer,
            viewport,
          });

          const linkLayerContainer = document.createElement("div");
          linkLayerContainer.className = "resume-link-layer";
          linkLayerContainer.style.width = `${viewport.width}px`;
          linkLayerContainer.style.height = `${viewport.height}px`;

          for (const annotation of annotations) {
            if (annotation.subtype !== "Link" || typeof annotation.url !== "string") continue;

            const [firstX, firstY] = viewport.convertToViewportPoint(
              annotation.rect[0],
              annotation.rect[1],
            );
            const [secondX, secondY] = viewport.convertToViewportPoint(
              annotation.rect[2],
              annotation.rect[3],
            );
            const link = document.createElement("a");
            const isDeviceLink = /^(mailto:|tel:)/i.test(annotation.url);

            link.href = annotation.url;
            link.target = isDeviceLink ? "_self" : "_blank";
            link.rel = "noopener noreferrer";
            link.setAttribute("aria-label", annotation.title || annotation.url);
            link.className = "resume-pdf-link";
            link.style.left = `${Math.min(firstX, secondX)}px`;
            link.style.top = `${Math.min(firstY, secondY)}px`;
            link.style.width = `${Math.abs(secondX - firstX)}px`;
            link.style.height = `${Math.abs(secondY - firstY)}px`;
            linkLayerContainer.append(link);
          }

          await textLayer.render();
          if (cancelled) return;

          pageContainer.style.width = canvas.style.width;
          pageContainer.style.height = canvas.style.height;
          pageContainer.replaceChildren(canvas, textLayerContainer, linkLayerContainer);
          page.cleanup();
          if (pageNumber === 1) onReady(numPages);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          onReady(0);
        }
      }
    };

    void renderPages();

    return () => {
      cancelled = true;
      activeRenderTasks.forEach((renderTask) => renderTask.cancel());
    };
  }, [pdfDocument, numPages, renderScale, onReady]);

  return (
    <div
      ref={viewerRef}
      role="region"
      aria-label={`${documentLabel} document`}
      tabIndex={0}
      className="resume-pdf-viewer min-h-0 min-w-0 flex-1 overflow-auto overscroll-contain p-2 [scrollbar-gutter:stable_both-edges] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:p-5"
    >
      {error ? (
        <div role="alert" className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted-foreground">
          <p>The {documentLabel.toLowerCase()} preview couldn&apos;t load.</p>
          <a href={file} download className="font-medium text-primary hover:underline">
            Download the original resume
          </a>
        </div>
      ) : (
        <motion.div
          inert={!visible}
          initial={false}
          animate={
            prefersReducedMotion
              ? { opacity: visible ? 1 : 0 }
              : visible
                ? { opacity: 1, y: 0, rotate: 0, rotateX: 0, rotateY: 0, "--curl": 0 }
                : { opacity: 0, y: 170, rotate: -4, rotateX: -16, rotateY: 6, "--curl": 1 }
          }
          transition={
            prefersReducedMotion ? { duration: 0 } : {
              type: "spring", stiffness: 240, damping: 21, mass: 0.81,
              opacity: { duration: 0.12 },
              "--curl": { type: "tween", duration: 0.54, ease: [0.42, 0, 0.12, 1] },
            }
          }
          onAnimationComplete={() => {
            if (visible) setSettled(true);
          }}
          className="relative mx-auto flex w-max min-w-0 origin-top flex-col"
          data-unfolding={!prefersReducedMotion && !settled ? "" : undefined}
        >
          {Array.from({ length: numPages }, (_, index) => (
            <div
              key={index}
              ref={(node) => {
                if (node) pageRefs.current.set(index + 1, node);
                else pageRefs.current.delete(index + 1);
              }}
              className="resume-pdf-page shadow-lg ring-1 ring-black/5"
            />
          ))}
          {!prefersReducedMotion && !settled && <PaperCorner />}
        </motion.div>
      )}
    </div>
  );
}
