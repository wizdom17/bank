"use client"
import { useEffect } from "react";

declare global {
  interface Window {
    smartsupp?: any;
    _smartsupp?: {
      key: string;
    };
  }
}

const SMARTSUPP_KEY = "eb0f2bdf4827656655ad5df9e57bb96ce0b9280e";

export const SmartsuppChat = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    window._smartsupp =
      window._smartsupp && typeof window._smartsupp.key === "string"
        ? window._smartsupp
        : { key: SMARTSUPP_KEY };

    if (!window.smartsupp) {
      const s = document.getElementsByTagName("script")[0];
      const c = document.createElement("script");
      c.type = "text/javascript";
      c.charset = "utf-8";
      c.async = true;
      c.src = "https://www.smartsuppchat.com/loader.js?";
      s.parentNode?.insertBefore(c, s);
    }
  }, []);

  return (
    <noscript>
      Powered by{" "}
      <a
        href="https://www.smartsupp.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Smartsupp
      </a>
    </noscript>
  );
};

export default SmartsuppChat;
