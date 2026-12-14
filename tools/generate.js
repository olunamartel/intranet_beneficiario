/* Genera el bundle de datos del prototipo (js/data.js) y la documentación de menús */
"use strict";

const fs = require("fs");
const path = require("path");
const { SPEC, MAIN_NAV, USER_MENU, PROFILE_COLUMN } = require("./spec.js");

const ROOT = path.resolve(__dirname, "..");
const JS = path.join(ROOT, "js");

const data = `/* Generado por tools/generate.js · no editar a mano */
window.PROTO = ${JSON.stringify({ modules: SPEC, nav: MAIN_NAV, userMenu: USER_MENU, profileColumn: PROFILE_COLUMN }, null, 2)};
`;

fs.mkdirSync(JS, { recursive: true });
fs.writeFileSync(path.join(JS, "data.js"), data, "utf8");

const total = SPEC.reduce((a, m) => a + m.screens.length, 0);

console.log("data.js OK · pantallas:", total, "· módulos:", SPEC.length);

/* documentación de menús derivada del mismo spec */
require("./menus.js");