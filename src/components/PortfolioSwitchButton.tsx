/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LanguageCode } from "../types";
import { translations } from "../translations";

export type PortfolioSwitchTarget = "copywriting" | "developer";

type Props = {
  target: PortfolioSwitchTarget;
  language: LanguageCode;
  isDark: boolean;
  className?: string;
};

export default function PortfolioSwitchButton({
  target,
  language,
  isDark,
  className = "",
}: Props) {
  const t = translations[language];
  const isRtl = language === "ar";
  const to = target === "copywriting" ? "/copywriting" : "/";
  const label =
    target === "copywriting" ? t.navCopywriting : t.navDeveloperPortfolio;
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <motion.div whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}>
      <Link
        to={to}
        className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl text-xs sm:text-sm font-bold font-mono transition-all duration-300 bg-gradient-to-r from-cyber-neon to-emerald-500 text-slate-900 shadow-[0_10px_25px_-5px_rgba(0,255,204,0.3)] hover:shadow-[0_12px_30px_rgba(0,255,204,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyber-neon focus-visible:ring-offset-2 ${
          isDark ? "focus-visible:ring-offset-[#050505]" : "focus-visible:ring-offset-[#F4F8FA]"
        } ${isRtl ? "flex-row-reverse" : ""} ${className}`}
      >
        <span className="whitespace-nowrap">{label}</span>
        <Arrow className="h-3.5 w-3.5 shrink-0 stroke-[2.5]" aria-hidden />
      </Link>
    </motion.div>
  );
}