
import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { seo } from "@/lib/seo";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/politique-confidentialite")({
  head: () =>
    seo(
      "/politique-confidentialite",
      "Politique de confidentialité | Voyager Autrement",
      "Découvrez comment Voyager Autrement collecte, utilise et protège les données personnelles transmises via son site."
    ),
  component: Page,
});

const content = {
  fr: {
    title: "Politique de confidentialité",
    intro:
      "Voyager Autrement accorde une importance particulière à la protection de vos données personnelles. Cette politique explique quelles informations peuvent être collectées lorsque vous utilisez notre site et comment elles sont utilisées.",
    sections: [
      {
        title: "1. Données collectées",
        body:
          "Lorsque vous remplissez un formulaire, nous pouvons collecter votre nom, adresse e-mail, numéro de téléphone, pays, dates de voyage, nombre de voyageurs, préférences et contenu de votre message. Nous vous invitons à ne communiquer que les informations nécessaires au traitement de votre demande.",
      },
      {
        title: "2. Utilisation des données",
        body:
          "Les informations transmises sont utilisées pour répondre à vos demandes, communiquer avec vous et préparer des propositions de voyage adaptées. Elles ne sont pas utilisées à des fins publicitaires sans votre accord.",
      },
      {
        title: "3. Destinataires et prestataires",
        body:
          "Les demandes envoyées via le site sont transmises à l'équipe responsable de Voyager Autrement par courrier électronique. Le fonctionnement du site peut faire intervenir des prestataires techniques, notamment Vercel pour l'hébergement et Infomaniak pour les services de messagerie. Ces prestataires peuvent traiter certaines données dans le cadre de leurs services.",
      },
      {
        title: "4. Google Analytics et cookies",
        body:
          "Le site utilise Google Analytics 4 afin de comprendre la fréquentation et l'utilisation du site. Cet outil n'est activé qu'après votre consentement aux cookies analytiques. Vous pouvez accepter ou refuser ces cookies et modifier votre choix à tout moment depuis le bouton « Gestion des cookies ». En cas de refus, les cookies analytiques ne sont pas activés.",
      },
      {
        title: "5. Conservation des données",
        body:
          "Les données transmises via les formulaires sont conservées uniquement pendant la durée nécessaire au traitement de votre demande et au suivi des échanges. Les durées précises de conservation doivent être définies par le responsable de Voyager Autrement selon les obligations applicables.",
      },
      {
        title: "6. Vos droits",
        body:
          "Selon la législation applicable, vous pouvez demander l'accès à vos données personnelles, leur rectification ou leur suppression, ainsi que vous opposer à certains traitements. Pour toute demande relative à vos données personnelles, vous pouvez contacter Voyager Autrement à l'adresse contact@voyagerautrement.ch.",
      },
      {
        title: "7. Contact",
        body:
          "Pour toute question concernant cette politique ou le traitement de vos données personnelles, contactez-nous à contact@voyagerautrement.ch.",
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    intro:
      "Voyager Autrement takes the protection of your personal data seriously. This policy explains what information may be collected when you use our website and how it is used.",
    sections: [
      {
        title: "1. Data collected",
        body:
          "When you submit a form, we may collect your name, email address, phone number, country, travel dates, number of travellers, preferences and message. Please provide only the information necessary to handle your enquiry.",
      },
      {
        title: "2. How your data is used",
        body:
          "The information you provide is used to respond to enquiries, communicate with you and prepare suitable travel proposals. It is not used for advertising purposes without your consent.",
      },
      {
        title: "3. Recipients and service providers",
        body:
          "Enquiries submitted through the website are sent by email to the team responsible for Voyager Autrement. Technical providers may be involved in operating the website, including Vercel for hosting and Infomaniak for email services. These providers may process certain data as part of their services.",
      },
      {
        title: "4. Google Analytics and cookies",
        body:
          "The website uses Google Analytics 4 to understand website traffic and usage. This service is activated only after you consent to analytics cookies. You can accept or reject these cookies and change your choice at any time using the Cookie settings button. If you reject them, analytics cookies are not activated.",
      },
      {
        title: "5. Data retention",
        body:
          "Information submitted through forms is kept only for as long as necessary to handle your enquiry and related communications. The exact retention periods must be determined by the person responsible for Voyager Autrement in accordance with applicable requirements.",
      },
      {
        title: "6. Your rights",
        body:
          "Depending on the applicable law, you may request access to your personal data, ask for it to be corrected or deleted, and object to certain processing activities. For requests concerning your personal data, contact Voyager Autrement at contact@voyagerautrement.ch.",
      },
      {
        title: "7. Contact",
        body:
          "For questions about this policy or how your personal data is handled, contact us at contact@voyagerautrement.ch.",
      },
    ],
  },
  de: {
    title: "Datenschutzerklärung",
    intro:
      "Voyager Autrement nimmt den Schutz Ihrer personenbezogenen Daten ernst. Diese Erklärung erläutert, welche Informationen bei der Nutzung unserer Website erhoben und wie sie verwendet werden können.",
    sections: [
      {
        title: "1. Erhobene Daten",
        body:
          "Wenn Sie ein Formular absenden, können wir Ihren Namen, Ihre E-Mail-Adresse, Telefonnummer, Ihr Land, Reisedaten, die Anzahl der Reisenden, Ihre Präferenzen und Ihre Nachricht erfassen. Bitte übermitteln Sie nur Informationen, die für Ihre Anfrage erforderlich sind.",
      },
      {
        title: "2. Verwendung der Daten",
        body:
          "Die übermittelten Informationen werden verwendet, um Anfragen zu beantworten, mit Ihnen zu kommunizieren und passende Reiseangebote vorzubereiten. Ohne Ihre Zustimmung werden sie nicht für Werbezwecke verwendet.",
      },
      {
        title: "3. Empfänger und Dienstleister",
        body:
          "Anfragen über die Website werden per E-Mail an das verantwortliche Team von Voyager Autrement weitergeleitet. Für den Betrieb der Website können technische Dienstleister eingesetzt werden, darunter Vercel für das Hosting und Infomaniak für E-Mail-Dienste. Diese Anbieter können im Rahmen ihrer Dienstleistungen bestimmte Daten verarbeiten.",
      },
      {
        title: "4. Google Analytics und Cookies",
        body:
          "Die Website verwendet Google Analytics 4, um die Nutzung und Besucherzahlen der Website zu verstehen. Dieser Dienst wird erst aktiviert, nachdem Sie der Verwendung von Analyse-Cookies zugestimmt haben. Sie können Ihre Auswahl jederzeit über die Schaltfläche Cookie-Einstellungen ändern. Bei Ablehnung werden Analyse-Cookies nicht aktiviert.",
      },
      {
        title: "5. Aufbewahrung der Daten",
        body:
          "Über Formulare übermittelte Daten werden nur so lange aufbewahrt, wie es zur Bearbeitung Ihrer Anfrage und der anschließenden Kommunikation erforderlich ist. Die genauen Aufbewahrungsfristen müssen von der verantwortlichen Stelle gemäß den geltenden Anforderungen festgelegt werden.",
      },
      {
        title: "6. Ihre Rechte",
        body:
          "Je nach anwendbarem Recht können Sie Auskunft über Ihre personenbezogenen Daten sowie deren Berichtigung oder Löschung verlangen und bestimmten Verarbeitungen widersprechen. Bei Fragen zu Ihren Daten kontaktieren Sie Voyager Autrement unter contact@voyagerautrement.ch.",
      },
      {
        title: "7. Kontakt",
        body:
          "Bei Fragen zu dieser Erklärung oder zur Verarbeitung Ihrer personenbezogenen Daten erreichen Sie uns unter contact@voyagerautrement.ch.",
      },
    ],
  },
  it: {
    title: "Informativa sulla privacy",
    intro:
      "Voyager Autrement attribuisce grande importanza alla protezione dei dati personali. Questa informativa spiega quali informazioni possono essere raccolte durante l'utilizzo del sito e come vengono utilizzate.",
    sections: [
      {
        title: "1. Dati raccolti",
        body:
          "Quando invii un modulo, possiamo raccogliere il tuo nome, indirizzo e-mail, numero di telefono, paese, date del viaggio, numero di partecipanti, preferenze e contenuto del messaggio. Ti invitiamo a fornire solo le informazioni necessarie per gestire la tua richiesta.",
      },
      {
        title: "2. Utilizzo dei dati",
        body:
          "Le informazioni fornite vengono utilizzate per rispondere alle richieste, comunicare con te e preparare proposte di viaggio adeguate. Non vengono utilizzate per finalità pubblicitarie senza il tuo consenso.",
      },
      {
        title: "3. Destinatari e fornitori di servizi",
        body:
          "Le richieste inviate tramite il sito vengono trasmesse via e-mail al team responsabile di Voyager Autrement. Per il funzionamento del sito possono essere coinvolti fornitori tecnici, tra cui Vercel per l'hosting e Infomaniak per i servizi di posta elettronica. Questi fornitori possono trattare alcuni dati nell'ambito dei loro servizi.",
      },
      {
        title: "4. Google Analytics e cookie",
        body:
          "Il sito utilizza Google Analytics 4 per comprendere il traffico e l'utilizzo del sito. Questo servizio viene attivato solo dopo il consenso ai cookie analitici. Puoi accettare o rifiutare questi cookie e modificare la tua scelta in qualsiasi momento tramite il pulsante Gestione cookie. In caso di rifiuto, i cookie analitici non vengono attivati.",
      },
      {
        title: "5. Conservazione dei dati",
        body:
          "I dati inviati tramite i moduli vengono conservati solo per il tempo necessario a gestire la richiesta e le comunicazioni correlate. I periodi esatti di conservazione devono essere definiti dal responsabile di Voyager Autrement in conformità con gli obblighi applicabili.",
      },
      {
        title: "6. I tuoi diritti",
        body:
          "A seconda della normativa applicabile, puoi richiedere l'accesso ai tuoi dati personali, la loro rettifica o cancellazione e opporti ad alcuni trattamenti. Per richieste relative ai tuoi dati personali, puoi contattare Voyager Autrement all'indirizzo contact@voyagerautrement.ch.",
      },
      {
        title: "7. Contatti",
        body:
          "Per domande su questa informativa o sul trattamento dei tuoi dati personali, contattaci all'indirizzo contact@voyagerautrement.ch.",
      },
    ],
  },
};

function Page() {
  const { lang } = useI18n();
  const page = content[lang as keyof typeof content] ?? content.fr;

  return (
    <LegalPage
      title={page.title}
      intro={page.intro}
      sections={page.sections}
    />
  );
}
