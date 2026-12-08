:root {
  /* Regla 60-30-10 estricta */
  --bg: #F8FAFC;          /* 60% Blanco humo (Dominante) */
  --surface: #FFFFFF;
  --navy: #1E3A8A;        /* 30% Azul marino (Secundario) */
  --accent: #0D9488;      /* 10% Verde (Acento) */
  --text: #0F172A;
  --muted: #475569;
  --line: #E2E8F0;
  --on-accent: #FFFFFF;
  --on-navy: #FFFFFF;

  /* Variables de apoyo UX/UI */
  --navy-soft: rgba(30, 58, 138, 0.08);
  --accent-soft: rgba(13, 148, 136, 0.12);
  --danger-soft: #FEF2F2;
  --danger-border: #DC2626;
  --danger-text: #B91C1C;
  --warn-soft: #FFFBEB;
  --warn-text: #B45309;
  --shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.05);
  --shadow-md: 0 10px 25px rgba(15, 23, 42, 0.08);
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
}

/* Escalado de accesibilidad */
html { font-size: 100%; scroll-behavior: smooth; }
html.fs1 { font-size: 110%; }
html.fs2 { font-size: 120%; }
html.fs3 { font-size: 130%; }

/* Modo Alto Contraste (WCAG AAA) */
body.hc {
  --bg: #000000;
  --surface: #0A0A0A;
  --navy: #000000;
  --accent: #2DD4BF;
  --text: #FFFFFF;
  --muted: #F1F5F9;
  --line: #FFFFFF;
  --on-accent: #000000;
  --on-navy: #FFFFFF;
  --navy-soft: #1E1E1E;
  --accent-soft: #1E1E1E;
  --danger-soft: #1E1E1E;
  --danger-border: #FCA5A5;
  --danger-text: #FCA5A5;
  --warn-soft: #1E1E1E;
  --warn-text: #FDE047;
  --shadow-sm: none;
  --shadow-md: none;
}

