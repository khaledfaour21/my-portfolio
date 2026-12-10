/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode } from "../../types";
import { copywritingExperienceData } from "../../copywritingExperienceData";

type Props = {
  language: LanguageCode;
  isDark: boolean;
  title: string;
  subtitle: string;
};

export default function CopywritingTimeline({ language, isDark, title, subtitle }: Props) {
  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <section
      id="copy-experience"
      dir={dir}
      className={`py-20 px-4 md:px-8 border-t ${
        isDark ? "border-white/[0.04] bg-[#050508]" : "border-slate-200 bg-slate-50/50"
      }`}
    >
      <div className="max-w-3xl mx-auto">
        <h2 className={`font-display text-3xl sm:text-4xl font-light ${isDark ? "text-white" : "text-slate-900"}`}>
          {title}
        </h2>
        <p className={`mt-3 leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>{subtitle}</p>
        <ol
          className={`mt-12 relative border-s-2 ps-6 sm:ps-8 space-y-10 ${
            isDark ? "border-cyber-neon/25" : "border-emerald-500/30"
          }`}
        >
          {copywritingExperienceData.map((entry) => (
            <li key={entry.id} className="relative">
              <span
                className={`absolute -start-[1.6rem] sm:-start-[1.85rem] top-1.5 h-3.5 w-3.5 rounded-full ring-4 ${
                  isDark ? "bg-cyber-neon ring-[#050508]" : "bg-emerald-500 ring-slate-50"
                }`}
                aria-hidden
              />
              <p className="text-xs font-mono uppercase tracking-wider text-[#00FFCC] font-bold">
                {entry.period[language]}
              </p>
              <h3 className={`mt-1 text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                {entry.role[language]} · {entry.company}
              </h3>
              <p className={`text-sm mt-0.5 ${isDark ? "text-slate-500" : "text-slate-500"}`}>
                {entry.location[language]}
              </p>
              <ul className={`mt-3 space-y-2 list-disc list-inside text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                {entry.points[language].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}