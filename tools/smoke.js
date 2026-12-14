/* Prueba de humo de flujos interactivos del prototipo (usa puppeteer si existe) */
"use strict";

const path = require("path");
const fs = require("fs");

const ROOT = path.resolve(__dirname, "..");
const url = "file:///" + path.join(ROOT, "app.html").replace(/\\/g, "/");

async function main() {
  let puppeteer;
  try {
    puppeteer = require("puppeteer");
  } catch (e) {
    try {
      puppeteer = require("C:/Users/omar.luna/AppData/Local/Temp/opencode/pptr/node_modules/puppeteer-core");
    } catch (e2) {
      console.log("SKIP: puppeteer no instalado");
      return;
    }
  }

  const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const browser = await puppeteer.launch({
    headless: "new",
    executablePath: fs.existsSync(EDGE) ? EDGE : undefined,
    args: ["--allow-file-access-from-files", "--disable-gpu"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 420, height: 880 });

  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });

  const results = [];
  const check = (name, ok, extra) => results.push({ name, ok, extra: extra || "" });

  /* 1. Login (Keycloak: usuario y contraseña) → dashboard */
  await page.goto(url + "#/account/login", { waitUntil: "networkidle0" });
  check("login pide usuario y contraseña", (await page.$$(".auth-login .input-pb")).length === 2);
  check("login no muestra botón de Google", (await page.$(".btn-google")) === null);
  check("login indica Keycloak", await page.$(".kc-badge") !== null);

  await page.click("[data-login]");
  await new Promise((r) => setTimeout(r, 500));
  check("entra al dashboard", (await page.evaluate(() => location.hash)) === "#/home/index");
  check("dashboard tiene accesos rápidos", (await page.$$(".act")).length >= 8);
  check("dashboard tiene encuesta", await page.$(".survey-banner") !== null);
  check("dashboard tiene noticias", (await page.$$(".news-card")).length >= 3);
  check("dashboard tiene KPIs", (await page.$$(".kpi")).length === 4);
  check("sidebar muestra contactos de perfil", (await page.$$(".sb-contact-list div")).length === 2);

  /* 2. Wizard avanza */
  await page.goto(url + "#/anexos/anexo1", { waitUntil: "networkidle0" });
  const before = await page.evaluate(() => location.hash);
  await page.click("[data-wizard-next]");
  await new Promise((r) => setTimeout(r, 450));
  const after = await page.evaluate(() => location.hash);
  check("wizard avanza de paso", before !== after, before + " → " + after);

  /* 3. Firma cambia estado (dibujando con el mouse) */
  await page.goto(url + "#/firma/firma-captura", { waitUntil: "networkidle0" });
  const pad = await page.$("[data-signpad]");
  const box = await pad.boundingBox();
  await page.mouse.move(box.x + 40, box.y + 90);
  await page.mouse.down();
  await page.mouse.move(box.x + 90, box.y + 60, { steps: 8 });
  await page.mouse.move(box.x + 140, box.y + 110, { steps: 8 });
  await page.mouse.up();
  await new Promise((r) => setTimeout(r, 200));
  await page.click("[data-sign-doc][data-need-ink]");
  await new Promise((r) => setTimeout(r, 450));
  const signed = await page.$(".signed-state");
  check("firma manuscrita marca documento como firmado", signed !== null);

  /* 3b. Firma digital (sin dibujo) */
  await page.goto(url + "#/firma/firma-digital", { waitUntil: "networkidle0" });
  await page.click("[data-sign-doc]");
  await new Promise((r) => setTimeout(r, 450));
  check("firma digital marca documento como firmado", (await page.$(".signed-state")) !== null);

  /* 4. Encuestas: selección de opción */
  await page.goto(url + "#/encuestas/encuesta-bienestar", { waitUntil: "networkidle0" });
  await page.click(".sv-emoji-opt");
  await new Promise((r) => setTimeout(r, 200));
  check("encuesta marca opción", await page.$(".sv-emoji-opt.selected") !== null);

  /* 5. Todas las pantallas renderizan sin error */
  const data = await page.evaluate(() => window.PROTO);
  let blank = [];
  for (const m of data.modules) {
    for (const s of m.screens) {
      await page.goto(url + "#/" + m.id + "/" + s.key, { waitUntil: "domcontentloaded" });
      const len = await page.evaluate(() => {
        const app = document.querySelector("#app");
        return app ? app.innerHTML.trim().length : 0;
      });
      if (len < 200) blank.push(m.id + "/" + s.key);
    }
  }
  check("todas las pantallas renderizan contenido", blank.length === 0, blank.join(", "));

  await browser.close();

  console.log("\n=== RESULTADOS ===");
  let fails = 0;
  for (const r of results) {
    console.log((r.ok ? "OK   " : "FALLA") + " · " + r.name + (r.extra ? "  [" + r.extra + "]" : ""));
    if (!r.ok) fails++;
  }
  if (errors.length) {
    console.log("\nErrores de consola:");
    [...new Set(errors)].slice(0, 10).forEach((e) => console.log("  " + e));
  }
  console.log("\n" + (fails === 0 ? "TODO OK" : fails + " fallas"));
  process.exit(fails ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
