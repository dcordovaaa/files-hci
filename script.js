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

  /* ---------- Accesibilidad Global (Tamaño de letra y Alto Contraste) ---------- */
  let fs = 0;
  $('#btn-font')?.addEventListener('click', () => {
    fs = (fs + 1) % 4;
    document.documentElement.className = fs ? 'fs' + fs : '';
    toast(fs ? `Texto aumentado (nivel ${fs} de 3)` : 'Texto en tamaño normal');
  });

  $('#btn-contrast')?.addEventListener('click', e => {
    const on = document.body.classList.toggle('hc');
    e.currentTarget.setAttribute('aria-pressed', on);
    toast(on ? 'Modo alto contraste activado' : 'Modo alto contraste desactivado');
  });

  /* ---------- Navegación entre vistas (Tabs accesibles WAI-ARIA) ---------- */
  const tabs = $$('[role=tab]');
  function showView(n) {
    tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.view === String(n)));
    $$('.view').forEach(v => {
      const on = v.id === 'view-' + n;
      v.hidden = !on;
      v.classList.toggle('active', on);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showView(t.dataset.view));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const j = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[j].focus();
        showView(tabs[j].dataset.view);
      }
    });
  });

  /* ---------- Estado Compartido de Espacios Públicos ---------- */
  const spaces = [
    {
      id: 1,
      title: 'Parque Zonal Huiracocha',
      tipo: 'Parque Zonal',
      capacidad: 120,
      ocupados: 78,
      status: 'activo', // 'activo' | 'deshabilitado' | 'cancelado'
      cancelReason: '',
      horario: '06:00 a. m. – 09:00 p. m.',
      visitasSemana: 1420,
      franjaPico: 'Tarde (4:00 p. m. – 7:00 p. m.)',
      reglas: [
        'Mantener a las mascotas con correa en las áreas verdes.',
        'Prohibido encender fogatas o parrillas fuera de la zona autorizada.',
        'Respetar la señalización de los senderos peatonales.'
      ],
      etiquetas: ['Zona familiar', 'Áreas verdes cuidadas', 'Seguridad municipal']
    },
    {
      id: 2,
      title: 'Complejo Deportivo Costa Verde',
      tipo: 'Espacio Deportivo',
      capacidad: 40,
      ocupados: 32,
      status: 'activo',
      cancelReason: '',
      horario: '07:00 a. m. – 10:00 p. m.',
      visitasSemana: 980,
      franjaPico: 'Noche (6:00 p. m. – 9:00 p. m.)',
      reglas: [
        'Uso obligatorio de zapatillas deportivas adecuadas para grass sintético.',
        'Tiempo máximo de uso por turno: 90 minutos.',
        'Prohibido el ingreso con botellas de vidrio.'
      ],
      etiquetas: ['Iluminación óptima', 'Cancha disponible']
    },
    {
      id: 3,
      title: 'Ciclovía Av. Arequipa — Tramo Central',
      tipo: 'Ruta de Ciclovía',
      capacidad: 200,
      ocupados: 95,
      status: 'activo',
      cancelReason: '',
      horario: '24 horas (Ciclovía recreativa domingos 7 a. m. – 1 p. m.)',
      visitasSemana: 2150,
      franjaPico: 'Mañana (7:00 a. m. – 10:00 a. m.)',
      reglas: [
        'Uso obligatorio de casco y luces reflectantes en horario nocturno.',
        'Velocidad máxima permitida: 25 km/h.',
        'Ceder el paso en los cruces peatonales semaforizados.'
      ],
      etiquetas: ['Ruta despejada', 'Hidratación disponible']
    },
    {
      id: 4,
      title: 'Biohuerto y Área Verde El Olivar',
      tipo: 'Área Verde',
      capacidad: 35,
      ocupados: 35,
      status: 'activo',
      cancelReason: '',
      horario: '08:00 a. m. – 06:00 p. m.',
      visitasSemana: 540,
      franjaPico: 'Mañana (9:00 a. m. – 12:00 m.)',
      reglas: [
        'No pisar las parcelas de cultivo comunitario.',
        'Depositar residuos en los tachos de reciclaje diferenciados.'
      ],
      etiquetas: ['Aforo completo', 'Taller comunitario']
    }
  ];

  // Chats creados por los encargados de espacios
  const chats = [
    {
      id: 101,
      spaceId: 3,
      title: 'Ruta Ciclovía Central — En vivo',
      messages: [
        { author: 'Encargado Luis M.', role: 'enc', time: '08:15 a. m.', text: 'Tramo entre cuadras 10 y 28 completamente despejado y señalizado.' },
        { author: 'Vecina Carla R.', role: 'vec', time: '08:22 a. m.', text: '¡Gracias! ¿El punto de hidratación de la cuadra 15 ya está abierto?' },
        { author: 'Encargado Luis M.', role: 'enc', time: '08:25 a. m.', text: 'Sí, operativo hasta la 1:00 p. m. con taller mecánico gratuito.' }
      ]
    },
    {
      id: 102,
      spaceId: 2,
      title: 'Turnos Cancha Sintética N° 1',
      messages: [
        { author: 'Encargada Ana P.', role: 'enc', time: '05:30 p. m.', text: 'Recordamos traer documento de reserva para el ingreso puntual al turno noche.' }
      ]
    }
  ];

  const neighborReservations = new Map(); // spaceId -> { code, slot }
  let selectedNeighborSpace = spaces[0];
  let selectedMuniRuleSpaceId = spaces[0].id;
  let selectedEncSpaceId = spaces[0].id;
  let activeChatId = chats[0].id;

  /* ---------- Utilidades de estado ---------- */
  function getSpaceById(id) {
    return spaces.find(s => s.id === Number(id)) || spaces[0];
  }

  function getFreeSlots(s) {
    return Math.max(0, s.capacidad - s.ocupados);
  }

  function getAvailabilityInfo(s) {
    if (s.status === 'deshabilitado') {
      return { label: 'Deshabilitado por Municipalidad', cls: 'status-off', canBook: false };
    }
    if (s.status === 'cancelado') {
      return { label: 'Cancelado por encargado', cls: 'status-off', canBook: false };
    }
    const free = getFreeSlots(s);
    if (free === 0) {
      return { label: 'Sin cupos (0 libres)', cls: 'status-warn', canBook: false };
    }
    return { label: `Disponible (${free}/${s.capacidad} cupos)`, cls: 'status-ok', canBook: true };
  }

  /* ========================================================================= */
  /* PANTALLA 1: MUNICIPALIDAD                                                 */
  /* ========================================================================= */
  function renderMunicipalView() {
    // 1. KPIs
    const totalVisits = spaces.reduce((acc, s) => acc + s.visitasSemana, 0);
    const activeCount = spaces.filter(s => s.status === 'activo').length;
    const topSpace = [...spaces].sort((a, b) => b.visitasSemana - a.visitasSemana)[0];

    $('#kpi-total-visits').textContent = totalVisits.toLocaleString();
    $('#kpi-active-spaces').textContent = `${activeCount} / ${spaces.length}`;
    if (topSpace) {
      $('#kpi-top-space').textContent = topSpace.title;
      $('#kpi-top-peak').textContent = `Franja pico: ${topSpace.franjaPico}`;
    }

    // 2. Lista de espacios para lanzar / habilitar / deshabilitar
    const ul = $('#muni-space-list');
    ul.innerHTML = spaces.map(s => {
      const isEnabled = s.status === 'activo';
      const statusBadge = s.status === 'activo'
        ? '<span class="status-pill status-ok">Habilitado</span>'
        : s.status === 'cancelado'
          ? '<span class="status-pill status-warn">Cancelado en campo</span>'
          : '<span class="status-pill status-off">Deshabilitado</span>';

      return `
        <li class="admin-item">
          <div class="admin-item-info">
            <strong>${s.title}</strong>
            <span class="small muted">${s.tipo} · Aforo: ${s.capacidad} · ${statusBadge}</span>
          </div>
          <button type="button" class="${isEnabled ? 'btn-danger' : 'btn'}" data-toggle-space="${s.id}">
            ${isEnabled ? 'Deshabilitar espacio' : 'Habilitar espacio'}
          </button>
        </li>
      `;
    }).join('');

    $$('[data-toggle-space]', ul).forEach(btn => {
      btn.addEventListener('click', () => {
        const sp = getSpaceById(btn.dataset.toggleSpace);
        if (sp.status === 'activo') {
          sp.status = 'deshabilitado';
          toast(`Espacio "${sp.title}" deshabilitado en el portal vecinal.`);
        } else {
          sp.status = 'activo';
          sp.cancelReason = '';
          toast(`Espacio "${sp.title}" habilitado y visible para vecinos.`);
        }
        syncAllViews();
      });
    });

    // 3. Selector y lista de reglas por espacio
    const ruleSelect = $('#muni-rule-space');
    ruleSelect.innerHTML = spaces.map(s =>
      `<option value="${s.id}" ${s.id === selectedMuniRuleSpaceId ? 'selected' : ''}>${s.title} (${s.tipo})</option>`
    ).join('');

    const currentRuleSpace = getSpaceById(selectedMuniRuleSpaceId);
    const rulesList = $('#muni-rules-list');
    rulesList.innerHTML = currentRuleSpace.reglas.length
      ? currentRuleSpace.reglas.map((r, idx) => `
          <li>
            <span>${r}</span>
            <button type="button" class="btn-link" data-del-rule="${idx}" aria-label="Eliminar regla">Quitar</button>
          </li>
        `).join('')
      : '<li class="muted">Aún no hay reglas registradas para este espacio.</li>';

    $$('[data-del-rule]', rulesList).forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.delRule);
        currentRuleSpace.reglas.splice(idx, 1);
        toast('Regla eliminada del espacio.');
        syncAllViews();
      });
    });

    // 4. Estadísticas de frecuencia de visitantes
    const maxVisits = Math.max(...spaces.map(s => s.visitasSemana), 1);
    $('#muni-stats-bars').innerHTML = [...spaces]
      .sort((a, b) => b.visitasSemana - a.visitasSemana)
      .map(s => {
        const pct = Math.round((s.visitasSemana / maxVisits) * 100);
        return `
          <div>
            <div class="stat-row-head">
              <span>${s.title}</span>
              <span>${s.visitasSemana.toLocaleString()} visitas/sem</span>
            </div>
            <div class="progress" role="progressbar" aria-label="Frecuencia de ${s.title}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
              <span style="width: ${pct}%"></span>
            </div>
            <div class="small muted mt-05">Mayor afluencia: ${s.franjaPico}</div>
          </div>
        `;
      }).join('');
  }

  // Eventos Pantalla 1
  $('#muni-rule-space')?.addEventListener('change', e => {
    selectedMuniRuleSpaceId = Number(e.target.value);
    renderMunicipalView();
  });

  $('#form-add-rule')?.addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#input-new-rule');
    const val = input.value.trim();
    if (!val) return;
    const sp = getSpaceById(selectedMuniRuleSpaceId);
    sp.reglas.push(val);
    input.value = '';
    toast(`Nueva regla añadida a "${sp.title}".`);
    syncAllViews();
  });

  $('#form-new-space')?.addEventListener('submit', e => {
    e.preventDefault();
    const title = $('#new-title').value.trim();
    const tipo = $('#new-type').value;
    const capacidad = Math.max(10, Number($('#new-capacity').value) || 50);
    const horario = $('#new-schedule').value.trim();
    const rule = $('#new-rule').value.trim();

    if (!title || !rule) return;

    const newSpace = {
      id: Date.now(),
      title,
      tipo,
      capacidad,
      ocupados: 0,
      status: 'activo',
      cancelReason: '',
      horario,
      visitasSemana: 120,
      franjaPico: 'Tarde (4:00 p. m. – 6:00 p. m.)',
      reglas: [rule],
      etiquetas: ['Nuevo espacio municipal', 'Disponible']
    };

    spaces.unshift(newSpace);
    selectedMuniRuleSpaceId = newSpace.id;
    selectedNeighborSpace = newSpace;
    selectedEncSpaceId = newSpace.id;

    e.target.reset();
    $('#new-capacity').value = 60;
    $('#new-schedule').value = '06:00 a. m. – 08:00 p. m.';
    toast(`Espacio "${title}" lanzado y publicado para los vecinos.`);
    syncAllViews();
  });

  /* ========================================================================= */
  /* PANTALLA 2: VECINOS                                                       */
  /* ========================================================================= */
  function filteredSpaces() {
    const tipo = $('#v-tipo').value;
    const estado = $('#v-estado').value;
    const minFree = Number($('#v-cupos').value);

    return spaces.filter(s => {
      const info = getAvailabilityInfo(s);
      const free = getFreeSlots(s);
      if (tipo && s.tipo !== tipo) return false;
      if (estado === 'disponibles' && !info.canBook) return false;
      if (free < minFree) return false;
      return true;
    });
  }

  function renderNeighborView() {
    const list = filteredSpaces();
    const ul = $('#v-space-list');

    if (!list.includes(selectedNeighborSpace)) {
      selectedNeighborSpace = list[0] || null;
    }

    ul.innerHTML = list.length
      ? ''
      : '<li class="muted small">No hay espacios que coincidan con los filtros. Presiona "Limpiar".</li>';

    list.forEach(s => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      const info = getAvailabilityInfo(s);
      const hasRes = neighborReservations.has(s.id);

      btn.type = 'button';
      if (s === selectedNeighborSpace) btn.setAttribute('aria-current', 'true');

      btn.innerHTML = `
        <span class="space-btn-title">${s.title}${hasRes ? ' ✔' : ''}</span>
        <span class="space-btn-meta">
          <span>${s.tipo}</span>
          <span class="status-pill ${info.cls}">${info.label}</span>
        </span>
      `;
      btn.onclick = () => {
        selectedNeighborSpace = s;
        renderNeighborView();
      };
      li.appendChild(btn);
      ul.appendChild(li);
    });

    renderNeighborDetail();
    renderNeighborNotices();
  }

  function renderNeighborDetail() {
    const container = $('#v-space-detail');
    if (!selectedNeighborSpace) {
      container.innerHTML = '<p class="muted">Selecciona otros filtros o presiona "Limpiar" para explorar los espacios disponibles.</p>';
      return;
    }

    const s = selectedNeighborSpace;
    const info = getAvailabilityInfo(s);
    const reservation = neighborReservations.get(s.id);

    container.innerHTML = `
      <div class="card-head">
        <h2>${s.title}</h2>
        <span class="status-pill ${info.cls}">${info.label}</span>
      </div>

      <p>
        <span class="badge">${s.tipo}</span>
        <span class="badge">🕒 ${s.horario}</span>
        <span class="badge">👥 Aforo: ${s.ocupados}/${s.capacidad}</span>
      </p>

      ${s.status === 'cancelado' ? `
        <div class="alert-banner" role="alert">
          ⚠️ Espacio cancelado temporalmente por el encargado.<br>
          Motivo: ${s.cancelReason || 'Mantenimiento operativo'}
        </div>
      ` : ''}

      ${s.status === 'deshabilitado' ? `
        <div class="alert-banner" role="alert">
          ⛔ Este espacio se encuentra deshabilitado temporalmente por la Municipalidad.
        </div>
      ` : ''}

      ${s.etiquetas.length ? `
        <div class="mt-05">
          <span class="small bold muted">Estado en vivo del encargado:</span><br>
          ${s.etiquetas.map(t => `<span class="tag-pill mt-05">#${t}</span>`).join(' ')}
        </div>
      ` : ''}

      <h3>Reglas y restricciones municipales</h3>
      <ul class="rules-view-list">
        ${s.reglas.map(r => `<li>📌 ${r}</li>`).join('')}
      </ul>

      <div class="sub-box">
        <div class="field">
          <label for="v-slot-select">Elige tu horario de visita</label>
          <select id="v-slot-select" ${!info.canBook || reservation ? 'disabled' : ''}>
            <option value="Mañana (08:00 a. m. – 10:00 a. m.)">Mañana (08:00 a. m. – 10:00 a. m.)</option>
            <option value="Mediodía (12:00 m. – 02:00 p. m.)">Mediodía (12:00 m. – 02:00 p. m.)</option>
            <option value="Tarde (04:00 p. m. – 06:00 p. m.)">Tarde (04:00 p. m. – 06:00 p. m.)</option>
            <option value="Noche (07:00 p. m. – 09:00 p. m.)">Noche (07:00 p. m. – 09:00 p. m.)</option>
          </select>
        </div>

        <div class="inline-form">
          <button type="button" class="btn" id="btn-book-space" ${!info.canBook || reservation ? 'disabled' : ''}>
            ${reservation ? '✔ Reserva confirmada' : info.canBook ? 'Confirmar reserva gratuita' : 'No disponible para reserva'}
          </button>
          ${reservation ? `<button type="button" class="btn-link" id="btn-cancel-book">Cancelar reserva</button>` : ''}
        </div>
      </div>

      <div aria-live="polite">
        ${reservation ? `
          <div class="receipt">
            <strong>✅ ¡Reserva confirmada con éxito!</strong><br>
            Espacio: <strong>${s.title}</strong><br>
            Horario reservado: <strong>${reservation.slot}</strong><br>
            Código de ingreso: <strong>${reservation.code}</strong>
          </div>
        ` : ''}
      </div>
    `;

    $('#btn-book-space')?.addEventListener('click', () => {
      if (!info.canBook || neighborReservations.has(s.id)) return;
      const slot = $('#v-slot-select').value;
      const code = 'CP-' + Math.floor(100000 + Math.random() * 900000);
      neighborReservations.set(s.id, { code, slot });
      s.ocupados = Math.min(s.capacidad, s.ocupados + 1);
      s.visitasSemana += 1;
      toast(`Reserva confirmada para ${s.title}. Código: ${code}`);
      syncAllViews();
    });

    $('#btn-cancel-book')?.addEventListener('click', () => {
      neighborReservations.delete(s.id);
      s.ocupados = Math.max(0, s.ocupados - 1);
      toast('Reserva cancelada. Tu cupo ha sido liberado.');
      syncAllViews();
    });
  }

  function renderNeighborNotices() {
    const latestMsgs = chats.flatMap(c => {
      const sp = getSpaceById(c.spaceId);
      return c.messages.slice(-1).map(m => ({
        spaceTitle: sp.title,
        author: m.author,
        text: m.text,
        time: m.time
      }));
    }).slice(0, 3);

    $('#v-live-notices').innerHTML = latestMsgs.map(n => `
      <div class="notice-item">
        <strong>${n.spaceTitle}</strong> · <span class="muted">${n.time}</span><br>
        <span>${n.text}</span>
      </div>
    `).join('');
  }

  // Eventos Pantalla 2
  ['v-tipo', 'v-estado', 'v-cupos'].forEach(id => {
    $('#' + id)?.addEventListener('input', () => {
      $('#v-cupos-out').textContent = $('#v-cupos').value;
      renderNeighborView();
    });
  });

  $('#v-reset')?.addEventListener('click', () => {
    $('#v-tipo').value = '';
    $('#v-estado').value = 'disponibles';
    $('#v-cupos').value = 0;
    $('#v-cupos-out').textContent = '0';
    renderNeighborView();
    toast('Filtros de espacios restablecidos');
  });

  /* ========================================================================= */
  /* PANTALLA 3: ENCARGADOS DE ESPACIOS                                        */
  /* ========================================================================= */
  function renderEncargadoView() {
    const select = $('#enc-space-select');
    select.innerHTML = spaces.map(s =>
      `<option value="${s.id}" ${s.id === selectedEncSpaceId ? 'selected' : ''}>${s.title} — ${s.tipo}</option>`
    ).join('');

    const sp = getSpaceById(selectedEncSpaceId);
    const info = getAvailabilityInfo(sp);

    // Resumen superior del espacio
    $('#enc-space-summary').innerHTML = `
      <span class="status-pill ${info.cls}">${info.label}</span>
      <span class="badge">🕒 ${sp.horario}</span>
      <span class="badge">👥 Ocupación: ${sp.ocupados} / ${sp.capacidad}</span>
      <span class="badge">📋 ${sp.reglas.length} reglas activas</span>
    `;

    // Etiquetas activas del espacio
    const tagsCloud = $('#enc-active-tags');
    tagsCloud.innerHTML = sp.etiquetas.length
      ? sp.etiquetas.map((tag, idx) => `
          <span class="tag-chip">
            #${tag}
            <button type="button" data-remove-tag="${idx}" aria-label="Quitar etiqueta ${tag}">×</button>
          </span>
        `).join('')
      : '<span class="muted small">Sin etiquetas asignadas. Usa las etiquetas rápidas o agrega una personalizada.</span>';

    $$('[data-remove-tag]', tagsCloud).forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.removeTag);
        const removed = sp.etiquetas.splice(idx, 1);
        toast(`Etiqueta "#${removed[0]}" eliminada.`);
        syncAllViews();
      });
    });

    // Controles de Cancelación / Reactivación del espacio
    const cancelBox = $('#enc-cancel-controls');
    if (sp.status === 'cancelado') {
      cancelBox.innerHTML = `
        <div class="alert-banner">
          <strong>Espacio actualmente cancelado</strong><br>
          Motivo registrado: ${sp.cancelReason}
        </div>
        <button type="button" class="btn" id="btn-reopen-space">Reactivar y abrir espacio nuevamente</button>
      `;
      $('#btn-reopen-space')?.addEventListener('click', () => {
        sp.status = 'activo';
        sp.cancelReason = '';
        toast(`Espacio "${sp.title}" reactivado para los vecinos.`);
        syncAllViews();
      });
    } else {
      cancelBox.innerHTML = `
        <div class="field">
          <label for="cancel-reason-select">Motivo de cancelación temporal</label>
          <select id="cancel-reason-select">
            <option value="Mantenimiento preventivo de instalaciones">Mantenimiento preventivo de instalaciones</option>
            <option value="Condiciones climáticas adversas / piso resbaladizo">Condiciones climáticas adversas / piso resbaladizo</option>
            <option value="Evento oficial o jornada comunitaria programada">Evento oficial o jornada comunitaria programada</option>
            <option value="Revisión de seguridad e iluminación">Revisión de seguridad e iluminación</option>
          </select>
        </div>
        <button type="button" class="btn-danger" id="btn-cancel-space">Cancelar espacio</button>
      `;
      $('#btn-cancel-space')?.addEventListener('click', () => {
        const reason = $('#cancel-reason-select').value;
        sp.status = 'cancelado';
        sp.cancelReason = reason;
        toast(`Espacio "${sp.title}" cancelado. Se notificó en el portal vecinal.`);
        syncAllViews();
      });
    }

    // Chats operativos
    renderChats();
  }

  function renderChats() {
    $('#chat-count-badge').textContent = `${chats.length} ${chats.length === 1 ? 'sala' : 'salas'}`;

    const chatList = $('#enc-chat-list');
    if (!chats.some(c => c.id === activeChatId) && chats.length) {
      activeChatId = chats[0].id;
    }

    chatList.innerHTML = chats.map(c => {
      const sp = getSpaceById(c.spaceId);
      const selected = c.id === activeChatId;
      return `
        <button type="button" class="chat-room-btn" role="tab" aria-selected="${selected}" data-chat-id="${c.id}">
          <div>${c.title}</div>
          <div class="muted" style="font-size:0.75rem;">${sp.title}</div>
        </button>
      `;
    }).join('');

    $$('[data-chat-id]', chatList).forEach(btn => {
      btn.addEventListener('click', () => {
        activeChatId = Number(btn.dataset.chatId);
        renderChats();
      });
    });

    const activeChat = chats.find(c => c.id === activeChatId);
    const msgContainer = $('#chat-messages');

    if (!activeChat) {
      $('#chat-active-header').textContent = 'Crea una sala de chat para comenzar';
      msgContainer.innerHTML = '<p class="muted small">No hay mensajes aún.</p>';
      return;
    }

    const sp = getSpaceById(activeChat.spaceId);
    $('#chat-active-header').textContent = `${activeChat.title} (${sp.title})`;
    msgContainer.innerHTML = activeChat.messages.map(m => `
      <div class="msg-bubble ${m.role === 'enc' ? 'enc' : ''}">
        <div class="msg-meta">
          <span>${m.author}</span>
          <span>${m.time}</span>
        </div>
        <div>${m.text}</div>
      </div>
    `).join('');
    msgContainer.scrollTop = msgContainer.scrollHeight;
  }

  // Eventos Pantalla 3
  $('#enc-space-select')?.addEventListener('change', e => {
    selectedEncSpaceId = Number(e.target.value);
    renderEncargadoView();
  });

  $$('#enc-quick-tags .chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const sp = getSpaceById(selectedEncSpaceId);
      const tag = btn.dataset.tag;
      if (!sp.etiquetas.includes(tag)) {
        sp.etiquetas.push(tag);
        toast(`Etiqueta "#${tag}" añadida a ${sp.title}.`);
        syncAllViews();
      } else {
        toast(`La etiqueta "#${tag}" ya está activa en este espacio.`);
      }
    });
  });

  $('#form-add-tag')?.addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#input-new-tag');
    const tag = input.value.trim().replace(/^#/, '');
    if (!tag) return;
    const sp = getSpaceById(selectedEncSpaceId);
    if (!sp.etiquetas.includes(tag)) {
      sp.etiquetas.push(tag);
      toast(`Etiqueta "#${tag}" publicada en ${sp.title}.`);
      syncAllViews();
    }
    input.value = '';
  });

  $('#form-create-chat')?.addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#new-chat-title');
    const title = input.value.trim();
    if (!title) return;
    const sp = getSpaceById(selectedEncSpaceId);
    const newChat = {
      id: Date.now(),
      spaceId: sp.id,
      title,
      messages: [
        {
          author: 'Encargado de Turno',
          role: 'enc',
          time: 'Ahora',
          text: `Canal abierto para coordinar actividades y consultas sobre ${sp.title}.`
        }
      ]
    };
    chats.unshift(newChat);
    activeChatId = newChat.id;
    input.value = '';
    toast(`Chat "${title}" creado para ${sp.title}.`);
    syncAllViews();
  });

  $('#form-send-msg')?.addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#chat-msg-input');
    const text = input.value.trim();
    if (!text) return;
    const activeChat = chats.find(c => c.id === activeChatId);
    if (!activeChat) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

    activeChat.messages.push({
      author: 'Encargado de Campo',
      role: 'enc',
      time: timeStr,
      text
    });
    input.value = '';
    toast('Aviso enviado al chat vecinal.');
    syncAllViews();
  });

  /* ---------- Sincronización Global entre las 3 vistas ---------- */
  function syncAllViews() {
    renderMunicipalView();
    renderNeighborView();
    renderEncargadoView();
  }

  syncAllViews();
})();
