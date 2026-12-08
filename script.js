(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Toast (Retroalimentación inmediata) ---------- */
  let tt;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('show'), 3800);
  }

  /* ---------- Navegación entre vistas (Tabs accesibles) ---------- */
  const tabs = $$('[role=tab]');
  function show(n) {
    tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.view === String(n)));
    $$('.view').forEach(v => {
      const on = v.id === 'view-' + n;
      v.hidden = !on;
      v.classList.toggle('active', on);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.dataset.view));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const j = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[j].focus();
        show(tabs[j].dataset.view);
      }
    });
  });

  /* ---------- Pantalla 1: Portal Junior y Primer Empleo ---------- */
  const profile = {
    carrera: 'Ingeniería de Software',
    skills: ['HTML/CSS', 'JavaScript', 'Inglés intermedio']
  };

  const jobs = [
    {
      id: 1,
      title: 'Practicante de Desarrollo Web',
      empresa: 'Tecnia',
      carrera: 'Ingeniería de Software',
      nivel: 'Prácticas',
      sal: 1200,
      modalidad: 'Híbrido',
      req: ['HTML/CSS', 'JavaScript'],
      rec: ['Git', 'Inglés intermedio']
    },
    {
      id: 2,
      title: 'Desarrollador Junior Front-end',
      empresa: 'Pixelar',
      carrera: 'Ingeniería de Software',
      nivel: 'Sin experiencia',
      sal: 2200,
      modalidad: 'Remoto',
      req: ['JavaScript', 'React'],
      rec: ['Git', 'Inglés intermedio']
    },
    {
      id: 3,
      title: 'Asistente Administrativo',
      empresa: 'Grupo Norte',
      carrera: 'Administración',
      nivel: 'Sin experiencia',
      sal: 1500,
      modalidad: 'Presencial',
      req: ['Excel'],
      rec: ['Inglés intermedio']
    },
    {
      id: 4,
      title: 'Practicante de Diseño UX',
      empresa: 'Creativa',
      carrera: 'Diseño',
      nivel: 'Prácticas',
      sal: 1100,
      modalidad: 'Híbrido',
      req: ['Figma'],
      rec: ['HTML/CSS']
    }
  ];

  const courses = {
    React: 'React desde cero (gratis, 6 h)',
    Git: 'Git y GitHub para principiantes (gratis, 3 h)',
    Excel: 'Excel básico para gestión (gratis, 5 h)',
    Figma: 'Figma para principiantes (gratis, 4 h)'
  };

  let selected = jobs[0];
  const appliedReceipts = new Map(); // Evita envíos duplicados y guarda comprobantes

  function filtered() {
    const c = $('#f-carrera').value;
    const n = $('#f-nivel').value;
    const s = +$('#f-sal').value;
    return jobs.filter(j => (!c || j.carrera === c) && (!n || j.nivel === n) && j.sal >= s);
  }

  function renderList() {
    const list = filtered();
    const ul = $('#job-list');
    if (!list.includes(selected)) selected = list[0] || null;

    ul.innerHTML = list.length
      ? ''
      : '<li class="muted">Sin resultados. Baja el salario mínimo o limpia los filtros.</li>';

    list.forEach(j => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      const yaPostulado = appliedReceipts.has(j.id);
      b.type = 'button';
      b.textContent = `${j.title} (${j.empresa})${yaPostulado ? ' ✔' : ''}`;
      if (j === selected) b.setAttribute('aria-current', 'true');
      b.onclick = () => {
        selected = j;
        renderList();
      };
      li.appendChild(b);
      ul.appendChild(li);
    });

    renderDetail();
    renderAI1();
  }

  function renderDetail() {
    const d = $('#job-detail');
    if (!selected) {
      d.innerHTML = '<p class="muted">Elige otros filtros o presiona "Limpiar" para ver vacantes disponibles.</p>';
      return;
    }

    const j = selected;
    const miss = j.req.filter(r => !profile.skills.includes(r));
    const receiptCode = appliedReceipts.get(j.id);

    d.innerHTML = `
      <h2>${j.title}</h2>
      <p>
        <strong>${j.empresa}</strong> · 
        <span class="badge">${j.nivel}</span>
        <span class="badge">${j.modalidad}</span>
        <span class="badge">S/ ${j.sal.toLocaleString()}</span>
      </p>
      <h3>Validación previa de requisitos</h3>
      <ul class="req">
        ${j.req.map(r => profile.skills.includes(r)
          ? `<li>✅ <strong>Cumples:</strong> ${r}</li>`
          : `<li>❌ <strong>Te falta (obligatorio):</strong> ${r}</li>`).join('')}
        ${j.rec.map(r => `<li>⚠️ <strong>Recomendado:</strong> ${r}${profile.skills.includes(r) ? ' (ya lo tienes)' : ''}</li>`).join('')}
      </ul>
      <p class="muted">${miss.length
        ? '⚠️ Aún puedes postular, pero te recomendamos revisar las sugerencias de IA para cerrar los requisitos obligatorios.'
        : '🎉 Cumples con todos los requisitos obligatorios de esta convocatoria.'}</p>
      
      <div class="detail-actions">
        <button type="button" class="btn" id="apply" ${receiptCode ? 'disabled' : ''} aria-label="Postular en un clic a ${j.title}">
          ${receiptCode ? '✔ Postulación registrada' : 'Postular en 1 clic'}
        </button>
        ${receiptCode ? `<button type="button" class="btn-link" id="undo-apply">Deshacer postulación</button>` : ''}
      </div>

      <div id="receipt" aria-live="polite">
        ${receiptCode ? `<div class="receipt"><strong>Postulación confirmada.</strong> No necesitas volver a enviar tu CV.<br>Código de comprobante: <strong>${receiptCode}</strong></div>` : ''}
      </div>
    `;

    $('#apply')?.addEventListener('click', () => {
      const code = 'CE-' + Math.floor(100000 + Math.random() * 900000);
      appliedReceipts.set(j.id, code);
      renderList();
      toast('Postulación enviada con éxito. Comprobante ' + code);
    });

    $('#undo-apply')?.addEventListener('click', () => {
      appliedReceipts.delete(j.id);
      renderList();
      toast('Postulación cancelada. Puedes volver a postular cuando desees.');
    });
  }

  function renderAI1() {
    const out = $('#ai1-out');
    if (!$('#ai1-toggle').checked) {
      out.innerHTML = '<p class="muted">Sugerencias desactivadas. No se está analizando tu CV.</p>';
      return;
    }
    if (!selected) {
      out.innerHTML = '';
      return;
    }

    const gaps = [...selected.req, ...selected.rec].filter(r => !profile.skills.includes(r));
    out.innerHTML = gaps.length
      ? `<p>Según tu CV, cerrar estas brechas aumentará tu afinidad:</p>
         <ul>${gaps.map(g => `<li><strong>${g}</strong><br>Ruta sugerida: ${courses[g] || 'Curso introductorio recomendado'}</li>`).join('')}</ul>`
      : '<p>✅ ¡Excelente! No detectamos brechas formativas para este puesto.</p>';
  }

  ['f-carrera', 'f-nivel', 'f-sal'].forEach(id => {
    $('#' + id)?.addEventListener('input', () => {
      $('#f-sal-out').textContent = 'S/ ' + (+$('#f-sal').value).toLocaleString();
      renderList();
    });
  });

  // Botón Limpiar filtros (Control y libertad del usuario)
  $('#f-reset')?.addEventListener('click', () => {
    $('#f-carrera').value = '';
    $('#f-nivel').value = '';
    $('#f-sal').value = 0;
    $('#f-sal-out').textContent = 'S/ 0';
    renderList();
    toast('Filtros restablecidos');
  });

  $('#ai1-toggle')?.addEventListener('change', e => {
    renderAI1();
    toast(e.target.checked ? 'Sugerencias con tu CV activadas' : 'Sugerencias con tu CV desactivadas');
  });

  renderList();

  /* ---------- Pantalla 2: Centro de Carrera y Reconversión ---------- */
  const stages = ['CV recibido', 'Filtro técnico', 'Entrevista con líder', 'Oferta final'];
  let stage = 0;

  function renderTimeline() {
    $('#timeline').innerHTML = stages.map((s, i) =>
      `<li class="${i < stage ? 'done' : i === stage ? 'now' : ''}">${i < stage ? '✔ ' : ''}${s}</li>`
    ).join('');

    const pct = Math.round(((stage + 1) / stages.length) * 100);
    $('#tl-bar').style.width = pct + '%';
    $('.progress[aria-label^="Progreso"]')?.setAttribute('aria-valuenow', pct);
    $('#tl-status').textContent = `Estado actual: ${stages[stage]} (${pct}%)`;
    $('#tl-next').disabled = stage === stages.length - 1;
  }

  $('#tl-next')?.addEventListener('click', () => {
    if (stage < stages.length - 1) {
      stage++;
      renderTimeline();
      toast('Tu postulación avanzó a: ' + stages[stage]);
    }
  });

  renderTimeline();

  const offers = [
    { n: 'Banco Andino', sal: 5200, rem: 50, days: 2, id: 'd1' },
    { n: 'PagaYa', sal: 6000, rem: 100, days: 9, id: 'd2' },
    { n: 'Retail Sur', sal: 4500, rem: 0, days: 15, id: 'd3' }
  ];

  offers.forEach(o => {
    const el = $('#' + o.id);
    if (!el) return;
    el.textContent = o.days <= 3 ? `⏰ ${o.days} días (urgente)` : `${o.days} días`;
    if (o.days <= 3) el.classList.add('urgent');
  });

  function affinity() {
    const ws = +$('#s-sal').value;
    const wr = +$('#s-rem').value;
    $('#o-sal').textContent = ws;
    $('#o-rem').textContent = wr;

    const scored = offers.map(o => {
      const salN = (o.sal - 4500) / 1500; // 0..1
      const sc = (ws * salN + wr * (o.rem / 100)) / Math.max(ws + wr, 1);
      return { ...o, sc };
    }).sort((a, b) => b.sc - a.sc);

    const pct = Math.round(62 + scored[0].sc * 26);
    $('#aff-num').textContent = pct + '%';
    $('#aff-bar').style.width = pct + '%';
    $('.progress[aria-label^="Afinidad"]')?.setAttribute('aria-valuenow', pct);
    $('#aff-best').textContent = `${scored[0].n} (S/ ${scored[0].sal.toLocaleString()})`;
  }

  ['s-sal', 's-rem'].forEach(id => $('#' + id)?.addEventListener('input', affinity));
  affinity();

  /* ---------- Pantalla 3: Modo Accesible y Móvil Simplificado ---------- */
  let fs = 0;
  $('#btn-font')?.addEventListener('click', () => {
    fs = (fs + 1) % 4;
    document.documentElement.className = fs ? 'fs' + fs : '';
    toast(fs ? 'Texto aumentado (nivel ' + fs + ' de 3)' : 'Texto en tamaño normal');
  });

  $('#btn-contrast')?.addEventListener('click', e => {
    const on = document.body.classList.toggle('hc');
    e.currentTarget.setAttribute('aria-pressed', on);
    toast(on ? 'Alto contraste activado' : 'Alto contraste desactivado');
  });

  $('#btn-gloss')?.addEventListener('click', e => {
    const g = $('#gloss');
    const open = g.hidden;
    g.hidden = !open;
    e.currentTarget.setAttribute('aria-expanded', open);
  });

  $('#privacy')?.addEventListener('change', e => {
    $('#btn-send').disabled = !e.target.checked;
    $('#send-hint').textContent = e.target.checked
      ? 'Listo: se enviará tu perfil guardado sin llenar formularios.'
      : 'Marca la casilla de autorización para activar el envío.';
  });

  $('#btn-send')?.addEventListener('click', () => {
    const code = 'CE-' + Math.floor(100000 + Math.random() * 900000);
    $('#btn-send').disabled = true;
    $('#btn-send').textContent = '✔ Perfil enviado';
    $('#send-hint').textContent = `Enviado de forma segura solo a Tienda Central. Comprobante: ${code}`;
    toast('Perfil enviado solo a Tienda Central. Comprobante ' + code);
  });

  $('#btn-voice')?.addEventListener('click', () => {
    const b = $('#btn-voice');
    const f = $('#voice-text');
    b.disabled = true;
    b.textContent = '🎙️ Escuchando…';
    toast('Escuchando, habla ahora');

    setTimeout(() => {
      f.value = 'trabajo de atención al cliente cerca de San Miguel';
      b.disabled = false;
      b.textContent = '🎤 Toca y habla';
      f.focus();
      toast('Listo. Puedes revisar o corregir el texto antes de buscar');
    }, 1600);
  });
})();