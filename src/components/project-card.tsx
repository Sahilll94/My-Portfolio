"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

function ProjectPreview({ title }: { title: string }) {
  return (
    <div className="flex h-48 w-full items-end bg-linear-to-br from-muted via-background to-muted p-4">
      <span className="rounded-lg border border-border/70 bg-background/85 px-3 py-2 text-sm font-semibold shadow-sm backdrop-blur">
        {title}
      </span>
    </div>
  );
}

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const optimized = /\.(?:webp|svg)$/i.test(src);

  useEffect(() => {
    if (!imageError) return;
    const retry = () => {
      setImageError(false);
      setAttempt((count) => count + 1);
    };
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, [imageError]);

  return (
    <div className="relative h-48 w-full overflow-hidden">
      <ProjectPreview title={alt} />
      {src && !imageError && (
        <Image
          key={attempt}
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 640px) 304px, calc(100vw - 32px)"
          unoptimized={optimized}
          loading={optimized ? "eager" : "lazy"}
          fetchPriority="low"
          className="object-cover"
          onError={() => setImageError(true)}
        />
      )}
    </div>
  );
}

function ProjectVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    if (!video || connection?.saveData ||
        ["slow-2g", "2g"].includes(connection?.effectiveType ?? "") ||
        !("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let nearby = false;

    const syncPlayback = () => {
      if (reducedMotion.matches || document.hidden) {
        video.pause();
        return;
      }
      if (nearby && !video.hasAttribute("src")) {
        // Start fetching the small clip before it scrolls into view.
        video.preload = "auto";
        video.src = src;
      }
      if (!visible || !video.hasAttribute("src")) {
        video.pause();
        return;
      }
      video.play().catch(() => setReady(false));
    };
    const retryOnline = () => {
      if (video.error && nearby) {
        video.load();
      }
      syncPlayback();
    };

    const warmObserver = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      syncPlayback();
    }, { rootMargin: "450px 0px" });
    const playObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) nearby = true;
      syncPlayback();
    }, { threshold: 0.15 });

    warmObserver.observe(video);
    playObserver.observe(video);
    reducedMotion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    window.addEventListener("online", retryOnline);

    return () => {
      warmObserver.disconnect();
      playObserver.disconnect();
      reducedMotion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      window.removeEventListener("online", retryOnline);
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      aria-hidden="true"
      preload="none"
      loop
      muted
      playsInline
      onPlaying={() => setReady(true)}
      onWaiting={() => setReady(false)}
      onError={() => setReady(false)}
      className={cn("absolute inset-0 size-full object-cover motion-safe:transition-opacity", !ready && "opacity-0")}
    />
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates?: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 cursor-pointer hover:ring-muted transition-all duration-200",
        className
      )}
    >
      <div className="relative shrink-0">
        <a
          href={href || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block"
          aria-label={title}
        >
          <ProjectImage src={image ?? ""} alt={title} />
          {video && <ProjectVideo key={video} src={video} />}
        </a>
        {links && links.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-wrap gap-2">
            {links.map((link, idx) => (
              <a
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Badge
                  className="flex items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90"
                  variant="default"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            {dates && <time className="text-xs text-muted-foreground">{dates}</time>}
          </div>
          <a
            href={href || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            aria-label={`Open ${title}`}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
        <p className="text-xs flex-1 text-pretty leading-relaxed text-muted-foreground">
          {description}
        </p>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
