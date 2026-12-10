/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Globe, Check, ChevronDown, Menu, X } from "lucide-react";
import { LanguageCode } from "../../types";
import { getCopywritingPageCopy } from "../../lib/copywritingCopy";

const languages: { code: LanguageCode; name: string; flag: string; label: string }[] = [
  { code: "en", name: "English", flag: "🇬🇧", label: "EN" },
  { code: "ar", name: "العربية", flag: "🇸🇾", label: "AR" },
  { code: "de", name: "Deutsch", flag: "🇩🇪", label: "DE" },
  { code: "nl", name: "Nederlands", flag: "🇳🇱", label: "NL" },
];

type Props = {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
};

export default function CopywritingHeader({ language, setLanguage }: Props) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = getCopywritingPageCopy(language);
  const currentLang = languages.find((l) => l.code === language) || languages[0];
  const dir = language === "ar" ? "rtl" : "ltr";
  const selectLeftClass = language === "ar" ? "left-0" : "right-0";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#2a2420]/10 bg-[#f5f0e6]/90 backdrop-blur-xl">
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between"
        dir={dir}
      >
        <Link
          to="/copywriting"
          className="font-display text-xl sm:text-2xl font-bold text-[#1c1917] hover:text-[#c45c26] transition-colors"
        >
          {language === "ar" ? "خالد فاعور" : "Khaled Faour"}
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="text-sm font-semibold text-[#44403c] hover:text-[#c45c26] transition-colors"
          >
            {t.programmingPortfolio}
          </Link>
          <LanguageDropdown
            language={language}
            setLanguage={setLanguage}
            dropdownOpen={dropdownOpen}
            setDropdownOpen={setDropdownOpen}
            currentLang={currentLang}
            selectLeftClass={selectLeftClass}
            compact={false}
          />
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="p-2.5 rounded-xl border border-[#2a2420]/15 bg-[#fffdf8] flex gap-1.5 items-center"
            aria-expanded={dropdownOpen}
          >
            <Globe className="h-4 w-4 text-[#c45c26]" />
            <span className="text-xs font-mono font-bold">{currentLang.label}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl border border-[#2a2420]/15 bg-[#fffdf8]"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {dropdownOpen && (
          <div className="md:hidden relative z-40 px-4 pb-3">
            <LanguageDropdown
              language={language}
              setLanguage={setLanguage}
              dropdownOpen={dropdownOpen}
              setDropdownOpen={setDropdownOpen}
              currentLang={currentLang}
              selectLeftClass="right-4"
              compact
            />
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[#2a2420]/10 bg-[#fffdf8]"
          >
            <motion.div className="px-4 py-6 flex flex-col gap-3">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold py-3 px-4 rounded-xl hover:bg-[#f5f0e6] text-[#1c1917]"
              >
                {t.programmingPortfolio}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function LanguageDropdown({
  language,
  setLanguage,
  dropdownOpen,
  setDropdownOpen,
  currentLang,
  selectLeftClass,
  compact,
}: {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  dropdownOpen: boolean;
  setDropdownOpen: (v: boolean) => void;
  currentLang: (typeof languages)[0];
  selectLeftClass: string;
  compact: boolean;
}) {
  if (compact) {
    return (
      <div className={`absolute ${selectLeftClass} w-48 rounded-2xl border border-[#2a2420]/12 bg-[#fffdf8] shadow-lg p-1.5`}>
        {languages.map((lang) => (
          <button
            key={lang.code}
            type="button"
            onClick={() => {
              setLanguage(lang.code);
              setDropdownOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs ${
              language === lang.code ? "bg-[#f5e6d8] text-[#a84d1f] font-bold" : "hover:bg-[#f5f0e6]"
            }`}
          >
            <span>
              {lang.flag} {lang.name}
            </span>
            {language === lang.code && <Check className="h-3.5 w-3.5" />}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2a2420]/15 bg-[#fffdf8] text-sm font-semibold text-[#1c1917]"
        aria-expanded={dropdownOpen}
      >
        <Globe className="h-4 w-4 text-[#c45c26]" />
        <span>{currentLang.name}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {dropdownOpen && (
          <>
            <motion.div
              role="presentation"
              className="fixed inset-0 z-30"
              onClick={() => setDropdownOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className={`absolute ${selectLeftClass} mt-2 w-52 rounded-2xl border border-[#2a2420]/12 bg-[#fffdf8] shadow-lg p-1.5 z-40`}
            >
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    setLanguage(lang.code);
                    setDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs ${
                    language === lang.code ? "bg-[#f5e6d8] text-[#a84d1f] font-bold" : "hover:bg-[#f5f0e6]"
                  }`}
                >
                  <span>
                    {lang.flag} {lang.name}
                  </span>
                  {language === lang.code && <Check className="h-3.5 w-3.5" />}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}