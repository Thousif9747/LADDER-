"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { translateText, type Locale } from "@/lib/i18n";

type LanguageContextValue = { locale: Locale; setLocale: (locale: Locale) => void };
const LanguageContext = createContext<LanguageContextValue>({ locale: "en", setLocale: () => {} });
export const useLanguage = () => useContext(LanguageContext);

const STORAGE_KEY = "db-ladders-language";
const originals = new WeakMap<Text, string>();

function skippable(node: Node): boolean {
  const parent = node.parentElement;
  return Boolean(parent?.closest("script, style, noscript, textarea, option, [data-no-translate]"));
}

function translate(node: Text) {
  if (skippable(node)) return;
  const current = node.nodeValue ?? "";
  const trimmed = current.trim();
  if (!trimmed) return;
  if (!originals.has(node)) originals.set(node, current);
  const original = originals.get(node)!;
  const translated = translateText(trimmed);
  if (translated && translated !== trimmed) node.nodeValue = current.replace(trimmed, translated);
  else if (node.nodeValue !== original) node.nodeValue = original;
}

function apply(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) { translate(root as Text); return; }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const element = root as Element;
  if (element.matches("script, style, noscript, textarea, option, [data-no-translate]")) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) translate(node as Text);
}

function restore(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) {
    const original = originals.get(root as Text);
    if (original != null) (root as Text).nodeValue = original;
    return;
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const original = originals.get(node as Text);
    if (original != null) (node as Text).nodeValue = original;
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const pathname = usePathname();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "kn" || saved === "en") setLocaleState(saved);
    } catch { /* Storage may be unavailable. */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "kn" ? "kn" : "en-IN";
    if (locale === "kn") apply(document.body);
    else restore(document.body);

    const observer = new MutationObserver(mutations => {
      if (locale !== "kn") return;
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === Node.TEXT_NODE) translate(node as Text);
          else apply(node);
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [locale, pathname]);

  function setLocale(next: Locale) {
    setLocaleState(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* Choice still applies to this page. */ }
  }

  return <LanguageContext.Provider value={{ locale, setLocale }}>{children}</LanguageContext.Provider>;
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLanguage();
  return <div className={`lang-switch${compact ? " compact" : ""}`} role="group" aria-label="Language / ಭಾಷೆ" data-no-translate>
    <button type="button" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>English</button>
    <button type="button" aria-pressed={locale === "kn"} onClick={() => setLocale("kn")}>ಕನ್ನಡ</button>
  </div>;
}
