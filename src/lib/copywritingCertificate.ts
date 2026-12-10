/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * When a certificate file is added under `public/`, set this to its URL path
 * (e.g. `/work-assets/certificate-sanad.pdf`). Leave undefined for text-only display.
 */
export const COPYWRITING_CERTIFICATE_HREF: string | undefined = undefined;

export function hasCopywritingCertificateFile(): boolean {
  const href = COPYWRITING_CERTIFICATE_HREF?.trim();
  return Boolean(href && href.startsWith("/") && !href.includes(" "));
}