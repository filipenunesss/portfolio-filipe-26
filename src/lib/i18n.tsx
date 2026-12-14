"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { CONTENT, type Content, type Locale } from "@/lib/data";

type LocaleAPI = { locale: Locale; target: Locale; switchLocale: (next: Locale) => void };

const ContentContext = createContext<Content>(CONTENT.en);
const LocaleContext = createContext<LocaleAPI>({ locale: "en", target: "en", switchLocale: () => {} });

const TYPED = "[data-typed]";
const FADED = "[data-i18n]";
const ERASE_STAGGER = 0.03;
const TYPE_STAGGER = 0.06;
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

export function useContent() {
  return useContext(ContentContext);
}

export function useLocale() {
  return useContext(LocaleContext);
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function labelsOf(locale: Locale) {
  return new Set(CONTENT[locale].cards.map((c) => c.label));
}

function changed(keep: Set<string>) {
  return Array.from(document.querySelectorAll<HTMLElement>(TYPED)).filter(
    (el) => !keep.has(el.dataset.typed ?? ""),
  );
}

function charsOf(el: Element) {
  return Array.from(el.querySelectorAll<HTMLElement>(".char"));
}

export function ContentProvider({ locale: initial, children }: { locale: Locale; children: ReactNode }) {
  const [locale, setLocale] = useState(initial);
  const [target, setTarget] = useState(initial);
  const switching = useRef(false);
  const swapped = useRef(false);
  const previous = useRef(initial);

  const switchLocale = useCallback(
    (next: Locale) => {
      if (next === locale || switching.current) return;
      switching.current = true;
      setTarget(next);

      const swap = () => {
        const content = CONTENT[next];
        window.history.replaceState(window.history.state, "", content.path);
        document.documentElement.lang = content.htmlLang;
        document.title = content.meta.title;
        swapped.current = true;
        previous.current = locale;
        setLocale(next);
      };

      if (reducedMotion()) {
        gsap.to(FADED, { opacity: 0, duration: 0.15, ease: EASE_OUT, onComplete: swap });
        return;
      }

      const tl = gsap.timeline({ onComplete: swap });
      changed(labelsOf(next)).forEach((el) => {
        tl.to(charsOf(el).reverse(), { opacity: 0, duration: 0.01, ease: "none", stagger: ERASE_STAGGER }, 0);
      });
      tl.to(FADED, { opacity: 0, duration: 0.18, ease: EASE_OUT }, 0);
    },
    [locale],
  );

  useLayoutEffect(() => {
    if (!swapped.current) return;
    swapped.current = false;
    const done = () => {
      switching.current = false;
    };

    if (reducedMotion()) {
      gsap.set(`${TYPED} .char`, { opacity: 1 });
      gsap.to(FADED, { opacity: 1, duration: 0.2, ease: EASE_OUT, onComplete: done });
      return;
    }

    const tl = gsap.timeline({ onComplete: done });
    changed(labelsOf(previous.current)).forEach((el) => {
      const chars = charsOf(el);
      gsap.set(chars, { opacity: 0 });
      tl.to(chars, { opacity: 1, duration: 0.01, ease: "none", stagger: TYPE_STAGGER }, 0.05);
    });
    tl.fromTo(
      FADED,
      { opacity: 0, y: 4 },
      { opacity: 1, y: 0, duration: 0.26, ease: EASE_OUT, clearProps: "transform" },
      0,
    );
  }, [locale]);

  const api = useMemo(() => ({ locale, target, switchLocale }), [locale, target, switchLocale]);

  return (
    <LocaleContext.Provider value={api}>
      <ContentContext.Provider value={CONTENT[locale]}>{children}</ContentContext.Provider>
    </LocaleContext.Provider>
  );
}
