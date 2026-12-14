/* ============================================================
   Prototipo · shell, router y estado en memoria
   ============================================================ */
(function () {
  "use strict";

  const PB = window.PB;
  const esc = PB.esc;
  const DATA = window.PROTO;
  const MODULES = DATA.modules;

  const state = {
    logged: false,
    user: { name: "Kevin Quispe", initials: "KQ", photo: "https://i.pravatar.cc/160?img=13" },
    signed: {},          // docTitle -> fecha
    survey: {},          // pregunta -> respuesta
    wizard: {},          // ruta -> paso actual
    wizardData: {},      // ruta -> datos capturados
    wizardDone: {},      // ruta -> true
    device: false,
    menuOpen: false,
    bellOpen: false,
  };

  /* Flujos: al continuar, a qué pantalla se navega */
  const FLOWS = {
    "anexos/anexo1": "anexos/anexo1-firma",
    "anexos/anexo2": "anexos/anexo2-firma",
    "anexos/anexo3": "anexos/anexo3-firma",
    "otros/apertura-cuenta": "otros/apertura-cuenta-firma",
    "internacional/solicitud-subvencion-tesis": "internacional/sol-sub-tesis",
  };

  PB.state = state;

  /* ---------------- utilidades ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function toast(msg, kind) {
    const el = document.createElement("div");
    el.className = "toast-pb " + (kind || "success");
    el.innerHTML = `<i class="bi ${kind === "error" ? "bi-exclamation-circle-fill" : "bi-check-circle-fill"}"></i><span>${esc(msg)}</span>`;
    $("#toasts").appendChild(el);
    setTimeout(() => {
      el.classList.add("out");
      setTimeout(() => el.remove(), 300);
    }, 2200);
  }

  function resolve() {
    const raw = location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    let mod = MODULES.find((m) => m.id === parts[0]);
    let key = parts[1];
    if (!mod) { mod = MODULES.find((m) => m.id === "home"); key = "index"; }
    let screen = mod.screens.find((s) => s.key === key);
    if (!screen) screen = mod.screens[0];
    return { mod, screen };
  }

  function routeOf(mod, key) { return `#/${mod}/${key}`; }

  /* pantalla de entrada de un módulo (definida en el spec) */
  function entryOf(m) {
    const key = m.entry && m.screens.some((s) => s.key === m.entry) ? m.entry : m.screens[0].key;
    return `#/${m.id}/${key}`;
  }

  function todayStr() {
    return "14/12/2026";
  }

  /* ---------------- shell ---------------- */
  const NAV_MODULES = MODULES.filter((m) => m.nav !== false)
    .sort((a, b) => (a.navOrder || 99) - (b.navOrder || 99));

  function topbar(mod, screen) {
    return `<header class="topbar">
      <button class="tb-btn tb-menu" type="button" data-menu aria-label="Menú"><i class="bi bi-list"></i></button>
      <a class="tb-brand" href="#/home/index">
        <span class="tb-logo"><i class="bi bi-mortarboard-fill"></i></span>
        <span class="tb-brand-text">PRONABEC<small>Beneficiario</small></span>
      </a>
      <div class="tb-search"><i class="bi bi-search"></i><input type="search" placeholder="Buscar trámites, documentos…"></div>
      <div class="tb-right">
        <button class="tb-btn tb-device" type="button" data-device title="Ver en formato celular"><i class="bi bi-phone"></i></button>
        <button class="tb-btn" type="button" data-bell aria-label="Notificaciones">
          <i class="bi bi-bell"></i><span class="tb-dot">3</span>
        </button>
        <button class="tb-user" type="button" data-usermenu aria-label="Cuenta">
          ${PB.avatar(36, state.user.photo, state.user.initials)}
        </button>
      </div>
      <div class="user-pop" id="userPop">
        <div class="up-head">
          ${PB.avatar(44, state.user.photo, state.user.initials)}
          <div><strong>${esc(state.user.name)}</strong><span>kquispe@pronabec.gob.pe</span></div>
        </div>
        ${DATA.userMenu.map((u) => `<a href="#/${u.route}"${u.danger ? ' class="danger"' : ""}><i class="bi ${u.icon}"></i> ${esc(u.label)}</a>`).join("")}
      </div>
    </header>`;
  }

  /* Contactos y redes al pie del menú (columna de perfil real) */
  function contactsHtml() {
    const pc = DATA.profileColumn || { contacts: [], social: [] };
    return `<div class="sb-contact">
      <div class="sb-contact-list">
        ${pc.contacts.map((c) => `<div><i class="bi ${c.icon}"></i><span>${esc(c.label)}: <strong>${esc(c.value)}</strong></span></div>`).join("")}
      </div>
      <div class="sb-social">
        ${pc.social.map((s) => `<a href="${s.href}" target="_blank" rel="noopener" title="${esc(s.label)}" aria-label="${esc(s.label)}"><i class="bi ${s.icon}"></i></a>`).join("")}
      </div>
    </div>`;
  }

  function sidebar(mod, screen) {
    const group = (screen && screen.navGroup) || mod.navGroup || mod.id;
    return `<aside class="sidebar" id="sidebar">
      <div class="sb-head">
        <span class="tb-logo"><i class="bi bi-mortarboard-fill"></i></span>
        <div><strong>PRONABEC</strong><small>Beneficiario</small></div>
        <button class="sb-close" type="button" data-menu aria-label="Cerrar"><i class="bi bi-x-lg"></i></button>
      </div>
      <nav class="sb-nav">
        ${NAV_MODULES.map((m) => {
          const active = m.id === group;
          return `<a href="${entryOf(m)}" class="${active ? "active" : ""}">
            <i class="bi ${m.icon}"></i><span>${esc(m.name)}</span>
            ${m.badge ? `<em class="sb-badge">${esc(m.badge)}</em>` : ""}
          </a>`;
        }).join("")}
      </nav>
      ${contactsHtml()}
      <div class="sb-user">
        ${PB.avatar(40, state.user.photo, state.user.initials)}
        <div><strong>${esc(state.user.name.split(" ").slice(0, 2).join(" "))}</strong><span>Becario activo</span></div>
        <a href="#/account/login" title="Cerrar sesión"><i class="bi bi-box-arrow-right"></i></a>
      </div>
    </aside>
    <div class="sb-scrim" data-menu></div>`;
  }

  function bottomNav(mod) {
    const items = DATA.nav;
    return `<nav class="bottomnav">${items.map((it) => {
      const active = it.module === mod.id ? " active" : "";
      if (it.fab) {
        return `<a class="bn-fab${active}" href="#/${it.route}"><span class="fab"><i class="bi ${it.icon}"></i></span><span>${esc(it.label)}</span></a>`;
      }
      return `<a class="${active.trim()}" href="#/${it.route}"><i class="bi ${esc(it.icon)}"></i><span>${esc(it.label)}</span></a>`;
    }).join("")}</nav>`;
  }

  function crumbs(mod, screen) {
    return `<div class="crumbs"><a href="#/home/index">Inicio</a><i class="bi bi-chevron-right"></i><span>${esc(mod.name)}</span></div>`;
  }

  /* ---------------- render ---------------- */
  let lastRoute = "";

  function render() {
    const { mod, screen } = resolve();
    PB.setModule(mod.id);

    const route = `${mod.id}/${screen.key}`;
    const backwards = lastRoute && route !== lastRoute && history.state && history.state.back;
    lastRoute = route;

    document.title = `${screen.title} · Intranet Beneficiario`;

    const bare = !!screen.bare;

    document.body.classList.toggle("is-bare", bare);
    document.body.classList.toggle("is-device", state.device);
    document.body.classList.toggle("menu-open", state.menuOpen);

    const app = $("#app");

    if (bare) {
      app.innerHTML = `<div class="auth-screen">
        <div class="auth-brand">
          <span class="ab-logo"><i class="bi bi-mortarboard-fill"></i></span>
          <span class="ab-text">Intranet<small>del Beneficiario</small></span>
        </div>
        <div class="auth-body">${PB.render(screen)}</div>
        <div class="auth-footer">PRONABEC · Prototipo navegable</div>
      </div>`;
    } else {
      screen.__key = `${mod.id}/${screen.key}`;
      app.innerHTML = `<div class="shell">
        ${topbar(mod, screen)}
        ${sidebar(mod, screen)}
        <main class="main">
          <div class="main-inner ${backwards ? "from-left" : "from-right"}">
            ${screen.kind === "dashboard" ? "" : crumbs(mod, screen)}
            ${screen.kind === "dashboard" ? "" : `<div class="page-head">
              <div class="eyebrow">${esc(mod.name)}</div>
              <h1>${esc(screen.title)}</h1>
              ${screen.sub ? `<p>${esc(screen.sub)}</p>` : ""}
            </div>`}
            ${PB.render(screen)}
          </div>
        </main>
        ${bottomNav(mod)}
      </div>`;
    }

    bindScreen();
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    $(".main") && ($(".main").scrollTop = 0);
  }

  /* ---------------- interacciones de pantalla ---------------- */
  function bindScreen() {
    // firma con el dedo
    $$("[data-signpad]").forEach(initSignPad);
  }

  function initSignPad(pad) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    let drawing = false, hasInk = false;
    const placeholder = pad.querySelector(".sign-placeholder");

    function size() {
      const r = pad.getBoundingClientRect();
      if (!r.width) return;
      canvas.width = r.width * 2;
      canvas.height = r.height * 2;
      canvas.style.width = r.width + "px";
      canvas.style.height = r.height + "px";
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(2, 2);
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#004a92";
    }

    pad.style.position = "relative";
    canvas.style.position = "absolute";
    canvas.style.inset = "0";
    canvas.style.cursor = "crosshair";
    canvas.style.touchAction = "none";
    pad.appendChild(canvas);
    size();
    window.addEventListener("resize", size);

    const pos = (ev) => {
      const r = canvas.getBoundingClientRect();
      const p = ev.touches ? ev.touches[0] : ev;
      return { x: p.clientX - r.left, y: p.clientY - r.top };
    };

    const start = (ev) => {
      ev.preventDefault();
      drawing = true;
      hasInk = true;
      if (placeholder) placeholder.style.display = "none";
      const p = pos(ev);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    };
    const move = (ev) => {
      if (!drawing) return;
      ev.preventDefault();
      const p = pos(ev);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    };
    const end = () => { drawing = false; };

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", move);
    window.addEventListener("mouseup", end);
    canvas.addEventListener("touchstart", start, { passive: false });
    canvas.addEventListener("touchmove", move, { passive: false });
    canvas.addEventListener("touchend", end);

    pad._clear = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (placeholder) placeholder.style.display = "";
      hasInk = false;
    };
    pad._hasInk = () => hasInk;
  }

  /* ---------------- delegación global ---------------- */
  document.addEventListener("click", (ev) => {
    const t = ev.target;

    // toast genérico
    const toastBtn = t.closest("[data-toast]");
    if (toastBtn) {
      toast(toastBtn.getAttribute("data-toast"));
      const after = toastBtn.getAttribute("data-after");
      if (after) {
        const { mod } = resolve();
        const target = after.startsWith("#/") || after.includes("/") ? after.replace(/^#\/?/, "") : mod.id + "/" + after.replace(/\.html$/, "");
        setTimeout(() => { location.hash = "#/" + target.replace(/\.html$/, ""); }, 350);
      }
    }

    // menú lateral
    if (t.closest("[data-menu]")) {
      state.menuOpen = !state.menuOpen;
      document.body.classList.toggle("menu-open", state.menuOpen);
      return;
    }

    // enlaces externos (nueva pestaña) dentro del prototipo
    const extLink = t.closest('a[href^="http"]');
    if (extLink) {
      extLink.setAttribute("target", "_blank");
      extLink.setAttribute("rel", "noopener");
    }

    // cerrar menú al navegar
    const navLink = t.closest(".sb-nav a, .bottomnav a, .user-pop a");
    if (navLink) {
      state.menuOpen = false;
      document.body.classList.remove("menu-open");
      state.bellOpen = false;
      const pop = $("#userPop");
      if (pop) pop.classList.remove("open");
    }

    // menú de usuario
    if (t.closest("[data-usermenu]")) {
      const pop = $("#userPop");
      if (pop) pop.classList.toggle("open");
      return;
    }
    if (!t.closest(".user-pop") && !t.closest("[data-usermenu]")) {
      const pop = $("#userPop");
      if (pop) pop.classList.remove("open");
    }

    // campana
    if (t.closest("[data-bell]")) {
      location.hash = "#/notificaciones/inbox";
      return;
    }

    // vista celular
    if (t.closest("[data-device]")) {
      state.device = !state.device;
      document.body.classList.toggle("is-device", state.device);
      toast(state.device ? "Vista celular activada" : "Vista normal");
      return;
    }

    // login con keycloak (usuario y contraseña)
    const loginBtn = t.closest("[data-login]");
    if (loginBtn) {
      state.logged = true;
      toast("Sesión iniciada como " + loginBtn.getAttribute("data-login"));
      location.hash = "#/home/index";
      return;
    }

    // atrás
    if (t.closest("[data-back]")) {
      history.back();
      return;
    }

    // wizard continuar
    const wizNext = t.closest("[data-wizard-next]");
    if (wizNext) {
      const { mod, screen } = resolve();
      const route = mod.id + "/" + screen.key;

      // guardar lo escrito
      state.wizardData[route] = captureForm();

      // 1) flujo hacia otra pantalla
      const flowNext = FLOWS[route];
      if (flowNext) {
        toast("Datos guardados · continuando");
        location.hash = "#/" + flowNext;
        return;
      }

      // 2) avanzar de paso dentro de la misma pantalla
      const cur = state.wizard[route] || screen.step || 1;
      const total = screen.total || 1;
      if (cur < total) {
        state.wizard[route] = cur + 1;
        render();
        return;
      }

      // 3) finalizar
      state.wizardDone[route] = true;
      toast("Solicitud enviada correctamente");
      render();
      return;
    }

    // confirmar en wizard final
    if (t.closest("[data-wizard-confirm]")) {
      const { mod, screen } = resolve();
      const route = mod.id + "/" + screen.key;
      state.wizardDone[route] = true;
      toast("Solicitud enviada correctamente");
      render();
      return;
    }

    // reiniciar wizard
    if (t.closest("[data-wizard-reset]")) {
      const { mod, screen } = resolve();
      const route = mod.id + "/" + screen.key;
      delete state.wizardDone[route];
      delete state.wizard[route];
      render();
      return;
    }

    // firmar
    const signBtn = t.closest("[data-sign-doc]");
    if (signBtn) {
      const pad = $("[data-signpad]");
      if (signBtn.hasAttribute("data-need-ink") && pad && pad._hasInk && !pad._hasInk()) {
        toast("Primero dibuja tu firma", "error");
        return;
      }
      const doc = signBtn.getAttribute("data-sign-doc");
      state.signed[doc] = "Firmado el " + todayStr();
      toast("Documento firmado correctamente");
      render();
      return;
    }

    // limpiar firma
    if (t.closest("[data-clear-sign]")) {
      const pad = $("[data-signpad]");
      if (pad && pad._clear) pad._clear();
      return;
    }

    // encuesta: opción única / escala
    const svOpt = t.closest("[data-survey-opt]");
    if (svOpt) {
      const { screen } = resolve();
      $$(".sv-opt, .sv-scale-opt, .sv-emoji-opt, .sv-star").forEach((b) => b.classList.remove("selected"));
      svOpt.classList.add("selected");
      state.survey[screen.key] = svOpt.getAttribute("data-survey-opt");
      const next = $("[data-survey-next]");
      if (next) next.classList.add("ready");
      if (screen.type === "stars") {
        const all = $$(".sv-star");
        const idx = all.indexOf(svOpt);
        all.forEach((s, i) => s.classList.toggle("on", i <= idx));
      }
      return;
    }

    // encuesta: múltiple
    const svMulti = t.closest("[data-survey-multi]");
    if (svMulti) {
      svMulti.classList.toggle("selected");
      return;
    }

    // chips
    const chip = t.closest(".chip");
    if (chip) {
      const group = chip.parentElement;
      $$(".chip", group).forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      return;
    }

    // tabs
    const tab = t.closest(".tabs-pb a");
    if (tab) {
      $$(".tabs-pb a", tab.parentElement).forEach((a) => a.classList.remove("active"));
      tab.classList.add("active");
    }
  });

  function findNextWizard(mod) {
    const { screen } = resolve();
    if (screen.kind !== "wizard") return null;
    const sameFlow = mod.screens.filter((s) => s.kind === "wizard" && s.total === screen.total);
    const i = sameFlow.indexOf(screen);
    return i > -1 && i < sameFlow.length - 1 ? sameFlow[i + 1] : null;
  }

  /* captura los valores escritos en la pantalla */
  function captureForm() {
    const out = [];
    $$(".field").forEach((f) => {
      const label = $(".form-label-pb", f);
      const ctrl = $(".input-pb", f);
      if (!label || !ctrl) return;
      const name = label.textContent.replace(/\s*\*\s*$/, "").trim();
      let val = ctrl.value;
      if (ctrl.tagName === "SELECT") val = ctrl.options[ctrl.selectedIndex] ? ctrl.options[ctrl.selectedIndex].text : "";
      if (ctrl.type === "textarea") val = ctrl.value;
      if (!val) return;
      out.push({ label: name, value: val });
    });
    return out;
  }

  /* ---------------- navegación ---------------- */
  window.addEventListener("hashchange", () => {
    history.replaceState({ back: false }, "");
    render();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      state.menuOpen = false;
      document.body.classList.remove("menu-open");
    }
  });

  // arranque
  if (!location.hash) {
    location.replace("#/account/login");
  }
  render();
})();
