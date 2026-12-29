// Kasutus:  node ehita.mjs <kood>
// Tulemus: valmis/index.html – AINULT see läheb GitHubi. Hoia .staticrypt.json alles (sool).
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const kood = process.argv[2];
if (!kood || /["%\r\n]/.test(kood)) { console.error('Kasutus: node ehita.mjs <kood>   (koodis ei tohi olla " ega %)'); process.exit(1); }
if (/apiUrl:\s*""/.test(readFileSync("index.html", "utf8"))) console.warn("HOIATUS: apiUrl on tühi, vastused ei salvestu.");
const q = s => process.platform === "win32" ? `"${s}"` : `'${s.replace(/'/g, `'\\''`)}'`;
const lipud = ["index.html", "-p", kood, "--short", "--remember", "365", "-c", ".staticrypt.json", "-d", "valmis",
  "--template-title", "Vennaseine", "--template-instructions", "Sisesta kood.", "--template-placeholder", "Kood",
  "--template-button", "Ava leht", "--template-remember", "Jäta mind meelde", "--template-error", "Vale kood, proovi uuesti.",
  "--template-toggle-show", "Näita koodi", "--template-toggle-hide", "Peida kood",
  "--template-color-primary", "#a8823a", "--template-color-secondary", "#0d1422"];
const r = spawnSync("npx --yes staticrypt@3 " + lipud.map(q).join(" "), { stdio: "inherit", shell: true });
if (r.status) process.exit(r.status);
const f = "valmis/index.html", v = readFileSync(f, "utf8");
if (!v.includes('name="robots"')) writeFileSync(f, v.replace(/<head>/i, '<head>\n<meta name="robots" content="noindex">'));
console.log("Valmis: valmis/index.html");
