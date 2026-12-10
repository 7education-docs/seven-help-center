// Centro de ayuda Educamos Argentina: renderizado de la portada, módulos y perfiles desde data.js.
(() => {
  const D = window.DATA;
  const main = document.getElementById('main');
  const input = document.getElementById('hq');
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const AVISO = '<span class="badge or">Guía en preparación</span>';

  const modulo = id => D.modulos.find(m => m.id === id);
  const perfil = id => D.perfiles.find(p => p.id === id);

  function portada() {
    document.title = 'Centro de ayuda Educamos Argentina';
    main.innerHTML = `
      <section class="hero"><div class="wrap">
        <h1>Centro de ayuda Educamos</h1>
        <p>Educamos es la plataforma de gestión escolar con IA de Seven Education. Acá encontrás guías para cada módulo y para cada perfil de usuario.</p>
      </div></section>
      <div class="wrap">
        <section class="blk" id="modulos">
          <h2 class="sec">Módulos de la plataforma</h2>
          <p class="sub">Las secciones coinciden con el menú de Educamos.</p>
          <div class="grid g4">
            ${D.modulos.map(m => `
              <a class="card bloco-top" href="#modulo-${m.id}">
                <div class="ico">${m.icono}</div>
                <h3>${esc(m.nombre)}</h3>
                <p>${esc(m.desc)}</p>
                <p class="badge" style="margin-top:10px">${m.secciones.length} secciones</p>
              </a>`).join('')}
          </div>
        </section>
        <section class="blk" id="perfiles">
          <h2 class="sec">Guías por perfil</h2>
          <p class="sub">Elegí tu perfil para ver los temas que te corresponden.</p>
          <div class="grid g3">
            ${D.perfiles.map(p => `
              <a class="card" href="#perfil-${p.id}">
                <div class="ico">${p.icono}</div>
                <h3>${esc(p.nombre)}</h3>
                <p>${p.temas.length} temas</p>
              </a>`).join('')}
          </div>
        </section>
        <section class="blk" id="recursos">
          <h2 class="sec">Informes y recursos</h2>
          <div class="grid g3">
            <div class="card"><h3>Informes</h3><p>${D.informes.map(esc).join(' · ')}</p></div>
            <div class="card"><h3>Recursos</h3><p>${D.recursos.map(esc).join(' · ')}</p></div>
          </div>
        </section>
      </div>`;
  }

  function paginaModulo(m) {
    document.title = m.nombre + ' · Centro de ayuda Educamos Argentina';
    main.innerHTML = `<div class="wrap"><section class="blk">
      <div class="crumbs"><a href="#inicio">Inicio</a> › ${esc(m.nombre)}</div>
      <h2 class="sec">${m.icono} ${esc(m.nombre)}</h2>
      <p class="sub">${esc(m.desc)}</p>
      <div class="grid g3">
        ${m.secciones.map(s => `
          <div class="card">
            <h3>${esc(s)}</h3>
            ${AVISO}
          </div>`).join('')}
      </div>
    </section></div>`;
  }

  function paginaPerfil(p) {
    document.title = p.nombre + ' · Centro de ayuda Educamos Argentina';
    main.innerHTML = `<div class="wrap"><section class="blk">
      <div class="crumbs"><a href="#inicio">Inicio</a> › ${esc(p.nombre)}</div>
      <h2 class="sec">${p.icono} ${esc(p.nombre)}</h2>
      <p class="sub">Temas para este perfil.</p>
      <div class="grid g3">
        ${p.temas.map(t => `
          <div class="card">
            <h3>${esc(t)}</h3>
            ${AVISO}
          </div>`).join('')}
      </div>
    </section></div>`;
  }

  function busqueda(q) {
    const termino = norm(q.trim());
    document.title = 'Buscar · Centro de ayuda Educamos Argentina';
    const hits = [];
    D.modulos.forEach(m => {
      if (norm(m.nombre).includes(termino)) hits.push({ t: m.nombre, href: '#modulo-' + m.id, tipo: 'Módulo' });
      m.secciones.forEach(s => { if (norm(s).includes(termino)) hits.push({ t: s, href: '#modulo-' + m.id, tipo: m.nombre }); });
    });
    D.perfiles.forEach(p => {
      if (norm(p.nombre).includes(termino)) hits.push({ t: p.nombre, href: '#perfil-' + p.id, tipo: 'Perfil' });
      p.temas.forEach(t => { if (norm(t).includes(termino)) hits.push({ t, href: '#perfil-' + p.id, tipo: p.nombre }); });
    });
    main.innerHTML = `<div class="wrap"><section class="blk">
      <h2 class="sec">Resultados para “${esc(q)}”</h2>
      <p class="sub">${hits.length} resultado${hits.length === 1 ? '' : 's'}</p>
      <div class="lista">
        ${hits.map(h => `<a class="res" href="${h.href}"><b>${esc(h.t)}</b><p>${esc(h.tipo)}</p></a>`).join('') || '<p>No encontramos temas con ese nombre.</p>'}
      </div>
    </section></div>`;
  }

  function rota() {
    const h = location.hash.slice(1) || 'inicio';
    const [tipo, ...resto] = h.split('-');
    const id = resto.join('-');
    document.documentElement.classList.toggle('home', h === 'inicio');
    if (tipo === 'modulo' && modulo(id)) paginaModulo(modulo(id));
    else if (tipo === 'perfil' && perfil(id)) paginaPerfil(perfil(id));
    else portada();
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  $('#hq').closest('form').addEventListener('submit', e => {
    e.preventDefault();
    const q = input.value.trim();
    if (q) busqueda(q);
  });
  addEventListener('keydown', e => {
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
  });
  addEventListener('hashchange', rota);
  rota();
})();