*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Tipografía y Jerarquía */
h1 { font-size: 1.85rem; margin: 0 0 0.35rem; color: var(--navy); letter-spacing: -0.02em; line-height: 1.2; }
h2 { font-size: 1.22rem; margin: 0 0 0.75rem; color: var(--navy); letter-spacing: -0.01em; }
h3 { font-size: 1.02rem; margin: 1.2rem 0 0.5rem; color: var(--navy); }
body.hc h1, body.hc h2, body.hc h3 { color: #FFFFFF; }

.lead { font-size: 1.02rem; margin: 0; color: var(--muted); }
.muted { color: var(--muted); }
.small { font-size: 0.9rem; }
.bold { font-weight: 700; }

/* Utilidades de espaciado */
.mt-0 { margin-top: 0; }
.mt-05 { margin-top: 0.5rem; }
.mt-1 { margin-top: 1rem; }
.mb-0 { margin-bottom: 0; }
.mb-02 { margin-bottom: 0.2rem; }
.mb-135 { margin-bottom: 1.35rem; }
.sep { border: 0; border-top: 1px solid var(--line); margin: 1.25rem 0; }

/* Accesibilidad y Foco */
.skip {
  position: absolute;
  left: -9999px;
  background: var(--navy);
  color: var(--on-navy);
  padding: 0.75rem 1.2rem;
  border-radius: var(--radius-sm);
  font-weight: 700;
  text-decoration: none;
}
.skip:focus { left: 12px; top: 12px; z-index: 50; }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
body.hc :focus-visible { outline-color: #FFFF00; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); }

/* Barra superior (Topbar - 30% Azul Marino) */
.topbar {
  background: var(--navy);
  color: var(--on-navy);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1.75rem;
  position: sticky;
  top: 0;
  z-index: 20;
  box-shadow: var(--shadow-md);
}
body.hc .topbar { border-bottom: 2px solid #FFFFFF; }

.brand-group { display: flex; flex-direction: column; gap: 0.1rem; }
.brand {
  font-weight: 800;
  font-size: 1.38rem;
  letter-spacing: -0.01em;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.brand-badge {
  background: var(--accent);
  color: var(--on-accent);
  font-size: 0.7rem;
  font-weight: 800;
  padding: 0.15rem 0.5rem;
  border-radius: 6px;
  letter-spacing: 0.05em;
}
.brand-sub { font-size: 0.82rem; opacity: 0.88; }

.topbar-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
}

.tabs { display: flex; gap: 0.45rem; list-style: none; margin: 0; padding: 0; flex-wrap: wrap; }
.tabs button {
  background: rgba(255, 255, 255, 0.12);
  color: var(--on-navy);
  border: 2px solid transparent;
  border-radius: 10px;
  padding: 0.55rem 1.1rem;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.tabs button:hover {
  background: rgba(255, 255, 255, 0.22);
  transform: translateY(-1px);
}
.tabs button[aria-selected="true"] {
  background: #FFFFFF;
  color: var(--navy);
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
body.hc .tabs button { border-color: #FFFFFF; background: #000000; }
body.hc .tabs button[aria-selected="true"] { background: #FFFFFF; color: #000000; }

.a11y-mini { display: flex; gap: 0.35rem; }
.btn-top-a11y {
  background: transparent;
  color: var(--on-navy);
  border: 1.5px solid rgba(255, 255, 255, 0.45);
  border-radius: 8px;
  padding: 0.4rem 0.65rem;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
}
.btn-top-a11y:hover, .btn-top-a11y[aria-pressed="true"] {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
}

/* Estructura Principal (60% Blanco Humo) */
main {
  max-width: 1260px;
  width: 100%;
  margin: 0 auto;
  padding: 1.75rem 1.5rem 4rem;
  flex: 1;
}

.view[hidden] { display: none; }
.view.active { animation: fadeSlideIn 0.26s ease-out; }

@keyframes fadeSlideIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.view-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.6rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid var(--line);
}

.hci-pill {
  background: var(--navy-soft);
  color: var(--navy);
  border: 1px solid rgba(30, 58, 138, 0.2);
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
}
body.hc .hci-pill { color: #FFFFFF; border-color: #FFFFFF; }

.grid3 { display: grid; grid-template-columns: 290px 1fr 310px; gap: 1.35rem; align-items: start; }
.grid2-equal { display: grid; grid-template-columns: 1fr 1fr; gap: 1.35rem; align-items: start; }
.stack-col { display: flex; flex-direction: column; gap: 1.35rem; }

@media(max-width: 980px) {
  .grid3, .grid2-equal { grid-template-columns: 1fr; }
}

/* Tarjetas */
.card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-top: 4px solid var(--navy);
  border-radius: var(--radius-lg);
  padding: 1.45rem;
  box-shadow: var(--shadow-sm);
  transition: box-shadow 0.2s ease;
}
.card:hover { box-shadow: var(--shadow-md); }
body.hc .card { border: 2px solid #FFFFFF; }

.card.accent-top {
  border-top-color: var(--accent);
  background: linear-gradient(180deg, rgba(13, 148, 136, 0.04) 0%, var(--surface) 40%);
}
body.hc .card.accent-top { background: var(--surface); }

.card.danger-border {
  border-top-color: var(--danger-border);
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.65rem;
}
.card-head h2 { margin: 0; }

/* KPIs Pantalla 1 */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.15rem;
  margin-bottom: 1.35rem;
}
@media(max-width: 820px) { .kpi-grid { grid-template-columns: 1fr; } }

.kpi-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-left: 5px solid var(--accent);
  border-radius: var(--radius-md);
  padding: 1.1rem 1.3rem;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}
body.hc .kpi-card { border: 2px solid #FFFFFF; }
.kpi-label { font-size: 0.85rem; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: 0.03em; }
.kpi-value { font-size: 1.9rem; font-weight: 800; color: var(--navy); line-height: 1.15; }
.kpi-value.kpi-sm { font-size: 1.25rem; padding: 0.25rem 0; }
body.hc .kpi-value { color: #FFFFFF; }
.kpi-foot { font-size: 0.82rem; color: var(--accent); font-weight: 600; }

/* Sub-cajas y Formularios */
.sub-box {
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 1.1rem;
  margin-top: 0.75rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}
@media(max-width: 600px) { .form-row { grid-template-columns: 1fr; } }

.inline-form {
  display: flex;
  gap: 0.55rem;
  align-items: stretch;
}
.inline-form input { flex: 1; }

.field { margin-bottom: 0.9rem; }
label { display: block; margin-bottom: 0.3rem; font-weight: 600; font-size: 0.9rem; }

select, input[type=text], input[type=number] {
  width: 100%;
  padding: 0.65rem 0.85rem;
  font: inherit;
  font-size: 0.95rem;
  border: 2px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--text);
  transition: border-color 0.2s, box-shadow 0.2s;
}
select:hover, input[type=text]:hover, input[type=number]:hover { border-color: var(--navy); }
select:focus, input[type=text]:focus, input[type=number]:focus {
  border-color: var(--navy);
  box-shadow: 0 0 0 3px var(--navy-soft);
  outline: none;
}
body.hc select, body.hc input[type=text], body.hc input[type=number] { border-color: #FFFFFF; }

input[type=range] {
  width: 100%;
  accent-color: var(--accent);
  height: 8px;
  cursor: pointer;
}

.range-hints {
  display: flex;
  justify-content: space-between;
  font-size: 0.78rem;
  color: var(--muted);
  margin-top: 0.2rem;
}

/* Botones (10% Verde Acento + 30% Azul Marino) */
.btn {
  background: var(--accent);
  color: var(--on-accent);
  border: 2px solid var(--accent);
  border-radius: var(--radius-md);
  padding: 0.72rem 1.3rem;
  font: inherit;
  font-weight: 700;
  font-size: 0.98rem;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(13, 148, 136, 0.22);
  transition: transform 0.15s ease, filter 0.2s ease, box-shadow 0.2s ease;
}
.btn:hover:not(:disabled) {
  filter: brightness(0.95);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(13, 148, 136, 0.32);
}
.btn:disabled {
  background: #CBD5E1;
  border-color: #CBD5E1;
  color: #64748B;
  box-shadow: none;
  cursor: not-allowed;
}
body.hc .btn { box-shadow: none; }

.btn-alt {
  background: var(--surface);
  color: var(--navy);
  border: 2px solid var(--navy);
  border-radius: var(--radius-md);
  padding: 0.62rem 1rem;
  font: inherit;
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}
.btn-alt:hover { background: var(--navy); color: var(--on-navy); }
body.hc .btn-alt { color: #FFFFFF; border-color: #FFFFFF; }

.btn-danger {
  background: var(--danger-soft);
  color: var(--danger-text);
  border: 2px solid var(--danger-border);
  border-radius: var(--radius-md);
  padding: 0.65rem 1.1rem;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-danger:hover {
  background: var(--danger-border);
  color: #FFFFFF;
}

.btn-link {
  background: none;
  border: none;
  color: var(--navy);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: underline;
  cursor: pointer;
  padding: 0.2rem 0.4rem;
}
.btn-link:hover { color: var(--accent); }
body.hc .btn-link { color: #2DD4BF; }

/* Etiquetas y Badges */
.tag-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  font-weight: 800;
  background: var(--accent-soft);
  border: 1.5px solid var(--accent);
  color: var(--navy);
  border-radius: 999px;
  padding: 0.15rem 0.65rem;
  vertical-align: middle;
}
body.hc .tag-pill { color: #FFFFFF; background: #000000; }

.badge-live {
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid var(--accent);
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
}

.badge {
  display: inline-block;
  background: var(--bg);
  border: 1px solid var(--navy);
  color: var(--navy);
  border-radius: 6px;
  padding: 0.15rem 0.55rem;
  font-size: 0.82rem;
  font-weight: 700;
  margin-right: 0.35rem;
  margin-bottom: 0.25rem;
}
body.hc .badge { color: #FFFFFF; border-color: #FFFFFF; }

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
}
.status-ok { background: var(--accent-soft); color: var(--accent); border: 1px solid var(--accent); }
.status-warn { background: var(--warn-soft); color: var(--warn-text); border: 1px solid #F59E0B; }
.status-off { background: var(--danger-soft); color: var(--danger-text); border: 1px solid var(--danger-border); }

/* Lista de Administración Municipal (Pantalla 1) */
.admin-list { list-style: none; padding: 0; margin: 0.6rem 0 0; display: flex; flex-direction: column; gap: 0.6rem; }
.admin-item {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem 1rem;
  background: var(--bg);
  border: 1.5px solid var(--line);
  border-radius: var(--radius-md);
}
.admin-item-info strong { display: block; color: var(--navy); font-size: 0.98rem; }
body.hc .admin-item-info strong { color: #FFFFFF; }

.rules-edit-list { list-style: none; padding: 0; margin: 0.6rem 0 0; display: flex; flex-direction: column; gap: 0.5rem; }
.rules-edit-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  background: var(--bg);
  border: 1px solid var(--line);
  border-left: 4px solid var(--navy);
  padding: 0.6rem 0.85rem;
  border-radius: var(--radius-sm);
  font-size: 0.92rem;
}

/* Estadísticas de Frecuencia (Pantalla 1) */
.stats-bars { display: flex; flex-direction: column; gap: 0.9rem; margin-top: 0.8rem; }
.stat-row-head { display: flex; justify-content: space-between; font-size: 0.9rem; font-weight: 600; margin-bottom: 0.25rem; }
.progress {
  height: 12px;
  background: var(--line);
  border-radius: 999px;
  overflow: hidden;
}
.progress span {
  display: block;
  height: 100%;
  background: var(--accent);
  border-radius: 999px;
  transition: width 0.4s ease;
}

/* Lista y Detalle de Espacios (Pantalla 2 - Vecinos) */
.spacelist { list-style: none; padding: 0; margin: 0.6rem 0 0; }
.spacelist button {
  width: 100%;
  text-align: left;
  background: var(--surface);
  color: var(--text);
  border: 1.5px solid var(--line);
  border-radius: var(--radius-md);
  padding: 0.8rem 0.95rem;
  margin-bottom: 0.55rem;
  font: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
}
.spacelist button:hover {
  border-color: var(--navy);
  background: var(--bg);
  transform: translateX(3px);
}
.spacelist button[aria-current="true"] {
  border: 2px solid var(--navy);
  background: var(--navy-soft);
}
body.hc .spacelist button[aria-current="true"] { background: #222222; border-color: #FFFFFF; }

.space-btn-title { display: block; font-weight: 700; font-size: 0.95rem; margin-bottom: 0.2rem; }
.space-btn-meta { display: flex; justify-content: space-between; align-items: center; font-size: 0.8rem; color: var(--muted); }

.rules-view-list { list-style: none; padding: 0; margin: 0.5rem 0 1rem; }
.rules-view-list li {
  padding: 0.55rem 0;
  border-bottom: 1px solid var(--line);
  font-size: 0.94rem;
}
.rules-view-list li:last-child { border-bottom: none; }

.receipt {
  background: var(--accent-soft);
  border: 2px solid var(--accent);
  border-radius: var(--radius-md);
  padding: 1rem 1.2rem;
  margin-top: 1.1rem;
  animation: fadeSlideIn 0.25s ease-out;
}

.alert-banner {
  background: var(--danger-soft);
  border: 1.5px solid var(--danger-border);
  color: var(--danger-text);
  border-radius: var(--radius-md);
  padding: 0.9rem 1rem;
  margin: 0.85rem 0;
  font-weight: 600;
}

.visit-steps { padding-left: 1.25rem; margin: 0.6rem 0; }
.visit-steps li { margin-bottom: 0.65rem; font-size: 0.92rem; }

.notices-box { display: flex; flex-direction: column; gap: 0.55rem; }
.notice-item {
  background: var(--surface);
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  border-radius: var(--radius-sm);
  padding: 0.6rem 0.8rem;
  font-size: 0.86rem;
}

/* Pantalla 3: Encargados de Espacios */
.enc-selector-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.enc-select-control { min-width: 280px; flex: 0 1 360px; }

.enc-summary-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 0.75rem 1rem;
}

.tags-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  min-height: 38px;
  padding: 0.5rem;
  background: var(--bg);
  border: 1px dashed var(--line);
  border-radius: var(--radius-md);
}

.tag-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: var(--navy);
  color: var(--on-navy);
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 600;
}
.tag-chip button {
  background: none;
  border: none;
  color: inherit;
  font-weight: 800;
  cursor: pointer;
  padding: 0 0.15rem;
  font-size: 1rem;
  line-height: 1;
}

.quick-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.4rem;
}

.chip-btn {
  background: var(--surface);
  border: 1.5px solid var(--accent);
  color: var(--navy);
  border-radius: 999px;
  padding: 0.25rem 0.65rem;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}
.chip-btn:hover { background: var(--accent); color: var(--on-accent); }

/* Chats Operativos */
.chat-layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 0.85rem;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  background: var(--bg);
  padding: 0.75rem;
}
@media(max-width: 650px) { .chat-layout { grid-template-columns: 1fr; } }

.chat-rooms {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.chat-room-btn {
  text-align: left;
  background: var(--surface);
  border: 1.5px solid var(--line);
  border-radius: var(--radius-sm);
  padding: 0.55rem 0.7rem;
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
}
.chat-room-btn[aria-selected="true"] {
  border-color: var(--navy);
  background: var(--navy-soft);
  font-weight: 700;
}

.chat-window {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
}
.chat-window-head {
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--navy);
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--line);
  margin-bottom: 0.6rem;
}
body.hc .chat-window-head { color: #FFFFFF; }

.chat-messages {
  max-height: 220px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-right: 0.25rem;
  margin-bottom: 0.5rem;
}
.msg-bubble {
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 0.5rem 0.75rem;
  font-size: 0.88rem;
}
.msg-bubble.enc {
  background: var(--accent-soft);
  border-color: var(--accent);
}
.msg-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--muted);
  margin-bottom: 0.15rem;
}

/* Pie de página */
.footer {
  background: var(--surface);
  border-top: 1px solid var(--line);
  text-align: center;
  padding: 1.2rem 1rem;
  font-size: 0.88rem;
  color: var(--muted);
}

/* Notificaciones Toast */
.toast {
  position: fixed;
  bottom: 1.5rem;
  left: 50%;
  transform: translate(-50%, 150%);
  background: var(--navy);
  color: var(--on-navy);
  border: 2px solid var(--surface);
  padding: 0.85rem 1.45rem;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  font-weight: 600;
  max-width: 90vw;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 40;
}
.toast.show { transform: translate(-50%, 0); }

@media(prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; animation: none !important; }
  html { scroll-behavior: auto; }
}
