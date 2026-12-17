"use client";
import { useEffect } from "react";
import { mountMascot } from "./sovrano-mascot";

// Change the selectors to match the section ids on the site.
const SECTIONS = [
  { selector: "#favorites", pose: "cheesesteak" },
  { selector: "#latin", pose: "latin" },
  { selector: "#catering", pose: "excited" },
  { selector: "#location", pose: "wave" },
];

export default function SovranoMascot({ lang = "en" }) {
  useEffect(() => mountMascot({
    lang,
    sections: SECTIONS,
    // the site uses /en and /es addresses
    onLang: (code) => {
      if (code !== lang) window.location.pathname = window.location.pathname.replace(/^\/(en|es)/, `/${code}`);
    },
  }), [lang]);
  return null;
}
