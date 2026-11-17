
import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { seo } from "@/lib/seo";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/politique-cookies")({
  head: () =>
    seo(
      "/politique-cookies",
      "Politique des cookies | Voyager Autrement",
      "Découvrez comment Voyager Autrement utilise les cookies et Google Analytics, et comment gérer votre consentement."
    ),
  component: Page,
});

const content = {
  fr: {
    title: "Politique des cookies",
    intro:
      "Voyager Autrement utilise des cookies et technologies similaires pour assurer le fonctionnement du site et, avec votre accord, mesurer sa fréquentation.",
    sections: [
      {
        title: "1. Cookies nécessaires",
        body:
          "Certains éléments techniques et stockages locaux sont nécessaires au fonctionnement du site, notamment pour mémoriser vos préférences de navigation et votre choix concernant les cookies.",
      },
      {
        title: "2. Google Analytics",
        body:
          "Avec votre consentement, nous utilisons Google Analytics 4, un service de mesure d'audience fourni par Google. Il nous aide à comprendre comment les visiteurs utilisent le site, quelles pages sont consultées et comment améliorer leur expérience. Les technologies de mesure peuvent notamment utiliser des cookies analytiques.",
      },
      {
        title: "3. Votre consentement",
        body:
          "Les cookies analytiques ne sont activés qu'après votre acceptation. Vous pouvez accepter ou refuser les cookies analytiques depuis la fenêtre de consentement affichée sur le site. Si vous les refusez, Google Analytics n'est pas activé.",
      },
      {
        title: "4. Modifier votre choix",
        body:
          "Vous pouvez modifier votre décision à tout moment en utilisant le bouton « Gestion des cookies » situé en bas à gauche du site. Votre préférence est enregistrée dans le stockage local de votre navigateur.",
      },
      {
        title: "5. Services tiers",
        body:
          "Google Analytics est fourni par Google. Le traitement des données par ce service est également soumis aux conditions et à la politique de confidentialité de Google. Pour en savoir plus, consultez la politique de confidentialité de Google.",
      },
    ],
  },
  en: {
    title: "Cookie policy",
    intro:
      "Voyager Autrement uses cookies and similar technologies to operate the website and, with your consent, measure website traffic.",
    sections: [
      {
        title: "1. Necessary technologies",
        body:
          "Some technical elements and local storage are necessary for the website to function, including remembering your browsing preferences and your cookie choice.",
      },
      {
        title: "2. Google Analytics",
        body:
          "With your consent, we use Google Analytics 4, an audience measurement service provided by Google. It helps us understand how visitors use the website, which pages they visit and how we can improve their experience. Analytics technologies may include analytical cookies.",
      },
      {
        title: "3. Your consent",
        body:
          "Analytics cookies are enabled only after you accept them. You can accept or reject analytics cookies using the consent window displayed on the website. If you reject them, Google Analytics is not activated.",
      },
      {
        title: "4. Changing your choice",
        body:
          "You can change your decision at any time using the Cookie settings button at the bottom left of the website. Your preference is stored in your browser's local storage.",
      },
      {
        title: "5. Third-party services",
        body:
          "Google Analytics is provided by Google. Data processing through this service is also subject to Google's terms and privacy policy. For more information, please consult Google's privacy policy.",
      },
    ],
  },
  de: {
    title: "Cookie-Richtlinie",
    intro:
      "Voyager Autrement verwendet Cookies und ähnliche Technologien, um die Website zu betreiben und mit Ihrer Zustimmung die Nutzung der Website zu messen.",
    sections: [
      {
        title: "1. Notwendige Technologien",
        body:
          "Einige technische Elemente und lokale Speicherungen sind für den Betrieb der Website erforderlich. Dazu gehört auch das Speichern Ihrer Navigationseinstellungen und Ihrer Cookie-Auswahl.",
      },
      {
        title: "2. Google Analytics",
        body:
          "Mit Ihrer Zustimmung verwenden wir Google Analytics 4, einen von Google bereitgestellten Dienst zur Reichweitenmessung. Damit verstehen wir, wie Besucher die Website nutzen, welche Seiten aufgerufen werden und wie wir das Nutzererlebnis verbessern können. Die Analysetechnologien können analytische Cookies verwenden.",
      },
      {
        title: "3. Ihre Einwilligung",
        body:
          "Analyse-Cookies werden erst nach Ihrer Zustimmung aktiviert. Sie können Analyse-Cookies über das auf der Website angezeigte Einwilligungsfenster akzeptieren oder ablehnen. Wenn Sie sie ablehnen, wird Google Analytics nicht aktiviert.",
      },
      {
        title: "4. Auswahl ändern",
        body:
          "Sie können Ihre Entscheidung jederzeit über die Schaltfläche Cookie-Einstellungen unten links auf der Website ändern. Ihre Auswahl wird im lokalen Speicher Ihres Browsers gespeichert.",
      },
      {
        title: "5. Drittanbieter",
        body:
          "Google Analytics wird von Google bereitgestellt. Für die Datenverarbeitung durch diesen Dienst gelten auch die Nutzungsbedingungen und die Datenschutzerklärung von Google.",
      },
    ],
  },
  it: {
    title: "Informativa sui cookie",
    intro:
      "Voyager Autrement utilizza cookie e tecnologie simili per garantire il funzionamento del sito e, con il tuo consenso, misurarne il traffico.",
    sections: [
      {
        title: "1. Tecnologie necessarie",
        body:
          "Alcuni elementi tecnici e archiviazioni locali sono necessari per il funzionamento del sito, compresa la memorizzazione delle preferenze di navigazione e della scelta relativa ai cookie.",
      },
      {
        title: "2. Google Analytics",
        body:
          "Con il tuo consenso utilizziamo Google Analytics 4, un servizio di analisi del traffico fornito da Google. Ci aiuta a capire come i visitatori utilizzano il sito, quali pagine consultano e come migliorare la loro esperienza. Le tecnologie di analisi possono utilizzare cookie analitici.",
      },
      {
        title: "3. Il tuo consenso",
        body:
          "I cookie analitici vengono attivati solo dopo la tua accettazione. Puoi accettare o rifiutare i cookie analitici tramite la finestra di consenso visualizzata sul sito. Se li rifiuti, Google Analytics non viene attivato.",
      },
      {
        title: "4. Modificare la scelta",
        body:
          "Puoi modificare la tua decisione in qualsiasi momento utilizzando il pulsante Gestione cookie in basso a sinistra del sito. La tua preferenza viene salvata nella memoria locale del browser.",
      },
      {
        title: "5. Servizi di terze parti",
        body:
          "Google Analytics è fornito da Google. Il trattamento dei dati tramite questo servizio è inoltre soggetto ai termini e all'informativa sulla privacy di Google.",
      },
    ],
  },
};

function Page() {
  const { lang } = useI18n();
  const current = content[lang] ?? content.fr;

  return (
    <LegalPage
      title={current.title}
      intro={current.intro}
      sections={current.sections}
    />
  );
}
