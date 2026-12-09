import fs from "node:fs";
import path from "node:path";

const i18nPath = path.resolve(process.cwd(), "lib/i18n.ts");
const src = fs.readFileSync(i18nPath, "utf8");

function extractBlock(langKey) {
  const regex = new RegExp(`${langKey}:\\s*\\{([\\s\\S]*?)\\n  \\}`, "m");
  const match = src.match(regex);
  if (!match) {
    console.error(`Could not find ${langKey} dictionary block in lib/i18n.ts`);
    process.exit(1);
  }
  const keys = [];
  const keyRegex = /^\s*([a-zA-Z0-9_]+)\s*:/gm;
  let m;
  while ((m = keyRegex.exec(match[1])) !== null) {
    keys.push(m[1]);
  }
  return new Set(keys);
}

const enKeys = extractBlock("en");
const hiKeys = extractBlock("hi");

const missingInHi = [...enKeys].filter((k) => !hiKeys.has(k));
const missingInEn = [...hiKeys].filter((k) => !enKeys.has(k));

if (missingInHi.length > 0 || missingInEn.length > 0) {
  if (missingInHi.length > 0) {
    console.error("Missing keys in Hindi (hi):", missingInHi.join(", "));
  }
  if (missingInEn.length > 0) {
    console.error("Missing keys in English (en):", missingInEn.join(", "));
  }
  process.exit(1);
}

console.log(`i18n:check passed — ${enKeys.size} keys matched across en & hi.`);
