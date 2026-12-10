import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const file = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "src",
  "data",
  "copywritingClients.ts",
);
const src = readFileSync(file, "utf8");
const linkMatches = [...src.matchAll(/https:\/\/www\.instagram\.com\/[^\s"]+/g)].map((m) => m[0]);
const profileUrl = "https://www.instagram.com/515estate/";
const workLinks = linkMatches.filter((u) => u !== profileUrl);
const clients = (src.match(/id: "/g) || []).length;
const featuredOrder = ["syria-cars", "shahba-laser"];
const hasFeatured = featuredOrder.every((id) => src.includes(`id: "${id}"`));
const iStart = src.indexOf('id: "i-center"');
const iEnd = src.indexOf('id: "wardeh-cabels"', iStart);
const iCenterBlock = src.slice(iStart, iEnd);
const iCenterLinks = (iCenterBlock.match(/https:\/\/www\.instagram\.com\//g) || []).length;

const ok =
  clients === 26 &&
  workLinks.length === 90 &&
  linkMatches.includes(profileUrl) &&
  hasFeatured &&
  iCenterLinks === 14;

console.log({
  clients,
  workLinks: workLinks.length,
  profileInData: linkMatches.includes(profileUrl),
  iCenterReels: iCenterLinks,
  ok,
});

if (!ok) process.exit(1);