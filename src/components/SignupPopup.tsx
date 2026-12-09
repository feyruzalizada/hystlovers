"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useI18n } from "./I18nProvider";

const DELAY = 20_000;
const HIDE_FOR = 3 * 24 * 60 * 60 * 1000;
const START_KEY = "hl-signup-start";
const CLOSED_KEY = "hl-signup-closed";
const SKIP = ["/login", "/register", "/forgot-password", "/reset-password", "/checkout", "/account"];

const TEXT = {
  az: {
    title: "Hystlovers-ə xoş gəlmisiniz",
    text: "Qeydiyyatdan keçin — yeni kolleksiyalar, endirimlər və xüsusi təkliflər haqqında ilk siz xəbər tutun.",
    email: "E-poçt",
    button: "Qeydiyyatdan keç",
    close: "Bağla",
  },
  en: {
    title: "Welcome to Hystlovers",
    text: "Sign up to be the first to hear about new collections, sales and special offers.",
    email: "Email",
    button: "Sign up",
    close: "Close",
  },
  ru: {
    title: "Добро пожаловать в Hystlovers",
    text: "Зарегистрируйтесь и первыми узнавайте о новых коллекциях, скидках и специальных предложениях.",
    email: "Эл. почта",
    button: "Зарегистрироваться",
    close: "Закрыть",
  },
};

const read = (storage: () => Storage, key: string) => {
  try {
    return storage().getItem(key);
  } catch {
    return null;
  }
};
const write = (storage: () => Storage, key: string, value: string) => {
  try {
    storage().setItem(key, value);
  } catch {
    // Storage may be blocked; the popup then follows this page only.
  }
};

export default function SignupPopup({
  image,
  title,
  text,
}: {
  image: string | null;
  title: string | null;
  text: string | null;
}) {
  const { locale, path } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const words = TEXT[locale as keyof typeof TEXT] ?? TEXT.en;
  const restOfPath = `/${pathname.split("/").slice(2).join("/")}`;
  const skipped = SKIP.some((prefix) => restOfPath === prefix || restOfPath.startsWith(`${prefix}/`));

  useEffect(() => {
    if (skipped) return;
    if (Date.now() - Number(read(() => localStorage, CLOSED_KEY) ?? 0) < HIDE_FOR) return;

    // The 20 seconds count from the start of the visit, not from each page.
    let start = Number(read(() => sessionStorage, START_KEY));
    if (!start) {
      start = Date.now();
      write(() => sessionStorage, START_KEY, String(start));
    }

    let active = true;
    const timer = setTimeout(async () => {
      const me = await fetch("/api/customers/me", { credentials: "include" })
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null);
      if (active && !me?.user) setOpen(true);
    }, Math.max(0, start + DELAY - Date.now()));

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [skipped]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    write(() => localStorage, CLOSED_KEY, String(Date.now()));
    setOpen(false);
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    close();
    router.push(path(`/register?email=${encodeURIComponent(email.trim())}`));
  }

  if (!open || skipped) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="signup-popup-title"
        className="relative flex w-full max-w-3xl overflow-hidden rounded-lg bg-paper shadow-xl"
      >
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="hidden w-1/2 object-cover sm:block" />
        )}

        <div className="flex flex-1 flex-col justify-center px-6 py-12 text-center sm:px-10">
          <h2 id="signup-popup-title" className="heading-brand text-lg">
            {title || words.title}
          </h2>
          <p className="mt-3 text-sm whitespace-pre-line text-ink/60">{text || words.text}</p>

          <form onSubmit={submit} className="mt-8 space-y-3">
            <input
              type="email"
              required
              autoComplete="email"
              placeholder={words.email}
              aria-label={words.email}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="input-brand"
            />
            <button type="submit" className="btn-primary w-full">
              {words.button}
            </button>
          </form>
        </div>

        <button
          type="button"
          onClick={close}
          aria-label={words.close}
          title={words.close}
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-mist hover:text-ink"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
