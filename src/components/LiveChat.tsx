"use client"
import { useEffect } from "react";

declare global {
  interface Window {
    smartsupp?: any;
  }
}

const SmartsuppChat: React.FC = () => {
  useEffect(() => {
    if (typeof window !== "undefined" && !window.smartsupp) {
      (function (d: Document) {
        const _smartsupp: any = (window.smartsupp = window.smartsupp || {});
        _smartsupp.key = "0d56271f47cd94bac48321560ba2feea025dddde";
        const o = function () {
          (_smartsupp._ = _smartsupp._ || []).push(arguments);
        };
        _smartsupp._ = _smartsupp._ || [];

        const s = d.getElementsByTagName("script")[0];
        const c = d.createElement("script");
        c.type = "text/javascript";
        c.charset = "utf-8";
        c.async = true;
        c.src = "https://www.smartsuppchat.com/loader.js?";
        s.parentNode?.insertBefore(c, s);
      })(document);
    }
  }, []);

  return (
    <noscript>
      Powered by{" "}
      <a href="https://www.smartsupp.com" target="_blank">
        Smartsupp
      </a>
    </noscript>
  );
};

export default SmartsuppChat;
