/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode } from "../types";
import ThemeLanguageControls from "../components/ThemeLanguageControls";
import CopywritingClientCard from "../components/copywriting/CopywritingClientCard";
import CopywritingTimeline from "../components/copywriting/CopywritingTimeline";
import CopywritingCertificate from "../components/copywriting/CopywritingCertificate";
import { copywritingClients } from "../data/copywritingClients";
import { getCopywritingPageCopy } from "../lib/copywritingCopy";
import { PERSON } from "../lib/siteConfig";
import { translations } from "../translations";
import { Mail, Sparkles, ArrowDown } from "lucide-react";
import { motion } from "motion/react";

type Props = {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
};

export default function CopywritingPage({
  language,
  setLanguage,
  isDark,
  setIsDark,
}: Props) {
  const t = getCopywritingPageCopy(language);
  const tMain = translations[language];
  const dir = language === "ar" ? "rtl" : "ltr";

  const featured = copywritingClients.filter((c) => c.featured);
  const rest = copywritingClients.filter((c) => !c.featured);

  const scrollToWork = () => {
    document.getElementById("copywriting-work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      dir={dir}
      className={`min-h-screen flex flex-col font-sans transition-colors duration-500 overflow-x-hidden ${
        isDark ? "bg-[#050505] bg-mesh-dark text-slate-100" : "bg-[#F4F8FA] bg-mesh-light text-slate-800"
      }`}
    >
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className={`absolute rounded-full filter blur-[120px] opacity-20 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] -top-40 -left-20 orb-float-cyan transition-colors duration-1000 ${
            isDark ? "bg-[#00FFCC]" : "bg-teal-200"
          }`}
        />
        <div
          className={`absolute rounded-full filter blur-[140px] opacity-15 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] -bottom-40 -right-20 orb-float-teal transition-colors duration-1000 ${
            isDark ? "bg-teal-900" : "bg-[#A7F3D0]"
          }`}
        />
        <div className="absolute inset-0 grid-pattern opacity-30 dark:opacity-[0.18]" />
      </div>

      <ThemeLanguageControls
        language={language}
        setLanguage={setLanguage}
        isDark={isDark}
        setIsDark={setIsDark}
        siteSurface="copywriting"
      />

      <main className="flex-grow z-10 relative">
        <section className="py-24 md:py-32 px-4 md:px-8 border-b border-white/[0.04] relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-4 w-4 text-[#00FFCC]" />
              <span className="font-mono text-xs font-black uppercase tracking-[0.25em] text-[#00FFCC]">
                {language === "ar" ? "كتيبة إعلانية" : "Copy deck"}
              </span>
            </div>
            <h1
              className={`font-display text-4xl sm:text-5xl md:text-7xl font-light tracking-tight max-w-4xl leading-[1.05] ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {language === "ar" ? (
                <>
                  خالد فاعور —{" "}
                  <span className="italic font-black text-emerald-600 dark:text-[#00FFCC] dark:neon-glow-text">
                    كاتب محتوى إعلاني
                  </span>
                </>
              ) : (
                <>
                  Khaled Faour —{" "}
                  <span className="italic font-black text-emerald-600 dark:text-[#00FFCC] dark:neon-glow-text">
                    Advertising Copywriter
                  </span>
                </>
              )}
            </h1>
            <p
              className={`mt-8 text-xl sm:text-2xl max-w-2xl leading-relaxed ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {t.heroSubtitle}
            </p>
            <p className={`mt-6 text-base max-w-3xl leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              {t.copyIntro}
            </p>
            <motion.button
              type="button"
              onClick={scrollToWork}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-bold font-mono bg-gradient-to-r from-cyber-neon to-emerald-500 text-slate-900 shadow-[0_10px_25px_-5px_rgba(0,255,204,0.3)] hover:shadow-[0_12px_30px_rgba(0,255,204,0.45)]"
            >
              {t.heroCta}
              <ArrowDown className="h-4 w-4" />
            </motion.button>
          </div>
        </section>

        <section
          id="copywriting-work"
          className={`py-20 px-4 md:px-8 overflow-x-hidden transition-colors ${
            isDark ? "bg-[#050508]/80 border-t border-white/[0.04]" : "bg-white/90 border-t border-slate-200"
          }`}
        >
          <div className="max-w-7xl mx-auto">
            <h2 className={`font-display text-3xl sm:text-4xl font-light mb-10 ${isDark ? "text-white" : "text-slate-900"}`}>
              {t.featuredTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
              {featured.map((client) => (
                <CopywritingClientCard
                  key={client.id}
                  client={client}
                  language={language}
                  isDark={isDark}
                  featured
                />
              ))}
            </div>

            <h2 className={`font-display text-2xl sm:text-3xl font-light mb-10 ${isDark ? "text-white" : "text-slate-900"}`}>
              {t.allClientsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {rest.map((client) => (
                <CopywritingClientCard key={client.id} client={client} language={language} isDark={isDark} />
              ))}
            </div>
          </div>
        </section>

        <CopywritingTimeline
          language={language}
          isDark={isDark}
          title={t.experienceTitle}
          subtitle={t.experienceSubtitle}
        />

        <CopywritingCertificate language={language} isDark={isDark} />

        <section className="py-20 px-4 md:px-8">
          <div className="max-w-xl mx-auto text-center">
            <a
              href={`mailto:${PERSON.email}`}
              className={`inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-bold font-mono transition-all ${
                isDark
                  ? "bg-white/5 border border-white/10 text-white hover:bg-white/10"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              <Mail className="h-5 w-5" aria-hidden />
              {t.contactCta}
            </a>
          </div>
        </section>
      </main>

      <footer
        className={`py-12 border-t z-10 relative text-center text-xs font-mono transition-colors duration-300 ${
          isDark ? "bg-black/50 border-white/5 text-gray-500" : "bg-slate-50 border-slate-200 text-gray-600"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyber-neon" />
            <span>
              &copy; {new Date().getFullYear()}{" "}
              {language === "ar" ? "المهندس خالد فاعور" : "Khaled Faour"}. {tMain.footerRights}
            </span>
          </div>
          <div className="text-gray-400 font-semibold">
            {language === "ar" ? "حلب، سوريا" : "Aleppo, Syria"} | +963 938 796 079
          </div>
        </div>
      </footer>
    </div>
  );
}