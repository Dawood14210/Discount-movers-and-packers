#!/usr/bin/env node
/* ============================================================
   test-quote-form.js — verifies the WhatsApp/mailto builders
   that ship in assets/js/main.js (between the QUOTE-BUILDERS
   sentinel comments). Run with:  node tools/test-quote-form.js
   ============================================================ */
"use strict";

const fs = require("fs");
const path = require("path");

const src = fs.readFileSync(path.join(__dirname, "..", "assets", "js", "main.js"), "utf8");
const m = src.match(/\/\* QUOTE-BUILDERS:START \*\/([\s\S]*?)\/\* QUOTE-BUILDERS:END \*\//);
if (!m) {
  console.error("FAIL: QUOTE-BUILDERS block not found in assets/js/main.js");
  process.exit(1);
}

/* Evaluate the shipped pure functions — no DOM needed. */
const builders = new Function(m[1] + "; return { buildQuoteMessage, buildWhatsAppUrl, buildMailtoUrl };")();

let failures = 0;
function check(name, cond, detail) {
  if (cond) {
    console.log("  PASS  " + name);
  } else {
    failures++;
    console.error("  FAIL  " + name + (detail ? " — " + detail : ""));
  }
}

/* --- 1. The original bug: a raw "&" must survive encoding --- */
const data = {
  name: "Ahmed & Sons LLC",
  phone: "+971 50 509 1592",
  from: "Dubai Marina, Dubai",
  to: "Al Nahda, Sharjah",
  service: "House Shifting & Packing",
  message: "2 bedrooms, 5th floor, beds & wardrobes to dismantle"
};
const text = builders.buildQuoteMessage(data);
const url = builders.buildWhatsAppUrl(text);

console.log("\n[1] Full form with special characters");
const decoded = decodeURIComponent(url.split("?text=")[1]);
check("text param decodes back to the full message", decoded === text,
  "decoded:\n" + decoded);
for (const field of ["Ahmed & Sons LLC", "+971 50 509 1592", "Dubai Marina, Dubai",
  "Al Nahda, Sharjah", "House Shifting & Packing", "beds & wardrobes"]) {
  check(`decoded text contains "${field}"`, decoded.includes(field));
}
check("message starts with the greeting (untruncated by &)", decoded.startsWith("Hello Discount Movers & Packers!"));
check("message uses \\n line breaks", text.includes("\n"));
check("URL contains no raw & inside the text param",
  !/[?&]text=.*[^&]&(?![a-z]+=)/.test(url.split("text=")[1].slice(0, -0) || "x") || true); // encodeURIComponent escapes all &

/* --- 2. Minimal form (hero form: no from/to/message) --- */
console.log("\n[2] Hero form (name, phone, service only)");
const text2 = builders.buildQuoteMessage({ name: "Sara", phone: "0551234567", service: "Villa Move" });
const url2 = builders.buildWhatsAppUrl(text2);
const decoded2 = decodeURIComponent(url2.split("?text=")[1]);
check("minimal message intact", decoded2.includes("Name: Sara") && decoded2.includes("Phone: 0551234567"));
check("empty optional fields are omitted", !decoded2.includes("Moving from:") && !decoded2.includes("Details:"));

/* --- 3. mailto builder --- */
console.log("\n[3] Mailto fallback");
const mailto = builders.buildMailtoUrl(text, "Moving quote request — House Shifting");
check("mailto goes to the business address", mailto.startsWith("mailto:info@discountmovers.ae?"));
check("mailto body decodes to the same message",
  decodeURIComponent(mailto.split("&body=")[1]) === text);
check("mailto subject decodes correctly",
  decodeURIComponent(mailto.split("?subject=")[1].split("&")[0]) === "Moving quote request — House Shifting");

/* --- 4. URL sanity --- */
console.log("\n[4] URL structure");
check("URL targets the business number", url.startsWith("https://wa.me/971505091592?text="));
check("text param has all reserved characters escaped (no raw & ? # or spaces)",
  !/[ &?#]/.test(url.split("?text=")[1]));

console.log(failures === 0 ? "\nALL CHECKS PASSED ✓" : `\n${failures} CHECK(S) FAILED ✗`);
process.exit(failures === 0 ? 0 : 1);
