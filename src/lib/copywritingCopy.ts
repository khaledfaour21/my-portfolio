/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode } from "../types";

type CopyPageStrings = {
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  featuredTitle: string;
  allClientsTitle: string;
  experienceTitle: string;
  experienceSubtitle: string;
  certificateTitle: string;
  certificateBody: string;
  certificateView: string;
  contactCta: string;
  programmingPortfolio: string;
  instagramProfile: string;
  copyIntro: string;
};

const en: CopyPageStrings = {
  heroTitle: "Khaled Faour — Advertising Copywriter",
  heroSubtitle: "I write ad ideas and scripts for brands",
  heroCta: "View work",
  featuredTitle: "Selected work",
  allClientsTitle: "Brand portfolio",
  experienceTitle: "Copywriting experience",
  experienceSubtitle: "Agencies, freelance, and Gulf-market campaigns — some roles overlap by design.",
  certificateTitle: "Certificate",
  certificateBody:
    "Content writing certificate with Professor Mohammad Habash, sponsored by Sanad Foundation.",
  certificateView: "View certificate",
  contactCta: "Get in touch",
  programmingPortfolio: "Software portfolio",
  instagramProfile: "Instagram Profile",
  copyIntro:
    "Software developer and advertising copywriter — Informatics engineer from Aleppo (EPU), MBA candidate (SVU). Below: scripts and social copy for 26 brands, with links to live Instagram work.",
};

const ar: CopyPageStrings = {
  heroTitle: "خالد فاعور — كاتب محتوى إعلاني",
  heroSubtitle: "أكتب أفكار وسكربتات إعلانية للبراندات",
  heroCta: "شوف الأعمال",
  featuredTitle: "أعمال مختارة",
  allClientsTitle: "محفظة العلامات",
  experienceTitle: "خبرات الكتابة الإعلانية",
  experienceSubtitle: "وكالات، عمل مستقل، وحملات سوق الخليج — بعض الأدوار متزامنة عن قصد.",
  certificateTitle: "شهادة",
  certificateBody:
    "شهادة في كتابة المحتوى مع الأستاذ محمد حبش، برعاية مؤسسة سند.",
  certificateView: "عرض الشهادة",
  contactCta: "تواصل معي",
  programmingPortfolio: "بورتفوليو البرمجة",
  instagramProfile: "حساب إنستغرام",
  copyIntro:
    "مطوّر برمجيات وكاتب محتوى إعلاني — مهندس معلوماتية من حلب (إيبلا)، مرشح ماجستير إدارة أعمال (SVU). فيما يلي سكربتات ومحتوى اجتماعي لـ 26 علامة مع روابط أعمال حية على إنستغرام.",
};

export function getCopywritingPageCopy(language: LanguageCode): CopyPageStrings {
  if (language === "ar") return ar;
  return en;
}

const copyKeywords =
  "Khaled Faour copywriter, خالد فاعور كاتب محتوى, advertising copywriter Syria, Instagram scripts, reel copy, Arabic copywriting";

export function getCopywritingSeo(language: LanguageCode) {
  return language === "ar"
    ? {
        title: "خالد فاعور | كاتب محتوى إعلاني | أعمال إنستغرام",
        description:
          "بورتفوليو كتابة المحتوى الإعلاني لخالد فاعور — سكربتات ريلز ومنشورات لـ 26 براند. مهندس معلوماتية وكاتب محتوى من حلب.",
        keywords: copyKeywords,
        canonicalPath: "/copywriting",
        ogType: "website" as const,
      }
    : {
        title: "Khaled Faour | Advertising Copywriter | Instagram Portfolio",
        description:
          "Advertising copywriting portfolio by Khaled Faour — reel scripts and posts for 26 brands. Informatics engineer & copywriter from Aleppo, Syria.",
        keywords: copyKeywords,
        canonicalPath: "/copywriting",
        ogType: "website" as const,
      };
}