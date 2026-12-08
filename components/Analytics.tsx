"use client";

import { useEffect, useState } from "react";
import { analyticsStorageKey, events, gaId, isAnalyticsConfigured } from "@/lib/analytics";

type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
const key = analyticsStorageKey;
const id = gaId;
let active = false;

export function Analytics() {
  const [choice, setChoice] = useState<string | null>("loading");
  const [settings, setSettings] = useState(false);

  useEffect(() => {
    if (!isAnalyticsConfigured || !id) return;
    try { setChoice(localStorage.getItem(key)); } catch { setChoice(null); }
  }, []);

  useEffect(() => {
    if (!id || !/^G-[A-Z0-9]+$/.test(id) || choice === "loading") return;
    const browser = window as AnalyticsWindow;
    const controls = window as unknown as Record<string, unknown>;
    controls[`ga-disable-${id}`] = choice !== "accepted";
    if (choice !== "accepted") return;

    if (!active) {
      browser.dataLayer ??= [];
      browser.gtag = function () { browser.dataLayer?.push(arguments); };
      browser.gtag("js", new Date());
      browser.gtag("config", id, {
        send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      });
      const script = document.createElement("script");
      script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
      script.async = true;
      document.head.appendChild(script);
      active = true;
    }

    const page = location.origin + location.pathname;
    browser.gtag?.("event", events.pageView, { page_location: page, page_title: document.title });
    const equipment = /^\/rental-equipment\/([^/]+)\/$/.exec(location.pathname);
    if (equipment) browser.gtag?.("event", events.equipmentPageVisit, { product: equipment[1], page_location: page });

    function track(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[data-event]");
      if (!link?.dataset.event) return;
      const { product, location: area } = link.dataset;
      const parameters = { product, location: area, page_location: page };
      browser.gtag?.("event", link.dataset.event, parameters);
      if (product) browser.gtag?.("event", events.productEnquiry, parameters);
      if (area) browser.gtag?.("event", events.locationEnquiry, parameters);
    }
    document.addEventListener("click", track);
    return () => document.removeEventListener("click", track);
  }, [choice]);

  if (!id || !/^G-[A-Z0-9]+$/.test(id) || choice === "loading") return null;

  function update(next: string) {
    try { localStorage.setItem(key, next); } catch { /* Choice still applies to this page. */ }
    setChoice(next);
    setSettings(false);
  }

  return <div className="analytics" aria-label="Analytics preferences">
    {choice === null || settings ? <>
      <p>Allow optional analytics to help DB Ladders measure site visits and contact clicks?</p>
      <div className="actions"><button className="button navy" onClick={() => update("accepted")}>Allow analytics</button>
        <button className="button secondary" onClick={() => update("declined")}>Decline</button></div>
    </> : <button className="analytics-link" onClick={() => setSettings(true)}>Analytics settings</button>}
  </div>;
}
