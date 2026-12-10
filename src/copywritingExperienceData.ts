/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ExperienceType } from "./types";

type CopyExperienceEntry = ExperienceType & {
  icon: "briefcase" | "star" | "layers";
};

/** Advertising copywriting roles (shown on /copywriting). */
export const copywritingExperienceData: CopyExperienceEntry[] = [
  {
    id: "horizon-top",
    company: "Horizon Top",
    role: {
      en: "Advertising Copywriter",
      ar: "كاتب محتوى إعلاني",
      de: "Werbetexter",
      nl: "Advertentietekstschrijver",
    },
    location: {
      en: "UAE — Remote",
      ar: "الإمارات — عن بُعد",
      de: "VAE — Remote",
      nl: "VAE — remote",
    },
    period: {
      en: "Oct 2026 — Present",
      ar: "أكتوبر 2026 — حتى الآن",
      de: "Okt. 2026 — heute",
      nl: "Okt 2026 — heden",
    },
    points: {
      en: [
        "Write bilingual (AR/EN) campaign scripts and social ad copy for Gulf-market brands.",
        "Shape brand voice, hooks, and CTAs for short-form video and landing pages.",
        "Collaborate with design and media teams on fast-turn creative sprints.",
      ],
      ar: [
        "كتابة سكربتات حملات ومحتوى إعلاني ثنائي اللغة (عربي/إنجليزي) لعلامات سوق الخليج.",
        "صياغة نبرة العلامة والافتتاحيات ونداءات الإجراء للفيديو القصير وصفحات الهبوط.",
        "التعاون مع فرق التصميم والإعلام في دورات إبداعية سريعة.",
      ],
      de: [
        "Zweisprachige Kampagnentexte für GCC-Marken.",
        "Brand Voice, Hooks und CTAs für Short-form.",
        "Zusammenarbeit mit Design und Media.",
      ],
      nl: [
        "Tweetalige campagneteksten voor GCC-merken.",
        "Brand voice, hooks en CTAs voor short-form.",
        "Samenwerking met design en media.",
      ],
    },
    skills: ["Copywriting", "AR/EN", "Social scripts", "Brand voice", "Gulf market"],
    icon: "briefcase",
  },
  {
    id: "zero-media",
    company: "Zero Media",
    role: {
      en: "Advertising Copywriter",
      ar: "كاتب محتوى إعلاني",
      de: "Werbetexter",
      nl: "Advertentietekstschrijver",
    },
    location: {
      en: "Aleppo, Syria — Hybrid",
      ar: "حلب، سوريا — مختلط",
      de: "Aleppo, Syrien — Hybrid",
      nl: "Aleppo, Syrië — hybride",
    },
    period: {
      en: "Aug 2026 – Present",
      ar: "أغسطس 2026 — حتى الآن",
      de: "Aug. 2026 — heute",
      nl: "Aug 2026 — heden",
    },
    points: {
      en: [
        "Produce campaign copy and scripts for agency clients across sectors.",
        "Adapt messaging for Instagram reels, carousels, and paid social formats.",
        "Align copy with visual direction from Zero Media creative leads.",
      ],
      ar: [
        "إعداد نصوص الحملات والسكربتات لعملاء الوكالة في قطاعات متعددة.",
        "تكييف الرسائل لريلز إنستغرام والمنشورات والإعلانات المدفوعة.",
        "مواءمة النص مع التوجيه البصري لفرق Zero Media الإبداعية.",
      ],
      de: [
        "Kampagnentexte für Agenturkunden.",
        "Anpassung für Reels und Paid Social.",
        "Abstimmung mit Creative Direction.",
      ],
      nl: [
        "Campagneteksten voor agency-klanten.",
        "Aanpassing voor reels en paid social.",
        "Afstemming met creative direction.",
      ],
    },
    skills: ["Copywriting", "Instagram", "Scripts", "Agency workflow", "Arabic RTL"],
    icon: "layers",
  },
  {
    id: "riwaa",
    company: "RIWAA",
    role: {
      en: "Advertising Copywriter",
      ar: "كاتب محتوى إعلاني",
      de: "Werbetexter",
      nl: "Advertentietekstschrijver",
    },
    location: {
      en: "Syria — On-site / Remote",
      ar: "سوريا — حضوري / عن بُعد",
      de: "Syrien — vor Ort / Remote",
      nl: "Syrië — on-site / remote",
    },
    period: {
      en: "Jun 2026 — Sep 2026",
      ar: "يونيو 2026 — سبتمبر 2026",
      de: "Juni 2026 — Sep. 2026",
      nl: "Jun 2026 — sep 2026",
    },
    points: {
      en: [
        "Delivered branded post copy and reel scripts for RIWAA campaigns.",
        "Maintained consistent tone across product and lifestyle messaging.",
      ],
      ar: [
        "تسليم نصوص منشورات وسكربتات ريلز لحملات RIWAA.",
        "الحفاظ على نبرة موحدة عبر رسائل المنتج ونمط الحياة.",
      ],
      de: ["Markentexte und Reel-Skripte für RIWAA.", "Einheitliche Tonalität."],
      nl: ["Merkb teksten en reel-scripts voor RIWAA.", "Consistente toon."],
    },
    skills: ["Copywriting", "Brand tone", "Instagram"],
    icon: "star",
  },
  {
    id: "zero-to-hero",
    company: "Zero to Hero",
    role: {
      en: "Advertising Copywriter",
      ar: "كاتب محتوى إعلاني",
      de: "Werbetexter",
      nl: "Advertentietekstschrijver",
    },
    location: {
      en: "Remote",
      ar: "عن بُعد",
      de: "Remote",
      nl: "Remote",
    },
    period: {
      en: "Dec 2025 — Jun 2026",
      ar: "ديسمبر 2025 — يونيو 2026",
      de: "Dez. 2025 — Juni 2026",
      nl: "Dec 2025 — jun 2026",
    },
    points: {
      en: [
        "Wrote training-adjacent ad copy and social scripts for education-focused brands.",
        "Structured hooks and episode-style scripts for serialized content.",
      ],
      ar: [
        "كتابة محتوى إعلاني وسكربتات اجتماعية لعلامات مرتبطة بالتعليم والتدريب.",
        "هيكلة افتتاحيات وسكربتات على شكل حلقات للمحتوى المتسلسل.",
      ],
      de: ["Werbetexte für Bildungsmarken.", "Episoden-Skripte."],
      nl: ["Advertentietekst voor educatiemerken.", "Episodische scripts."],
    },
    skills: ["Copywriting", "Scripts", "Serialized content"],
    icon: "star",
  },
  {
    id: "freelance-copy",
    company: "Independent",
    role: {
      en: "Freelance Advertising Copywriter",
      ar: "كاتب محتوى إعلاني مستقل",
      de: "Freiberuflicher Werbetexter",
      nl: "Freelance advertentietekstschrijver",
    },
    location: {
      en: "Syria & Remote",
      ar: "سوريا وعن بُعد",
      de: "Syrien & Remote",
      nl: "Syrië & remote",
    },
    period: {
      en: "Aug 2025 — Present",
      ar: "أغسطس 2025 — حتى الآن",
      de: "Aug. 2025 — heute",
      nl: "Aug 2025 — heden",
    },
    points: {
      en: [
        "Scripts and captions for 26+ brands — automotive, real estate, F&B, tech retail, and more.",
        "Instagram-first copy: reels, carousels, and story arcs for local and Gulf clients.",
      ],
      ar: [
        "سكربتات وتعليقات لأكثر من 26 علامة — سيارات، عقار، مطاعم، تجزئة تقنية، وغيرها.",
        "محتوى إنستغرام أولاً: ريلز ومنشورات وسلاسل حلقات لعملاء محليين وخليجيين.",
      ],
      de: [
        "Texte für 26+ Marken.",
        "Instagram-Reels und Serienformate.",
      ],
      nl: [
        "Teksten voor 26+ merken.",
        "Instagram-reels en reeksen.",
      ],
    },
    skills: ["Copywriting", "Instagram", "Multi-sector", "AR/EN"],
    icon: "briefcase",
  },
];