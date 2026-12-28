"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import styles from "./home-sections.module.css";

const architectureTerms = [
  "Architecture",
  "Acoustics",
  "Atrium",
  "Balcony",
  "Barrel vault",
  "Building design",
  "Interiors",
  "Space planning",
  "Sustainability",
  "Landscape",
];

export function ApproachTicker() {
  const [paused, setPaused] = useState(false);
  const playbackLabel = paused ? "Resume moving text" : "Pause moving text";

  return (
    <div className={styles.ticker} data-paused={paused || undefined}>
      <div className={styles.tickerViewport}>
        <div className={styles.tickerTrack}>
          {[false, true].map((duplicate) => (
            <ul
              className={styles.tickerGroup}
              key={duplicate ? "repeat" : "terms"}
              role="list"
              aria-label={duplicate ? undefined : "Architecture terms"}
              aria-hidden={duplicate || undefined}
            >
              {architectureTerms.map((term) => (
                <li className={styles.tickerWord} key={term}>
                  {term}
                  <span className={styles.tickerSeparator} aria-hidden="true">/</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        className={styles.tickerToggle}
        type="button"
        aria-label={playbackLabel}
        title={playbackLabel}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
      </button>
    </div>
  );
}
