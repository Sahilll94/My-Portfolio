"use client";

import { Pause, Play } from "lucide-react";
import { type CSSProperties, useState } from "react";
import styles from "./domain-trail.module.css";

const phase = (step: number) => ({ "--step": step }) as CSSProperties;

export default function DomainTrail() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.scene} data-paused={paused}>
      {["left", "right"].map((side) => (
        <div key={side} className={styles.lane} aria-hidden="true">
          <div className={styles.snake}>
            <i style={phase(0)} /><i style={phase(1)} /><i style={phase(2)} />
            {Array.from("devbysahil.com", (letter, index) => (
              <span key={index} style={phase(index + 3)}>{letter}</span>
            ))}
            <b style={phase(17)} />
          </div>
        </div>
      ))}
      <button
        type="button"
        aria-label={paused ? "Play background animation" : "Pause background animation"}
        title={paused ? "Play animation" : "Pause animation"}
        onClick={() => setPaused(!paused)}
        className="pointer-events-auto absolute bottom-5 left-5 grid size-10 place-items-center rounded-full border bg-background text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
      </button>
    </div>
  );
}
