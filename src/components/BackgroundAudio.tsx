"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useI18n } from "./I18nProvider";

const KEY = "hl-sound";
const LABEL = {
  az: { on: "Səsi bağla", off: "Səsi aç" },
  en: { on: "Mute sound", off: "Play sound" },
  ru: { on: "Выключить звук", off: "Включить звук" },
};

// Sound is on unless the visitor turned it off, which is remembered.
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const readOn = () => {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
};
const writeOn = (on: boolean) => {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Storage may be blocked; the choice then lasts for this page only.
  }
  listeners.forEach((listener) => listener());
};

/**
 * Plays once per visit. Browsers refuse sound before the visitor has
 * interacted with the page, so it starts at the first click, tap or key press.
 */
export default function BackgroundAudio({ src }: { src: string }) {
  const { locale } = useI18n();
  const audio = useRef<HTMLAudioElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const on = useSyncExternalStore(subscribe, readOn, () => true);

  useEffect(() => {
    const element = audio.current;
    if (!element || !readOn()) return;
    element.volume = 0.5;

    const events = ["pointerdown", "keydown", "touchstart"] as const;
    const stop = () => events.forEach((name) => window.removeEventListener(name, start));
    const start = (event: Event) => {
      // A press on the sound button is handled by the button itself.
      if (button.current?.contains(event.target as Node)) return;
      element.play().then(stop, () => {});
    };
    element.play().catch(() => events.forEach((name) => window.addEventListener(name, start)));
    return stop;
  }, [src]);

  const toggle = () => {
    const element = audio.current;
    if (!element) return;
    if (on) {
      element.pause();
      writeOn(false);
    } else {
      writeOn(true);
      if (element.ended) element.currentTime = 0;
      element.volume = 0.5;
      void element.play().catch(() => {});
    }
  };

  const label = (LABEL[locale as keyof typeof LABEL] ?? LABEL.en)[on ? "on" : "off"];

  return (
    <>
      <audio ref={audio} src={src} preload="auto" />
      <button
        ref={button}
        type="button"
        onClick={toggle}
        aria-label={label}
        title={label}
        className="fixed bottom-5 left-5 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-ink/80 text-paper shadow-md transition-colors hover:bg-ink"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M11 5 6 9H2v6h4l5 4V5Z" />
          {on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /> : <path d="m22 9-6 6M16 9l6 6" />}
        </svg>
      </button>
    </>
  );
}
