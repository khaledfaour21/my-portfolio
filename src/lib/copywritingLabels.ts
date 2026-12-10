/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode } from "../types";
import {
  CopywritingClient,
  isInstagramPostUrl,
  isInstagramReelUrl,
} from "../data/copywritingClients";

const AR_ORDINALS: Record<number, string> = {
  1: "الأول",
  2: "الثاني",
  3: "الثالث",
  4: "الرابع",
  5: "الخامس",
  6: "السادس",
  7: "السابع",
  8: "الثامن",
  9: "التاسع",
  10: "العاشر",
  11: "الحادي عشر",
  12: "الثاني عشر",
  13: "الثالث عشر",
  14: "الرابع عشر",
  15: "الخامس عشر",
  16: "السادس عشر",
  17: "السابع عشر",
  18: "الثامن عشر",
  19: "التاسع عشر",
  20: "العشرون",
};

export type ResolvedClientLink = {
  url: string;
  label: string;
  ariaLabel: string;
  note?: "multi-episode-series";
};

export function clientDisplayName(client: CopywritingClient, language: LanguageCode): string {
  if (language === "ar" && client.nameAr) return client.nameAr;
  return client.nameEn;
}

export function resolveClientLinks(
  client: CopywritingClient,
  language: LanguageCode,
): ResolvedClientLink[] {
  const brand = clientDisplayName(client, language);
  let reel = 0;
  let work = 0;

  return client.links.map((url, index) => {
    let label: string;
    if (isInstagramReelUrl(url)) {
      reel += 1;
      label = formatReelLabel(reel, language);
    } else if (isInstagramPostUrl(url)) {
      work += 1;
      label = formatWorkLabel(work, language);
    } else {
      work += 1;
      label = formatWorkLabel(work, language);
    }

    return {
      url,
      label,
      ariaLabel: `${brand} — ${label}`,
      note: client.linkNotes?.[index],
    };
  });
}

function formatReelLabel(n: number, language: LanguageCode): string {
  if (language === "ar") {
    const ord = AR_ORDINALS[n];
    return ord ? `الريل ${ord}` : `الريل ${n}`;
  }
  return `Reel ${n}`;
}

function formatWorkLabel(n: number, language: LanguageCode): string {
  if (language === "ar") {
    const ord = AR_ORDINALS[n];
    return ord ? `العمل ${ord}` : `العمل ${n}`;
  }
  return `Work ${n}`;
}

export function linkNoteLabel(
  note: "multi-episode-series",
  language: LanguageCode,
): string {
  if (note === "multi-episode-series") {
    return language === "ar"
      ? "ضمن سلسلة من عدة حلقات"
      : "Part of a multi-episode series";
  }
  return "";
}