/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode } from "../../types";
import { getCopywritingPageCopy } from "../../lib/copywritingCopy";
import {
  COPYWRITING_CERTIFICATE_HREF,
  hasCopywritingCertificateFile,
} from "../../lib/copywritingCertificate";

type Props = {
  language: LanguageCode;
  isDark: boolean;
};

export default function CopywritingCertificate({ language, isDark }: Props) {
  const t = getCopywritingPageCopy(language);
  const showButton = hasCopywritingCertificateFile();
  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <section
      dir={dir}
      className={`py-16 px-4 md:px-8 border-t ${
        isDark ? "border-white/[0.04] bg-black/30" : "border-slate-200 bg-white/70"
      }`}
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className={`font-display text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
          {t.certificateTitle}
        </h2>
        <p
          className={`mt-4 leading-relaxed text-lg ${isDark ? "text-slate-300" : "text-slate-600"}`}
          lang={language === "ar" ? "ar" : "en"}
        >
          {t.certificateBody}
        </p>
        {showButton && COPYWRITING_CERTIFICATE_HREF && (
          <p className="mt-6">
            <a
              href={COPYWRITING_CERTIFICATE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-2xl text-sm font-bold font-mono bg-gradient-to-r from-cyber-neon to-emerald-500 text-slate-900 shadow-[0_10px_25px_-5px_rgba(0,255,204,0.25)]"
            >
              {t.certificateView}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}