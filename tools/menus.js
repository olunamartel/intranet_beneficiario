/* Genera prototipo/docs/menus.md: solo las opciones de los menús, desde el spec */
"use strict";

const fs = require("fs");
const path = require("path");
const { SPEC, MAIN_NAV, USER_MENU, PROFILE_COLUMN } = require("./spec.js");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "docs", "menus.md");

const esc = (s) => String(s == null ? "" : s).replace(/\|/g, "\\|");
const route = (href, modId) => {
  const raw = String(href);
  if (/^(https?:|mailto:|#)/.test(raw)) return raw;
  const clean = raw.replace(/^(\.\.?\/)+/, "").replace(/\.html$/, "");
  return clean.includes("/") || !modId ? "#/" + clean : `#/${modId}/${clean}`;
};
const mod = (id) => SPEC.find((m) => m.id === id);
const screen = (id, key) => mod(id).screens.find((s) => s.key === key);
const entryOf = (m) => {
  const key = m.entry && m.screens.some((s) => s.key === m.entry) ? m.entry : m.screens[0].key;
  return { key, route: `#/${m.id}/${key}` };
};

const navModules = SPEC.filter((m) => m.nav !== false)
  .sort((a, b) => (a.navOrder || 99) - (b.navOrder || 99));

const badgeOf = (m) => {
  if (m.badge) return `**${m.badge}**`;
  const d = screen("home", "index");
  const a = d.actions.find((x) => route(x.href) === entryOf(m).route || x.href.startsWith(m.id + "/"));
  return a && a.badge ? `**${a.badge}**` : "—";
};

const L = [];
const w = (s) => L.push(s);

w("# Menús de la Intranet del Beneficiario");
w("");
w("> Generado desde `prototipo/tools/spec.js` · no editar a mano (`node prototipo/tools/generate.js`).");
w("> Rutas del prototipo: `app.html#/módulo/pantalla`.");
w("");

/* ---------------- 1. Menú lateral ---------------- */
w("## 1. Menú lateral (sidebar)");
w("");
w("| # | Opción | Pantalla de entrada | Ruta | Badge |");
w("|---|--------|---------------------|------|-------|");
navModules.forEach((m, i) => {
  const e = entryOf(m);
  const label = m.screens.find((s) => s.key === e.key).title;
  w(`| ${i + 1} | **${esc(m.name)}** | ${esc(label)} | \`${e.route}\` | ${badgeOf(m)} |`);
});
w("");

/* ---------------- 2. Barra inferior ---------------- */
w("## 2. Barra inferior (móvil)");
w("");
w("| # | Opción | Ruta | Tipo |");
w("|---|--------|------|------|");
MAIN_NAV.forEach((n, i) => {
  w(`| ${i + 1} | **${esc(n.label)}** | \`#/${n.route}\` | ${n.fab ? "Botón central (FAB)" : "Ítem"} |`);
});
w("");

/* ---------------- 3. Barra superior ---------------- */
w("## 3. Barra superior (topbar)");
w("");
w("| Elemento | Acción |");
w("|----------|--------|");
w("| ☰ Menú (móvil) | Abre / cierra el menú lateral |");
w("| Logo PRONABEC · Beneficiario (móvil) | Ir a `#/home/index` |");
w("| Buscador «Buscar trámites, documentos…» | Busca (prototipo: solo interfaz) |");
w("| 📱 Modo teléfono | Muestra el prototipo dentro de un marco de celular |");
w("| 🔔 Campana | Badge **3** → `#/notificaciones/inbox` |");
w("| Foto del usuario | Abre el menú de usuario (sección 4) |");
w("");

/* ---------------- 4. Menú de usuario ---------------- */
w("## 4. Menú de usuario (foto)");
w("");
w("| Opción | Ruta |");
w("|--------|------|");
USER_MENU.forEach((u) => w(`| ${u.danger ? `**${esc(u.label)}**` : esc(u.label)} | \`#/${u.route}\` |`));
w("");

/* ---------------- 5. Columna de perfil (sistema real) ---------------- */
const acc = screen("perfil-usuario", "accesos-directos");
w("## 5. Columna de perfil");
w("");
w("Réplica de `_layout_home_perfil_menu.cshtml`: columna izquierda del sistema real y pie del menú lateral del prototipo.");
w("");
w("| Elemento | Acción | Condición |");
w("|----------|--------|-----------|");
w("| **Foto + nombre del beneficiario** | Datos de la sesión | Siempre |");
w("| **Mi perfil** | `#/perfil-usuario/mi-perfil` | Siempre |");
w("| **Encuesta** (botón) | Encuestas de satisfacción del beneficiario | Condicional: solo con encuesta activa |");
w("| **Encuesta de satisfacción** (botón) | `#/encuestas/encuesta-bienestar` | Condicional: solo con encuesta activa |");
w("");
w("### Accesos directos");
w("");
w("| # | Opción | Ruta | Condición |");
w("|---|--------|------|-----------|");
acc.items.forEach((it, i) => {
  const cond = it.badge ? `**${esc(it.badge.text)}**` : "Siempre";
  w(`| ${i + 1} | **${esc(it.title)}** | \`${route(it.href, "perfil-usuario")}\` | ${cond} |`);
});
w("");
w("### Contactos y redes");
w("");
w("| Contacto | Valor |");
w("|----------|-------|");
PROFILE_COLUMN.contacts.forEach((c) => w(`| **${esc(c.label)}** | ${esc(c.value)} |`));
w("");
w("| Red social | Enlace |");
w("|------------|--------|");
PROFILE_COLUMN.social.forEach((s) => w(`| **${esc(s.label)}** | ${esc(s.href)} |`));
w("");

/* ---------------- 6. Accesos rápidos del dashboard ---------------- */
const dash = screen("home", "index");
w("## 6. Accesos rápidos del dashboard");
w("");
w("| # | Acceso | Ruta | Badge |");
w("|---|--------|------|-------|");
dash.actions.forEach((a, i) => {
  w(`| ${i + 1} | **${esc(a.label)}** | \`${route(a.href)}\` | ${a.badge ? `**${a.badge}**` : "—"} |`);
});
w("");

/* ---------------- 7. Panel de control ---------------- */
const cp = screen("home", "control-panel");
w("## 7. Panel de control");
w("");
w("| Grupo | Opciones |");
w("|-------|----------|");
cp.groups.forEach((g) => {
  w(`| **${esc(g.label)}** | ${g.items.map((i) => `${esc(i.label)} → \`${route(i.href)}\``).join(" · ")} |`);
});
w("");

/* ---------------- 8. Menús índice (Documentos y Trámite) ---------------- */
w("## 8. Menús índice (contenido de Documentos y Trámite)");
w("");
SPEC.forEach((m) => m.screens.forEach((s) => {
  if (!(s.groups && s.groups.length) || s.kind === "dashboard-panel") return;
  w(`### ${esc(m.name)} — \`#/${m.id}/${s.key}\``);
  w("");
  s.groups.forEach((g) => {
    w(`**${esc(g.label)}**`);
    w("");
    g.items.forEach((it) => w(`- ${esc(it.title || it.label)}${it.badge ? ` — *${esc(it.badge.text)}*` : ""} → \`${route(it.href, m.id)}\``));
    w("");
  });
}));

const tram = screen("otros", "lista");
w(`### Trámite — \`#/otros/lista\``);
w("");
tram.items.forEach((it) => w(`- ${esc(it.title)}${it.badge ? ` — *${esc(it.badge.text)}*` : ""} → \`${route(it.href, "otros")}\``));
w("");

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, L.join("\n"), "utf8");

console.log("menus.md OK ·", L.length, "líneas ·", Math.round(fs.statSync(OUT).size / 1024), "KB");
