"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const ResumePdfViewer = dynamic(() => import("./resume-pdf-viewer"), {
  ssr: false,
});

export default function ResumePageViewer({ file }: { file: string }) {
  const [pages, setPages] = useState<number | null>(null);

  return (
    <div className="relative flex h-[75dvh] min-h-[360px] overflow-hidden rounded-xl border bg-muted">
      {pages === null && (
        <div
          role="status"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center text-sm text-muted-foreground"
        >
          Loading resume…
        </div>
      )}
      <ResumePdfViewer
        file={file}
        zoom={1}
        onReady={setPages}
        visible={Boolean(pages)}
        documentLabel="Resume"
      />
    </div>
  );
}
