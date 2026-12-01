/* Central de Ajuda Educamos — app estática (sem servidor). Dados em data.js (window.DATA). */
(() => {
  const D = window.DATA, $ = s => document.querySelector(s), main = $('#main');
  const store = { get(k, d) { try { const v = localStorage.getItem('ca.' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
                  set(k, v) { try { localStorage.setItem('ca.' + k, JSON.stringify(v)); } catch {} } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = s => {
    const lines = esc(s).split('\n'); let out = '', tbl = [];
    const inl = t => t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
    const flush = () => { if (!tbl.length) return; const rows = tbl.filter(r => !/^\|?\s*-+/.test(r.replace(/\|/g, '').trim() ? r : '-')).filter(r => !/^\|[\s\-|]+\|$/.test(r));
      out += '<table class="md">' + rows.map((r, i) => '<tr>' + r.replace(/^\||\|$/g, '').split('|').map(c => i ? `<td>${inl(c.trim())}</td>` : `<th>${inl(c.trim())}</th>`).join('') + '</tr>').join('') + '</table>'; tbl = []; };
    for (const l of lines) { if (/^\s*\|/.test(l)) { tbl.push(l.trim()); continue; } flush(); if (l.trim()) out += `<p>${inl(l)}</p>`; }
    flush(); return out;
  };
  const L = id => D.licoes.find(l => l.id === id), B = id => D.blocos.find(b => b.id === id), P = id => D.perfis.find(p => p.id === id);
  const feitos = () => store.get('feitos', {});
  const progresso = ids => { const f = feitos(); return ids.length ? Math.round(100 * ids.filter(i => f[i]).length / ids.length) : 0; };
  window.go = h => { location.hash = h; };
  window.slug = q => norm(q).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const titulo = t => { document.title = (t ? t + ' · ' : '') + 'Central de Ajuda Educamos'; };

  // ---------- busca com sinônimos ----------
  const SIN = { chamada: ['frequencia', 'presenca', 'falta', 'passar lista', 'diario'], frequencia: ['chamada', 'falta'], falta: ['chamada', 'justificar', 'ausencia'],
    nota: ['notas', 'avaliacao', 'boletim', 'media', 'lancar'], notas: ['nota', 'boletim', 'media'], boletim: ['notas', 'publicacao', 'conselho'],
    circular: ['comunicado', 'anexo', 'documento'], comunicado: ['circular', 'aviso'], aviso: ['avisos', 'mural', 'comunicado'],
    autorizacao: ['passeio', 'saida', 'excursao', 'termo'], passeio: ['autorizacao', 'saida pedagogica'], mensagem: ['email', 'e-mail', 'correio'],
    email: ['mensagem', 'notificacao'], idioma: ['portugues', 'lingua', 'espanhol'], bncc: ['curriculo', 'habilidade', 'competencia'],
    senha: ['acesso', 'credenciais', 'login'],
    mensalidade: ['mensalidades', 'cobranca', 'contas a receber', 'pagamento'], mensalidades: ['mensalidade', 'cobranca'], pagamento: ['receber', 'baixa', 'pix', 'mensalidade'],
    pix: ['pagamento', 'receber'], boleto: ['boletos', 'remessa', 'retorno', 'banco'], boletos: ['boleto', 'remessa'], desconto: ['bolsa', 'beneficios'], bolsa: ['desconto', 'beneficios', 'filantropia'],
    nota: ['notas', 'nota fiscal', 'nfs-e'], fiscal: ['nota fiscal', 'nfs-e'], despesa: ['contas a pagar', 'fornecedor'], fornecedor: ['fornecedores', 'contas a pagar'], inadimplencia: ['devedores', 'atraso', 'vencidas'], caixa: ['caixas', 'fechamento'],
    matricula: ['rematricula', 'inscricoes', 'admissao', 'vagas'], rematricula: ['matricula', 'inscricoes'], familia: ['responsavel', 'pais', 'meu espaco', 'aplicativo'], pais: ['familia', 'responsavel'],
    clima: ['clima emocional', 'bem-estar', 'emocoes'], emocional: ['clima emocional', 'bem-estar'], orientacao: ['orientacao educacional', 'acompanhamento', 'tutor'],
    declaracao: ['secretaria virtual', 'protocolo'],
    teams: ['microsoft', 'office 365', 'o365'], microsoft: ['teams', 'office 365', 'o365'], google: ['classroom', 'workspace'], classroom: ['google', 'workspace'], licenca: ['licencas', 'conteudo digital'], licencas: ['licenca'],
    perfil: ['perfis', 'permissoes', 'seguranca'], permissao: ['perfis', 'permissoes'], importar: ['importacao', 'planilha'], usuario: ['usuarios', 'ficha'], '2fa': ['dupla autenticacao'], protocolo: ['secretaria virtual'], pesquisa: ['pesquisas', 'satisfacao'], dados: ['analise de dados', 'indicadores', 'acessos'], app: ['aplicativo', 'familia'], recuperacao: ['exame', 'media'], conselho: ['junta', 'conselho de classe'], planejamento: ['programacoes', 'plano de aula'] };
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const INDEX = [];
  D.licoes.forEach(l => INDEX.push({ tipo: 'Lição', url: '#licao-' + l.id, t: l.titulo, d: l.objetivo, txt: norm([l.titulo, l.objetivo, l.tags.join(' '), l.passos.map(p => p.h + ' ' + p.t).join(' '), l.atencao, l.dica].join(' ')) }));
  D.faq.forEach((f, i) => INDEX.push({ tipo: 'Pergunta', url: '#faq-' + i, t: f.q, d: f.a.replace(/\*\*/g, ''), txt: norm(f.q + ' ' + f.a) }));
  D.glossario.forEach(g => INDEX.push({ tipo: 'Glossário', url: '#glossario', t: g[0], d: g[1], txt: norm(g[0] + ' ' + g[1]) }));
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
      return { ...it, s: s + (it.tipo === 'Lição' ? .5 : 0) };
    }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  }
  const hl = (t, q) => { let h = esc(t); norm(q).split(/\s+/).filter(w => w.length > 2).forEach(w => { const i = norm(h).indexOf(w); if (i >= 0) h = h.slice(0, i) + '<mark>' + h.slice(i, i + w.length) + '</mark>' + h.slice(i + w.length); }); return h; };

  // ---------- componentes ----------
  const cardLicao = (l, i) => { const f = feitos()[l.id]; return `<a class="lrow ${f ? 'ok' : ''}" href="#licao-${l.id}"><span class="n">${f ? '✓' : (i ?? '')}</span><span><b>${esc(l.titulo)}</b><small>${esc(B(l.bloco).nome)} · ${l.min} min · ${l.nivel}</small></span><span class="play">${l.video ? '▶ vídeo' : ''}</span></a>`; };
  const cardBloco = b => { const ls = D.licoes.filter(l => l.bloco === b.id), p = progresso(ls.map(l => l.id));
    return b.ativo ? `<a class="card bloco-top" style="--c:${b.cor}" href="#bloco-${b.id}"><span class="ico">${b.icone}</span><h3>${esc(b.nome)}</h3><p>${esc(b.desc)}</p><p style="margin-top:10px"><span class="badge">${ls.length} lições</span> ${p ? `<span class="badge gr">${p}% concluído</span>` : ''}</p><div class="bar"><i style="width:${p}%"></i></div></a>`
      : `<div class="card bloco-top off" style="--c:${b.cor}"><span class="ico">${b.icone}</span><h3>${esc(b.nome)}</h3><p>${esc(b.desc)}</p><p style="margin-top:10px"><span class="badge or">Em breve</span></p></div>`; };

  // ---------- páginas ----------
  function home() {
    titulo('');
    const pop = ['a7', 'fa1', 'f2', 'd1', 'a5', 'fa2'].map(L);
    main.innerHTML = `
    <div class="hero"><div class="wrap">
      <h1>Como podemos ajudar?</h1>
      <p>Tutoriais em vídeo com legendas, passo a passo com telas reais e respostas rápidas para usar o Educamos no dia a dia do colégio.</p>
      <form class="bigsearch" role="search" onsubmit="event.preventDefault(); go('#busca-' + slug(this.q.value))">
        <input name="q" placeholder="Ex.: fazer a chamada, lançar notas, enviar circular" aria-label="Buscar"><button>Buscar</button></form>
      <div class="chips">${['chamada', 'lançar notas', 'boletim', 'matrícula', 'mensalidade', 'PIX', 'clima emocional', 'circular'].map(c => `<a class="chip" href="#busca-${slug(c)}">${c}</a>`).join('')}</div>
    </div></div>
    <div class="wrap">
      <section class="blk"><h2 class="sec">Comece pela sua função</h2><p class="sub">Trilhas com as lições na ordem certa para cada perfil.</p>
        <div class="grid g4">${D.perfis.map(p => { const ls = D.licoes.filter(l => l.perfis.includes(p.id)); const pr = progresso(ls.map(l => l.id));
          return ls.length ? `<a class="card" href="#trilha-${p.id}"><span class="ico">${p.icone}</span><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p><p style="margin-top:8px"><span class="badge">${ls.length} lições</span></p><div class="bar"><i style="width:${pr}%"></i></div></a>`
            : `<div class="card off"><span class="ico">${p.icone}</span><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p></div>`; }).join('')}</div></section>
      <section class="blk"><h2 class="sec">Cursos por tema</h2><p class="sub">Os seis blocos estão completos: Gestão acadêmica, Comunicação, Gestão financeira, Famílias e alunos, Dados e relatórios, e Administração e TI.</p>
        <div class="grid g3">${D.blocos.map(cardBloco).join('')}</div></section>
      <section class="blk"><h2 class="sec">Mais procurados</h2><p class="sub">As tarefas que mais geram dúvidas no suporte.</p><div class="lista">${pop.map((l, i) => cardLicao(l, i + 1)).join('')}</div></section>
      <section class="blk"><h2 class="sec">Perguntas frequentes</h2><p class="sub"><a href="#faq">Ver todas →</a></p>${D.faq.slice(0, 5).map(faqItem).join('')}</section>
      <section class="blk"><h2 class="sec">Novidades</h2>${D.novidades.map(n => `<p><span class="badge">${esc(n[0])}</span> ${esc(n[1])}</p>`).join('')}</section>
    </div>`;
  }
  const faqItem = (f, i) => `<details class="faq" id="faq-${i}"><summary>${esc(f.q)}</summary>${md(f.a)}</details>`;
  function trilhas() { titulo('Trilhas'); main.innerHTML = `<div class="wrap"><section class="blk"><h2 class="sec">Trilhas por perfil</h2><p class="sub">Escolha sua função e siga as lições em ordem.</p><div class="grid g4">${D.perfis.map(p => { const ls = D.licoes.filter(l => l.perfis.includes(p.id)); return ls.length ? `<a class="card" href="#trilha-${p.id}"><span class="ico">${p.icone}</span><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p><div class="bar"><i style="width:${progresso(ls.map(l => l.id))}%"></i></div></a>` : `<div class="card off"><span class="ico">${p.icone}</span><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p></div>`; }).join('')}</div></section></div>`; }
  function trilha(id) { const p = P(id); if (!p) return home(); titulo('Trilha ' + p.nome); const ls = D.licoes.filter(l => l.perfis.includes(id)); const pr = progresso(ls.map(l => l.id));
    main.innerHTML = `<div class="wrap"><section class="blk"><div class="crumbs"><a href="#inicio">Início</a> › <a href="#trilhas">Trilhas</a></div><h2 class="sec">${p.icone} Trilha: ${esc(p.nome)}</h2><p class="sub">${esc(p.desc)} · ${ls.length} lições · cerca de ${ls.reduce((a, l) => a + l.min, 0)} minutos</p><div class="bar" style="max-width:420px"><i style="width:${pr}%"></i></div><p class="sub" style="margin-top:6px">${pr}% concluído</p><div class="lista">${ls.map((l, i) => cardLicao(l, i + 1)).join('')}</div></section></div>`; }
  function blocos() { titulo('Cursos'); main.innerHTML = `<div class="wrap"><section class="blk"><h2 class="sec">Cursos por tema</h2><p class="sub">Seis blocos temáticos. Os marcados "Em breve" chegam nas próximas entregas.</p><div class="grid g3">${D.blocos.map(cardBloco).join('')}</div></section></div>`; }
  function bloco(id) { const b = B(id); if (!b) return home(); titulo(b.nome); const ls = D.licoes.filter(l => l.bloco === id); const grupos = [...new Set(ls.map(l => l.grupo || 'Lições'))];
    main.innerHTML = `<div class="wrap"><section class="blk"><div class="crumbs"><a href="#inicio">Início</a> › <a href="#blocos">Cursos</a></div><h2 class="sec">${b.icone} ${esc(b.nome)}</h2><p class="sub">${esc(b.desc)}</p><div class="bar" style="max-width:420px"><i style="width:${progresso(ls.map(l => l.id))}%"></i></div>${grupos.map(g => `<h3 style="margin:26px 0 10px;color:var(--navy)">${esc(g)}</h3><div class="lista">${ls.filter(l => (l.grupo || 'Lições') === g).map((l, i) => cardLicao(l, i + 1)).join('')}</div>`).join('')}</section></div>`; }
  function licao(id) {
    const l = L(id); if (!l) return home(); const b = B(l.bloco); titulo(l.titulo);
    const irmas = D.licoes.filter(x => x.bloco === l.bloco), i = irmas.indexOf(l), ant = irmas[i - 1], prox = irmas[i + 1] || D.licoes[D.licoes.indexOf(l) + 1];
    const f = feitos();
    const shot = (st) => { const s = D.shots[st.img]; if (!s) return ''; return `<div class="shot" data-img="${st.img}"><img src="img/${s.f || st.img}.png" alt="Tela: ${esc(st.h)}" decoding="async" width="${s.w}" height="${s.h}">${(s.pts || []).map((p, k) => `<span class="mk" style="left:${p[0]}%;top:${p[1]}%">${k + 1}</span>`).join('')}</div>${st.m && s.pts && s.pts.length ? `<ol class="legend">${st.m.slice(0, s.pts.length).map((t, k) => `<li><span>${k + 1}</span>${esc(t)}</li>`).join('')}</ol>` : ''}`; };
    main.innerHTML = `<div class="wrap lesson">
      <aside class="side" aria-label="Lições do curso"><div class="crumbs"><a href="#bloco-${b.id}">${b.icone} ${esc(b.nome)}</a></div>
        ${[...new Set(irmas.map(x => x.grupo || 'Lições'))].map(g => `<h4>${esc(g)}</h4>${irmas.filter(x => (x.grupo || 'Lições') === g).map(x => `<a class="${x.id === id ? 'on' : ''} ${f[x.id] ? 'ok' : ''}" href="#licao-${x.id}">${esc(x.titulo)}</a>`).join('')}`).join('')}</aside>
      <article>
        <div class="crumbs"><a href="#inicio">Início</a> › <a href="#bloco-${b.id}">${esc(b.nome)}</a>${l.grupo ? ' › ' + esc(l.grupo) : ''}</div>
        <h1>${esc(l.titulo)}</h1>
        <div class="meta"><span class="badge">⏱ ${l.min} min</span><span class="badge">${l.nivel}</span>${l.perfis.map(p => `<a class="badge or" style="text-decoration:none" href="#trilha-${p}">${esc(P(p).nome)}</a>`).join('')}${f[id] ? '<span class="badge gr">✓ Concluída</span>' : ''}</div>
        <div class="obj"><b>Ao final você vai saber:</b> ${esc(l.objetivo)}</div>
        ${l.video ? `<div class="player"><video id="vid" controls preload="metadata" playsinline poster="${l.video.poster || ''}"><source src="${l.video.src}" type="video/mp4"></video></div>
          <div class="pctl"><button class="tbtn" id="cc" aria-pressed="true" title="Legendas">CC Legendas</button>
            <span>Velocidade</span>${[0.75, 1, 1.25, 1.5].map(v => `<button class="tbtn sp" data-v="${v}" aria-pressed="${v === 1}">${v}×</button>`).join('')}
            <span style="margin-left:auto">🎧 Narração em português · legendas ativáveis</span></div>` : ''}
        <h2 class="sec" style="margin-top:6px">Passo a passo</h2>
        <div class="steps">${l.passos.map(st => `<section class="step"><h3>${esc(st.h)}</h3>${md(st.t)}${st.img ? shot(st) : ''}</section>`).join('')}</div>
        ${l.demo ? `<div class="call info" role="note"><span>ℹ️</span><div><b>Ambiente de demonstração</b>${esc(l.demo)}</div></div>` : ''}
        ${l.atencao ? `<div class="call warn" role="note"><span>⚠️</span><div><b>Atenção</b>${esc(l.atencao)}</div></div>` : ''}
        ${l.dica ? `<div class="call tip" role="note"><span>💡</span><div><b>Dica de quem usa</b>${esc(l.dica)}</div></div>` : ''}
        <div class="quiz" id="quiz"><h2>Teste rápido</h2><p class="sub" style="margin:0">Três perguntas para fixar o que você aprendeu.</p>
          ${l.quiz.map((q, k) => `<div class="q" data-c="${q.c}"><p>${k + 1}. ${esc(q.q)}</p>${q.o.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}<div class="qf" aria-live="polite"></div></div>`).join('')}</div>
        <div class="done"><div><b style="font-size:18px">Já sei fazer!</b><br><span style="opacity:.8">Marque a lição como concluída para acompanhar seu progresso.</span></div><button class="tbtn" id="ok">${f[id] ? '✓ Concluída' : 'Marcar como concluída'}</button></div>
        <p class="fb">Esta lição foi útil? <button class="tbtn util" data-v="1">👍 Sim</button> <button class="tbtn util" data-v="0">👎 Não</button> <span id="fbm"></span></p>
        <div class="pn">${ant ? `<a class="res" href="#licao-${ant.id}"><small>← Anterior</small><br><b>${esc(ant.titulo)}</b></a>` : '<span></span>'}${prox ? `<a class="res" style="text-align:right" href="#licao-${prox.id}"><small>Próxima →</small><br><b>${esc(prox.titulo)}</b></a>` : ''}</div>
      </article></div>`;
    // vídeo: legendas via Blob (funciona também abrindo o arquivo local)
    const v = $('#vid');
    if (v && l.video.vtt) {
      const tr = document.createElement('track'); tr.kind = 'subtitles'; tr.srclang = 'pt-BR'; tr.label = 'Português'; tr.default = true;
      tr.src = URL.createObjectURL(new Blob([l.video.vtt], { type: 'text/vtt' })); v.appendChild(tr);
      const ccOn = store.get('cc', true); const setCC = on => { for (const t of v.textTracks) t.mode = on ? 'showing' : 'hidden'; $('#cc').setAttribute('aria-pressed', on); store.set('cc', on); };
      v.addEventListener('loadedmetadata', () => setCC(ccOn)); setTimeout(() => setCC(ccOn), 300);
      $('#cc').onclick = () => setCC($('#cc').getAttribute('aria-pressed') !== 'true');
      const sp = store.get('vel', 1); v.playbackRate = sp; document.querySelectorAll('.sp').forEach(b => { b.setAttribute('aria-pressed', +b.dataset.v === sp); b.onclick = () => { v.playbackRate = +b.dataset.v; store.set('vel', +b.dataset.v); document.querySelectorAll('.sp').forEach(x => x.setAttribute('aria-pressed', x === b)); }; });
      v.addEventListener('ended', () => { if (!feitos()[id]) $('#ok').classList.add('pulse'); });
    }
    document.querySelectorAll('.q').forEach(q => q.querySelectorAll('.opt').forEach(o => o.onclick = () => {
      const c = +q.dataset.c, j = +o.dataset.j; q.querySelectorAll('.opt').forEach(x => x.classList.remove('right', 'wrong'));
      o.classList.add(j === c ? 'right' : 'wrong'); if (j !== c) q.querySelectorAll('.opt')[c].classList.add('right');
      q.querySelector('.qf').textContent = j === c ? '✓ Isso mesmo!' : 'Quase! A resposta certa está em verde.'; }));
    $('#ok').onclick = () => { const fe = feitos(); fe[id] = !fe[id]; store.set('feitos', fe); licao(id); };
    document.querySelectorAll('.util').forEach(b => b.onclick = () => { const u = store.get('util', {}); u[id] = +b.dataset.v; store.set('util', u); $('#fbm').textContent = 'Obrigado pelo retorno!'; });
    document.querySelectorAll('.shot').forEach(s => s.onclick = () => { const lb = document.createElement('div'); lb.className = 'lb'; lb.innerHTML = s.outerHTML; lb.onclick = () => lb.remove(); document.body.appendChild(lb); });
    window.scrollTo(0, 0);
  }
  function busca(q) {
    titulo('Busca'); const r = buscar(q); $('#hq').value = q;
    main.innerHTML = `<div class="wrap"><section class="blk"><h2 class="sec">Resultados para “${esc(q)}”</h2><p class="sub">${r.length} resultado(s)</p>
      <div class="lista">${r.map(x => `<a class="res" href="${x.url}"><span class="badge ${x.tipo === 'Lição' ? '' : 'or'}">${x.tipo}</span> <b>${hl(x.t, q)}</b><p>${hl(x.d.slice(0, 180), q)}</p></a>`).join('') ||
      `<div class="card"><h3>Nenhum resultado</h3><p>Tente outra palavra (ex.: "chamada", "notas", "circular") ou veja as <a href="#faq">perguntas frequentes</a>. Se precisar, escreva para <a href="mailto:suporte.br@educamos.com">suporte.br@educamos.com</a>.</p></div>`}</div></section></div>`;
  }
  function faq(i) { titulo('Perguntas frequentes'); main.innerHTML = `<div class="wrap"><section class="blk"><h2 class="sec">Perguntas frequentes</h2><p class="sub">Respostas rápidas por tema.</p>${D.blocos.filter(b => D.faq.some(f => f.b === b.id)).map(b => `<h3 style="color:var(--navy)">${b.icone} ${esc(b.nome)}</h3>${D.faq.map((f, k) => f.b === b.id ? faqItem(f, k) : '').join('')}`).join('')}</section></div>`;
    if (i != null) { const d = $('#faq-' + i); if (d) { d.open = true; d.scrollIntoView({ block: 'center' }); } } }
  function glossario() { titulo('Glossário'); main.innerHTML = `<div class="wrap"><section class="blk"><h2 class="sec">Glossário</h2><p class="sub">Termos da escola brasileira e do Educamos.</p><dl class="glos">${D.glossario.map(g => `<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join('')}</dl></section></div>`; }

  function rota() {
    const h = location.hash.slice(1) || 'inicio', i = h.indexOf('-'), a = i < 0 ? h : h.slice(0, i), b = i < 0 ? '' : h.slice(i + 1);
    document.documentElement.classList.toggle('home', a === 'inicio'); // la búsqueda de cabecera solo se muestra dentro de las páginas
    ({ inicio: home, trilhas, trilha: () => trilha(b), blocos, bloco: () => bloco(b), licao: () => licao(b), busca: () => busca(b.replace(/-/g, ' ')), faq: () => faq(b || null), glossario }[a] || home)();
    main.focus({ preventScroll: true });
  }
  addEventListener('hashchange', rota); rota();
  // tema, tamanho de fonte, atalho de busca
  const th = store.get('tema', null); if (th) document.documentElement.dataset.theme = th;
  let fs = store.get('fs', 16); document.documentElement.style.setProperty('--fs', fs + 'px');
  addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $('#hq').focus(); } if (e.key === 'Escape') document.querySelector('.lb')?.remove(); });
})();
