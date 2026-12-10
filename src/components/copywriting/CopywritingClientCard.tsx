/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from "react";
import { LanguageCode } from "../../types";
import { CopywritingClient } from "../../data/copywritingClients";
import {
  clientDisplayName,
  linkNoteLabel,
  resolveClientLinks,
} from "../../lib/copywritingLabels";
import { getCopywritingPageCopy } from "../../lib/copywritingCopy";

type Props = {
  client: CopywritingClient;
  language: LanguageCode;
  isDark: boolean;
  featured?: boolean;
};

export default function CopywritingClientCard({ client, language, isDark, featured }: Props) {
  const t = getCopywritingPageCopy(language);
  const brand = clientDisplayName(client, language);
  const links = resolveClientLinks(client, language);

  const cardClass = isDark
    ? "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.05] hover:border-cyber-neon/20 focus-within:ring-cyber-neon focus-within:ring-offset-[#050508]"
    : "border-slate-200 bg-white/80 hover:border-emerald-300/60 focus-within:ring-emerald-500 focus-within:ring-offset-[#F4F8FA]";

  return (
    <article
      className={`rounded-2xl border p-6 sm:p-8 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,255,204,0.06)] focus-within:ring-2 focus-within:ring-offset-2 ${cardClass} ${
        featured ? "md:min-h-[220px] ring-1 ring-cyber-neon/10" : ""
      }`}
    >
      <h3
        className={`font-display font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"} ${
          featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
        }`}
      >
        {brand}
      </h3>

      <InputLinkRow className="mt-5">
        {client.instagramProfile && (
          <WorkLink
            href={client.instagramProfile}
            label={t.instagramProfile}
            ariaLabel={`${brand} — ${t.instagramProfile}`}
            isDark={isDark}
          />
        )}
        {links.map((link) => (
          <span key={link.url} className="inline-flex flex-wrap items-center gap-2 max-w-full">
            <WorkLink href={link.url} label={link.label} ariaLabel={link.ariaLabel} isDark={isDark} />
            {link.note && (
              <span className={`text-xs font-medium whitespace-normal ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                ({linkNoteLabel(link.note, language)})
              </span>
            )}
          </span>
        ))}
      </InputLinkRow>
    </article>
  );
}

function InputLinkRow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`flex flex-wrap gap-2 sm:gap-2.5 max-w-full ${className}`}>{children}</div>;
}

function WorkLink({
  href,
  label,
  ariaLabel,
  isDark,
}: {
  href: string;
  label: string;
  ariaLabel: string;
  isDark: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center min-h-[2.5rem] px-3.5 py-2 rounded-lg text-sm font-semibold font-mono border transition-colors focus:outline-none focus-visible:ring-2 ${
        isDark
          ? "border-cyber-neon/30 bg-cyber-neon/10 text-cyber-neon hover:bg-cyber-neon/20 focus-visible:ring-cyber-neon"
          : "border-emerald-600/30 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 focus-visible:ring-emerald-600"
      }`}
    >
      {label}
    </a>
  );
}