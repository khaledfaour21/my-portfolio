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
};

export default function CopywritingCertificate({ language }: Props) {
  const t = getCopywritingPageCopy(language);
  const showButton = hasCopywritingCertificateFile();
  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <section
      dir={dir}
      className="py-16 px-4 sm:px-6 border-t border-[#2a2420]/10 bg-[#fffdf8]/60"
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-2xl font-bold text-[#1c1917]">{t.certificateTitle}</h2>
        <p className="mt-4 text-[#44403c] leading-relaxed text-lg" lang={language === "ar" ? "ar" : "en"}>
          {t.certificateBody}
        </p>
        {showButton && COPYWRITING_CERTIFICATE_HREF && (
          <p className="mt-6">
            <a
              href={COPYWRITING_CERTIFICATE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold bg-[#c45c26] text-[#fffdf8] hover:bg-[#a84d1f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c45c26] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffdf8] transition-colors"
            >
              {t.certificateView}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}