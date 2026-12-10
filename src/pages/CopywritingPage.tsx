/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode } from "../types";
import CopywritingHeader from "../components/copywriting/CopywritingHeader";
import CopywritingClientCard from "../components/copywriting/CopywritingClientCard";
import CopywritingTimeline from "../components/copywriting/CopywritingTimeline";
import CopywritingCertificate from "../components/copywriting/CopywritingCertificate";
import { copywritingClients } from "../data/copywritingClients";
import { getCopywritingPageCopy } from "../lib/copywritingCopy";
import { PERSON } from "../lib/siteConfig";
import { Mail } from "lucide-react";

type Props = {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
};

export default function CopywritingPage({ language, setLanguage }: Props) {
  const t = getCopywritingPageCopy(language);
  const dir = language === "ar" ? "rtl" : "ltr";

  const featured = copywritingClients.filter((c) => c.featured);
  const rest = copywritingClients.filter((c) => !c.featured);

  const scrollToWork = () => {
    document.getElementById("copywriting-work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      dir={dir}
      className="min-h-screen bg-[#f5f0e6] text-[#1c1917] font-sans selection:bg-[#c45c26]/25"
    >
      <CopywritingHeader language={language} setLanguage={setLanguage} />

      <main>
        <section className="px-4 sm:px-6 lg:px-8 pt-16 pb-20 max-w-7xl mx-auto">
          <p className="text-sm font-mono text-[#c45c26] font-bold uppercase tracking-widest mb-4">
            {language === "ar" ? "كتيبة إعلانية" : "Copy deck"}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1c1917] max-w-4xl leading-[1.1]">
            {t.heroTitle}
          </h1>
          <p className="mt-6 text-xl sm:text-2xl text-[#44403c] max-w-2xl leading-relaxed">
            {t.heroSubtitle}
          </p>
          <p className="mt-6 text-base text-[#57534e] max-w-3xl leading-relaxed">{t.copyIntro}</p>
          <button
            type="button"
            onClick={scrollToWork}
            className="mt-10 inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-bold bg-[#c45c26] text-[#fffdf8] hover:bg-[#a84d1f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c45c26] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f0e6] transition-colors"
          >
            {t.heroCta}
          </button>
        </section>

        <section
          id="copywriting-work"
          className="px-4 sm:px-6 lg:px-8 pb-16 max-w-7xl mx-auto overflow-x-hidden"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1c1917] mb-8">
            {t.featuredTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {featured.map((client) => (
              <CopywritingClientCard key={client.id} client={client} language={language} featured />
            ))}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1c1917] mb-8">
            {t.allClientsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {rest.map((client) => (
              <CopywritingClientCard key={client.id} client={client} language={language} />
            ))}
          </div>
        </section>

        <CopywritingTimeline
          language={language}
          title={t.experienceTitle}
          subtitle={t.experienceSubtitle}
        />

        <CopywritingCertificate language={language} />

        <section className="py-20 px-4 sm:px-6">
          <div className="max-w-xl mx-auto text-center">
            <a
              href={`mailto:${PERSON.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold bg-[#1c1917] text-[#fffdf8] hover:bg-[#292524] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c45c26] focus-visible:ring-offset-2 transition-colors"
            >
              <Mail className="h-5 w-5" aria-hidden />
              {t.contactCta}
            </a>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-xs text-[#78716c] border-t border-[#2a2420]/10">
        &copy; {new Date().getFullYear()} {language === "ar" ? "خالد فاعور" : "Khaled Faour"}
      </footer>
    </div>
  );
}