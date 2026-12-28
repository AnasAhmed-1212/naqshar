"use client";

import { Bookmark } from "lucide-react";
import { useSyncExternalStore } from "react";
import { ShinyButton } from "@/components/ui/shiny-button";

const bookmarkKey = "naqshar:residential-concept-bookmark";
let sessionBookmark: boolean | undefined;

function readBookmark() {
  if (sessionBookmark !== undefined) return sessionBookmark;

  try {
    return localStorage.getItem(bookmarkKey) === "true";
  } catch {
    return false;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(bookmarkKey, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(bookmarkKey, onChange);
  };
}

export function ConceptBookmark() {
  const bookmarked = useSyncExternalStore(subscribe, readBookmark, () => false);

  function toggleBookmark() {
    const next = !readBookmark();
    try {
      localStorage.setItem(bookmarkKey, String(next));
    } catch {
      sessionBookmark = next;
    }
    window.dispatchEvent(new Event(bookmarkKey));
  }

  return (
    <ShinyButton
      className="home-bookmark"
      metal={bookmarked ? "steel" : "silver"}
      aria-pressed={bookmarked}
      onClick={toggleBookmark}
    >
      <Bookmark size={17} aria-hidden="true" fill={bookmarked ? "currentColor" : "none"} />
      Bookmark
    </ShinyButton>
  );
}