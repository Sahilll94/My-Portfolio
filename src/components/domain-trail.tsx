"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./domain-trail.module.css";

const DURATION = 24000;
const DISPLAY_QUERY =
  "(min-width: 76rem) and (min-height: 30rem) and (prefers-reduced-motion: no-preference)";

type Point = { x: number; y: number };
type Lane = {
  element: HTMLElement;
  canvas: HTMLCanvasElement;
  label: HTMLElement;
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  labelWidth: number;
};

// Follow an elongated, smooth S curve. Keep the entire wordmark inside its lane.
function pointAt(lane: Lane, progress: number, reverse: boolean): Point {
  const inset = lane.labelWidth / 2 + 14;
  const amplitude = Math.max(0, lane.width / 2 - inset);
  const t = Math.max(0, Math.min(1, progress));
  return {
    x: lane.width / 2 + amplitude * Math.sin((t * 2.1 - 0.22) * Math.PI) * (reverse ? -1 : 1),
    y: lane.height * (reverse ? 0.85 - t * 0.7 : 0.15 + t * 0.7),
  };
}

function drawTrail(lane: Lane, progress: number, reverse: boolean) {
  const { context, width, height, label } = lane;
  context.clearRect(0, 0, width, height);
  const opacity = Math.min(1, progress / 0.1, (1 - progress) / 0.1);
  const head = pointAt(lane, progress, reverse);
  const tailStart = Math.max(0, progress - 0.26);
  const tail = pointAt(lane, tailStart, reverse);

  // The line follows the actual path of the wordmark and fades toward its end.
  const gradient = context.createLinearGradient(tail.x, tail.y, head.x, head.y);
  gradient.addColorStop(0, "rgba(100,116,139,0)");
  gradient.addColorStop(0.45, "rgba(100,116,139,0.17)");
  gradient.addColorStop(1, "rgba(100,116,139,0.53)");
  context.globalAlpha = opacity;
  context.strokeStyle = gradient;
  context.lineWidth = 1.35;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.beginPath();
  context.moveTo(tail.x, tail.y);
  for (let step = 1; step <= 36; step += 1) {
    const next = pointAt(lane, tailStart + (progress - tailStart) * step / 36, reverse);
    context.lineTo(next.x, next.y);
  }
  context.stroke();
  context.globalAlpha = 1;

  label.style.transform = `translate3d(${head.x}px, ${head.y}px, 0) translate(-50%, -50%)`;
  label.style.opacity = String(opacity);
}

export default function DomainTrail() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const elapsedRef = useRef(DURATION * 0.34);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const query = window.matchMedia(DISPLAY_QUERY);
    const lanes: Lane[] = [];
    for (const element of scene.querySelectorAll<HTMLElement>("[data-trail-lane]")) {
      const canvas = element.querySelector("canvas");
      const label = element.querySelector<HTMLElement>("[data-trail-label]");
      const context = canvas?.getContext("2d");
      if (!canvas || !label || !context) return;
      lanes.push({ element, canvas, label, context, width: 0, height: 0, labelWidth: 0 });
    }
    if (lanes.length !== 2) return;

    let frame = 0;
    let lastTime = 0;
    let drawnLane = -1;

    function paint() {
      const elapsed = elapsedRef.current;
      const side = Math.floor(elapsed / DURATION) % lanes.length;
      const progress = elapsed % DURATION / DURATION;
      if (side !== drawnLane) {
        for (const [index, lane] of lanes.entries()) {
          lane.element.dataset.active = String(index === side);
          if (index !== side) {
            lane.context.clearRect(0, 0, lane.width, lane.height);
            lane.label.style.opacity = "0";
          }
        }
        drawnLane = side;
      }
      drawTrail(lanes[side], progress, side === 1);
    }

    function measure() {
      if (!query.matches) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const lane of lanes) {
        const { width, height } = lane.element.getBoundingClientRect();
        lane.width = width;
        lane.height = height;
        lane.labelWidth = lane.label.offsetWidth;
        lane.canvas.width = Math.round(width * dpr);
        lane.canvas.height = Math.round(height * dpr);
        lane.context.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      paint();
    }

    function tick(now: number) {
      if (!query.matches || document.hidden || paused) {
        frame = 0;
        return;
      }
      // This decorative motion needs at most 30fps. Preserve its position on resume.
      if (!lastTime) lastTime = now;
      if (now - lastTime >= 33) {
        elapsedRef.current += Math.min(now - lastTime, 100);
        lastTime = now;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }

    function synchronize() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      if (query.matches && !document.hidden) {
        measure();
        if (!paused) frame = requestAnimationFrame(tick);
      }
    }

    synchronize();
    window.addEventListener("resize", synchronize);
    document.addEventListener("visibilitychange", synchronize);
    query.addEventListener("change", synchronize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", synchronize);
      document.removeEventListener("visibilitychange", synchronize);
      query.removeEventListener("change", synchronize);
    };
  }, [paused]);

  return (
    <div className={styles.scene} ref={sceneRef}>
      {["left", "right"].map((side) => (
        <div key={side} data-trail-lane className={styles.lane} aria-hidden="true">
          <canvas className={styles.canvas} />
          <div className={styles.wordmark} data-trail-label>
            <span className={styles.dot} />
            devbysahil.com
          </div>
        </div>
      ))}
      <button
        type="button"
        aria-label={paused ? "Resume background animation" : "Pause background animation"}
        title={paused ? "Resume animation" : "Pause animation"}
        onClick={() => setPaused((value) => !value)}
        className={styles.control}
      >
        {paused ? <Play size={13} aria-hidden /> : <Pause size={13} aria-hidden />}
      </button>
    </div>
  );
}
