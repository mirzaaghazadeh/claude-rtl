// Claude Persian RTL
// Flips a .standard-markdown block to RTL when the majority of its letters
// are Persian/Arabic-script characters.

const MARKER = "data-persian-rtl";

// Persian text lives in the Arabic Unicode blocks (Persian is written in an
// extended Arabic script). We count these against Latin letters to decide.
const RTL_LETTER =
  /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/g;
const LATIN_LETTER = /[A-Za-z]/g;

function isPersianDominant(text) {
  const rtl = (text.match(RTL_LETTER) || []).length;
  const latin = (text.match(LATIN_LETTER) || []).length;
  const total = rtl + latin;
  // ">50%" — strictly more than half of the letters are Persian/Arabic.
  return total > 0 && rtl / total > 0.5;
}

function apply(el) {
  const rtl = isPersianDominant(el.textContent || "");
  if (rtl) {
    if (el.getAttribute(MARKER) === "1") return;
    el.setAttribute(MARKER, "1");
    el.style.direction = "rtl";
    el.style.textAlign = "right";
  } else if (el.getAttribute(MARKER) === "1") {
    // Was RTL before (e.g. mid-stream), but no longer majority Persian — reset.
    el.removeAttribute(MARKER);
    el.style.direction = "";
    el.style.textAlign = "";
  }
}

function processAll() {
  document.querySelectorAll(".standard-markdown").forEach(apply);
}

// Claude streams responses token-by-token and swaps DOM nodes, so re-scan on
// mutations, coalesced to once per frame.
let scheduled = false;
const observer = new MutationObserver(() => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    processAll();
  });
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
  characterData: true,
});

processAll();
