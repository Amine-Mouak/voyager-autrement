import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import { seo } from "@/lib/seo";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/mentions-legales")({
  head: () =>
    seo(
      "/mentions-legales",
      "Mentions légales | Voyager Autrement",
      "Informations légales et coordonnées de Voyager Autrement."
    ),
  component: Page,
});

const content = {
  fr: {
    title: "Mentions légales",
    intro: "Retrouvez ici les informations relatives à l'éditeur et à l'hébergement du site Voyager Autrement.",
    sections: [
      {
        title: "Éditeur du site",
        body: "Nom de l'éditeur : Voyager Autrement.\nAdresse : Auberge restaurant Souktana, Taliouine, province de Taroudant, Maroc.\nE-mail : contact@voyagerautrement.ch.",
      },
      {
        title: "Responsabilité éditoriale et hébergement",
        body: "Responsable de publication : Mohamed Ali.\nHébergement du site : Vercel.",
      },
      {
        title: "Contact",
        body: "Pour toute question concernant le site ou ses contenus, vous pouvez nous contacter à l'adresse suivante : contact@voyagerautrement.ch.",
      },
    ],
  },
  en: {
    title: "Legal notice",
    intro: "Find below the information about the publisher and hosting of the Voyager Autrement website.",
    sections: [
      {
        title: "Website publisher",
        body: "Publisher: Voyager Autrement.\nAddress: Auberge restaurant Souktana, Taliouine, Taroudant Province, Morocco.\nEmail: contact@voyagerautrement.ch.",
      },
      {
        title: "Editorial responsibility and hosting",
        body: "Publication manager: Mohamed Ali.\nWebsite hosting: Vercel.",
      },
      {
        title: "Contact",
        body: "For any questions about this website or its content, please contact us at: contact@voyagerautrement.ch.",
      },
    ],
  },
  de: {
    title: "Impressum",
    intro: "Hier finden Sie Informationen zum Herausgeber und Hosting der Website Voyager Autrement.",
    sections: [
      {
        title: "Herausgeber der Website",
        body: "Herausgeber: Voyager Autrement.\nAdresse: Auberge restaurant Souktana, Taliouine, Provinz Taroudant, Marokko.\nE-Mail: contact@voyagerautrement.ch.",
      },
      {
        title: "Redaktionelle Verantwortung und Hosting",
        body: "Verantwortlich für die Veröffentlichung: Mohamed Ali.\nWebsite-Hosting: Vercel.",
      },
      {
        title: "Kontakt",
        body: "Bei Fragen zur Website oder zu ihren Inhalten erreichen Sie uns unter: contact@voyagerautrement.ch.",
      },
    ],
  },
  it: {
    title: "Note legali",
    intro: "Di seguito sono riportate le informazioni relative all'editore e all'hosting del sito Voyager Autrement.",
    sections: [
      {
        title: "Editore del sito",
        body: "Editore: Voyager Autrement.\nIndirizzo: Auberge restaurant Souktana, Taliouine, provincia di Taroudant, Marocco.\nE-mail: contact@voyagerautrement.ch.",
      },
      {
        title: "Responsabilità editoriale e hosting",
        body: "Responsabile della pubblicazione: Mohamed Ali.\nHosting del sito: Vercel.",
      },
      {
        title: "Contatti",
        body: "Per qualsiasi domanda relativa al sito o ai suoi contenuti, puoi contattarci all'indirizzo: contact@voyagerautrement.ch.",
      },
    ],
  },
};

function Page() {
  const { lang } = useI18n();
  const page = content[lang] ?? content.fr;

  return (
    <LegalPage
      title={page.title}
      intro={page.intro}
      sections={page.sections}
    />
  );
}