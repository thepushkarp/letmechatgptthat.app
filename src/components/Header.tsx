"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const REPOSITORY = "thepushkarp/letmechatgptthat.app";

export function Header() {
  const [stars, setStars] = useState<number | null>(null);
  const formattedStars = stars?.toLocaleString();
  const starCountLabel =
    stars === null
      ? ""
      : `, ${formattedStars} ${stars === 1 ? "star" : "stars"}`;

  useEffect(() => {
    const controller = new AbortController();

    async function loadStarCount() {
      try {
        const response = await fetch(
          `https://api.github.com/repos/${REPOSITORY}`,
          {
            signal: controller.signal,
          }
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const { stargazers_count: count } = await response.json();
        if (!Number.isSafeInteger(count) || count < 0) {
          throw new Error("Missing or invalid stargazers_count");
        }

        if (!controller.signal.aborted) setStars(count);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.warn(`Could not load GitHub stars for ${REPOSITORY}`, error);
        }
      }
    }

    void loadStarCount();
    return () => controller.abort();
  }, []);

  return (
    <header className="site-header">
      <Link href="/" className="site-name">
        LetMeChatGPTThat
      </Link>
      <a
        className="button button-secondary github-star"
        href={`https://github.com/${REPOSITORY}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Star on GitHub${starCountLabel} (opens in a new tab)`}
      >
        {/* GitHub mark from https://ghbtns.com/ */}
        <svg width="16" height="16" viewBox="12 12 40 40" aria-hidden="true">
          <path
            fill="currentColor"
            d="M32 13.4c-10.5 0-19 8.5-19 19 0 8.4 5.5 15.5 13 18 1 .2 1.3-.4 1.3-.9v-3.2c-5.3 1.1-6.4-2.6-6.4-2.6-.9-2.1-2.1-2.7-2.1-2.7-1.7-1.2.1-1.1.1-1.1 1.9.1 2.9 2 2.9 2 1.7 2.9 4.5 2.1 5.5 1.6.2-1.2.7-2.1 1.2-2.6-4.2-.5-8.7-2.1-8.7-9.4 0-2.1.7-3.7 2-5.1-.2-.5-.8-2.4.2-5 0 0 1.6-.5 5.2 2 1.5-.4 3.1-.7 4.8-.7 1.6 0 3.3.2 4.7.7 3.6-2.4 5.2-2 5.2-2 1 2.6.4 4.6.2 5 1.2 1.3 2 3 2 5.1 0 7.3-4.5 8.9-8.7 9.4.7.6 1.3 1.7 1.3 3.5v5.2c0 .5.4 1.1 1.3.9 7.5-2.6 13-9.7 13-18.1 0-10.5-8.5-19-19-19z"
          />
        </svg>
        <span>Star on GitHub</span>
        {stars === null ? null : (
          <span className="github-star-count" aria-hidden="true">
            {formattedStars}
          </span>
        )}
      </a>
    </header>
  );
}
