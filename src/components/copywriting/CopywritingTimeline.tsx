/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode } from "../../types";
import { copywritingExperienceData } from "../../copywritingExperienceData";

type Props = {
  language: LanguageCode;
  title: string;
  subtitle: string;
};

export default function CopywritingTimeline({ language, title, subtitle }: Props) {
  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <section id="copy-experience" dir={dir} className="py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1c1917]">{title}</h2>
        <p className="mt-3 text-[#57534e] leading-relaxed">{subtitle}</p>
        <ol className="mt-12 relative border-s-2 border-[#c45c26]/30 ps-6 sm:ps-8 space-y-10">
          {copywritingExperienceData.map((entry) => (
            <li key={entry.id} className="relative">
              <span
                className="absolute -start-[1.6rem] sm:-start-[1.85rem] top-1.5 h-3.5 w-3.5 rounded-full bg-[#c45c26] ring-4 ring-[#f5f0e6]"
                aria-hidden
              />
              <p className="text-xs font-mono uppercase tracking-wider text-[#c45c26] font-bold">
                {entry.period[language]}
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#1c1917]">
                {entry.role[language]} · {entry.company}
              </h3>
              <p className="text-sm text-[#78716c] mt-0.5">{entry.location[language]}</p>
              <ul className="mt-3 space-y-2 list-disc list-inside text-[#44403c] text-sm leading-relaxed">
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