/**
 * UTM / click-id attribution tracking.
 *
 * Captures marketing parameters when the visitor first lands, persists them in
 * localStorage, and appends them to the embedded Zoho form URL. The form lives
 * in an iframe, so Zoho only sees parameters that are on that iframe address.
 *
 * Usage:
 *   1. Call `initTracking()` once on app start (see main.tsx).
 *   2. Give each register control:
 *        <a data-zoho-register data-zoho-url="https://forms.zohopublic.com/...">
 *
 * Pure vanilla DOM APIs — no framework dependencies.
 */

// Toggle verbose console logging.
const DEBUG_TRACKING = true;

// Parameters we care about capturing/forwarding.
const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

const STORAGE_KEY = "tracking_params";
const STORAGE_TS_KEY = "tracking_params_ts";

type TrackingParams = Record<string, string>;

/** Small guarded logger that only speaks when DEBUG_TRACKING is on. */
function debug(...args: unknown[]): void {
  if (DEBUG_TRACKING) {
    // eslint-disable-next-line no-console
    console.log("[tracking]", ...args);
  }
}

/**
 * Read the tracking params that are present in the CURRENT page URL.
 * Only non-empty values for known keys are returned.
 */
function readParamsFromCurrentUrl(): TrackingParams {
  const found: TrackingParams = {};
  const search = new URLSearchParams(window.location.search);

  for (const key of TRACKING_KEYS) {
    const value = search.get(key);
    if (value !== null && value.trim() !== "") {
      found[key] = value;
    }
  }
  return found;
}

/** Safely read previously stored params from localStorage (never throws). */
function getStoredParams(): TrackingParams {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as TrackingParams) : {};
  } catch (err) {
    debug("localStorage read unavailable:", err);
    return {};
  }
}

/**
 * Merge freshly captured params into whatever is already stored and persist.
 * Existing values are NEVER overwritten with empty/null values; new non-empty
 * values take precedence so the latest campaign touch wins.
 */
function saveParams(newParams: TrackingParams): TrackingParams {
  const existing = getStoredParams();
  const merged: TrackingParams = { ...existing };

  for (const key of TRACKING_KEYS) {
    const value = newParams[key];
    if (value !== undefined && value !== null && value.trim() !== "") {
      merged[key] = value;
    }
  }

  // Nothing new and nothing to persist → leave storage untouched.
  if (Object.keys(merged).length === 0) {
    return merged;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    localStorage.setItem(STORAGE_TS_KEY, String(Date.now()));
    debug("stored params:", merged);
  } catch (err) {
    debug("localStorage write unavailable, keeping params in-memory only:", err);
  }

  return merged;
}

/**
 * Build the final Zoho URL: start from the button's target URL (preserving any
 * query params it already has) and append only non-empty tracking params.
 */
function buildRedirectUrl(baseUrl: string, params: TrackingParams): string {
  const url = new URL(baseUrl, window.location.origin);

  for (const key of TRACKING_KEYS) {
    const value = params[key];
    if (value !== undefined && value !== null && value.trim() !== "") {
      url.searchParams.set(key, value);
    }
  }

  return url.toString();
}

/**
 * Params for this visit. Values in the current page URL win over older stored
 * ones, and stored values fill in anything this visit did not include.
 */
function currentTrackingParams(): TrackingParams {
  const params: TrackingParams = { ...getStoredParams() };
  const fromUrl = readParamsFromCurrentUrl();
  for (const key of TRACKING_KEYS) {
    const value = fromUrl[key];
    if (value) params[key] = value;
  }
  return params;
}

/** Append campaign params to a form URL. */
export function withTrackingParams(baseUrl: string): string {
  return buildRedirectUrl(baseUrl, currentTrackingParams());
}

/**
 * Form URL for the embedded iframe: campaign params plus Zoho's referrername.
 * referrername is only added on a public https page. Localhost is skipped
 * because Zoho rejects it, but the utm / click-id params are still added.
 */
