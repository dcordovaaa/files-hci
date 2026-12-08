(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 3500);
  }

  /* ---------- Navegación entre vistas ---------- */
  const tabs = $$('[role=tab]');
  function show(n) {
    tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.view === String(n)));
    $$('.view').forEach(v => { const on = v.id === 'view-' + n; v.hidden = !on; v.classList.toggle('active', on); });
    window.scrollTo(0, 0);
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.dataset.view));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const j = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[j].focus(); show(tabs[j].dataset.view);
      }
    });
  });

  /* ---------- Pantalla 1 ---------- */
  const profile = { carrera: 'Ingeniería de Software', skills: ['HTML/CSS', 'JavaScript', 'Inglés intermedio'] };
  const jobs = [
    { id: 1, title: 'Practicante de Desarrollo Web', empresa: 'Tecnia', carrera: 'Ingeniería de Software', nivel: 'Prácticas', sal: 1200,
      req: ['HTML/CSS', 'JavaScript'], rec: ['Git', 'Inglés intermedio'] },
    { id: 2, title: 'Desarrollador Junior Front-end', empresa: 'Pixelar', carrera: 'Ingeniería de Software', nivel: 'Sin experiencia', sal: 2200,
      req: ['JavaScript', 'React'], rec: ['Git', 'Inglés intermedio'] },
    { id: 3, title: 'Asistente Administrativo', empresa: 'Grupo Norte', carrera: 'Administración', nivel: 'Sin experiencia', sal: 1500,
      req: ['Excel'], rec: ['Inglés intermedio'] },
    { id: 4, title: 'Practicante de Diseño UX', empresa: 'Creativa', carrera: 'Diseño', nivel: 'Prácticas', sal: 1100,
      req: ['Figma'], rec: ['HTML/CSS'] }
  ];
  const courses = { React: 'React desde cero (gratis, 6 h)', Git: 'Git y GitHub para principiantes (gratis, 3 h)',
    Excel: 'Excel básico (gratis, 5 h)', Figma: 'Figma para principiantes (gratis, 4 h)' };
  let selected = jobs[0];

  function filtered() {
    const c = $('#f-carrera').value, n = $('#f-nivel').value, s = +$('#f-sal').value;
    return jobs.filter(j => (!c || j.carrera === c) && (!n || j.nivel === n) && j.sal >= s);
  }
  function renderList() {
    const list = filtered(), ul = $('#job-list');
    if (!list.includes(selected)) selected = list[0] || null;
    ul.innerHTML = list.length ? '' : '<li class="muted">Sin resultados. Baja el salario mínimo o cambia la carrera.</li>';
    list.forEach(j => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.textContent = `${j.title} (${j.empresa})`;
      if (j === selected) b.setAttribute('aria-current', 'true');
      b.onclick = () => { selected = j; renderList(); };
      li.appendChild(b); ul.appendChild(li);
    });
    renderDetail(); renderAI1();
  }
  function renderDetail() {
    const d = $('#job-detail');
    if (!selected) { d.innerHTML = '<p>Elige otros filtros para ver vacantes.</p>'; return; }
    const j = selected, miss = j.req.filter(r => !profile.skills.includes(r));
    d.innerHTML = `
      <h2>${j.title}</h2>
      <p>${j.empresa} · <span class="badge">${j.nivel}</span><span class="badge">S/ ${j.sal.toLocaleString()}</span></p>
      <h3>Validación previa de requisitos</h3>
      <ul class="req">
        ${j.req.map(r => profile.skills.includes(r)
          ? `<li>✅ <strong>Cumples:</strong> ${r}</li>` : `<li>❌ <strong>Te falta (obligatorio):</strong> ${r}</li>`).join('')}
        ${j.rec.map(r => `<li>⚠️ <strong>Recomendado:</strong> ${r}${profile.skills.includes(r) ? ' (ya lo tienes)' : ''}</li>`).join('')}
      </ul>
      <p class="muted">${miss.length ? 'Puedes postular, pero conviene cerrar primero lo obligatorio.' : 'Cumples todos los requisitos obligatorios.'}</p>
      <button class="btn" id="apply" aria-label="Postular en un clic a ${j.title}">Postular en 1 clic</button>
      <div id="receipt" aria-live="polite"></div>`;
    $('#apply').onclick = () => {
      const n = 'CE-' + Math.floor(100000 + Math.random() * 900000);
      $('#receipt').innerHTML = `<div class="receipt"><strong>Postulación enviada.</strong><br>Comprobante: <strong>${n}</strong></div>`;
      toast('Postulación enviada. Comprobante ' + n);
    };
  }
  function renderAI1() {
    const out = $('#ai1-out');
    if (!$('#ai1-toggle').checked) { out.innerHTML = '<p class="muted">Sugerencias desactivadas. No se usa tu CV.</p>'; return; }
    if (!selected) { out.innerHTML = ''; return; }
    const gaps = [...selected.req, ...selected.rec].filter(r => !profile.skills.includes(r));
    out.innerHTML = gaps.length
      ? `<p>Según tu CV, te faltan:</p><ul>${gaps.map(g => `<li><strong>${g}</strong><br>Curso gratis: ${courses[g] || 'Busca un curso introductorio'}</li>`).join('')}</ul>`
      : '<p>No detectamos brechas para este puesto.</p>';
  }
  ['f-carrera', 'f-nivel', 'f-sal'].forEach(id => $('#' + id).addEventListener('input', () => {
    $('#f-sal-out').textContent = 'S/ ' + (+$('#f-sal').value).toLocaleString();
    renderList();
  }));
  $('#ai1-toggle').addEventListener('change', e => {
    renderAI1(); toast(e.target.checked ? 'Sugerencias con tu CV activadas' : 'Sugerencias con tu CV desactivadas');
  });
  renderList();

  /* ---------- Pantalla 2 ---------- */
  const stages = ['CV recibido', 'Filtro técnico', 'Entrevista con líder', 'Oferta final'];
  let stage = 0;
  function renderTimeline() {
    $('#timeline').innerHTML = stages.map((s, i) =>
      `<li class="${i < stage ? 'done' : i === stage ? 'now' : ''}">${i < stage ? '✔ ' : ''}${s}</li>`).join('');
    const pct = Math.round(((stage + 1) / stages.length) * 100);
    $('#tl-bar').style.width = pct + '%';
    $('.progress[aria-label^="Progreso"]').setAttribute('aria-valuenow', pct);
    $('#tl-status').textContent = `Estado actual: ${stages[stage]}`;
    $('#tl-next').disabled = stage === stages.length - 1;
  }
  $('#tl-next').onclick = () => { stage++; renderTimeline(); toast('Tu postulación avanzó a: ' + stages[stage]); };
  renderTimeline();

  const offers = [
    { n: 'Banco Andino', sal: 5200, rem: 50, days: 2, id: 'd1' },
    { n: 'PagaYa', sal: 6000, rem: 100, days: 9, id: 'd2' },
    { n: 'Retail Sur', sal: 4500, rem: 0, days: 15, id: 'd3' }
  ];
  offers.forEach(o => {
    const el = $('#' + o.id);
    el.textContent = o.days <= 3 ? `⏰ ${o.days} días (urgente)` : `${o.days} días`;
    if (o.days <= 3) el.classList.add('urgent');
  });
  function affinity() {
    const ws = +$('#s-sal').value, wr = +$('#s-rem').value;
    $('#o-sal').textContent = ws; $('#o-rem').textContent = wr;
    const scored = offers.map(o => {
      const salN = (o.sal - 4500) / 1500; // 0..1
      const sc = (ws * salN + wr * (o.rem / 100)) / Math.max(ws + wr, 1);
      return { ...o, sc };
    }).sort((a, b) => b.sc - a.sc);
    const pct = Math.round(62 + scored[0].sc * 26);
    $('#aff-num').textContent = pct + '%';
    $('#aff-bar').style.width = pct + '%';
    $('.progress[aria-label^="Afinidad"]').setAttribute('aria-valuenow', pct);
    $('#aff-best').textContent = scored[0].n;
  }
  ['s-sal', 's-rem'].forEach(id => $('#' + id).addEventListener('input', affinity));
  affinity();

  /* ---------- Pantalla 3 ---------- */
  let fs = 0;
  $('#btn-font').onclick = () => {
    fs = (fs + 1) % 4;
    document.documentElement.className = fs ? 'fs' + fs : '';
    toast(fs ? 'Texto más grande (nivel ' + fs + ')' : 'Texto en tamaño normal');
  };
  $('#btn-contrast').onclick = e => {
    const on = document.body.classList.toggle('hc');
    e.target.setAttribute('aria-pressed', on);
    toast(on ? 'Alto contraste activado' : 'Alto contraste desactivado');
  };
  $('#btn-gloss').onclick = e => {
    const g = $('#gloss'), open = g.hidden;
    g.hidden = !open; e.target.setAttribute('aria-expanded', open);
  };
  $('#privacy').addEventListener('change', e => {
    $('#btn-send').disabled = !e.target.checked;
    $('#send-hint').textContent = e.target.checked ? 'Se enviará tu perfil guardado, sin formularios.' : 'Marca la casilla para poder enviar.';
  });
  $('#btn-send').onclick = () => toast('Perfil enviado solo a Tienda Central. Comprobante CE-' + Math.floor(100000 + Math.random() * 900000));
  $('#btn-voice').onclick = () => {
    const b = $('#btn-voice'), f = $('#voice-text');
    b.disabled = true; b.textContent = '🎙️ Escuchando…'; toast('Escuchando, habla ahora');
    setTimeout(() => {
      f.value = 'trabajo de atención al cliente cerca de San Miguel';
      b.disabled = false; b.textContent = '🎤 Toca y habla'; f.focus();
      toast('Listo. Puedes corregir el texto antes de buscar');
    }, 1800);
  };
})();
