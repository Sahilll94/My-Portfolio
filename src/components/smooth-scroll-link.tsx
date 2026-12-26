"use client";

import Link, { type LinkProps } from "next/link";
import type { MouseEvent, ReactNode } from "react";

interface SmoothScrollLinkProps extends LinkProps {
  children: ReactNode;
  className?: string;
}

export default function SmoothScrollLink({
  href,
  children,
  onClick,
  ...props
}: SmoothScrollLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (event.defaultPrevented || typeof href !== "string" || !href.startsWith("#")) {
      return;
    }

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();
    const targetTop = target.getBoundingClientRect().top + window.scrollY - 16;

    window.history.pushState(null, "", href);
    window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
  }

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