export function buildEmbeddedFormSrc(baseUrl: string): string {
  let src = withTrackingParams(baseUrl);
  if (/[?&]referrername=/.test(src)) return src;

  let referrer = window.location.href;
  try {
    referrer =
      window.self !== window.top
        ? window.top?.location.href ?? ""
        : /^https?:\/\/[\w.-]+\.[a-zA-Z]{2,}/i.test(referrer)
          ? referrer
          : "";
  } catch {
    referrer = "";
  }
  if (!referrer) return src;

  if (referrer.length > 1800) {
    const queryIndex = referrer.indexOf("?");
    if (queryIndex > -1) referrer = referrer.substring(0, queryIndex);
    if (referrer.length > 1800) referrer = referrer.substring(0, 1800);
  }
  return `${src}${src.includes("?") ? "&" : "?"}referrername=${encodeURIComponent(referrer)}`;
}

/**
 * Capture-on-landing step. Reads the current URL, merges into storage.
 * Falls back gracefully if storage is blocked.
 */
function captureOnLanding(): void {
  const captured = readParamsFromCurrentUrl();
  debug("captured params on landing:", captured);

  if (Object.keys(captured).length > 0) {
    saveParams(captured);
  }
}

/** Handle a click on any element flagged with [data-zoho-register]. */
function handleRegisterClick(event: MouseEvent): void {
  const target = event.target as Element | null;
  const trigger = target?.closest<HTMLElement>("[data-zoho-register]");
  if (!trigger) return;

  // Resolve the destination form URL (data-zoho-url preferred, href as fallback).
  const baseUrl =
    trigger.getAttribute("data-zoho-url") ||
    trigger.getAttribute("href") ||
    "";

  if (!baseUrl) {
    debug("register trigger has no data-zoho-url/href, ignoring.");
    return;
  }

  // We control the navigation ourselves so we can append params.
  event.preventDefault();

  const finalUrl = withTrackingParams(baseUrl);
  debug("final Zoho redirect URL:", finalUrl);

  // Respect the element's target (open new tab if it asked for one).
  const openInNewTab = trigger.getAttribute("target") === "_blank";
  if (openInNewTab) {
    window.open(finalUrl, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = finalUrl;
  }
}

/**
 * Initialise tracking: capture params now and attach a single delegated click
 * listener that works for any number of register buttons (present or added
 * later). Call this once during app bootstrap.
 */
function smoothScrollToRegister(event: MouseEvent): void {
  const target = event.target as Element | null;
  const link = target?.closest<HTMLAnchorElement>('a[href="#register"]');
  if (!link) return;
  const section = document.getElementById("register");
  if (!section) return;

  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.pushState(null, "", "#register");
}

/**
 * A shared link such as /your-university-roadmap/#register arrives before React
 * has rendered the section. Hold the page at the top until that section exists,
 * then scroll down to it so the visitor sees the page move instead of landing
 * on the form instantly.
 */
function scrollToLocationHash(): void {
  if (window.location.hash !== "#register") return;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  const root = document.documentElement;
  const pinToTop = () => {
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  };
  pinToTop();

  const begun = Date.now();
  const timer = window.setInterval(() => {
    const section = document.getElementById("register");
    if (!section) {
      pinToTop();
      if (Date.now() - begun > 8000) window.clearInterval(timer);
      return;
    }
    window.clearInterval(timer);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = window.setInterval(pinToTop, 50);
    window.setTimeout(() => {
      window.clearInterval(hold);
      section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, reduce ? 0 : 400);
  }, 50);
}

export function initTracking(): void {
  captureOnLanding();
  scrollToLocationHash();
  // Event delegation → supports multiple buttons and dynamically rendered ones.
  document.addEventListener("click", handleRegisterClick);
  document.addEventListener("click", smoothScrollToRegister);
}
