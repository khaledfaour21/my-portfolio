/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from "react";
import { LanguageCode } from "../../types";
import {
  CopywritingClient,
} from "../../data/copywritingClients";
import {
  clientDisplayName,
  linkNoteLabel,
  resolveClientLinks,
} from "../../lib/copywritingLabels";
import { getCopywritingPageCopy } from "../../lib/copywritingCopy";

type Props = {
  client: CopywritingClient;
  language: LanguageCode;
  featured?: boolean;
};

export default function CopywritingClientCard({ client, language, featured }: Props) {
  const t = getCopywritingPageCopy(language);
  const brand = clientDisplayName(client, language);
  const links = resolveClientLinks(client, language);

  return (
    <article
      className={`rounded-2xl border border-[#2a2420]/12 bg-[#fffdf8] p-6 sm:p-8 transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(42,36,32,0.08)] focus-within:ring-2 focus-within:ring-[#c45c26] focus-within:ring-offset-2 focus-within:ring-offset-[#f5f0e6] ${
        featured ? "md:min-h-[220px] shadow-[0_8px_30px_rgba(42,36,32,0.06)]" : ""
      }`}
    >
      <h3
        className={`font-display font-bold tracking-tight text-[#1c1917] ${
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
          />
        )}
        {links.map((link) => (
          <span key={link.url} className="inline-flex flex-wrap items-center gap-2">
            <WorkLink href={link.url} label={link.label} ariaLabel={link.ariaLabel} />
            {link.note && (
              <span className="text-xs text-[#5c534a] font-medium whitespace-normal max-w-[14rem] sm:max-w-none">
                ({linkNoteLabel(link.note, language)})
              </span>
            )}
          </span>
        ))}
      </InputLinkRow>
    </article>
  );
}

function InputLinkRow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-2 sm:gap-2.5 max-w-full ${className}`}>{children}</div>
  );
}

function WorkLink({
  href,
  label,
  ariaLabel,
}: {
  href: string;
  label: string;
  ariaLabel: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg text-sm font-semibold border border-[#c45c26]/35 bg-[#c45c26] text-[#fffdf8] hover:bg-[#a84d1f] hover:border-[#a84d1f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c45c26] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5f0e6] transition-colors"
    >
      {label}
    </a>
  );
}