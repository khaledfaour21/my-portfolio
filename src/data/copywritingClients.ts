/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/** Copywriting client portfolio — order is display order (26 clients, 90 work links). */
export type CopywritingLinkNote = "multi-episode-series";

export type CopywritingClient = {
  id: string;
  nameEn: string;
  nameAr?: string;
  /** Featured pair shown under «أعمال مختارة» */
  featured?: boolean;
  instagramProfile?: string;
  links: string[];
  /** Optional note keyed by link index (0-based) */
  linkNotes?: Partial<Record<number, CopywritingLinkNote>>;
};

export const copywritingClients: CopywritingClient[] = [
  {
    id: "syria-cars",
    nameEn: "Syria Cars",
    nameAr: "سيريا كارز",
    featured: true,
    links: [
      "https://www.instagram.com/reel/DgA-2_cOPuR/",
      "https://www.instagram.com/reel/Dfud88OOzlR/",
    ],
  },
  {
    id: "shahba-laser",
    nameEn: "Shahba Laser Center",
    nameAr: "مركز الشهباء ليزر",
    featured: true,
    links: [
      "https://www.instagram.com/p/DgaElzFq0X4/?img_index=1",
      "https://www.instagram.com/reel/DgM-GlnlU30/",
      "https://www.instagram.com/reel/DfR9esoDwwX/",
      "https://www.instagram.com/reel/DfAGA-HIQgH/",
      "https://www.instagram.com/reel/DecDwYxjF0m/",
    ],
  },
  {
    id: "515-estate",
    nameEn: "515 Estate",
    instagramProfile: "https://www.instagram.com/515estate/",
    links: [
      "https://www.instagram.com/p/DcJdiXsCxPS/",
      "https://www.instagram.com/p/Db6fIDpiTYD/",
      "https://www.instagram.com/p/Db3702oiIHn/",
      "https://www.instagram.com/p/DbtIsUfiGA2/",
      "https://www.instagram.com/p/DboGUVgiVKz/",
    ],
  },
  {
    id: "wambo-matech",
    nameEn: "Wambo Matech",
    links: [
      "https://www.instagram.com/reel/DgxBW6non6L/",
      "https://www.instagram.com/reel/DgnDYVHMwuo/",
      "https://www.instagram.com/reel/DgkXBkNRUND/",
      "https://www.instagram.com/reel/DeB3zUtFeZz/",
    ],
  },
  {
    id: "rukaz-construction",
    nameEn: "Rukaz Construction",
    links: [
      "https://www.instagram.com/reel/DgASCiAo6FD/",
      "https://www.instagram.com/reel/DgaDJ5fofoK/",
      "https://www.instagram.com/reel/DfuQpF6RGY5/",
    ],
  },
  {
    id: "ayla-travel",
    nameEn: "Ayla Travel",
    links: [
      "https://www.instagram.com/p/DdjBDaPMmPG/",
      "https://www.instagram.com/p/DdjAQXUsrCN/",
      "https://www.instagram.com/p/DdRWoYQMowM/",
      "https://www.instagram.com/p/DdEtwdZM2GN/",
      "https://www.instagram.com/p/DdBwIblMrJR/",
    ],
  },
  {
    id: "zero-media",
    nameEn: "Zero Media",
    links: [
      "https://www.instagram.com/reel/De_02OtsFvM/",
      "https://www.instagram.com/reel/DeuM4mGjfeh/",
      "https://www.instagram.com/reel/De2ppEVMVg_/",
      "https://www.instagram.com/reel/DfzkdiBjz1s/",
    ],
  },
  {
    id: "i-center",
    nameEn: "I Center",
    links: [
      "https://www.instagram.com/reel/DT2xjKoDMRo/",
      "https://www.instagram.com/reel/DT5dyPkjEeg/",
      "https://www.instagram.com/reel/DUtMYlsjJZE/",
      "https://www.instagram.com/reel/DU0xXBADGOU/",
      "https://www.instagram.com/reel/DV_t8TfDOEv/",
      "https://www.instagram.com/reel/DWEZisRDKPb/",
      "https://www.instagram.com/reel/DWHmrXbjIVc/",
      "https://www.instagram.com/reel/DWRoK5zjMH5/",
      "https://www.instagram.com/reel/DW84gozDKy7/",
      "https://www.instagram.com/reel/DXFE8GUjD0T/",
      "https://www.instagram.com/reel/DXHqkbPjLCx/",
      "https://www.instagram.com/reel/DX14n2TMiP-/",
      "https://www.instagram.com/reel/DX9nJ6zM03R/",
      "https://www.instagram.com/reel/DYKdMNGsVe8/",
    ],
  },
  {
    id: "wardeh-cabels",
    nameEn: "Wardeh Cabels",
    nameAr: "وردة للكابلات",
    links: [
      "https://www.instagram.com/reel/DgFgMpdK-b1/",
      "https://www.instagram.com/reel/Df7CL6GRYYn/",
    ],
  },
  {
    id: "dalo-restaurant",
    nameEn: "Dalo Restaurant",
    links: [
      "https://www.instagram.com/reel/DfPf3g3jqlF/",
      "https://www.instagram.com/reel/DeozIXBDrIl/",
    ],
  },
  {
    id: "riwaa",
    nameEn: "RIWAA",
    links: [
      "https://www.instagram.com/p/DYsKoOfOW0R/",
      "https://www.instagram.com/p/DZQMYfOuXTz/",
      "https://www.instagram.com/p/Da-VZUfCD87/?img_index=1",
    ],
  },
  {
    id: "hyper-cool",
    nameEn: "Hyper Cool",
    links: [
      "https://www.instagram.com/reel/DguqumOoX5U/",
      "https://www.instagram.com/reel/DfcTwfqgL7U/",
    ],
  },
  {
    id: "asas-estate",
    nameEn: "Asas Estate",
    links: [
      "https://www.instagram.com/p/Da8fKCGKaNl/",
      "https://www.instagram.com/p/Da3In1CKcSy/",
      "https://www.instagram.com/p/DaYH3QQqK5P/",
      "https://www.instagram.com/p/DaIpNMCKlFB/",
      "https://www.instagram.com/p/DaS3Uw8CcpA/",
      "https://www.instagram.com/p/DZ2sSO7ip0e/",
      "https://www.instagram.com/p/DZ-aE2Rq9bw/",
      "https://www.instagram.com/p/DaNzL40qZ93/",
    ],
  },
  {
    id: "atoz",
    nameEn: "AtoZ",
    links: [
      "https://www.instagram.com/p/DgX0ogflULp/",
      "https://www.instagram.com/reel/Da3OSJtD4Pv/",
    ],
  },
  {
    id: "garden-play",
    nameEn: "Garden Play",
    links: [
      "https://www.instagram.com/reel/DfPe6KGk5D4/",
      "https://www.instagram.com/reel/DeuL7GKjpaZ/",
    ],
  },
  {
    id: "merdian-fridge",
    nameEn: "Merdian Fridge",
    nameAr: "الميريديان",
    links: [
      "https://www.instagram.com/reel/DgxMw6rNWdW/",
      "https://www.instagram.com/reel/DfKNXfXNHFc/",
      "https://www.instagram.com/reel/De9SgIQtWCd/",
    ],
  },
  {
    id: "daleel-prime",
    nameEn: "Daleel Prime",
    links: [
      "https://www.instagram.com/reel/Dai08swsF5q/",
      "https://www.instagram.com/reel/Da1CN9NDMii/",
    ],
  },
  {
    id: "amo-hameed",
    nameEn: "Amo Hameed",
    links: [
      "https://www.instagram.com/reel/DgqKgnPhVyr/",
      "https://www.instagram.com/reel/Dfmt3xnATQj/",
    ],
  },
  {
    id: "digital-plus",
    nameEn: "Digital Plus",
    links: [
      "https://www.instagram.com/reel/DO3uecNCFUR/",
      "https://www.instagram.com/reel/DO8ILOUDADw/",
      "https://www.instagram.com/reel/DPlj_DPDGWV/",
    ],
  },
  {
    id: "cst-trading",
    nameEn: "CST Trading",
    links: [
      "https://www.instagram.com/reel/DgP-S6ZIaaH/",
      "https://www.instagram.com/reel/DfpdRbEoxqX/",
      "https://www.instagram.com/reel/Dd02ecGIwGm/",
    ],
  },
  {
    id: "arika-home",
    nameEn: "Arika Home",
    links: ["https://www.instagram.com/p/Dc0--UHIEo3/"],
  },
  {
    id: "one-dolar-store",
    nameEn: "One Dolar Store",
    links: [
      "https://www.instagram.com/reel/DSVJziqDD5N/",
      "https://www.instagram.com/reel/DSsbA8NjZ6r/",
      "https://www.instagram.com/reel/DSxe87SDYKi/",
      "https://www.instagram.com/reel/DTDiDksDRef/",
      "https://www.instagram.com/reel/DTf5iJ2DYQn/",
    ],
  },
  {
    id: "aldawalebi",
    nameEn: "Aldawalebi",
    links: [
      "https://www.instagram.com/p/DZKMzq6o_ed/",
      "https://www.instagram.com/p/DZF3_DqoGvW/",
    ],
  },
  {
    id: "sheepan-group",
    nameEn: "Sheepan Group",
    links: [
      "https://www.instagram.com/reel/DgVEFmOiK7L/",
      "https://www.instagram.com/reel/DgFoH8JzvL4/",
    ],
  },
  {
    id: "vape-world",
    nameEn: "Vape World",
    links: [
      "https://www.instagram.com/reel/DgpsEvwIYe6/",
      "https://www.instagram.com/reel/DgFqawcNybi/",
      "https://www.instagram.com/reels/DfpL22LtDlU/",
    ],
    linkNotes: { 1: "multi-episode-series" },
  },
  {
    id: "baby-shiko",
    nameEn: "Baby Shiko",
    links: ["https://www.instagram.com/reel/Dfwt1aWTBoF/"],
  },
];

export function isInstagramReelUrl(url: string): boolean {
  return /instagram\.com\/reels?\//i.test(url);
}

export function isInstagramPostUrl(url: string): boolean {
  return /instagram\.com\/p\//i.test(url);
}