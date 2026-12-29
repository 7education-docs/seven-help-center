/* Centro de ayuda Educamos Argentina — app estática (sin servidor). Datos en data.js (window.DATA). */
(() => {
  const D = window.DATA, $ = s => document.querySelector(s), main = $('#main');
  const store = { get(k, d) { try { const v = localStorage.getItem('ca.' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
                  set(k, v) { try { localStorage.setItem('ca.' + k, JSON.stringify(v)); } catch {} } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = s => {
    const lines = esc(s).split('\n'); let out = '', tbl = [];
    const inl = t => t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
    const flush = () => { if (!tbl.length) return;
      const rows = tbl.filter(r => !/^\|[\s\-|]+\|$/.test(r));
      out += '<table class="md">' + rows.map((r, i) => '<tr>' + r.replace(/^\||\|$/g, '').split('|').map(c => i ? `<td>${inl(c.trim())}</td>` : `<th>${inl(c.trim())}</th>`).join('') + '</tr>').join('') + '</table>';
      tbl = []; };
    for (const l of lines) { if (/^\s*\|/.test(l)) { tbl.push(l.trim()); continue; } flush(); if (l.trim()) out += `<p>${inl(l)}</p>`; }
    flush(); return out;
  };
  const L = id => D.licoes.find(l => l.id === id), B = id => D.blocos.find(b => b.id === id), P = id => D.perfis.find(p => p.id === id);
  const feitos = () => store.get('feitos', {});
  const progresso = ids => { const f = feitos(); return ids.length ? Math.round(100 * ids.filter(i => f[i]).length / ids.length) : 0; };
  window.go = h => { location.hash = h; };
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  window.slug = q => norm(q).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const titulo = t => { document.title = (t ? t + ' · ' : '') + 'Centro de ayuda Educamos Argentina'; };

  // ---------- búsqueda con sinónimos ----------
  const SIN = { chamada: ['pasar lista', 'inasistencia', 'falta', 'asistencia'], falta: ['inasistencia', 'justificar', 'ausencia', 'chamada'],
    inasistencia: ['falta', 'chamada', 'ausencia'], nota: ['notas', 'calificacion', 'evaluacion', 'cargar'], notas: ['nota', 'calificacion', 'boletin'],
    calificacion: ['nota', 'notas', 'escala', 'literal'], boletin: ['notas', 'calificacion'],
    circular: ['comunicado', 'adjunto', 'documento'], comunicado: ['circular', 'aviso', 'noticia'], aviso: ['noticia', 'comunicado'], noticia: ['aviso', 'pagina principal'],
    autorizacion: ['salida', 'actividad', 'permiso'], salida: ['autorizacion', 'actividad'], felicitacion: ['reconocimiento', 'premio'],
    cuenta: ['estado de cuenta', 'deuda', 'pago', 'cobranza'], deuda: ['estado de cuenta', 'deudores', 'cobranza', 'aviso de deuda'], cobranza: ['pago', 'deuda', 'importar'], pago: ['cobranza', 'medios de pago', 'estado de cuenta'],
    factura: ['facturacion', 'lote', 'comprobante'], facturacion: ['factura', 'lote'], imputar: ['imputacion', 'cargo', 'concepto'], asignar: ['asignacion', 'concepto'], concepto: ['asignacion', 'imputacion', 'cuota'],
    actividad: ['extracurricular', 'taller', 'inscripcion'], extracurricular: ['actividad', 'inscripcion'], inscripcion: ['inscribir', 'anotar', 'registro', 'cupo'], inscribir: ['inscripcion', 'anotar'],
    cupo: ['inscripcion', 'maximo', 'registrados'], monitor: ['coordinador', 'valoracion'], evaluacion: ['evaluacion periodica', 'calificacion'],
    alumno: ['alumnos', 'usuarios', 'filtro'], usuario: ['usuarios', 'alumno'], filtro: ['filtros', 'alumno'], feriado: ['feriados', 'calendario', 'no habil'], calendario: ['feriado', 'promocion'],
    clima: ['clima emocional', 'bienestar', 'emocion'], encuesta: ['encuestas', 'respuestas'], biblioteca: ['libro', 'prestamo', 'catalogo'], prestamo: ['libro', 'biblioteca', 'ejemplar'], libro: ['prestamo', 'catalogo', 'ejemplar'],
    comedor: ['consumo', 'concepto'], consumo: ['comedor', 'taller'], incidencia: ['ausencia', 'retraso', 'peso'], retraso: ['tardanza', 'incidencia'], tardanza: ['retraso', 'llegada tarde'] };
  const INDEX = [];
  D.licoes.forEach(l => INDEX.push({ tipo: 'Lección', url: '#licao-' + l.id, t: l.titulo, d: l.objetivo, txt: norm([l.titulo, l.objetivo, l.tags.join(' '), l.passos.map(p => p.h + ' ' + p.t).join(' '), l.atencao, l.dica].join(' ')) }));
  D.faq.forEach((f, i) => INDEX.push({ tipo: 'Pregunta', url: '#faq-' + i, t: f.q, d: f.a, txt: norm(f.q + ' ' + f.a) }));
  D.glosario.forEach(g => INDEX.push({ tipo: 'Glosario', url: '#glosario', t: g[0], d: g[1], txt: norm(g[0] + ' ' + g[1]) }));
  function buscar(q) {
    const termos = norm(q).split(/\s+/).filter(w => w.length > 1);
    if (!termos.length) return [];
    return INDEX.map(it => {
      let s = 0;
      for (const w of termos) {
        const alts = [w, ...(SIN[w] || []), w.replace(/s$/, '')];
        let best = 0; for (const a of alts) { if (norm(it.t).includes(a)) best = Math.max(best, a === w ? 6 : 4); else if (it.txt.includes(a)) best = Math.max(best, a === w ? 2 : 1); }
        s += best;
      }
      return { ...it, s: s > 0 && it.tipo === 'Lección' ? s + .5 : s };
    }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  }
  const hl = (t, q) => { let h = esc(t); norm(q).split(/\s+/).filter(w => w.length > 2).forEach(w => { const i = norm(h).indexOf(w); if (i >= 0) h = h.slice(0, i) + '<mark>' + h.slice(i, i + w.length) + '</mark>' + h.slice(i + w.length); }); return h; };

  // ---------- componentes ----------
  const cardLicao = (l, i) => { const f = feitos()[l.id]; return `<a class="lrow ${f ? 'ok' : ''}" href="#licao-${l.id}"><span class="n">${f ? '✓' : (i ?? '')}</span><span><b>${esc(l.titulo)}</b><small>${esc(B(l.bloco).nome)} · ${l.min} min · ${esc(l.nivel)}</small></span></a>`; };
  const cardBloco = b => { const ls = D.licoes.filter(l => l.bloco === b.id), p = progresso(ls.map(l => l.id));
    return b.ativo && ls.length ? `<a class="card bloco-top" style="--c:${b.cor}" href="#bloco-${b.id}"><span class="ico">${b.icone}</span><h3>${esc(b.nome)}</h3><p>${esc(b.desc)}</p><p style="margin-top:10px"><span class="badge">${ls.length} lecciones</span> ${p ? `<span class="badge gr">${p}% completado</span>` : ''}</p><div class="bar"><i style="width:${p}%"></i></div></a>`
      : `<div class="card bloco-top off" style="--c:${b.cor}"><span class="ico">${b.icone}</span><h3>${esc(b.nome)}</h3><p>${esc(b.desc)}</p><p style="margin-top:10px"><span class="badge or">Próximamente</span></p></div>`; };
  const faqItem = (f, i) => `<details class="faq" id="faq-${i}"><summary>${esc(f.q)}</summary>${md(f.a)}</details>`;

  // ---------- páginas ----------
  function home() {
    titulo('');
    const pop = ['c1', 'e1', 'e2', 'x1', 'b1', 'g1'].map(L).filter(Boolean);
    main.innerHTML = `
    <div class="hero"><div class="wrap">
      <h1>¿En qué le ayudamos?</h1>
      <p>Pasos claros con capturas reales de la plataforma y respuestas rápidas para usar el Educamos en el día a día del colegio.</p>
      <form class="bigsearch" role="search" onsubmit="event.preventDefault(); go('#busqueda-' + slug(this.q.value))">
        <input name="q" placeholder="Ej.: pasar lista, cargar notas, inscribir a una actividad" aria-label="Buscar"><button>Buscar</button></form>
      <div class="chips">${['pasar lista', 'cargar notas', 'justificar', 'inscripción', 'estado de cuenta', 'facturar', 'circular', 'préstamo'].map(c => `<a class="chip" href="#busqueda-${slug(c)}">${c}</a>`).join('')}</div>
    </div></div>
    <div class="wrap">
      <section class="blk"><h2 class="sec">Empiece por su función</h2><p class="sub">Recorridos con las lecciones en orden para cada perfil.</p>
        <div class="grid g4">${D.perfis.map(p => { const ls = D.licoes.filter(l => l.perfis.includes(p.id)); const pr = progresso(ls.map(l => l.id));
          return ls.length ? `<a class="card" href="#perfil-${p.id}"><span class="ico">${p.icone}</span><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p><p style="margin-top:8px"><span class="badge">${ls.length} lecciones</span></p><div class="bar"><i style="width:${pr}%"></i></div></a>`
            : `<div class="card off"><span class="ico">${p.icone}</span><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p></div>`; }).join('')}</div></section>
      <section class="blk"><h2 class="sec">Temas</h2><p class="sub">Los módulos de la plataforma, con sus lecciones.</p>
        <div class="grid g3">${D.blocos.map(cardBloco).join('')}</div></section>
      <section class="blk"><h2 class="sec">Lecciones más consultadas</h2><p class="sub">Para empezar rápido.</p><div class="lista">${pop.map((l, i) => cardLicao(l, i + 1)).join('')}</div></section>
      <section class="blk"><h2 class="sec">Preguntas frecuentes</h2><p class="sub"><a href="#preguntas">Ver todas →</a></p>${D.faq.slice(0, 4).map(faqItem).join('')}</section>
      <section class="blk"><h2 class="sec">Novedades</h2>${D.novidades.map(n => `<p><span class="badge">${esc(n[0])}</span> ${esc(n[1])}</p>`).join('')}</section>
    </div>`;
  }
  function perfis() { titulo('Perfiles'); main.innerHTML = `<div class="wrap"><section class="blk"><h2 class="sec">Perfiles</h2><p class="sub">Elija su función y siga las lecciones en orden.</p><div class="grid g4">${D.perfis.map(p => { const ls = D.licoes.filter(l => l.perfis.includes(p.id)); return ls.length ? `<a class="card" href="#perfil-${p.id}"><span class="ico">${p.icone}</span><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p><div class="bar"><i style="width:${progresso(ls.map(l => l.id))}%"></i></div></a>` : `<div class="card off"><span class="ico">${p.icone}</span><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p></div>`; }).join('')}</div></section></div>`; }
  function perfil(id) { const p = P(id); if (!p) return home(); titulo('Perfil ' + p.nome); const ls = D.licoes.filter(l => l.perfis.includes(id)); const pr = progresso(ls.map(l => l.id));
    main.innerHTML = `<div class="wrap"><section class="blk"><div class="crumbs"><a href="#inicio">Inicio</a> › <a href="#perfiles">Perfiles</a></div><h2 class="sec">${p.icone} Perfil: ${esc(p.nome)}</h2><p class="sub">${esc(p.desc)} · ${ls.length} lecciones · unos ${ls.reduce((a, l) => a + l.min, 0)} minutos</p><div class="bar" style="max-width:420px"><i style="width:${pr}%"></i></div><p class="sub" style="margin-top:6px">${pr}% completado</p><div class="lista">${ls.map((l, i) => cardLicao(l, i + 1)).join('')}</div></section></div>`; }
  function bloques() { titulo('Temas'); main.innerHTML = `<div class="wrap"><section class="blk"><h2 class="sec">Temas</h2><p class="sub">Módulos de la plataforma. Los marcados «Próximamente» llegan en una próxima entrega.</p><div class="grid g3">${D.blocos.map(cardBloco).join('')}</div></section></div>`; }
  function bloque(id) { const b = B(id); if (!b) return home(); titulo(b.nome); const ls = D.licoes.filter(l => l.bloco === id);
    main.innerHTML = `<div class="wrap"><section class="blk"><div class="crumbs"><a href="#inicio">Inicio</a> › <a href="#temas">Temas</a></div><h2 class="sec">${b.icone} ${esc(b.nome)}</h2><p class="sub">${esc(b.desc)}</p><div class="bar" style="max-width:420px"><i style="width:${progresso(ls.map(l => l.id))}%"></i></div><div class="lista" style="margin-top:18px">${ls.map((l, i) => cardLicao(l, i + 1)).join('')}</div></section></div>`; }
  function licao(id) {
    const l = L(id); if (!l) return home(); const b = B(l.bloco); titulo(l.titulo);
    const irmas = D.licoes.filter(x => x.bloco === l.bloco), i = irmas.indexOf(l), ant = irmas[i - 1], prox = irmas[i + 1];
    const f = feitos();
    const shot = (st) => { const s = D.shots[st.img]; if (!s) return ''; return `<div class="shot" data-img="${st.img}"><img src="img/${s.f}.png" alt="Pantalla: ${esc(st.h)}" decoding="async" width="${s.w}" height="${s.h}">${(s.pts || []).map((p, k) => `<span class="mk" style="left:${p[0]}%;top:${p[1]}%">${k + 1}</span>`).join('')}</div>${st.m && s.pts && s.pts.length ? `<ol class="legend">${st.m.slice(0, s.pts.length).map((t, k) => `<li><span>${k + 1}</span>${esc(t)}</li>`).join('')}</ol>` : ''}`; };
    main.innerHTML = `<div class="wrap lesson">
      <aside class="side" aria-label="Lecciones del tema"><div class="crumbs"><a href="#bloco-${b.id}">${b.icone} ${esc(b.nome)}</a></div>
        ${irmas.map(x => `<a class="${x.id === id ? 'on' : ''} ${f[x.id] ? 'ok' : ''}" href="#licao-${x.id}">${esc(x.titulo)}</a>`).join('')}</aside>
      <article>
        <div class="crumbs"><a href="#inicio">Inicio</a> › <a href="#bloco-${b.id}">${esc(b.nome)}</a></div>
        <h1>${esc(l.titulo)}</h1>
        <div class="meta"><span class="badge">⏱ ${l.min} min</span><span class="badge">${esc(l.nivel)}</span>${l.perfis.map(p => `<a class="badge or" style="text-decoration:none" href="#perfil-${p}">${esc(P(p).nome)}</a>`).join('')}${f[id] ? '<span class="badge gr">✓ Completada</span>' : ''}</div>
        <div class="obj"><b>Objetivo:</b> ${esc(l.objetivo)}</div>
        <h2 class="sec" style="margin-top:6px">Paso a paso</h2>
        <div class="steps">${l.passos.map((st, k) => `<section class="step"><h3>${esc(st.h)}</h3>${st.img ? shot(st) : ''}${md(st.t)}</section>`).join('')}</div>
        ${l.atencao ? `<div class="call warn" role="note"><span>⚠️</span><div><b>Atención</b>${esc(l.atencao)}</div></div>` : ''}
        ${l.dica ? `<div class="call tip" role="note"><span>💡</span><div><b>Consejo de uso</b>${esc(l.dica)}</div></div>` : ''}
        <div class="quiz" id="quiz"><h2>Prueba rápida</h2><p class="sub" style="margin:0">Tres preguntas para afianzar lo aprendido.</p>
          ${l.quiz.map((q, k) => `<div class="q" data-c="${q.c}"><p>${k + 1}. ${esc(q.q)}</p>${q.o.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}<div class="qf" aria-live="polite"></div></div>`).join('')}</div>
        <div class="done"><div><b style="font-size:18px">¿Ya lo sabés hacer?</b><br><span style="opacity:.8">Marcá la lección como completada para seguir tu progreso.</span></div><button class="tbtn" id="ok">${f[id] ? '✓ Completada' : 'Marcar como completada'}</button></div>
        <p class="fb">¿Te resultó útil? <button class="tbtn util" data-v="1">👍 Sí</button> <button class="tbtn util" data-v="0">👎 No</button> <span id="fbm"></span></p>
        <div class="pn">${ant ? `<a class="res" href="#licao-${ant.id}"><small>← Anterior</small><br><b>${esc(ant.titulo)}</b></a>` : '<span></span>'}${prox ? `<a class="res" style="text-align:right" href="#licao-${prox.id}"><small>Siguiente →</small><br><b>${esc(prox.titulo)}</b></a>` : ''}</div>
      </article></div>`;
    document.querySelectorAll('.q').forEach(q => q.querySelectorAll('.opt').forEach(o => o.onclick = () => {
      const c = +q.dataset.c, j = +o.dataset.j; q.querySelectorAll('.opt').forEach(x => x.classList.remove('right', 'wrong'));
      o.classList.add(j === c ? 'right' : 'wrong'); if (j !== c) q.querySelectorAll('.opt')[c].classList.add('right');
      q.querySelector('.qf').textContent = j === c ? '✓ ¡Correcto!' : 'Casi. La respuesta correcta está en verde.'; }));
    $('#ok').onclick = () => { const fe = feitos(); fe[id] = !fe[id]; store.set('feitos', fe); licao(id); };
    document.querySelectorAll('.util').forEach(b => b.onclick = () => { const u = store.get('util', {}); u[id] = +b.dataset.v; store.set('util', u); $('#fbm').textContent = '¡Gracias por tu opinión!'; });
    document.querySelectorAll('.shot').forEach(s => s.onclick = () => { const lb = document.createElement('div'); lb.className = 'lb'; lb.innerHTML = s.outerHTML; lb.onclick = () => lb.remove(); document.body.appendChild(lb); });
    window.scrollTo(0, 0);
  }
  function busqueda(q) {
    titulo('Búsqueda'); const r = buscar(q); if ($('#hq')) $('#hq').value = q;
    main.innerHTML = `<div class="wrap"><section class="blk"><h2 class="sec">Resultados para «${esc(q)}»</h2><p class="sub">${r.length} resultado(s)</p>
      <div class="lista">${r.map(x => `<a class="res" href="${x.url}"><span class="badge ${x.tipo === 'Lección' ? '' : 'or'}">${x.tipo}</span> <b>${hl(x.t, q)}</b><p>${hl(x.d.slice(0, 180), q)}</p></a>`).join('') ||
      `<div class="card"><h3>Sin resultados</h3><p>Pruebe con otra palabra (por ejemplo «pasar lista», «notas», «circular») o revise las <a href="#preguntas">preguntas frecuentes</a>.</p></div>`}</div></section></div>`;
  }
  function preguntas(i) { titulo('Preguntas frecuentes'); main.innerHTML = `<div class="wrap"><section class="blk"><h2 class="sec">Preguntas frecuentes</h2><p class="sub">Respuestas rápidas por tema.</p>${D.blocos.filter(b => D.faq.some(f => f.b === b.id)).map(b => `<h3 style="color:var(--navy)">${b.icone} ${esc(b.nome)}</h3>${D.faq.map((f, k) => f.b === b.id ? faqItem(f, k) : '').join('')}`).join('')}</section></div>`;
    if (i != null) { const d = $('#faq-' + i); if (d) { d.open = true; d.scrollIntoView({ block: 'center' }); } } }
  function glosario() { titulo('Glosario'); main.innerHTML = `<div class="wrap"><section class="blk"><h2 class="sec">Glosario</h2><p class="sub">Términos de la plataforma y de la vida escolar.</p><dl class="glos">${D.glosario.map(g => `<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join('')}</dl></section></div>`; }

  function rota() {
    const h = location.hash.slice(1) || 'inicio', i = h.indexOf('-'), a = i < 0 ? h : h.slice(0, i), b = i < 0 ? '' : h.slice(i + 1);
    document.documentElement.classList.toggle('home', a === 'inicio');
    ({ inicio: home, perfiles: perfis, perfil: () => perfil(b), temas: bloques, bloco: () => bloque(b), licao: () => licao(b), busqueda: () => busqueda(b.replace(/-/g, ' ')), preguntas: () => preguntas(b || null), faq: () => preguntas(b || null), glosario }[a] || home)();
    main.focus({ preventScroll: true });
  }
  addEventListener('hashchange', rota); rota();
  addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $('#hq')?.focus(); } if (e.key === 'Escape') document.querySelector('.lb')?.remove(); });
})();
