/* ============================================================
   Render del prototipo · componentes de pantalla
   ============================================================ */
(function () {
  "use strict";

  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const COLOR = {
    blue: ["var(--pb-blue-100)", "var(--pb-blue)"],
    cyan: ["var(--pb-cyan-100)", "#06718f"],
    orange: ["var(--pb-orange-100)", "#a55b0a"],
    green: ["var(--pb-green-100)", "var(--pb-green)"],
    red: ["var(--pb-red-100)", "var(--pb-red)"],
    gray: ["var(--pb-gray-100)", "var(--pb-gray-700)"],
    magenta: ["#fce4ef", "var(--pb-magenta)"],
  };

  let CURRENT_MOD = "";
  const setModule = (id) => { CURRENT_MOD = id; };

  /* Enlaces → rutas del router */
  function fix(href) {
    if (!href || href === "#" || /^(https?:|javascript:|mailto:|data:)/.test(href)) return href;
    if (href.startsWith("#/")) return href;
    const clean = href.replace(/^(\.\.?\/)+/, "").replace(/\.html$/, "");
    return clean.indexOf("/") > -1 ? "#/" + clean : "#/" + CURRENT_MOD + "/" + clean;
  }

  const S = () => window.PB.state;

  /* ---------------- piezas ---------------- */
  function icoBox(icon, color, cls) {
    const c = COLOR[color] || COLOR.blue;
    return `<span class="${cls || "li-ico"}" style="background:${c[0]};color:${c[1]}"><i class="bi ${icon}"></i></span>`;
  }

  function badge(b) {
    if (!b) return "";
    return `<span class="badge-pb badge-${b.color || "gray"}">${esc(b.text)}</span>`;
  }

  function avatar(size, photo, initials) {
    const px = size || 56;
    return `<span class="pb-avatar" style="width:${px}px;height:${px}px">
      <span class="pb-avatar-fallback">${esc(initials || "KQ")}</span>
      ${photo ? `<img src="${esc(photo)}" alt="" onerror="this.remove()">` : ""}
    </span>`;
  }

  function fieldHtml(fd) {
    const id = "f_" + Math.random().toString(36).slice(2, 8);
    const req = fd.required ? ' <span class="req">*</span>' : "";
    let control;
    if (fd.type === "select") {
      const opts = (fd.options || []).map((o) => `<option${o === fd.value ? " selected" : ""}>${esc(o)}</option>`).join("");
      control = `<select class="input-pb select-pb" id="${id}">${opts}</select>`;
    } else if (fd.type === "textarea") {
      control = `<textarea class="input-pb" id="${id}" rows="3" placeholder="${esc(fd.placeholder || "")}">${esc(fd.value || "")}</textarea>`;
    } else if (fd.type === "file") {
      control = `<label class="dropzone" style="display:block;padding:16px;cursor:pointer"><i class="bi bi-cloud-arrow-up"></i><strong>${esc(fd.value || "Adjuntar archivo")}</strong><small>PDF, JPG o PNG · máx. 10 MB</small></label>`;
    } else {
      control = `<input class="input-pb" id="${id}" type="${fd.type || "text"}" value="${esc(fd.value || "")}" placeholder="${esc(fd.placeholder || "")}" ${fd.readonly ? "readonly" : ""}>`;
    }
    return `<div class="field"><label class="form-label-pb" for="${id}">${esc(fd.label)}${req}</label>${control}${fd.hint ? `<div class="form-hint">${esc(fd.hint)}</div>` : ""}</div>`;
  }

  function actionsHtml(actions, extraClass) {
    if (!actions || !actions.length) return "";
    return `<div class="action-row ${extraClass || ""}">` + actions.map((a) => {
      const cls = a.style || "btn-pb btn-outline";
      const inner = `<i class="bi ${a.icon || "bi-arrow-right"}"></i><span>${esc(a.text)}</span>`;
      if (a.href) return `<a class="${cls}" href="${fix(a.href)}">${inner}</a>`;
      return `<button class="${cls}" type="button"${a.toast ? ` data-toast="${esc(a.toast)}"` : ""}>${inner}</button>`;
    }).join("") + `</div>`;
  }

  function alertsHtml(alerts) {
    if (!alerts || !alerts.length) return "";
    return alerts.map((a) => {
      const inner = `<i class="bi ${a.icon}"></i><div><strong>${esc(a.title)}</strong><p>${esc(a.text)}</p>${a.cta ? `<a class="alert-cta" href="${fix(a.href)}">${esc(a.cta)} <i class="bi bi-arrow-right"></i></a>` : ""}</div>`;
      return a.href && !a.cta
        ? `<a class="alert-pb alert-${a.type}" href="${fix(a.href)}" style="color:inherit">${inner}</a>`
        : `<div class="alert-pb alert-${a.type}">${inner}</div>`;
    }).join("");
  }

  function itemsHtml(items) {
    if (!items || !items.length) return "";
    return `<div class="list-pb">` + items.map((it) => {
      const inner = `${icoBox(it.icon, it.color)}<div class="li-body"><p class="li-title">${esc(it.title)}</p><p class="li-sub">${esc(it.sub)}</p></div>${it.badge ? badge(it.badge) : ""}${it.meta ? `<span class="li-meta">${esc(it.meta)}</span>` : ""}${it.href ? '<i class="bi bi-chevron-right li-chevron"></i>' : ""}`;
      return it.href ? `<a class="list-item" href="${fix(it.href)}">${inner}</a>` : `<div class="list-item">${inner}</div>`;
    }).join("") + `</div>`;
  }

  function kpisHtml(kpis) {
    if (!kpis) return "";
    return `<div class="kpi-grid">` + kpis.map((k) => {
      const c = COLOR[k.color] || COLOR.blue;
      return `<div class="kpi"><span class="kpi-ico" style="background:${c[0]};color:${c[1]}"><i class="bi ${k.icon}"></i></span><div class="kpi-label">${esc(k.label)}</div><div class="kpi-value">${esc(k.value)}</div><div class="kpi-meta">${esc(k.meta || "")}</div></div>`;
    }).join("") + `</div>`;
  }

  function actionsGrid(actions) {
    if (!actions) return "";
    return `<div class="act-grid">` + actions.map((q) => {
      const c = COLOR[q.color] || COLOR.blue;
      return `<a class="act" href="${fix(q.href)}">
        <span class="act-ico" style="background:${c[0]};color:${c[1]}"><i class="bi ${q.icon}"></i></span>
        <span class="act-label">${esc(q.label)}</span>
        ${q.badge ? `<span class="act-badge">${esc(q.badge)}</span>` : ""}
      </a>`;
    }).join("") + `</div>`;
  }

  function sectionsHtml(sections) {
    if (!sections) return "";
    return sections.map((s) => `<div class="section-title">${esc(s.title)}</div><div class="card-pb">${s.fields.map(fieldHtml).join("")}</div>`).join("");
  }

  function checklistHtml(list) {
    if (!list) return "";
    return `<div class="card-pb">` + list.map((c) =>
      `<div class="check-pb" style="margin-bottom:10px"><i class="bi bi-check-circle-fill text-green" style="font-size:1.05rem"></i><span>${esc(c)}</span></div>`).join("") + `</div>`;
  }

  function stepperHtml(step, total, labels) {
    let bars = "";
    for (let i = 1; i <= total; i++) bars += `<div class="step ${i < step ? "done" : i === step ? "current" : ""}"></div>`;
    return `<div class="stepper-label">Paso ${step} de ${total}${labels && labels[step - 1] ? " · " + esc(labels[step - 1]) : ""}</div><div class="stepper">${bars}</div>`;
  }

  function tableHtml(t) {
    const head = `<thead><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>`;
    const body = `<tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => {
      let cell = esc(c);
      if (/^(Pagado|Aprobado|Activo|Vigente|Completada)$/.test(c)) cell = `<span class="badge-pb badge-green">${esc(c)}</span>`;
      else if (/^(Por vencer|En revisión|Pendiente|Observado)$/.test(c)) cell = `<span class="badge-pb badge-orange">${esc(c)}</span>`;
      return `<td data-label="${esc(t.head[i])}">${cell}</td>`;
    }).join("")}</tr>`).join("")}</tbody>`;
    return `<div class="table-wrap"><table class="table-pb">${head}${body}</table></div>` +
      (t.summary ? `<div class="card-pb small-pb text-muted-pb" style="margin-top:12px">${esc(t.summary)}</div>` : "");
  }

  function calendarHtml(c) {
    const days = ["L", "M", "M", "J", "V", "S", "D"];
    const startOffset = 1;
    let cells = "";
    for (let i = 0; i < startOffset; i++) cells += `<div></div>`;
    for (let d = 1; d <= 31; d++) {
      const ev = c.events.find((e) => e.day === d);
      cells += `<div class="cal-day${ev ? " has-event" : ""}" ${ev ? `style="background:${COLOR[ev.color][0]};color:${COLOR[ev.color][1]}"` : ""}>${d}</div>`;
    }
    const evList = c.events.map((e) => `<div class="list-item"><span class="li-ico" style="background:${COLOR[e.color][0]};color:${COLOR[e.color][1]}"><i class="bi bi-calendar-event"></i></span><div class="li-body"><p class="li-title">${esc(e.title)}</p><p class="li-sub">${e.day} dic 2026</p></div><span class="badge-pb badge-${e.color}">${esc(e.tag)}</span></div>`).join("");
    return `<div class="card-pb"><div class="d-flex justify-content-between align-items-center mb-2"><strong class="fw-800">${esc(c.month)}</strong><span class="tiny text-muted-pb">Hoy: 14 dic</span></div>
    <div class="cal-grid">${days.map((d) => `<div class="tiny text-muted-pb fw-800" style="padding:4px 0">${d}</div>`).join("")}${cells}</div></div>
    <div class="section-title">Próximas fechas</div><div class="list-pb">${evList}</div>`;
  }

  /* ---------------- firma ---------------- */
  function signHtml(s) {
    const mode = s.mode || "draw";
    const done = S().signed[s.doc.title];
    let panel;

    if (done) {
      panel = `<div class="sign-pad">
        <div class="sign-canvas signed-state">
          <div class="signed-mark"><i class="bi bi-patch-check-fill"></i><span>Documento firmado</span><small>${esc(done)}</small></div>
        </div>
        <a class="btn-pb btn-block" href="#/firma/firma-documentos" style="margin-top:12px"><i class="bi bi-inbox"></i> Ir a la bandeja</a>
      </div>`;
    } else if (mode === "bio") {
      panel = `<div class="sign-pad">
        <div class="sign-canvas bio-pad"><i class="bi bi-fingerprint"></i><div class="fw-800 small-pb">Coloca tu dedo en el lector</div></div>
        <div class="alert-pb alert-info" style="margin-top:12px"><i class="bi bi-shield-check"></i><div><strong>Verificación biométrica</strong><p>Tu huella se valida con RENIEC</p></div></div>
        <button class="btn-pb btn-block" type="button" data-sign-doc="${esc(s.doc.title)}"><i class="bi bi-fingerprint"></i> Verificar huella y firmar</button>
      </div>`;
    } else if (mode === "digital") {
      panel = `<div class="sign-pad">
        <div class="sign-canvas"><div class="signed">Kevin Quispe</div></div>
        <div class="card-pb" style="margin-top:12px;box-shadow:none;background:var(--pb-gray-50)">
          <div class="data-row"><dt>Certificado</dt><dd>DNI 74581236</dd></div>
          <div class="data-row"><dt>Emisor</dt><dd>RENIEC</dd></div>
          <div class="data-row" style="border:0"><dt>Vigencia</dt><dd>31/12/2027</dd></div>
        </div>
        <button class="btn-pb btn-block" type="button" data-sign-doc="${esc(s.doc.title)}"><i class="bi bi-pen"></i> Firmar con certificado</button>
      </div>`;
    } else {
      panel = `<div class="sign-pad">
        <div class="sign-canvas" data-signpad><span class="sign-placeholder small-pb"><i class="bi bi-vector-pen"></i>Firma aquí con tu dedo</span></div>
        <div class="d-flex gap-2" style="margin-top:12px">
          <button class="btn-pb btn-outline flex-fill" type="button" data-clear-sign><i class="bi bi-eraser"></i> Limpiar</button>
          <button class="btn-pb flex-fill" type="button" data-sign-doc="${esc(s.doc.title)}" data-need-ink><i class="bi bi-check2"></i> Confirmar</button>
        </div>
      </div>`;
    }

    return `<div class="card-pb"><div class="d-flex align-items-center gap-3">
        ${icoBox("bi-file-earmark-pdf", "red")}
        <div style="min-width:0"><strong style="font-size:.92rem">${esc(s.doc.title)}</strong><div class="tiny text-muted-pb">${esc(s.doc.meta)}</div></div>
        <button class="btn-pb btn-sm btn-outline ms-auto" type="button" data-toast="Vista previa del documento"><i class="bi bi-eye"></i></button>
      </div></div>
      <div class="section-title">Antes de firmar</div>${checklistHtml(s.checklist)}
      <div class="section-title">${mode === "bio" ? "Firma biométrica" : mode === "digital" ? "Firma digital" : "Firma manuscrita"}</div>${panel}
      <p class="tiny text-muted-pb text-center" style="margin-top:14px">Al firmar aceptas que el documento tiene validez legal conforme a la Ley N.º 27269.</p>`;
  }

  function viewerHtml(s) {
    const paras = s.docParas.map((p) => `<p>${esc(p)}</p>`).join("");
    return `<div class="doc-page"><h5>${esc(s.docTitle)}</h5><div class="doc-sub">${esc(s.docSub)}</div>${paras}<div class="doc-signature">Documento generado electrónicamente · PRONABEC</div></div>` +
      (s.actions ? `<div class="sticky-actions">${actionsHtml(s.actions)}</div>` : "");
  }

  /* ---------------- nuevas pantallas ---------------- */

  function dashboard(s) {
    const g = s.greeting || {};
    const header = `<div class="hello">
      <div class="hello-photo">${avatar(64, g.photo, g.initials)}</div>
      <div class="hello-body">
        <div class="hello-hi">¡Hola, <strong>${esc((g.name || "Becario").split(" ")[0])}</strong>! 👋</div>
        <div class="hello-meta">${esc(g.meta || "")}</div>
        ${g.status ? `<span class="badge-pb badge-${g.statusColor || "green"}">${esc(g.status)}</span>` : ""}
      </div>
    </div>`;

    const survey = s.survey ? `<a class="survey-banner" href="${fix(s.survey.href)}">
      <div class="survey-ico"><i class="bi bi-clipboard-check"></i></div>
      <div class="survey-body">
        <span class="survey-eyebrow">Encuesta disponible</span>
        <strong>${esc(s.survey.title)}</strong>
        <p>${esc(s.survey.text)}</p>
        <span class="survey-meta"><i class="bi bi-clock"></i> ${esc(s.survey.meta)}</span>
      </div>
      <span class="survey-go"><i class="bi bi-arrow-right"></i></span>
    </a>` : "";

    const news = s.news ? `<div class="section-head"><h2>${esc(s.newsTitle || "Noticias")}</h2><a href="${fix("home/noticias.html")}">Ver todas</a></div>
      <div class="news-rail">${s.news.map((n) => `<a class="news-card" href="${fix(n.href)}">
        <span class="news-art art-${n.art || 1}"><i class="bi bi-newspaper"></i></span>
        <span class="news-body">
          <span class="badge-pb badge-${n.tagColor || "blue"}">${esc(n.tag)}</span>
          <strong>${esc(n.title)}</strong>
          <span class="news-date">${esc(n.date)}${/[a-zA-Z]/.test(n.date) ? " 2026" : " dic 2026"}</span>
        </span>
      </a>`).join("")}</div>` : "";

    return header +
      alertsHtml(s.alerts) +
      (s.actions ? `<div class="section-head"><h2>Accesos rápidos</h2></div>${actionsGrid(s.actions)}` : "") +
      (s.kpis ? `<div class="section-head"><h2>Tu resumen</h2></div>${kpisHtml(s.kpis)}` : "") +
      survey + news +
      (s.items ? `<div class="section-head"><h2>${esc(s.listTitle || "Detalle")}</h2></div>${itemsHtml(s.items)}` : "");
  }

  function survey(s) {
    const pct = Math.round((s.progress / s.total) * 100);
    let opts = "";

    if (s.type === "emoji") {
      opts = `<div class="sv-emoji">${s.options.map((o) => `<button class="sv-emoji-opt" type="button" data-survey-opt="${esc(o.label)}"><i class="bi ${o.icon}"></i><span>${esc(o.label)}</span></button>`).join("")}</div>`;
    } else if (s.type === "scale") {
      opts = `<div class="sv-scale">${s.options.map((o, i) => `<button class="sv-scale-opt" type="button" data-survey-opt="${esc(o.label)}"><strong>${esc(o.label)}</strong>${s.options.length === 5 ? `<small>${["Muy mal", "Mal", "Regular", "Bien", "Muy bien"][i] || ""}</small>` : ""}</button>`).join("")}</div>`;
    } else if (s.type === "stars") {
      opts = `<div class="sv-stars">${s.options.map((o) => `<button class="sv-star" type="button" data-survey-opt="${esc(o.label)}"><i class="bi bi-star-fill"></i></button>`).join("")}</div>`;
    } else if (s.type === "multiple") {
      opts = `<div class="sv-list">${s.options.map((o) => `<button class="sv-opt" type="button" data-survey-multi="${esc(o.label)}"><span class="sv-check"></span><span>${esc(o.label)}</span></button>`).join("")}</div>`;
    } else if (s.type === "text") {
      opts = `<textarea class="input-pb" rows="5" placeholder="${esc(s.placeholder || "")}" style="min-height:130px"></textarea>`;
    } else {
      opts = `<div class="sv-list">${s.options.map((o) => `<button class="sv-opt" type="button" data-survey-opt="${esc(o.label)}"><span>${esc(o.label)}</span><i class="bi bi-chevron-right"></i></button>`).join("")}</div>`;
    }

    return `<div class="sv-top">
        <div class="sv-progress"><span style="width:${pct}%"></span></div>
        <div class="sv-count">Pregunta ${s.progress} de ${s.total}</div>
      </div>
      <div class="sv-card">
        <h2 class="sv-question">${esc(s.question)}</h2>
        ${s.hint ? `<p class="sv-hint">${esc(s.hint)}</p>` : ""}
        ${opts}
      </div>
      <div class="sv-actions">
        <button class="btn-pb btn-ghost" type="button" data-back><i class="bi bi-arrow-left"></i> Atrás</button>
        <a class="btn-pb" href="${fix(s.next)}" data-survey-next>${esc(s.nextLabel || "Continuar")} <i class="bi bi-arrow-right"></i></a>
      </div>`;
  }

  function surveyList(s) {
    return `<div class="chips">${s.chips.map((c, i) => `<button class="chip${i === 0 ? " active" : ""}" type="button">${esc(c)}</button>`).join("")}</div>` +
      itemsHtml(s.items);
  }

  function success(s) {
    return `<div class="success-wrap ${s.confetti ? "with-confetti" : ""}">
      ${s.confetti ? '<div class="confetti" aria-hidden="true">' + Array.from({ length: 24 }, (_, i) => `<span style="--i:${i};--x:${(i * 37) % 100}%;--d:${(i % 5) * 0.25}s"></span>`).join("") + "</div>" : ""}
      <div class="success-ico"><i class="bi ${s.icon}"></i></div>
      <h1>${esc(s.title)}</h1>
      <p>${esc(s.text)}</p>
      <div class="success-actions">
        <a class="btn-pb btn-block" href="${fix(s.action.href)}">${esc(s.action.text)}</a>
        ${s.secondary ? `<a class="btn-pb btn-outline btn-block" href="${fix(s.secondary.href)}">${esc(s.secondary.text)}</a>` : ""}
      </div>
    </div>`;
  }

  /* ---------------- router de tipos ---------------- */
  function bodyFor(s) {
    switch (s.kind) {
      case "auth-login":
        return `<div class="auth-card auth-login">
          <div class="auth-logo"><i class="bi bi-mortarboard-fill"></i></div>
          <h1>Inicia sesión</h1>
          <p class="auth-sub">Ingresa con tu usuario y contraseña</p>
          <div class="kc-badge"><i class="bi bi-shield-lock-fill"></i><span>Acceso seguro con <strong>Keycloak</strong></span></div>
          <div class="field"><label class="form-label-pb">Usuario</label><input class="input-pb" type="text" placeholder="Tu DNI o correo" value="74581236" autocomplete="username"></div>
          <div class="field"><label class="form-label-pb">Contraseña</label><input class="input-pb" type="password" placeholder="••••••••" value="12345678" autocomplete="current-password"></div>
          <button class="btn-pb btn-block" type="button" data-login="74581236"><i class="bi bi-box-arrow-in-right"></i> Ingresar</button>
          <p class="auth-help"><a href="#/account/login-restore">¿Olvidaste tu contraseña?</a></p>
          <p class="auth-help">¿Problemas para ingresar? <a href="#">Mesa de ayuda</a></p>
        </div>`;

      case "auth-form":
        return `<div class="auth-card">
          <div class="auth-logo"><i class="bi bi-key"></i></div>
          <h1>${esc(s.title)}</h1>
          <p class="auth-sub">${esc(s.sub)}</p>
          ${s.fields.map(fieldHtml).join("")}
          <button class="btn-pb btn-block" type="button" data-toast="Te enviamos un correo con las instrucciones"><i class="bi bi-send"></i> ${esc(s.submit || "Enviar")}</button>
          ${s.note ? `<p class="auth-help">${esc(s.note)}</p>` : ""}
          <p class="auth-help"><a href="#/account/login">← Volver al inicio de sesión</a></p>
        </div>`;

      case "info":
        return `<div class="auth-card text-center">
          <div class="auth-logo"><i class="bi ${s.icon}${s.spin ? " spin" : ""}"></i></div>
          <h1>${esc(s.title)}</h1>
          <p class="auth-sub">${esc(s.text)}</p>
          <a class="btn-pb btn-block" href="${fix(s.action.href)}">${esc(s.action.text)}</a>
        </div>`;

      case "error":
        return `<div class="auth-card text-center">
          <div class="auth-logo" style="background:var(--pb-red-100);color:var(--pb-red)"><i class="bi ${s.icon}"></i></div>
          <h1>${esc(s.title)}</h1>
          <p class="auth-sub">${esc(s.sub)}</p>
          <p class="small-pb text-muted-pb">${esc(s.text)}</p>
          <a class="btn-pb btn-block" href="${fix(s.action.href)}">${esc(s.action.text)}</a>
        </div>`;

      case "dashboard":
        return dashboard(s);

      case "dashboard-panel":
        return s.groups.map((g) => `<div class="section-title">${esc(g.label)}</div><div class="act-grid act-grid-2">` +
          g.items.map((q) => `<a class="act" href="${fix(q.href)}"><span class="act-ico" style="background:${COLOR[q.color][0]};color:${COLOR[q.color][1]}"><i class="bi ${q.icon}"></i></span><span class="act-label">${esc(q.label)}</span></a>`).join("") +
          `</div>`).join("");

      case "list": {
        const head = (s.search ? `<div class="search-box"><i class="bi bi-search"></i><input class="input-pb" type="search" placeholder="Buscar…"></div>` : "") +
          (s.chips ? `<div class="chips">${s.chips.map((c, i) => `<button class="chip${i === 0 ? " active" : ""}" type="button">${esc(c)}</button>`).join("")}</div>` : "") +
          (s.admin ? `<div class="alert-pb alert-info"><i class="bi bi-shield-lock-fill"></i><div><strong>Vista de administrador</strong><p>Visible solo para usuarios con rol TRABAJADOR</p></div></div>` : "");
        let body;
        if (s.groups && s.groups.length) {
          body = s.groups.map((g) => `<div class="section-title">${esc(g.label)}</div>${itemsHtml(g.items)}`).join("");
        } else if (s.items && s.items.length) {
          body = itemsHtml(s.items);
        } else {
          body = `<div class="card-pb empty"><i class="bi bi-inbox"></i><strong>Sin registros</strong><p>${esc(s.empty || "No hay información para mostrar.")}</p></div>`;
        }
        return head + body + (s.action ? `<div class="sticky-actions">${actionsHtml([s.action])}</div>` : "");
      }

      case "detail": {
        const head = s.avatar
          ? `<div class="card-pb profile-head">${avatar(58, "https://i.pravatar.cc/160?img=13", "KQ")}<div style="min-width:0"><div class="fw-800" style="font-size:1.02rem">KEVIN QUISPE MAMANI</div><div class="tiny text-muted-pb">DNI 74581236 · Becario</div></div>${badge(s.badge) ? `<div style="margin-left:auto">${badge(s.badge)}</div>` : ""}</div>`
          : (s.badge ? `<div style="margin-bottom:10px">${badge(s.badge)}</div>` : "");
        const tabs = s.tabs ? `<div class="tabs-pb">${s.tabs.map((t, i) => `<a href="${fix(t.href)}" class="${i === 0 ? "active" : ""}">${esc(t.label)}</a>`).join("")}</div>` : "";
        const rows = `<div class="card-pb"><dl class="data-list">${s.rows.map((r) => `<div class="data-row"><dt>${esc(r.label)}</dt><dd>${esc(r.value)}</dd></div>`).join("")}</dl></div>`;
        const body = s.body ? `<div class="card-pb small-pb" style="line-height:1.65">${esc(s.body)}</div>` : "";
        return head + tabs + rows + body + (s.actions ? `<div class="sticky-actions">${actionsHtml(s.actions)}</div>` : "");
      }

      case "form":
        return (s.alert ? alertsHtml([s.alert]) : "") + sectionsHtml(s.sections) +
          (s.note ? `<p class="tiny text-muted-pb" style="margin:0 0 12px">${esc(s.note)}</p>` : "") +
          (s.submit ? `<div class="sticky-actions"><button class="btn-pb btn-block ${s.submitStyle || ""}" type="button" data-toast="Cambios guardados correctamente"${s.after ? ` data-after="${esc(s.after)}"` : ""}><i class="bi bi-check2"></i> ${esc(s.submit)}</button></div>` : "");

      case "wizard": {
        const route = s.__key || "";
        const st = window.PB.state;
        const step = st.wizard[route] || s.step || 1;
        const total = s.total || 1;
        const done = st.wizardDone[route];

        if (done) {
          return `<div class="success-wrap">
            <div class="success-ico"><i class="bi bi-check2-circle"></i></div>
            <h1>¡Solicitud enviada!</h1>
            <p>Tu solicitud fue registrada correctamente. Podrás seguir su estado en <strong>Mis trámites</strong>.</p>
            <div class="success-actions">
              <a class="btn-pb btn-block" href="#/otros/tramites-becario">Ver mis trámites</a>
              <button class="btn-pb btn-outline btn-block" type="button" data-wizard-reset>Enviar otra solicitud</button>
            </div>
          </div>`;
        }

        const stepLabel = s.steps && s.steps[step - 1] ? " · " + s.steps[step - 1] : "";
        const head = `<div class="stepper-label">Paso ${step} de ${total}${esc(stepLabel)}</div>` +
          `<div class="stepper">${Array.from({ length: total }, (_, i) =>
            `<div class="step ${i + 1 < step ? "done" : i + 1 === step ? "current" : ""}"></div>`).join("")}</div>`;

        // paso 1: formulario · pasos intermedios: resumen · último: confirmar
        let body;
        if (step === 1) {
          body = sectionsHtml(s.sections);
        } else {
          const data = st.wizardData[route] || [];
          const rows = data.length
            ? `<div class="card-pb"><dl class="data-list">${data.map((d) =>
                `<div class="data-row"><dt>${esc(d.label)}</dt><dd>${esc(d.value)}</dd></div>`).join("")}</dl></div>`
            : `<div class="card-pb empty"><i class="bi bi-clipboard"></i><strong>Sin datos capturados</strong><p>Completa el paso anterior.</p></div>`;

          if (step < total) {
            body = `<div class="alert-pb alert-info"><i class="bi bi-info-circle-fill"></i><div><strong>Revisa tus datos</strong><p>Verifica que la información sea correcta antes de continuar.</p></div></div>` + rows;
          } else {
            body = `<div class="section-title">Resumen de la solicitud</div>` + rows +
              `<div class="alert-pb alert-success"><i class="bi bi-shield-check"></i><div><strong>Todo listo para enviar</strong><p>Al confirmar, tu solicitud pasará a revisión.</p></div></div>`;
          }
        }

        const foot = step < total
          ? `<div class="sticky-actions d-flex gap-2">
              <button class="btn-pb btn-outline flex-fill" type="button" data-back><i class="bi bi-arrow-left"></i> Atrás</button>
              <button class="btn-pb flex-fill" type="button" data-wizard-next><span>${esc(s.next || "Continuar")}</span><i class="bi bi-arrow-right"></i></button>
            </div>`
          : `<div class="sticky-actions d-flex gap-2">
              <button class="btn-pb btn-outline flex-fill" type="button" data-back><i class="bi bi-arrow-left"></i> Atrás</button>
              <button class="btn-pb flex-fill" type="button" data-wizard-confirm><i class="bi bi-send"></i> ${esc(s.next || "Enviar solicitud")}</button>
            </div>`;

        return head +
          (step === 1 && s.alert ? alertsHtml([s.alert]) : "") +
          body +
          (step === 1 && s.checklist ? `<div class="section-title">Requisitos</div>${checklistHtml(s.checklist)}` : "") +
          foot;
      }

      case "upload":
        return (s.admin ? `<div class="alert-pb alert-info"><i class="bi bi-shield-lock-fill"></i><div><strong>Vista de administrador</strong><p>Visible solo para usuarios con rol TRABAJADOR</p></div></div>` : "") +
          (s.checklist ? `<div class="section-title">Requisitos del archivo</div>${checklistHtml(s.checklist)}` : "") +
          `<div class="section-title">Subir documento</div><label class="dropzone" style="display:block;cursor:pointer"><i class="bi bi-cloud-arrow-up"></i><strong>Toca para seleccionar o arrastra tu archivo</strong><small>PDF, JPG o PNG · máximo 10 MB</small></label>` +
          (s.files && s.files.length ? `<div class="section-title">Archivos adjuntos</div>` + s.files.map((fl) => `<div class="file-row"><span class="fi-ico"><i class="bi bi-file-earmark-pdf"></i></span><div class="fi-body"><div class="fi-name">${esc(fl.name)}</div><div class="fi-meta">${esc(fl.meta)}</div></div><button class="btn-pb btn-sm btn-ghost" type="button"><i class="bi bi-trash"></i></button></div>`).join("") : "") +
          `<div class="sticky-actions"><button class="btn-pb btn-block" type="button" data-toast="${esc(s.submit || "Documento enviado")}"><i class="bi bi-cloud-arrow-up"></i> ${esc(s.submit || "Enviar documento")}</button></div>`;

      case "viewer":
        return viewerHtml(s);

      case "sign":
        return signHtml(s);

      case "table":
        return (s.chips ? `<div class="chips">${s.chips.map((c, i) => `<button class="chip${i === 0 ? " active" : ""}" type="button">${esc(c)}</button>`).join("")}</div>` : "") + tableHtml(s);

      case "status":
        return `<div class="hero"><div class="hero-eyebrow">${esc(s.balance.label)}</div><h2>${esc(s.balance.value)}</h2><p>${esc(s.balance.meta)}</p></div>` +
          kpisHtml(s.kpis) +
          `<div class="section-title">Movimientos</div>${itemsHtml(s.items)}` +
          (s.action ? `<div class="sticky-actions">${actionsHtml([s.action])}</div>` : "");

      case "calendar":
        return calendarHtml(s);

      case "survey":
        return survey(s);

      case "survey-list":
        return surveyList(s);

      case "success":
        return success(s);

      default:
        return "";
    }
  }

  window.PB = window.PB || {};
  window.PB.render = bodyFor;
  window.PB.setModule = setModule;
  window.PB.fix = fix;
  window.PB.esc = esc;
  window.PB.avatar = avatar;
})();
