import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { useRouterState } from "@tanstack/react-router";

const STORAGE_KEY = "va-cookie-consent";
const GA_ID = "G-923K0LYS8L";

type Consent = "accepted" | "rejected";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const translations = {
  fr: {
    title: "Respect de votre vie privée",
    text: "Nous utilisons Google Analytics pour comprendre comment les visiteurs utilisent notre site et améliorer leur expérience. Les cookies analytiques ne sont activés qu'avec votre accord.",
    accept: "Tout accepter",
    reject: "Tout refuser",
    policy: "Politique des cookies",
    settings: "Gestion des cookies",
  },
  en: {
    title: "Your privacy matters",
    text: "We use Google Analytics to understand how visitors use our website and improve their experience. Analytics cookies are only enabled with your consent.",
    accept: "Accept all",
    reject: "Reject all",
    policy: "Cookie policy",
    settings: "Cookie settings",
  },
  de: {
    title: "Ihre Privatsphäre ist wichtig",
    text: "Wir verwenden Google Analytics, um die Nutzung unserer Website zu verstehen und das Besuchererlebnis zu verbessern. Analyse-Cookies werden nur mit Ihrer Zustimmung aktiviert.",
    accept: "Alle akzeptieren",
    reject: "Alle ablehnen",
    policy: "Cookie-Richtlinie",
    settings: "Cookie-Einstellungen",
  },
  it: {
    title: "La tua privacy è importante",
    text: "Utilizziamo Google Analytics per capire come viene utilizzato il nostro sito e migliorare l'esperienza dei visitatori. I cookie analitici vengono attivati solo con il tuo consenso.",
    accept: "Accetta tutti",
    reject: "Rifiuta tutti",
    policy: "Informativa sui cookie",
    settings: "Gestione cookie",
  },
};

function updateAnalyticsConsent(accepted: boolean) {


  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = !accepted;

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: accepted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
}

function loadAnalytics() {


  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = false;

  if (document.getElementById("va-google-analytics")) {
    updateAnalyticsConsent(true);
    return;
  }

  window.dataLayer = window.dataLayer || [];

  window.gtag = function (...args: unknown[]) {
    window.dataLayer.push(args);
  };

  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  window.gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  window.gtag("js", new Date());

  window.gtag("config", GA_ID, {
    send_page_view: false,
  });

  const script = document.createElement("script");
  script.id = "va-google-analytics";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;

  document.head.appendChild(script);
}

export function CookieConsent() {
  const { lang } = useI18n();

  const currentUrl = useRouterState({
    select: (state) => state.location.href,
  });

  const [visible, setVisible] = useState(false);
  const [hasChoice, setHasChoice] = useState(false);
  const [analyticsAccepted, setAnalyticsAccepted] = useState(false);

  const t = translations[lang] ?? translations.fr;

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === "accepted" || saved === "rejected") {
      setHasChoice(true);

      if (saved === "accepted") {
        setAnalyticsAccepted(true);
        loadAnalytics();
      }
    } else {
      setVisible(true);
    }

    const openSettings = () => setVisible(true);

    window.addEventListener("va:open-cookie-settings", openSettings);

    return () => {
      window.removeEventListener("va:open-cookie-settings", openSettings);
    };
  }, []);

  function choose(value: Consent) {
    localStorage.setItem(STORAGE_KEY, value);

    setHasChoice(true);
    setVisible(false);

    const accepted = value === "accepted";
    setAnalyticsAccepted(accepted);

    if (accepted) {
      loadAnalytics();
    } else {
      updateAnalyticsConsent(false);
    }
  }

  useEffect(() => {
    if (!analyticsAccepted || typeof window.gtag !== "function") {
      return;
    }

    window.gtag("event", "page_view", {
      page_path: window.location.pathname,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [currentUrl, analyticsAccepted]);

  return (
    <>
      {visible && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-consent-title"
          className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-3xl rounded-xl border border-border bg-background p-5 text-foreground shadow-2xl md:bottom-6 md:p-6"
        >
          <h2
            id="cookie-consent-title"
            className="text-lg font-semibold"
          >
            {t.title}
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t.text}
          </p>

          <a
            href="/politique-cookies"
            className="mt-2 inline-block text-sm text-primary underline underline-offset-4"
          >
            {t.policy}
          </a>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              {t.accept}
            </button>

            <button
              type="button"
              onClick={() => choose("rejected")}
              className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-accent"
            >
              {t.reject}
            </button>
          </div>
        </div>
      )}

      {hasChoice && !visible && (
        <button
          type="button"
          onClick={() => setVisible(true)}
          aria-label={t.settings}
          className="fixed bottom-3 left-3 z-40 rounded-full border border-border bg-background/90 px-3 py-2 text-xs text-muted-foreground shadow-md backdrop-blur transition hover:text-foreground"
        >
          {t.settings}
        </button>
      )}
    </>
  );
}
