"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const languages = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Spanish", flag: "🇪🇸" },
  { code: "fr", label: "French", flag: "🇫🇷" },
  { code: "hi", label: "Hindi", flag: "🇮🇳" },
  { code: "pt", label: "Portuguese", flag: "🇵🇹" },
  { code: "zh", label: "Chinese", flag: "🇨🇳" },
  { code: "ar", label: "Arabic", flag: "🇸🇦" },
  { code: "de", label: "German", flag: "🇩🇪" },
  { code: "ru", label: "Russian", flag: "🇷🇺" },
  { code: "ja", label: "Japanese", flag: "🇯🇵" },
  { code: "it", label: "Italian", flag: "🇮🇹" },
  { code: "nl", label: "Dutch", flag: "🇳🇱" },
];

export default function LanguageMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("en");

  const switchLanguage = (code: string) => {
    setActive(code);
    setOpen(false);

    if (code === "en") {
      window?.resetTranslation?.("en");
    } else {
      window?.translate?.(code);
    }
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 dark:bg-gray-800 px-2 py-1 rounded-lg shadow hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      >
        <span className="">
          {languages.find((l) => l.code === active)?.flag}
        </span>
        <span className="font-medium">
          {languages.find((l) => l.code === active)?.label}
        </span>
        <ChevronDown size={18} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute mt-2 right-0 w-44 bg-white dark:bg-gray-900 shadow-lg rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => switchLanguage(lang.code)}
              className={`flex items-center gap-3 px-4 py-2 w-full text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition ${
                active === lang.code
                  ? "bg-gray-100 dark:bg-gray-700"
                  : ""
              }`}
            >
              <span className="">{lang.flag}</span>
              <span className="text-sm">{lang.label}</span>
            </button>
          ))}

          {/* Reset */}
          <button
            onClick={() => switchLanguage("en")}
            className="flex items-center text-sm gap-3 px-4 py-2 w-full text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-900/40 transition"
          >
            🔄 Reset Translation
          </button>
        </div>
      )}
    </div>
  );
}
