(function () {
  'use strict';

  const D = window.OrdoData;
  const SHEETS = window.OrdoThreatSheets || {};
  const DRAFT_KEY = 'ordo_draft_v2';
  const MISSIONS_KEY = 'ordo_missoes_v2';
  const LEGACY_CASES_KEY = 'ordo_cases_v1';

  const STEPS = [
    { num: 1, title: 'Estrutura de História', tag: 'GERADOR DE MISSÕES · PP. 155–157', heading: 'Gerador de Missões', teach: 'Role os <strong>6 dados oficiais</strong> (1d8, 1d10, 1d20, 1d4, 1d6, 1d12) nos blocos abaixo ou clique nos trechos destacados para ajustar.', wide: false },
    { num: 2, title: 'História & Briefing', tag: 'CAMINHO REVERSO · PP. 154–155', heading: 'Criando a História', teach: 'Comece pelo <strong>fim da investigação</strong>, defina a premissa e prepare um briefing curto com uma pista inicial concreta.', wide: false },
    { num: 3, title: 'Ameaças & VD', tag: 'CAPÍTULO 7 · P. 177', heading: 'Ameaças & Valor de Desafio', teach: 'Ajuste o grupo, escolha uma ameaça à esquerda e consulte a <strong>ficha oficial</strong> ao lado com PV e rolagem de dados.', wide: true },
    { num: 4, title: 'Cenas & Pistas', tag: 'INVESTIGAÇÃO · PP. 80–81, 158–159', heading: 'Otimizando a Preparação', teach: 'Escolha quanto tempo você tem antes da sessão, gere o modelo e organize as pistas por <strong>DT (15 / 20 / 25)</strong>.', wide: false },
    { num: 5, title: 'NPCs & Aliado', tag: 'GERADOR DE NPCS · PP. 163–165, 171', heading: 'NPCs & Aliado do Caso', teach: 'Gere figurantes, o Sujeito ou o Aliado com <strong>roseta de atributos, PV/PE/SAN</strong> e bônus mecânico de 1 PE.', wide: false },
    { num: 6, title: 'Dossiê Final', tag: 'ARQUIVO ORDO REALITAS', heading: 'Dossiê da Missão', teach: 'Revise todo o caso em blocos organizados, copie em Markdown, imprima ou salve na sua lista de <strong>Missões</strong>.', wide: true }
  ];

  const PILLAR_DEFS = [
    { key: 'sujeito', label: 'Sujeito', die: '1d8', table: D.SUJEITOS },
    { key: 'acao', label: 'Ação', die: '1d10', table: D.ACOES },
    { key: 'local', label: 'Local', die: '1d20', table: D.LOCAIS },
    { key: 'aliado', label: 'Aliado', die: '1d4', table: D.ALIADOS },
    { key: 'objeto', label: 'Objeto', die: '1d6', table: D.OBJETOS },
    { key: 'evento', label: 'Evento', die: '1d12', table: D.EVENTOS }
  ];

  const ELEMENT_THEME = {
    ordem: { rgb: '187, 162, 104', color: '#BBA268', banner: '#6E592C', onPrimary: '#0D0C0B' },
    sangue: { rgb: '158, 27, 34', color: '#E03E47', banner: '#8A151B', onPrimary: '#FFFFFF' },
    morte: { rgb: '214, 211, 205', color: '#D6D3CD', banner: '#302D2B', onPrimary: '#0D0C0B' },
    conhecimento: { rgb: '229, 184, 75', color: '#E5B84B', banner: '#7C5D18', onPrimary: '#0D0C0B' },
    energia: { rgb: '147, 51, 234', color: '#C084FC', banner: '#5B21B6', onPrimary: '#FFFFFF' },
    medo: { rgb: '226, 232, 240', color: '#E2E8F0', banner: '#334155', onPrimary: '#0D0C0B' },
    realidade: { rgb: '148, 163, 184', color: '#94A3B8', banner: '#3F3A36', onPrimary: '#0D0C0B' }
  };

  const state = {
    currentStep: 1,
    caseId: 'OR-0000',
    title: '',
    titleEdited: false,
    manualElement: 'auto',
    partySize: 4,
    partyNex: 15,
    fimHistoria: '',
    premissa: '',
    briefing: '',
    pistaInicial: '',
    masterNotes: '',
    questions: [],
    prepMode: 'nenhum',
    scenes: [],
    pinnedThreats: { principal: null, secundaria: null },
    selectedThreatName: 'Zumbi de Sangue',
    combatHp: {},
    npcs: [],
    npcGenderPref: 'random',
    activeModalTable: 'sujeito',
    threatFilter: { element: 'all', diff: 'balanced', search: '' },
    missionsFilter: { element: 'all', search: '' },
    locks: { sujeito: false, acao: false, local: false, aliado: false, objeto: false, evento: false },
    mission: { sujeito: null, acao: null, local: null, aliado: null, objeto: null, evento: null }
  };

  let isTransitioning = false;

  // --- Dice Helpers ---
  function roll(sides) {
    return Math.floor(Math.random() * sides) + 1;
  }

  function roll2d20() {
    return roll(20) + roll(20);
  }

  function rollExpression(expr, label) {
    const clean = expr.replace(/\s+/g, '');
    const m = clean.match(/^(-?)(\d*)d(\d+)([+-]\d+)?$/i);
    if (!m) return null;

    const neg = m[1] === '-';
    const count = Math.max(1, Number(m[2] || 1));
    const sides = Number(m[3]);
    const mod = m[4] ? Number(m[4]) : 0;

    const rolls = [];
    for (let i = 0; i < count; i++) rolls.push(roll(sides));

    let total = 0;
    let detail = '';
    if (sides === 20) {
      const chosen = neg ? Math.min(...rolls) : Math.max(...rolls);
      total = chosen + mod;
      const modeLabel = count > 1 ? (neg ? `menor ${chosen}` : `maior ${chosen}`) : `${chosen}`;
      detail = `[${rolls.join(', ')}] → ${modeLabel}${mod >= 0 ? (mod ? ` + ${mod}` : '') : ` - ${Math.abs(mod)}`} = ${total}`;
    } else {
      const sum = rolls.reduce((a, b) => a + b, 0);
      total = sum + mod;
      detail = `[${rolls.join(', ')}]${mod >= 0 ? (mod ? ` + ${mod}` : '') : ` - ${Math.abs(mod)}`} = ${total}`;
    }

    showToast(`${label ? `${label} (${clean})` : clean}: ${detail}`);
    return total;
  }

  // --- Book Mission Rollers ---
  function rollTipoObjeto() {
    const d = roll(6);
    let tipo = 'Equipamento geral/acessório';
    if (d <= 3) tipo = 'Arma';
    else if (d === 4) tipo = 'Proteção';
    return { roll: d, tipo };
  }

  function resolveSingleSujeito(val) {
    const entry = D.SUJEITOS.find((s) => s.valor === val);
    const res = {
      valor: entry.valor, texto: entry.texto, artigo: entry.artigo,
      genero: entry.genero, humano: entry.humano, elementoId: null, elementoNome: null, subrolls: []
    };
    if (entry.subroll === 'elemento') {
      const eRoll = roll(4);
      const elem = D.ELEMENTOS[eRoll];
      res.elementoId = elem.id;
      res.elementoNome = elem.nome;
      res.subrolls.push(`1d4=${eRoll}: ${elem.nome}`);
    }
    return res;
  }

  function rollSujeito(forcedVal) { return resolveSingleSujeito(forcedVal || roll(8)); }

  function resolveSingleAcao(val) {
    const entry = D.ACOES.find((a) => a.valor === val);
    const res = { valor: entry.valor, texto: entry.texto, elementoId: null, elementoNome: null, subrolls: [] };
    if (entry.subroll === 'elemento') {
      const eRoll = roll(4);
      const elem = D.ELEMENTOS[eRoll];
      res.elementoId = elem.id;
      res.elementoNome = elem.nome;
      res.subrolls.push(`1d4=${eRoll}: ${elem.nome}`);
    }
    return res;
  }

  function rollAcao(forcedVal) {
    const v = forcedVal || roll(10);
    if (v === 10) {
      const first = roll(9);
      let second = roll(9);
      while (second === first) second = roll(9);
      const a1 = resolveSingleAcao(first);
      const a2 = resolveSingleAcao(second);
      return {
        valor: 10, doubleRoll: true, parts: [a1, a2],
        elementoId: a1.elementoId || a2.elementoId || null,
        elementoNome: a1.elementoNome || a2.elementoNome || null,
        subrolls: [`1ª: 1d9=${first}`, ...a1.subrolls, `2ª: 1d9=${second}`, ...a2.subrolls]
      };
    }
    return resolveSingleAcao(v);
  }

  function resolveSingleLocal(val) {
    const entry = D.LOCAIS.find((l) => l.valor === val);
    const res = { valor: entry.valor, texto: entry.texto, genero: entry.genero, prep: entry.prep, status: null, subrolls: [] };
    if (entry.statusSubroll) {
      const sRoll = roll(6);
      const isHabitado = sRoll % 2 === 0;
      const adj = entry.genero === 'f' ? (isHabitado ? 'habitada' : 'abandonada') : (isHabitado ? 'habitado' : 'abandonado');
      res.status = adj;
      res.subrolls.push(`1d6=${sRoll}: ${adj}`);
    }
    return res;
  }

  function rollLocal(forcedVal) {
    const v = forcedVal || roll(20);
    if (v === 20) {
      const first = roll(19);
      let second = roll(19);
      while (second === first) second = roll(19);
      const l1 = resolveSingleLocal(first);
      const l2 = resolveSingleLocal(second);
      return {
        valor: 20, doubleRoll: true, parts: [l1, l2],
        subrolls: [`1º: 1d19=${first}`, ...l1.subrolls, `2º: 1d19=${second}`, ...l2.subrolls]
      };
    }
    return resolveSingleLocal(v);
  }

  function rollAliado(forcedVal) {
    const v = forcedVal || roll(4);
    const entry = D.ALIADOS.find((a) => a.valor === v);
    const res = { valor: entry.valor, texto: entry.texto, artigo: entry.artigo, agenteStatus: null, subrolls: [] };
    if (entry.subroll === 'agenteStatus') {
      const sRoll = roll(6);
      res.agenteStatus = sRoll % 2 === 0 ? 'na ativa' : 'aposentado';
      res.subrolls.push(`1d6=${sRoll}: ${res.agenteStatus}`);
    }
    return res;
  }

  function resolveSingleObjeto(val) {
    const entry = D.OBJETOS.find((o) => o.valor === val);
    const res = { valor: entry.valor, texto: entry.texto, artigo: entry.artigo, tipo: null, mods: null, subrolls: [] };
    if (entry.subroll === 'tipoObjeto') {
      const t = rollTipoObjeto();
      res.tipo = t.tipo;
      res.subrolls.push(`1d6=${t.roll}: ${t.tipo}`);
    }
    if (entry.modsRoll) {
      const mods = roll(3) - 1;
      res.mods = mods;
      res.subrolls.push(`1d3-1=${mods} modif.`);
    }
    return res;
  }

  function rollObjeto(forcedVal) {
    const v = forcedVal || roll(6);
    if (v === 6) {
      const first = roll(5);
      let second = roll(5);
      while (second === first) second = roll(5);
      const o1 = resolveSingleObjeto(first);
      const o2 = resolveSingleObjeto(second);
      return {
        valor: 6, doubleRoll: true, parts: [o1, o2],
        subrolls: [`1º: 1d5=${first}`, ...o1.subrolls, `2º: 1d5=${second}`, ...o2.subrolls]
      };
    }
    return resolveSingleObjeto(v);
  }

  function rollEvento(forcedVal) {
    const v = forcedVal || roll(12);
    const entry = D.EVENTOS.find((e) => e.valor === v);
    return { valor: entry.valor, texto: entry.texto, frasePrep: entry.frasePrep, subrolls: [] };
  }

  // --- Formatting & Grammar ---
  function formatSujeitoPhrase(s) {
    if (!s) return '';
    let base = `${s.artigo === 'uma' ? 'Uma' : 'Um'} ${s.texto.toLowerCase()}`;
    if (s.elementoNome) base += ` de ${s.elementoNome}`;
    return base;
  }

  function formatAcaoSingle(a) {
    let txt = a.texto.charAt(0).toLowerCase() + a.texto.slice(1);
    if (a.elementoNome) txt = txt.replace('uma criatura', `uma criatura de ${a.elementoNome}`);
    return txt;
  }

  function formatAcaoPhrase(a) {
    if (!a) return '';
    return a.doubleRoll && a.parts ? `${formatAcaoSingle(a.parts[0])} e ${formatAcaoSingle(a.parts[1])}` : formatAcaoSingle(a);
  }

  function formatLocalSingle(l) {
    return `${l.prep} ${l.texto.toLowerCase()}${l.status ? ` ${l.status}` : ''}`;
  }

  function formatLocalPhrase(l) {
    if (!l) return '';
    return l.doubleRoll && l.parts ? `${formatLocalSingle(l.parts[0])} e ${formatLocalSingle(l.parts[1])}` : formatLocalSingle(l);
  }

  function formatAliadoPhrase(al) {
    if (!al) return '';
    return `${al.artigo} ${al.texto.charAt(0).toLowerCase() + al.texto.slice(1)}${al.agenteStatus ? ` (${al.agenteStatus})` : ''}`;
  }

  function formatObjetoSingle(o) {
    const tipoLower = o.tipo ? o.tipo.toLowerCase() : '';
    const art = o.tipo === 'Arma' || o.tipo === 'Proteção' ? 'uma' : 'um';
    if (o.valor === 1) return `${art} ${tipoLower}`;
    if (o.valor === 3) return `${art} ${tipoLower} com ${o.mods === 1 ? '1 modificação' : `${o.mods} modificações`}`;
    if (o.valor === 5) return `${art} ${tipoLower} ${o.tipo === 'Arma' || o.tipo === 'Proteção' ? 'amaldiçoada' : 'amaldiçoado'}`;
    return `${o.artigo} ${o.texto.charAt(0).toLowerCase() + o.texto.slice(1)}`;
  }

  function formatObjetoPhrase(o) {
    if (!o) return '';
    return o.doubleRoll && o.parts ? `${formatObjetoSingle(o.parts[0])} e ${formatObjetoSingle(o.parts[1])}` : formatObjetoSingle(o);
  }

  function formatPillarValue(key, valObj) {
    if (key === 'sujeito') return formatSujeitoPhrase(valObj);
    if (key === 'acao') return formatAcaoPhrase(valObj);
    if (key === 'local') return formatLocalPhrase(valObj);
    if (key === 'aliado') return formatAliadoPhrase(valObj);
    if (key === 'objeto') return formatObjetoPhrase(valObj);
    return valObj ? valObj.texto : '';
  }

  function getElementById(id) {
    return Object.values(D.ELEMENTOS).find((e) => e.id === id) || D.ELEMENTOS_EXTRA[id] || D.ELEMENTOS_EXTRA.ordem;
  }

  function getActiveElement() {
    if (state.manualElement && state.manualElement !== 'auto') return getElementById(state.manualElement);
    const m = state.mission;
    const elemId = (m.sujeito && m.sujeito.elementoId) || (m.acao && m.acao.elementoId) || null;
    return elemId ? getElementById(elemId) : D.ELEMENTOS_EXTRA.ordem;
  }

  function applyElementTheme() {
    const el = getActiveElement();
    const t = ELEMENT_THEME[el.id] || ELEMENT_THEME.ordem;
    const root = document.documentElement;
    root.style.setProperty('--el-rgb', t.rgb);
    root.style.setProperty('--el-color', t.color);
    root.style.setProperty('--el-banner', t.banner);
    root.style.setProperty('--el-glow', el.corBrilho);
    root.style.setProperty('--el-border', el.borda);
    root.style.setProperty('--el-on-primary', t.onPrimary);

    const iconHost = document.getElementById('theme-dock-icon');
    if (iconHost) iconHost.innerHTML = el.svg;

    document.querySelectorAll('.theme-swatch').forEach((sw) => {
      sw.classList.toggle('active', sw.dataset.themeChoice === state.manualElement);
    });
  }

  function generateAutoTitle() {
    const m = state.mission;
    const loc = m.local && m.local.doubleRoll ? m.local.parts[0] : m.local;
    const el = getActiveElement();
    if (!loc) return 'Novo Caso Paranormal';
    const locName = loc.texto
      .replace(/(?:^|\s)([a-záéíóúâêôãõç])/g, (x) => x.toUpperCase())
      .replace(/\b(De|Da|Do|Dos|Ou)\b/g, (w) => w.toLowerCase());
    const prep = loc.genero === 'f' ? 'da' : loc.genero === 'mp' ? 'dos' : 'do';
    const statusSuffix = loc.status ? ` ${loc.status.charAt(0).toUpperCase() + loc.status.slice(1)}` : '';
    return el && el.id !== 'ordem'
      ? `O Caso ${prep} ${locName}${statusSuffix} (${el.nome})`
      : `O Mistério ${prep} ${locName}${statusSuffix}`;
  }

  function buildGuidingQuestions() {
    const m = state.mission;
    const qs = [];
    const suj = m.sujeito ? m.sujeito.texto.toLowerCase() : 'antagonista';
    const loc = m.local ? formatLocalPhrase(m.local) : 'local';

    if (m.sujeito && m.sujeito.valor === 1) qs.push('Como esse inocente curioso entrou em contato com o paranormal e por que continuou?');
    else if (m.sujeito && m.sujeito.valor === 6) qs.push('Por que o ex-agente rompeu com a Ordo Realitas — vingança, trauma ou métodos extremos?');
    else if (m.sujeito && m.sujeito.valor === 7) qs.push('Quem está sendo manipulado pelo item amaldiçoado neste momento e qual sua vulnerabilidade?');
    else qs.push(`Qual é a motivação real de "${suj}" para agir ${loc}?`);

    qs.push('Como a Ordo Realitas descobriu o caso e qual é a pista inicial concreta do briefing?');
    qs.push(m.acao && (m.acao.valor === 3 || m.acao.valor === 4 || m.acao.valor === 5)
      ? 'Que indício paranormal (ritual, lodo, sigilo ou item) conecta esse crime ao Outro Lado?'
      : 'Qual é a sequência de 2 a 3 pistas que liga o local inicial ao clímax?');

    if (m.evento && m.evento.valor === 5) qs.push('Quais sinais sutis podem sugerir a traição do aliado antes da revelação no clímax?');
    else if (m.evento && m.evento.valor === 6) qs.push('O que o "inimigo" estava tentando evitar ou proteger que cria um dilema moral para os agentes?');
    else qs.push(`Em que momento do meio/fim da missão ocorre "${m.evento ? m.evento.texto.toLowerCase() : 'o evento'}"?`);

    return qs;
  }

  function buildSceneTemplates(mode) {
    const m = state.mission;
    const locMain = m.local ? (m.local.doubleRoll ? m.local.parts[0].texto : m.local.texto) : 'Local Principal';
    const sujName = m.sujeito ? m.sujeito.texto : 'Antagonista';

    if (mode === 'nenhum') {
      return [{
        titulo: `Cena 1 — ${locMain}`, urgencia: 'medio',
        descricao: `Ponto de chegada dos agentes para investigar as ações de ${sujName}.`,
        clues: [
          { dt: 'DT 15 (Baixa)', texto: 'O que o antagonista está fazendo no local.' },
          { dt: 'DT 20 (Média)', texto: 'Para onde ele foi ou onde está o foco paranormal.' },
          { dt: 'DT 25 (Alta)', texto: 'Poderes, fraqueza ou enigma da ameaça principal.' }
        ]
      }];
    }
    if (mode === 'pouco') {
      return [
        {
          titulo: `Principal 1 — ${locMain}`, urgencia: 'medio',
          descricao: 'Local mais provável ligado à pista inicial do briefing.',
          clues: [
            { dt: 'DT 15 (Baixa)', texto: 'Vestígio evidente deixado pelo antagonista.' },
            { dt: 'DT 20 (Média)', texto: 'Indício das habilidades ou elemento da ameaça.' },
            { dt: 'DT 25 (Alta)', texto: 'Conexão direta com o próximo local principal.' }
          ]
        },
        {
          titulo: 'Principal 2 — Ponto de Convergência', urgencia: 'alto',
          descricao: 'Onde o ritual, cativeiro ou manifestação está prestes a ocorrer.',
          clues: [
            { dt: 'DT 15 (Baixa)', texto: 'Sinais de preparação recente ou vítimas.' },
            { dt: 'DT 20 (Média)', texto: 'Localização do objeto ou fraqueza do ritual.' },
            { dt: 'DT 25 (Alta)', texto: 'Antecipação do Evento inesperado.' }
          ]
        },
        {
          titulo: 'Secundário — Delegacia / Arquivo / Testemunha', urgencia: 'baixo',
          descricao: 'Local alternativo caso os agentes busquem contexto externo.',
          clues: [{ dt: 'DT 15 (Baixa)', texto: 'Pista única de apoio que redireciona para os locais principais.' }]
        }
      ];
    }
    return [
      {
        titulo: `Principal 1 — ${locMain}`, urgencia: 'baixo',
        descricao: 'Cena de investigação inicial com testemunhas e pistas físicas.',
        clues: [
          { dt: 'DT 15 (Baixa)', texto: 'Pista verdadeira conectando à motivação do sujeito.' },
          { dt: 'DT 20 (Média)', texto: 'Pista falsa: aponta para um suspeito inocente.' },
          { dt: 'DT 25 (Alta)', texto: 'Detalhe oculto que revela a verdade por trás do caso.' }
        ]
      },
      {
        titulo: 'Principal 2 — Refúgio ou Laboratório', urgencia: 'medio',
        descricao: 'Cena de tensão crescente com presença de NPCs relevantes.',
        clues: [
          { dt: 'DT 15 (Baixa)', texto: 'Registros, diários ou componentes ritualísticos.' },
          { dt: 'DT 20 (Média)', texto: 'Pista sobre o Objeto da missão.' },
          { dt: 'DT 25 (Alta)', texto: 'Fraqueza específica da ameaça ou reviravolta.' }
        ]
      },
      {
        titulo: 'Clímax — Confronto / Interrupção', urgencia: 'muito-alto',
        descricao: 'Cena final onde o Evento surpreende o grupo.',
        clues: [{ dt: 'DT 20 (Média)', texto: 'Forma alternativa de conter ou resolver o dilema moral.' }]
      }
    ];
  }

  // --- Official 5-Circle ATRIBUTOS Rosette SVG (Ficha de Agente p. 319) ---
  function renderAgentRosetteSvg(atributos) {
    const s = 158;
    const cx = s / 2;
    const cy = s / 2 + 2;
    const rDist = 47;
    const nodes = [
      { key: 'agi', label: 'AGI', deg: -90 },
      { key: 'int', label: 'INT', deg: -18 },
      { key: 'vig', label: 'VIG', deg: 54 },
      { key: 'pre', label: 'PRE', deg: 126 },
      { key: 'for', label: 'FOR', deg: 198 }
    ].map((n) => {
      const rad = (n.deg * Math.PI) / 180;
      return { ...n, x: cx + rDist * Math.cos(rad), y: cy + rDist * Math.sin(rad) };
    });

    const spokes = nodes.map((n) =>
      `<line x1="${cx}" y1="${cy}" x2="${n.x.toFixed(1)}" y2="${n.y.toFixed(1)}" stroke="#4A423B" stroke-width="2.2"/>`
    ).join('');

    const circles = nodes.map((n) => {
      const val = atributos[n.key] !== undefined ? atributos[n.key] : 1;
      return `
        <g>
          <circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="24" fill="none" stroke="rgba(187,162,104,0.3)" stroke-width="1" stroke-dasharray="2 3"/>
          <circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="20" fill="#090808" stroke="#EFECE6" stroke-width="1.6"/>
          <text x="${n.x.toFixed(1)}" y="${(n.y - 4).toFixed(1)}" text-anchor="middle" fill="#B8B0A4" font-family="Cinzel, serif" font-size="8.5" font-weight="700">${n.label}</text>
          <text x="${n.x.toFixed(1)}" y="${(n.y + 10).toFixed(1)}" text-anchor="middle" fill="#EFECE6" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">${val}</text>
        </g>`;
    }).join('');

    return `
      <svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" aria-label="Atributos do Agente">
        <circle cx="${cx}" cy="${cy}" r="${rDist}" fill="none" stroke="#302B27" stroke-width="1" stroke-dasharray="4 3"/>
        ${spokes}
        <circle cx="${cx}" cy="${cy}" r="22" fill="#090808" stroke="#4A423B" stroke-width="1.5"/>
        <text x="${cx}" y="${cy + 3}" text-anchor="middle" fill="#BBA268" font-family="Cinzel, serif" font-size="7" font-weight="700" letter-spacing="0.5">ATRIBUTOS</text>
        ${circles}
      </svg>
    `;
  }

  function linkDiceButtons(text) {
    return escapeHtml(text).replace(/(-?\d*d\d+(?:[+-]\d+)?)/gi, (match) => {
      return `<button type="button" class="dice-roll-btn" data-roll-expr="${match}">${match}</button>`;
    });
  }

  // --- Mission Lifecycle ---
  function startNewMission() {
    state.caseId = `OR-${String(roll(8999) + 1000)}`;
    state.titleEdited = false;
    state.manualElement = 'auto';
    state.fimHistoria = '';
    state.premissa = '';
    state.briefing = '';
    state.pistaInicial = '';
    state.masterNotes = '';
    state.pinnedThreats = { principal: null, secundaria: null };
    state.npcs = [];
    state.locks = { sujeito: false, acao: false, local: false, aliado: false, objeto: false, evento: false };
    state.scenes = [];
    generateMission(true);
    closeDrawers();
    setStep(1, true);
    showToast(`Novo caso iniciado (#${state.caseId}).`);
  }

  function generateMission(forceAll) {
    if (forceAll || !state.caseId || state.caseId === 'OR-0000') state.caseId = `OR-${String(roll(8999) + 1000)}`;
    if (forceAll || !state.locks.sujeito || !state.mission.sujeito) state.mission.sujeito = rollSujeito();
    if (forceAll || !state.locks.acao || !state.mission.acao) state.mission.acao = rollAcao();
    if (forceAll || !state.locks.local || !state.mission.local) state.mission.local = rollLocal();
    if (forceAll || !state.locks.aliado || !state.mission.aliado) state.mission.aliado = rollAliado();
    if (forceAll || !state.locks.objeto || !state.mission.objeto) state.mission.objeto = rollObjeto();
    if (forceAll || !state.locks.evento || !state.mission.evento) state.mission.evento = rollEvento();

    if (!state.titleEdited) state.title = generateAutoTitle();
    state.questions = buildGuidingQuestions();

    const activeEl = getActiveElement();
    state.threatFilter.element = activeEl.id !== 'ordem' ? activeEl.id : 'all';

    if (state.scenes.length === 0) state.scenes = buildSceneTemplates(state.prepMode);

    saveDraft();
    renderAll();
  }

  function rerollPillar(key, forcedVal) {
    if (key === 'sujeito') state.mission.sujeito = rollSujeito(forcedVal);
    if (key === 'acao') state.mission.acao = rollAcao(forcedVal);
    if (key === 'local') state.mission.local = rollLocal(forcedVal);
    if (key === 'aliado') state.mission.aliado = rollAliado(forcedVal);
    if (key === 'objeto') state.mission.objeto = rollObjeto(forcedVal);
    if (key === 'evento') state.mission.evento = rollEvento(forcedVal);

    if (!state.titleEdited) state.title = generateAutoTitle();
    state.questions = buildGuidingQuestions();
    const activeEl = getActiveElement();
    state.threatFilter.element = activeEl.id !== 'ordem' ? activeEl.id : 'all';
    saveDraft();
    renderAll();
  }

  // --- NPC Generator ---
  function pickOrigem(sum) { return D.ORIGENS.find((o) => sum >= o.min && sum <= o.max) || D.ORIGENS[0]; }

  function pickIdade() {
    const d = roll(20);
    const faixa = D.FAIXAS_ETARIAS.find((f) => d >= f.min && d <= f.max);
    return { faixa: faixa.nome, idade: faixa.base + roll(faixa.dado) };
  }

  function pickTraits(count) {
    const apList = [], persList = [], usedApIdx = new Set(), usedPersIdx = new Set(), usedApGroups = new Set(), usedPersGroups = new Set();
    let guard = 0;
    while (apList.length < count && guard < 120) {
      guard++;
      const r = roll2d20();
      const entry = D.CARACTERISTICAS[r];
      if (!entry || usedApIdx.has(r) || (entry.grupoAp && usedApGroups.has(entry.grupoAp))) continue;
      usedApIdx.add(r);
      if (entry.grupoAp) usedApGroups.add(entry.grupoAp);
      apList.push(entry.aparencia);
    }
    guard = 0;
    while (persList.length < count && guard < 120) {
      guard++;
      const r = roll2d20();
      const entry = D.CARACTERISTICAS[r];
      if (!entry || usedPersIdx.has(r) || (entry.grupoPers && usedPersGroups.has(entry.grupoPers))) continue;
      usedPersIdx.add(r);
      if (entry.grupoPers) usedPersGroups.add(entry.grupoPers);
      persList.push(entry.personalidade);
    }
    return { apList, persList };
  }

  function buildNpcStats(kind) {
    const isStrong = kind === 'sujeito' || kind === 'destaque';
    const isAlly = kind === 'aliado';
    const base = {
      agi: roll(2) + (isAlly ? 1 : 0), for: roll(2),
      int: roll(2) + (isStrong ? 1 : 0), pre: roll(2) + (isStrong ? 1 : 0), vig: roll(2)
    };
    const nex = isStrong ? 20 : isAlly ? 15 : 5;
    const pvMax = 12 + base.vig * 4 + (isStrong ? 12 : isAlly ? 8 : 0);
    const sanMax = 12 + base.pre * 4 + (isStrong ? 8 : 4);
    const peMax = 2 + base.pre + (isStrong ? 6 : isAlly ? 4 : 1);
    return { atributos: base, nex, vitais: { pv: pvMax, pvMax, san: sanMax, sanMax, pe: peMax, peMax } };
  }

  function ensureNpcStats(npc) {
    if (!npc.atributos || !npc.vitais) {
      const s = buildNpcStats(npc.kind || 'figurante');
      npc.atributos = s.atributos;
      npc.nex = s.nex;
      npc.vitais = s.vitais;
    }
    return npc;
  }

  function generateNpc(kind) {
    const gender = state.npcGenderPref === 'random' ? (roll(2) === 1 ? 'f' : 'm') : state.npcGenderPref;
    const row = roll(20) - 1;
    const colRoll = roll(6);
    const col = colRoll <= 2 ? 0 : colRoll <= 4 ? 1 : 2;
    const nome = gender === 'f' ? D.NOMES_FEM[row][col] : D.NOMES_MASC[row][col];
    const origem = pickOrigem(roll2d20());
    const idadeObj = pickIdade();
    const traits = pickTraits((kind === 'destaque' || kind === 'sujeito') ? 3 : 1);
    const stats = buildNpcStats(kind);

    let papel = 'Figurante', funcao = origem.nome, envolvimento = 'presenciei algo suspeito no local', objetivo = 'ficar em segurança e evitar problemas', tipoAliado = null;
    if (kind === 'sujeito') {
      papel = 'Sujeito (Antagonista)';
      const suj = state.mission.sujeito;
      funcao = suj ? `${suj.texto} (${origem.nome})` : origem.nome;
      envolvimento = state.mission.acao ? `estou ligado ao caso (${formatAcaoPhrase(state.mission.acao)})` : 'estou por trás dos eventos paranormais do caso';
      objetivo = 'concluir meu plano antes que a Ordem intervenha';
    } else if (kind === 'aliado') {
      papel = 'Aliado do Caso';
      const al = state.mission.aliado;
      funcao = al ? `${al.texto} (${origem.nome})` : origem.nome;
      envolvimento = 'chamei a Ordo Realitas ou cruzei o caminho dos agentes';
      objetivo = 'ajudar a resolver o mistério sem perder a própria vida';
      tipoAliado = D.TIPOS_ALIADO[roll(D.TIPOS_ALIADO.length) - 1].id;
    } else if (kind === 'destaque') {
      papel = 'NPC de Destaque';
      envolvimento = 'tenho ligação direta com uma das pistas principais';
      objetivo = 'proteger um segredo ligado ao caso';
    }

    state.npcs.unshift({
      id: `npc-${Date.now()}-${roll(999)}`, kind, papel, nome, genero: gender,
      idade: idadeObj.idade, faixa: idadeObj.faixa, origem: origem.nome, pericias: origem.pericias,
      funcao, envolvimento, objetivo, aparencias: traits.apList, personalidades: traits.persList,
      tipoAliado, atributos: stats.atributos, nex: stats.nex, vitais: stats.vitais
    });
    saveDraft();
    renderStage();
    showToast(`${nome} (${papel}) adicionado.`);
  }

  // --- VD & Threats ---
  function getVdMetrics() {
    const total = Math.max(0, state.partySize * state.partyNex);
    return { total, easy: Math.round(total * 0.5), balanced: total, hard: Math.round(total * 1.5), veteranHard: total * 2 };
  }

  function classifyThreatDiff(vd, total) {
    if (total === 0) return vd <= 20 ? 'balanced' : 'hard';
    if (vd < total * 0.75) return 'easy';
    if (vd <= total * 1.25) return 'balanced';
    return 'hard';
  }

  // --- Navigation & Drawers ---
  function setStep(stepNum, skipTransition) {
    const next = Math.max(1, Math.min(6, stepNum));
    if (next === state.currentStep && !skipTransition) {
      closeDrawers();
      return;
    }
    const stageContent = document.getElementById('main-stage-content');
    if (skipTransition || !stageContent || isTransitioning) {
      state.currentStep = next;
      saveDraft();
      renderAll();
      return;
    }
    isTransitioning = true;
    closeDrawers();
    stageContent.classList.remove('stage-enter');
    stageContent.classList.add('stage-exit');
    setTimeout(() => {
      state.currentStep = next;
      saveDraft();
      renderAll();
      stageContent.classList.remove('stage-exit');
      stageContent.classList.add('stage-enter');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        stageContent.classList.remove('stage-enter');
        isTransitioning = false;
      }, 210);
    }, 140);
  }

  function openDrawer(id) {
    closeDrawers();
    const backdrop = document.getElementById('drawer-backdrop');
    const drawer = document.getElementById(id);
    if (!drawer) return;
    backdrop.classList.add('open');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (id === 'drawer-steps') {
      document.getElementById('btn-open-steps').classList.add('is-open');
      document.getElementById('btn-open-steps').setAttribute('aria-expanded', 'true');
    }
    if (id === 'drawer-missions') renderMissionsDrawer();
    if (id === 'drawer-tables') renderModalTables();
  }

  function closeDrawers() {
    document.getElementById('drawer-backdrop').classList.remove('open');
    document.querySelectorAll('.drawer-panel, .holo-menu-drawer').forEach((el) => {
      el.classList.remove('open');
      el.setAttribute('aria-hidden', 'true');
    });
    const stepsBtn = document.getElementById('btn-open-steps');
    if (stepsBtn) {
      stepsBtn.classList.remove('is-open');
      stepsBtn.setAttribute('aria-expanded', 'false');
    }
  }

  // --- Header & Menu Rendering ---
  function renderHeader() {
    const stepMeta = STEPS[state.currentStep - 1];
    const pct = Math.round((state.currentStep / STEPS.length) * 100);
    document.getElementById('top-aura-fill').style.width = `${pct}%`;

    const titleBtn = document.getElementById('btn-open-steps');
    const label = `Passo ${stepMeta.num} · ${stepMeta.title}`;
    const prevTitle = titleBtn.getAttribute('data-step-title');
    if (prevTitle === null) {
      titleBtn.textContent = label;
      titleBtn.setAttribute('data-step-title', label);
    } else if (prevTitle !== label) {
      titleBtn.setAttribute('data-step-title', label);
      titleBtn.classList.remove('is-title-entering');
      titleBtn.classList.add('is-title-leaving');
      setTimeout(() => {
        titleBtn.textContent = label;
        titleBtn.classList.remove('is-title-leaving');
        titleBtn.classList.add('is-title-entering');
      }, 120);
    }

    document.getElementById('btn-top-prev').disabled = state.currentStep === 1;
    document.getElementById('btn-top-next').disabled = state.currentStep === STEPS.length;
    document.getElementById('deck-step-counter').textContent = `0${state.currentStep} / 0${STEPS.length}`;
    document.getElementById('missions-count').textContent = loadSavedMissions().length;

    const mapList = document.getElementById('step-map-list');
    mapList.innerHTML = STEPS.map((st) => `
      <button type="button" class="step-map-btn${st.num === state.currentStep ? ' active' : ''}" data-go-step="${st.num}">
        <span><span style="color:var(--el-color);font-family:var(--font-mono);margin-right:8px;">0${st.num}</span>${escapeHtml(st.title)}</span>
        <span style="font-size:11px;color:var(--text-muted);">${st.num === state.currentStep ? 'ATUAL' : ''}</span>
      </button>
    `).join('');

    mapList.querySelectorAll('[data-go-step]').forEach((b) => {
      b.addEventListener('click', () => setStep(Number(b.dataset.goStep)));
    });
  }

  // --- Stage Rendering ---
  function stepHeaderHtml(meta, extraHtml) {
    return `
      <div class="step-eyebrow">PASSO 0${meta.num} / 0${STEPS.length} · ${escapeHtml(meta.tag)}</div>
      <div class="stage-header">
        <div>
          <h2>${escapeHtml(meta.heading)}</h2>
          <p class="step-teach">${meta.teach}</p>
        </div>
        ${extraHtml || ''}
      </div>
    `;
  }

  function stageFooterHtml() {
    const prevDisabled = state.currentStep === 1 ? ' disabled' : '';
    const nextLabel = state.currentStep === 6 ? 'Salvar em Missões' : 'Próximo Passo →';
    return `
      <div class="stage-nav-footer">
        <button type="button" class="btn" id="btn-stage-prev"${prevDisabled}>← Passo Anterior</button>
        <button type="button" class="btn btn-primary" id="btn-stage-next">${nextLabel}</button>
      </div>
    `;
  }

  function renderStage() {
    const meta = STEPS[state.currentStep - 1];
    const zenStage = document.getElementById('zen-stage');
    zenStage.classList.toggle('wide', meta.wide);

    const container = document.getElementById('main-stage-content');
    if (state.currentStep === 1) renderStep1(container, meta);
    else if (state.currentStep === 2) renderStep2(container, meta);
    else if (state.currentStep === 3) renderStep3(container, meta);
    else if (state.currentStep === 4) renderStep4(container, meta);
    else if (state.currentStep === 5) renderStep5(container, meta);
    else renderStep6(container, meta);

    const prevBtn = document.getElementById('btn-stage-prev');
    const nextBtn = document.getElementById('btn-stage-next');
    if (prevBtn) prevBtn.addEventListener('click', () => setStep(state.currentStep - 1));
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (state.currentStep === 6) {
          saveCurrentMission();
          openDrawer('drawer-missions');
        } else {
          setStep(state.currentStep + 1);
        }
      });
    }
  }

  function renderStep1(container, meta) {
    const m = state.mission;
    const el = getActiveElement();

    const elChips = [
      { id: 'auto', label: 'Automático' }, { id: 'sangue', label: 'Sangue' }, { id: 'morte', label: 'Morte' },
      { id: 'conhecimento', label: 'Conhecimento' }, { id: 'energia', label: 'Energia' }, { id: 'medo', label: 'Medo' }
    ].map((c) => `<button type="button" class="el-chip${state.manualElement === c.id ? ' active' : ''}" data-set-el="${c.id}">${c.label}</button>`).join('');

    const pillarsHtml = PILLAR_DEFS.map((d) => {
      const valObj = m[d.key];
      const locked = state.locks[d.key];
      const subHtml = valObj && valObj.subrolls && valObj.subrolls.length
        ? `<div class="subroll-row">${valObj.subrolls.map((s) => `<span class="subroll-pill">${escapeHtml(s)}</span>`).join('')}</div>`
        : '';
      const optsHtml = d.table.map((item) =>
        `<option value="${item.valor}"${valObj && valObj.valor === item.valor ? ' selected' : ''}>${item.valor}. ${escapeHtml(item.texto)}</option>`
      ).join('');

      return `
        <article class="pillar-block${locked ? ' is-locked' : ''}">
          <div class="pillar-head">
            <span class="ordo-dotted-title" style="flex:1;">${d.label}</span>
            <span class="die-tag">${d.die}=${valObj ? valObj.valor : '-'}</span>
          </div>
          <div class="pillar-value">${escapeHtml(formatPillarValue(d.key, valObj))}</div>
          ${subHtml}
          <div class="pillar-controls">
            <button type="button" class="btn btn-sm${locked ? ' btn-primary' : ''}" data-lock-pillar="${d.key}">${locked ? 'Travado' : 'Travar'}</button>
            <button type="button" class="btn btn-sm" data-roll-pillar="${d.key}">Rolar</button>
            <select class="book-select" data-select-pillar="${d.key}" aria-label="Escolher ${d.label}">${optsHtml}</select>
          </div>
          <details class="pillar-tip">
            <summary>Explicação do livro (pp. 155–156)</summary>
            <p>${escapeHtml(D.DICAS_ELEMENTOS[d.key])}</p>
          </details>
        </article>
      `;
    }).join('');

    container.innerHTML = stepHeaderHtml(meta, `
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-sm" id="btn-open-tables">Tabelas do Livro</button>
        <button type="button" class="btn btn-sm btn-primary" id="btn-roll-all">Rolar Todos os Dados (R)</button>
      </div>
    `) + `
      <div class="stack-md">
        <div class="ordo-block ordo-block-accent">
          <div class="case-header-grid">
            <span class="case-number">CASO Nº ${escapeHtml(state.caseId)}</span>
            <span class="element-pill">${el.svg}<span>${escapeHtml(el.nome)}</span></span>
          </div>
          <input type="text" id="mission-title" class="title-input-book" value="${escapeHtml(state.title)}" placeholder="Título do Caso...">
          <div class="element-chips-row" role="group" aria-label="Elemento Predominante">${elChips}</div>
        </div>

        <div class="story-quote-block">
          <h3 class="story-quote-title">Estrutura de História</h3>
          <p class="story-sentence" id="story-sentence"></p>
        </div>

        <div class="pillars-grid">${pillarsHtml}</div>
      </div>
      ${stageFooterHtml()}
    `;

    const sentEl = document.getElementById('story-sentence');
    const parts = [
      { type: 'text', value: '“' },
      { type: 'token', key: 'sujeito', value: formatSujeitoPhrase(m.sujeito) },
      { type: 'text', value: ' ' },
      { type: 'token', key: 'acao', value: formatAcaoPhrase(m.acao) },
      { type: 'text', value: ' ' },
      { type: 'token', key: 'local', value: formatLocalPhrase(m.local) },
      { type: 'text', value: '. Durante a investigação, o grupo terá a ajuda de ' },
      { type: 'token', key: 'aliado', value: formatAliadoPhrase(m.aliado) },
      { type: 'text', value: ' e poderá encontrar ' },
      { type: 'token', key: 'objeto', value: formatObjetoPhrase(m.objeto) },
      { type: 'text', value: '. Porém, em determinado momento os agentes serão surpreendidos ' },
      { type: 'token', key: 'evento', value: m.evento ? m.evento.frasePrep : '' },
      { type: 'text', value: '.”' }
    ];
    parts.forEach((p) => {
      if (p.type === 'text') sentEl.appendChild(document.createTextNode(p.value));
      else {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'story-token';
        b.textContent = p.value;
        b.addEventListener('click', () => rerollPillar(p.key));
        sentEl.appendChild(b);
      }
    });

    document.getElementById('mission-title').addEventListener('input', (e) => {
      state.title = e.target.value;
      state.titleEdited = true;
      saveDraft();
    });
    document.getElementById('btn-roll-all').addEventListener('click', () => {
      state.titleEdited = false;
      generateMission(false);
      showToast('Dados rolados!');
    });
    document.getElementById('btn-open-tables').addEventListener('click', () => openDrawer('drawer-tables'));

    container.querySelectorAll('[data-set-el]').forEach((b) => {
      b.addEventListener('click', () => {
        state.manualElement = b.dataset.setEl;
        if (!state.titleEdited) state.title = generateAutoTitle();
        const activeEl = getActiveElement();
        state.threatFilter.element = activeEl.id !== 'ordem' ? activeEl.id : 'all';
        saveDraft();
        renderAll();
      });
    });
    container.querySelectorAll('[data-lock-pillar]').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.dataset.lockPillar;
        state.locks[k] = !state.locks[k];
        saveDraft();
        renderStage();
      });
    });
    container.querySelectorAll('[data-roll-pillar]').forEach((b) => {
      b.addEventListener('click', () => rerollPillar(b.dataset.rollPillar));
    });
    container.querySelectorAll('[data-select-pillar]').forEach((sel) => {
      sel.addEventListener('change', (e) => rerollPillar(sel.dataset.selectPillar, Number(e.target.value)));
    });
  }

  function renderStep2(container, meta) {
    const qsHtml = state.questions.map((q) => `<li>${escapeHtml(q)}</li>`).join('');
    container.innerHTML = stepHeaderHtml(meta) + `
      <div class="stack-md">
        <div class="grid-2">
          <div class="ordo-block">
            <div class="ordo-ribbon-row"><span class="ordo-ribbon">1. O Fim da História</span></div>
            <label class="field-label-book" for="fim-input">Como essa investigação vai terminar?</label>
            <textarea id="fim-input" class="book-textarea" rows="3" placeholder="Os agentes enfrentarão...">${escapeHtml(state.fimHistoria)}</textarea>
          </div>
          <div class="ordo-block">
            <div class="ordo-ribbon-row"><span class="ordo-ribbon">2. A Premissa</span></div>
            <label class="field-label-book" for="premissa-input">Por que isso está acontecendo?</label>
            <textarea id="premissa-input" class="book-textarea" rows="3" placeholder="Tudo começou quando...">${escapeHtml(state.premissa)}</textarea>
          </div>
        </div>

        <div class="ordo-callout">
          <div class="ordo-callout-head">
            <h3 class="ordo-callout-title">Perguntas para Amarrar a Trama</h3>
            <button type="button" class="btn-ghost-link" id="btn-refresh-questions">Atualizar perguntas</button>
          </div>
          <ul class="diamond-list">${qsHtml}</ul>
        </div>

        <div class="ordo-block">
          <div class="ordo-ribbon-row"><span class="ordo-ribbon">Anotações do Mestre</span></div>
          <textarea id="master-notes-input" class="book-textarea" rows="3" placeholder="Respostas às perguntas acima, segredos e conexões entre as pistas...">${escapeHtml(state.masterNotes)}</textarea>
        </div>

        <div class="grid-2">
          <div class="ordo-block">
            <div class="ordo-ribbon-row"><span class="ordo-ribbon">4. Briefing da Ordo Realitas</span></div>
            <label class="field-label-book" for="briefing-input">Curto e objetivo, colocando o grupo em campo rápido (p. 155).</label>
            <textarea id="briefing-input" class="book-textarea" rows="3" placeholder="Como a Ordem soube do caso...">${escapeHtml(state.briefing)}</textarea>
          </div>
          <div class="ordo-block">
            <div class="ordo-ribbon-row"><span class="ordo-ribbon">5. Pista Inicial</span></div>
            <label class="field-label-book" for="pista-inicial-input">O ponto de partida concreto entregue no briefing.</label>
            <textarea id="pista-inicial-input" class="book-textarea" rows="3" placeholder="Ex: lista de desaparecidos, endereço...">${escapeHtml(state.pistaInicial)}</textarea>
          </div>
        </div>
      </div>
      ${stageFooterHtml()}
    `;

    document.getElementById('fim-input').addEventListener('input', (e) => { state.fimHistoria = e.target.value; saveDraft(); });
    document.getElementById('premissa-input').addEventListener('input', (e) => { state.premissa = e.target.value; saveDraft(); });
    document.getElementById('briefing-input').addEventListener('input', (e) => { state.briefing = e.target.value; saveDraft(); });
    document.getElementById('pista-inicial-input').addEventListener('input', (e) => { state.pistaInicial = e.target.value; saveDraft(); });
    document.getElementById('master-notes-input').addEventListener('input', (e) => { state.masterNotes = e.target.value; saveDraft(); });
    document.getElementById('btn-refresh-questions').addEventListener('click', () => {
      state.questions = buildGuidingQuestions();
      saveDraft();
      renderStage();
    });
  }

  function renderStep3(container, meta) {
    const vd = getVdMetrics();
    const nexOpts = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 99].map((n) =>
      `<option value="${n}"${state.partyNex === n ? ' selected' : ''}>${n}%</option>`
    ).join('');

    const elChips = [
      { id: 'all', label: 'Todos' }, { id: 'sangue', label: 'Sangue' }, { id: 'morte', label: 'Morte' },
      { id: 'conhecimento', label: 'Conhecimento' }, { id: 'energia', label: 'Energia' },
      { id: 'medo', label: 'Medo' }, { id: 'realidade', label: 'Realidade' }
    ].map((t) =>
      `<button type="button" class="el-chip${state.threatFilter.element === t.id ? ' active' : ''}" data-threat-el="${t.id}">${t.label}</button>`
    ).join('');

    const search = state.threatFilter.search.trim().toLowerCase();
    const filtered = D.AMEACAS.filter((a) => {
      if (state.threatFilter.element !== 'all' && a.elemento !== state.threatFilter.element) return false;
      if (state.threatFilter.diff !== 'all' && classifyThreatDiff(a.vd, vd.total) !== state.threatFilter.diff) return false;
      if (search && !`${a.nome} ${a.categoria}`.toLowerCase().includes(search)) return false;
      return true;
    }).sort((a, b) => a.vd - b.vd);

    if (filtered.length > 0 && !filtered.some((a) => a.nome === state.selectedThreatName)) {
      state.selectedThreatName = filtered[0].nome;
    }

    const listHtml = filtered.length === 0
      ? '<div class="empty-state">Nenhuma ameaça com esses filtros. Mude a dificuldade para "Todas".</div>'
      : filtered.map((a) => {
        const t = ELEMENT_THEME[a.elemento] || ELEMENT_THEME.ordem;
        const isSel = a.nome === state.selectedThreatName;
        const isP = state.pinnedThreats.principal && state.pinnedThreats.principal.nome === a.nome;
        const isS = state.pinnedThreats.secundaria && state.pinnedThreats.secundaria.nome === a.nome;
        return `
          <button type="button" class="threat-list-item${isSel ? ' selected' : ''}" data-select-threat="${escapeHtml(a.nome)}" style="--item-el:${t.color};border-left:3px solid ${t.color};">
            <div class="threat-list-top">
              <span class="threat-list-name">${escapeHtml(a.nome)}</span>
              <span class="threat-list-vd">VD ${escapeHtml(String(a.vdLabel || a.vd))}</span>
            </div>
            <div class="threat-list-sub">
              <span>${escapeHtml(a.categoria)} · p.${a.pagina}</span>
              ${isP ? '<span class="pinned-tag">PRINCIPAL</span>' : isS ? '<span class="pinned-tag">SECUNDÁRIA</span>' : ''}
            </div>
          </button>
        `;
      }).join('');

    container.innerHTML = stepHeaderHtml(meta) + `
      <div class="stack-md">
        <div class="ordo-block">
          <div class="vd-bar-block">
            <div class="vd-controls">
              <label>Agentes
                <div class="stepper-inline">
                  <button type="button" id="btn-party-dec">-</button>
                  <span>${state.partySize}</span>
                  <button type="button" id="btn-party-inc">+</button>
                </div>
              </label>
              <label>NEX <select id="party-nex" class="book-select" style="width:auto;">${nexOpts}</select></label>
            </div>
            <div class="vd-kpis">
              <span class="vd-box">Fácil<strong>${vd.easy}</strong></span>
              <span class="vd-box vd-main">Equilibrado<strong>${vd.balanced}</strong></span>
              <span class="vd-box">Difícil<strong>${vd.hard}</strong></span>
              <span class="vd-box">Veteranos<strong>${vd.veteranHard}</strong></span>
            </div>
          </div>

          <div class="element-chips-row">${elChips}</div>

          <div class="threat-filters-row">
            <select id="filter-threat-diff" class="book-select" aria-label="Dificuldade">
              <option value="all"${state.threatFilter.diff === 'all' ? ' selected' : ''}>Todas as Dificuldades</option>
              <option value="easy"${state.threatFilter.diff === 'easy' ? ' selected' : ''}>Fácil (até 0,75× NEX)</option>
              <option value="balanced"${state.threatFilter.diff === 'balanced' ? ' selected' : ''}>Equilibrado (0,75×–1,25× NEX)</option>
              <option value="hard"${state.threatFilter.diff === 'hard' ? ' selected' : ''}>Difícil (1,25×–2× NEX)</option>
            </select>
            <input type="search" id="filter-threat-search" class="book-input" value="${escapeHtml(state.threatFilter.search)}" placeholder="Buscar criatura ou categoria...">
          </div>
        </div>

        <div class="threat-split-layout">
          <div class="threat-list">${listHtml}</div>
          <div id="threat-sheet-panel"></div>
        </div>
      </div>
      ${stageFooterHtml()}
    `;

    renderSelectedThreatSheet();

    document.getElementById('btn-party-dec').addEventListener('click', () => { state.partySize = Math.max(1, state.partySize - 1); saveDraft(); renderStage(); });
    document.getElementById('btn-party-inc').addEventListener('click', () => { state.partySize = Math.min(8, state.partySize + 1); saveDraft(); renderStage(); });
    document.getElementById('party-nex').addEventListener('change', (e) => { state.partyNex = Number(e.target.value) || 0; saveDraft(); renderStage(); });
    container.querySelectorAll('[data-threat-el]').forEach((b) => { b.addEventListener('click', () => { state.threatFilter.element = b.dataset.threatEl; renderStage(); }); });
    document.getElementById('filter-threat-diff').addEventListener('change', (e) => { state.threatFilter.diff = e.target.value; renderStage(); });
    document.getElementById('filter-threat-search').addEventListener('input', (e) => { state.threatFilter.search = e.target.value; renderStage(); });
    container.querySelectorAll('[data-select-threat]').forEach((b) => { b.addEventListener('click', () => { state.selectedThreatName = b.dataset.selectThreat; renderStage(); }); });
  }

  function renderSelectedThreatSheet() {
    const host = document.getElementById('threat-sheet-panel');
    if (!host) return;
    const threat = D.AMEACAS.find((a) => a.nome === state.selectedThreatName) || D.AMEACAS[0];
    const sheet = SHEETS[threat.nome];
    if (!sheet) {
      host.innerHTML = '<div class="empty-state">Selecione uma ameaça à esquerda para abrir sua ficha oficial.</div>';
      return;
    }

    const elMeta = getElementById(threat.elemento);
    const t = ELEMENT_THEME[threat.elemento] || ELEMENT_THEME.ordem;
    if (state.combatHp[threat.nome] === undefined) state.combatHp[threat.nome] = sheet.pv.max;
    const currentHp = Math.max(0, Math.min(sheet.pv.max, state.combatHp[threat.nome]));
    const ratio = sheet.pv.max > 0 ? currentHp / sheet.pv.max : 0;
    const isDead = currentHp === 0;
    const isMachucado = !isDead && currentHp <= sheet.pv.machucado;
    const statusClass = isDead ? 'status-derrotado' : isMachucado ? 'status-machucado' : 'status-ok';
    const statusLabel = isDead ? 'DERROTADO' : isMachucado ? 'MACHUCADO' : 'SAUDÁVEL';

    const isP = state.pinnedThreats.principal && state.pinnedThreats.principal.nome === threat.nome;
    const isS = state.pinnedThreats.secundaria && state.pinnedThreats.secundaria.nome === threat.nome;

    const acoesHtml = sheet.acoes.map((a) => `
      <div class="action-row">
        <div class="action-head">
          <span class="action-type-badge">${escapeHtml(a.tipo)} ◆</span>
          <span class="action-title">${escapeHtml(a.titulo)}</span>
        </div>
        <p class="action-body">${linkDiceButtons(a.detalhes || '')}</p>
      </div>
    `).join('');

    host.innerHTML = `
      <div class="threat-official-sheet" style="--sheet-accent:${t.color};">
        <div class="creature-banner" style="--banner-bg:${t.banner};">
          <div class="creature-banner-left">
            <h3 class="creature-banner-name">${escapeHtml(threat.nome)}</h3>
            <span class="creature-banner-el">${elMeta.svg}<span>${escapeHtml(elMeta.nome)} · p. ${threat.pagina}</span></span>
          </div>
          <div class="vd-octagon">
            <span>VD</span>
            <strong>${escapeHtml(String(threat.vdLabel || threat.vd))}</strong>
          </div>
        </div>

        <div class="creature-type-line">
          <span>${escapeHtml(sheet.tipoTamanho)}</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-sm${isP ? ' btn-primary' : ''}" id="btn-pin-principal">${isP ? 'Principal ✓' : 'Fixar Principal'}</button>
            <button type="button" class="btn btn-sm${isS ? ' btn-primary' : ''}" id="btn-pin-secundaria">${isS ? 'Secundária ✓' : 'Fixar Secundária'}</button>
          </div>
        </div>

        ${sheet.presenca ? `
          <div>
            <div class="ordo-ribbon-row"><span class="ordo-ribbon">Presença Perturbadora</span></div>
            <div class="sheet-stat-line" style="padding-top:6px;">${escapeHtml(sheet.presenca)}</div>
          </div>
        ` : ''}

        <div>
          <div class="ordo-ribbon-row"><span class="ordo-ribbon">Sentidos</span></div>
          <div class="sheet-stat-line" style="padding-top:6px;">
            <span><strong>PERCEPÇÃO</strong> ${linkDiceButtons(sheet.sentidos.percepcao)}</span>
            <span>|</span>
            <span><strong>INICIATIVA</strong> ${linkDiceButtons(sheet.sentidos.iniciativa)}</span>
          </div>
        </div>

        <div>
          <div class="ordo-ribbon-row"><span class="ordo-ribbon">Defesa ${escapeHtml(String(sheet.defesa))}</span></div>
          <div class="sheet-stat-line" style="padding-top:6px;">
            <span><strong>FORTITUDE</strong> ${linkDiceButtons(sheet.testes.fortitude)}</span>
            <span>|</span>
            <span><strong>REFLEXOS</strong> ${linkDiceButtons(sheet.testes.reflexos)}</span>
            <span>|</span>
            <span><strong>VONTADE</strong> ${linkDiceButtons(sheet.testes.vontade)}</span>
          </div>
        </div>

        <div>
          <div class="ordo-ribbon-row">
            <span class="ordo-ribbon">Pontos de Vida</span>
            <span style="font-family:var(--font-mono);font-size:13px;"><strong>${currentHp}</strong> / ${escapeHtml(sheet.pv.display)} | ${sheet.pv.machucado} machucado</span>
          </div>
          <div class="vital-bar"><div class="vital-fill vital-fill-pv" style="transform:scaleX(${ratio.toFixed(3)})"></div><div class="vital-machucado-tick"></div></div>
          <div class="sheet-hp-controls">
            <button type="button" class="hp-btn hp-btn-dmg" data-hp-delta="-10">-10</button>
            <button type="button" class="hp-btn hp-btn-dmg" data-hp-delta="-5">-5</button>
            <button type="button" class="hp-btn hp-btn-dmg" data-hp-delta="-1">-1</button>
            <button type="button" class="hp-btn hp-btn-heal" data-hp-delta="1">+1</button>
            <button type="button" class="hp-btn hp-btn-heal" data-hp-delta="5">+5</button>
            <button type="button" class="hp-btn" data-hp-reset="1">Reset</button>
            <span class="status-chip ${statusClass}">${statusLabel}</span>
          </div>
          ${sheet.resistencias ? `<div style="margin-top:8px;font-size:13.5px;"><strong>RESISTÊNCIAS:</strong> ${escapeHtml(sheet.resistencias)}</div>` : ''}
          ${sheet.imunidades ? `<div style="margin-top:4px;font-size:13.5px;"><strong>IMUNIDADES:</strong> ${escapeHtml(sheet.imunidades)}</div>` : ''}
          ${sheet.vulnerabilidades ? `<div style="margin-top:4px;font-size:13.5px;"><strong>VULNERABILIDADES:</strong> ${escapeHtml(sheet.vulnerabilidades)}</div>` : ''}
        </div>

        <div>
          <div class="ordo-ribbon-row"><span class="ordo-ribbon">Atributos</span></div>
          <div class="attr-hex-row" style="margin-top:8px;">
            <div class="attr-hex-item"><span class="attr-hex-label">AGI</span><span class="attr-hex-val">${sheet.atributos.agi}</span></div>
            <div class="attr-hex-item"><span class="attr-hex-label">FOR</span><span class="attr-hex-val">${sheet.atributos.for}</span></div>
            <div class="attr-hex-item"><span class="attr-hex-label">INT</span><span class="attr-hex-val">${sheet.atributos.int}</span></div>
            <div class="attr-hex-item"><span class="attr-hex-label">PRE</span><span class="attr-hex-val">${sheet.atributos.pre}</span></div>
            <div class="attr-hex-item"><span class="attr-hex-label">VIG</span><span class="attr-hex-val">${sheet.atributos.vig}</span></div>
          </div>
          ${sheet.pericias ? `<div style="margin-top:6px;font-size:13.5px;"><strong>PERÍCIAS:</strong> ${linkDiceButtons(sheet.pericias)}</div>` : ''}
          <div style="margin-top:6px;font-size:13.5px;"><strong>DESLOCAMENTO:</strong> ${escapeHtml(sheet.deslocamento)}</div>
        </div>

        <div>
          <div class="ordo-ribbon-row"><span class="ordo-ribbon">Ações</span></div>
          <div class="sheet-actions-list" style="margin-top:10px;">${acoesHtml}</div>
        </div>
      </div>
    `;

    document.getElementById('btn-pin-principal').addEventListener('click', () => {
      state.pinnedThreats.principal = isP ? null : threat;
      saveDraft();
      renderStage();
      showToast(isP ? 'Ameaça Principal removida.' : `${threat.nome} fixada como Principal.`);
    });
    document.getElementById('btn-pin-secundaria').addEventListener('click', () => {
      state.pinnedThreats.secundaria = isS ? null : threat;
      saveDraft();
      renderStage();
      showToast(isS ? 'Ameaça Secundária removida.' : `${threat.nome} fixada como Secundária.`);
    });
    host.querySelectorAll('[data-hp-delta]').forEach((b) => {
      b.addEventListener('click', () => {
        const delta = Number(b.dataset.hpDelta);
        state.combatHp[threat.nome] = Math.max(0, Math.min(sheet.pv.max, (state.combatHp[threat.nome] ?? sheet.pv.max) + delta));
        renderSelectedThreatSheet();
      });
    });
    const resetBtn = host.querySelector('[data-hp-reset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.combatHp[threat.nome] = sheet.pv.max;
        renderSelectedThreatSheet();
      });
    }
    host.querySelectorAll('.dice-roll-btn').forEach((b) => {
      b.addEventListener('click', () => rollExpression(b.dataset.rollExpr, threat.nome));
    });
  }

  function renderStep4(container, meta) {
    const cardsHtml = Object.values(D.MODOS_PREPARACAO).map((m) => `
      <button type="button" class="prep-block-btn${state.prepMode === m.id ? ' selected' : ''}" data-prep-mode="${m.id}">
        <strong>${escapeHtml(m.nome)}</strong>
        <span>${escapeHtml(m.tempo)}</span>
        <p>${escapeHtml(m.resumo)}</p>
      </button>
    `).join('');

    const scenesHtml = state.scenes.map((sc, idx) => {
      const urgOpts = D.URGENCIAS.map((u) =>
        `<option value="${u.id}"${sc.urgencia === u.id ? ' selected' : ''}>Urgência: ${u.nome} (${u.rodadas} rod.)</option>`
      ).join('');
      const cluesHtml = sc.clues.map((cl, cIdx) => `
        <div class="clue-row">
          <span class="clue-dt">${escapeHtml(cl.dt)}</span>
          <input type="text" class="book-input" data-clue="${idx}:${cIdx}" value="${escapeHtml(cl.texto)}" placeholder="Descrição da pista...">
          <button type="button" class="btn btn-sm" data-del-clue="${idx}:${cIdx}" title="Remover pista">×</button>
        </div>
      `).join('');

      return `
        <div class="ordo-block">
          <div class="scene-head">
            <input type="text" class="book-input" data-scene-title="${idx}" value="${escapeHtml(sc.titulo)}" placeholder="Nome da cena...">
            <select class="book-select" data-scene-urg="${idx}" aria-label="Urgência">${urgOpts}</select>
            <button type="button" class="btn btn-sm" data-del-scene="${idx}">Remover</button>
          </div>
          <input type="text" class="book-input" data-scene-desc="${idx}" value="${escapeHtml(sc.descricao)}" placeholder="Breve descrição sensorial da cena...">
          ${cluesHtml}
          <div><button type="button" class="btn-ghost-link" data-add-clue="${idx}">+ Adicionar pista</button></div>
        </div>
      `;
    }).join('');

    container.innerHTML = stepHeaderHtml(meta) + `
      <div class="stack-md">
        <div class="prep-cards-grid">${cardsHtml}</div>
        <div class="scenes-toolbar">
          <button type="button" class="btn btn-sm" id="btn-apply-template">Gerar modelo para este modo</button>
          <button type="button" class="btn btn-sm btn-primary" id="btn-add-scene">+ Adicionar Cena</button>
        </div>
        ${scenesHtml}
      </div>
      ${stageFooterHtml()}
    `;

    container.querySelectorAll('[data-prep-mode]').forEach((b) => {
      b.addEventListener('click', () => { state.prepMode = b.dataset.prepMode; saveDraft(); renderStage(); });
    });
    document.getElementById('btn-apply-template').addEventListener('click', () => {
      state.scenes = buildSceneTemplates(state.prepMode);
      saveDraft();
      renderStage();
      showToast('Modelo de cenas aplicado.');
    });
    document.getElementById('btn-add-scene').addEventListener('click', () => {
      state.scenes.push({
        titulo: `Cena ${state.scenes.length + 1} — Novo Local`, urgencia: 'medio', descricao: '',
        clues: [{ dt: 'DT 15 (Baixa)', texto: '' }, { dt: 'DT 20 (Média)', texto: '' }, { dt: 'DT 25 (Alta)', texto: '' }]
      });
      saveDraft();
      renderStage();
    });
    container.querySelectorAll('[data-scene-title]').forEach((inp) => { inp.addEventListener('input', (e) => { state.scenes[Number(inp.dataset.sceneTitle)].titulo = e.target.value; saveDraft(); }); });
    container.querySelectorAll('[data-scene-desc]').forEach((inp) => { inp.addEventListener('input', (e) => { state.scenes[Number(inp.dataset.sceneDesc)].descricao = e.target.value; saveDraft(); }); });
    container.querySelectorAll('[data-scene-urg]').forEach((sel) => { sel.addEventListener('change', (e) => { state.scenes[Number(sel.dataset.sceneUrg)].urgencia = e.target.value; saveDraft(); }); });
    container.querySelectorAll('[data-del-scene]').forEach((b) => { b.addEventListener('click', () => { state.scenes.splice(Number(b.dataset.delScene), 1); saveDraft(); renderStage(); }); });
    container.querySelectorAll('[data-add-clue]').forEach((b) => { b.addEventListener('click', () => { state.scenes[Number(b.dataset.addClue)].clues.push({ dt: 'DT 20 (Média)', texto: '' }); saveDraft(); renderStage(); }); });
    container.querySelectorAll('[data-clue]').forEach((inp) => { const [sIdx, cIdx] = inp.dataset.clue.split(':').map(Number); inp.addEventListener('input', (e) => { state.scenes[sIdx].clues[cIdx].texto = e.target.value; saveDraft(); }); });
    container.querySelectorAll('[data-del-clue]').forEach((b) => { const [sIdx, cIdx] = b.dataset.delClue.split(':').map(Number); b.addEventListener('click', () => { state.scenes[sIdx].clues.splice(cIdx, 1); saveDraft(); renderStage(); }); });
  }

  function renderStep5(container, meta) {
    const npcsHtml = state.npcs.length === 0
      ? '<div class="empty-state" style="grid-column:1/-1;">Nenhum NPC gerado ainda. Use os botões acima para criar o Sujeito, o Aliado ou Figurantes.</div>'
      : state.npcs.map((raw, idx) => {
        const npc = ensureNpcStats(raw);
        const v = npc.vitais;
        const pvR = v.pvMax > 0 ? v.pv / v.pvMax : 1;
        const sanR = v.sanMax > 0 ? v.san / v.sanMax : 1;
        const peR = v.peMax > 0 ? v.pe / v.peMax : 1;
        const allyHtml = npc.kind === 'aliado' ? (() => {
          const chosen = D.TIPOS_ALIADO.find((t) => t.id === npc.tipoAliado) || D.TIPOS_ALIADO[0];
          const opts = D.TIPOS_ALIADO.map((t) => `<option value="${t.id}"${npc.tipoAliado === t.id ? ' selected' : ''}>Tipo de Aliado: ${t.nome}</option>`).join('');
          return `
            <div>
              <select class="book-select" data-ally-type="${idx}">${opts}</select>
              <div class="ally-rules">
                <div><strong>Bônus:</strong> ${escapeHtml(chosen.bonus)}</div>
                <div><strong>${escapeHtml(chosen.habilidadeNome)} (1 PE):</strong> ${escapeHtml(chosen.habilidadeDesc)}</div>
              </div>
            </div>`;
        })() : '';

        return `
          <article class="npc-sheet-block">
            <div class="npc-bracket-head">
              <div>
                <h3 class="npc-name">${escapeHtml(npc.nome)}</h3>
                <div class="npc-subline">${npc.idade} anos · ${escapeHtml(npc.faixa)} · NEX ${npc.nex}%</div>
              </div>
              <span class="ordo-ribbon">${escapeHtml(npc.papel)}</span>
            </div>

            <div class="npc-rosette-row">
              ${renderAgentRosetteSvg(npc.atributos)}
              <div class="npc-vitals-stack">
                <div class="vital-bracket-box">
                  <div class="vital-bracket-head"><span>PV PONTOS DE VIDA</span><span>${v.pv}/${v.pvMax}</span></div>
                  <div class="vital-bar"><div class="vital-fill vital-fill-pv" style="transform:scaleX(${pvR.toFixed(3)})"></div><div class="vital-machucado-tick"></div></div>
                </div>
                <div class="vital-bracket-box">
                  <div class="vital-bracket-head"><span>PE PONTOS DE ESFORÇO</span><span>${v.pe}/${v.peMax}</span></div>
                  <div class="vital-bar"><div class="vital-fill vital-fill-pe" style="transform:scaleX(${peR.toFixed(3)})"></div></div>
                </div>
                <div class="vital-bracket-box">
                  <div class="vital-bracket-head"><span>SAN SANIDADE</span><span>${v.san}/${v.sanMax}</span></div>
                  <div class="vital-bar"><div class="vital-fill vital-fill-san" style="transform:scaleX(${sanR.toFixed(3)})"></div></div>
                </div>
              </div>
            </div>

            <p class="npc-script">“Eu sou ${escapeHtml(npc.nome)} e sou ${escapeHtml(npc.funcao)}. Me envolvi com o caso porque ${escapeHtml(npc.envolvimento)} e quero ${escapeHtml(npc.objetivo)}.”</p>

            <div class="npc-details">
              <div><strong>ORIGEM:</strong> ${escapeHtml(npc.origem)} (${escapeHtml(npc.pericias)})</div>
              <div><strong>Aparência:</strong> ${escapeHtml(npc.aparencias.join('; '))}</div>
              <div><strong>Personalidade:</strong> ${escapeHtml(npc.personalidades.join('; '))}</div>
            </div>
            ${allyHtml}
            <div class="npc-card-actions">
              <button type="button" class="btn btn-sm" data-reroll-npc="${idx}">Re-rolar</button>
              <button type="button" class="btn btn-sm" data-del-npc="${idx}">Remover</button>
            </div>
          </article>
        `;
      }).join('');

    container.innerHTML = stepHeaderHtml(meta) + `
      <div class="stack-md">
        <div class="ordo-block">
          <div class="npc-controls-bar">
            <div class="segmented" role="group" aria-label="Gênero dos NPCs">
              <button type="button" class="seg-btn${state.npcGenderPref === 'random' ? ' active' : ''}" data-gender="random">Aleatório</button>
              <button type="button" class="seg-btn${state.npcGenderPref === 'f' ? ' active' : ''}" data-gender="f">Feminino</button>
              <button type="button" class="seg-btn${state.npcGenderPref === 'm' ? ' active' : ''}" data-gender="m">Masculino</button>
            </div>
            <div class="npc-btn-row">
              <button type="button" class="btn btn-sm btn-primary" id="btn-gen-sujeito">+ Sujeito</button>
              <button type="button" class="btn btn-sm btn-primary" id="btn-gen-aliado">+ Aliado</button>
              <button type="button" class="btn btn-sm" id="btn-gen-figurante">+ Figurante</button>
              <button type="button" class="btn btn-sm" id="btn-gen-destaque">+ Destaque (3 traços)</button>
            </div>
          </div>
        </div>
        <div class="npc-grid">${npcsHtml}</div>
      </div>
      ${stageFooterHtml()}
    `;

    container.querySelectorAll('[data-gender]').forEach((b) => { b.addEventListener('click', () => { state.npcGenderPref = b.dataset.gender; renderStage(); }); });
    document.getElementById('btn-gen-sujeito').addEventListener('click', () => generateNpc('sujeito'));
    document.getElementById('btn-gen-aliado').addEventListener('click', () => generateNpc('aliado'));
    document.getElementById('btn-gen-figurante').addEventListener('click', () => generateNpc('figurante'));
    document.getElementById('btn-gen-destaque').addEventListener('click', () => generateNpc('destaque'));

    container.querySelectorAll('[data-ally-type]').forEach((sel) => { sel.addEventListener('change', (e) => { state.npcs[Number(sel.dataset.allyType)].tipoAliado = e.target.value; saveDraft(); renderStage(); }); });
    container.querySelectorAll('[data-reroll-npc]').forEach((b) => { b.addEventListener('click', () => { const idx = Number(b.dataset.rerollNpc); const kind = state.npcs[idx].kind; state.npcs.splice(idx, 1); generateNpc(kind); }); });
    container.querySelectorAll('[data-del-npc]').forEach((b) => { b.addEventListener('click', () => { state.npcs.splice(Number(b.dataset.delNpc), 1); saveDraft(); renderStage(); }); });
  }

  function renderStep6(container, meta) {
    const m = state.mission;
    const vd = getVdMetrics();
    const el = getActiveElement();
    const storyText =
      `“${formatSujeitoPhrase(m.sujeito)} ${formatAcaoPhrase(m.acao)} ${formatLocalPhrase(m.local)}. ` +
      `Durante a investigação, o grupo terá a ajuda de ${formatAliadoPhrase(m.aliado)} e poderá encontrar ${formatObjetoPhrase(m.objeto)}. ` +
      `Porém, em determinado momento os agentes serão surpreendidos ${m.evento ? m.evento.frasePrep : ''}.”`;

    const threatLine = (role, thr) => thr
      ? `<p class="summary-kv"><strong>${role}:</strong> ${escapeHtml(thr.nome)} (VD ${escapeHtml(String(thr.vdLabel || thr.vd))}, p. ${thr.pagina}) <button type="button" class="btn-ghost-link no-print" data-jump-threat="${escapeHtml(thr.nome)}">Ver Ficha</button></p>`
      : `<p class="summary-kv"><strong>${role}:</strong> Nenhuma</p>`;

    const scenesHtml = state.scenes.map((sc) => {
      const urg = D.URGENCIAS.find((u) => u.id === sc.urgencia);
      return `
        <p class="summary-kv"><strong>${escapeHtml(sc.titulo)}</strong> (${urg ? `${urg.nome}, ${urg.rodadas} rodadas` : ''}) — ${escapeHtml(sc.descricao || '')}</p>
        ${sc.clues.map((cl) => `<p class="summary-kv" style="padding-left:14px;">• <strong>${escapeHtml(cl.dt)}:</strong> ${escapeHtml(cl.texto)}</p>`).join('')}
      `;
    }).join('');

    const npcsHtml = state.npcs.map((n) =>
      `<p class="summary-kv"><strong>${escapeHtml(n.nome)}</strong> (${escapeHtml(n.papel)}, ${n.idade} anos, ${escapeHtml(n.origem)}) — ${escapeHtml(n.aparencias.join(', '))} | ${escapeHtml(n.personalidades.join(', '))}</p>`
    ).join('');

    container.innerHTML = stepHeaderHtml(meta, `
      <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-sm" id="btn-copy-md">Copiar Markdown</button>
        <button type="button" class="btn btn-sm" id="btn-print">Imprimir / PDF</button>
        <button type="button" class="btn btn-sm btn-primary" id="btn-save-final">Salvar em Missões</button>
      </div>
    `) + `
      <div class="stack-md">
        <div class="ordo-block ordo-block-accent">
          <div class="ordo-ribbon-row"><span class="ordo-ribbon">Caso Nº ${escapeHtml(state.caseId)} · ${escapeHtml(el.nome)}</span></div>
          <h3 style="margin:0;font-family:var(--font-display);font-size:24px;">${escapeHtml(state.title || `Caso #${state.caseId}`)}</h3>
          <p class="summary-kv"><strong>Grupo:</strong> ${state.partySize} agentes (NEX ${state.partyNex}%, VD equilibrado ${vd.balanced})</p>
          <p class="story-sentence" style="font-size:18px;">${escapeHtml(storyText)}</p>
        </div>

        <div class="ordo-block">
          <div class="ordo-ribbon-row"><span class="ordo-ribbon">Caminho Reverso &amp; Briefing</span></div>
          <p class="summary-kv"><strong>Fim da História:</strong> ${escapeHtml(state.fimHistoria || '—')}</p>
          <p class="summary-kv"><strong>Premissa:</strong> ${escapeHtml(state.premissa || '—')}</p>
          <p class="summary-kv"><strong>Briefing:</strong> ${escapeHtml(state.briefing || '—')}</p>
          <p class="summary-kv"><strong>Pista Inicial:</strong> ${escapeHtml(state.pistaInicial || '—')}</p>
          ${state.masterNotes ? `<p class="summary-kv"><strong>Anotações:</strong> ${escapeHtml(state.masterNotes)}</p>` : ''}
        </div>

        <div class="ordo-block">
          <div class="ordo-ribbon-row"><span class="ordo-ribbon">Ameaças Fixadas</span></div>
          ${threatLine('Principal', state.pinnedThreats.principal)}
          ${threatLine('Secundária', state.pinnedThreats.secundaria)}
        </div>

        ${state.scenes.length ? `<div class="ordo-block"><div class="ordo-ribbon-row"><span class="ordo-ribbon">Cenas &amp; Pistas (${state.scenes.length})</span></div>${scenesHtml}</div>` : ''}
        ${state.npcs.length ? `<div class="ordo-block"><div class="ordo-ribbon-row"><span class="ordo-ribbon">NPCs do Caso (${state.npcs.length})</span></div>${npcsHtml}</div>` : ''}
      </div>
      ${stageFooterHtml()}
    `;

    document.getElementById('btn-copy-md').addEventListener('click', () => copyMarkdown());
    document.getElementById('btn-print').addEventListener('click', () => window.print());
    document.getElementById('btn-save-final').addEventListener('click', () => { saveCurrentMission(); openDrawer('drawer-missions'); });
    container.querySelectorAll('[data-jump-threat]').forEach((b) => {
      b.addEventListener('click', () => {
        state.selectedThreatName = b.dataset.jumpThreat;
        state.threatFilter.element = 'all';
        state.threatFilter.diff = 'all';
        setStep(3);
      });
    });
  }

  // --- Drawers Rendering ---
  function renderMissionsDrawer() {
    const missions = loadSavedMissions();
    document.getElementById('missions-count').textContent = missions.length;

    document.querySelectorAll('#missions-el-filter .el-chip').forEach((b) => {
      b.classList.toggle('active', b.dataset.missionEl === state.missionsFilter.element);
    });

    const list = document.getElementById('missions-list');
    list.innerHTML = '';
    const search = state.missionsFilter.search.trim().toLowerCase();
    const filtered = missions.filter((m) => {
      const elId = m.elementId || 'ordem';
      if (state.missionsFilter.element !== 'all' && elId !== state.missionsFilter.element) return false;
      if (search && !`${m.title} ${m.caseId} ${m.elementName || ''}`.toLowerCase().includes(search)) return false;
      return true;
    });

    if (filtered.length === 0) {
      list.innerHTML = `<div class="empty-state">${missions.length === 0 ? 'Nenhuma missão salva ainda. Clique em "Salvar Missão" no topo.' : 'Nenhuma missão corresponde ao filtro.'}</div>`;
      return;
    }

    filtered.forEach((item) => {
      const elMeta = getElementById(item.elementId || 'ordem');
      const t = ELEMENT_THEME[elMeta.id] || ELEMENT_THEME.ordem;
      const card = document.createElement('article');
      card.className = 'mission-card';
      card.style.setProperty('--card-el', t.color);
      const summary = item.mission && item.mission.sujeito
        ? `${formatSujeitoPhrase(item.mission.sujeito)} ${formatAcaoPhrase(item.mission.acao)} ${formatLocalPhrase(item.mission.local)}.`
        : '';

      card.innerHTML = `
        <h4 class="mission-card-title">${escapeHtml(item.title || `Caso #${item.caseId}`)}</h4>
        <div class="mission-card-meta">CASO #${escapeHtml(item.caseId)} · ${escapeHtml(elMeta.nome)} · ${escapeHtml(item.savedAt)}</div>
        <p class="mission-card-summary">${escapeHtml(summary)}</p>
        <div class="mission-card-meta">${item.partySize || 4} agentes · NEX ${item.partyNex || 15}% · ${(item.scenes || []).length} cenas · ${(item.npcs || []).length} NPCs</div>
        <div class="mission-card-actions">
          <button type="button" class="btn btn-primary btn-sm" data-open-mission="${escapeHtml(item.caseId)}">Abrir</button>
          <button type="button" class="btn btn-sm" data-copy-mission="${escapeHtml(item.caseId)}">Copiar MD</button>
          <button type="button" class="btn btn-sm" data-dup-mission="${escapeHtml(item.caseId)}">Duplicar</button>
          <button type="button" class="btn btn-sm" data-del-mission="${escapeHtml(item.caseId)}">Excluir</button>
        </div>
      `;

      card.querySelector('[data-open-mission]').addEventListener('click', () => {
        loadMissionIntoState(item);
        closeDrawers();
        setStep(1, true);
        showToast(`Missão "${item.title}" aberta.`);
      });
      card.querySelector('[data-copy-mission]').addEventListener('click', () => copyMarkdown(buildMarkdownFor(item)));
      card.querySelector('[data-dup-mission]').addEventListener('click', () => {
        const copy = JSON.parse(JSON.stringify(item));
        copy.caseId = `OR-${String(roll(8999) + 1000)}`;
        copy.title = `${copy.title} (Cópia)`;
        copy.savedAt = new Date().toLocaleString('pt-BR');
        const all = loadSavedMissions();
        all.unshift(copy);
        localStorage.setItem(MISSIONS_KEY, JSON.stringify(all));
        renderMissionsDrawer();
        showToast('Missão duplicada.');
      });
      card.querySelector('[data-del-mission]').addEventListener('click', () => {
        const next = loadSavedMissions().filter((x) => x.caseId !== item.caseId);
        localStorage.setItem(MISSIONS_KEY, JSON.stringify(next));
        renderMissionsDrawer();
        showToast('Missão removida.');
      });

      list.appendChild(card);
    });
  }

  function renderModalTables() {
    const browser = document.getElementById('table-browser');
    browser.innerHTML = '';
    const map = { sujeito: D.SUJEITOS, acao: D.ACOES, local: D.LOCAIS, aliado: D.ALIADOS, objeto: D.OBJETOS, evento: D.EVENTOS };
    (map[state.activeModalTable] || []).forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tbl-row';
      btn.innerHTML = `<span class="tbl-num">${item.valor}</span><span>${escapeHtml(item.texto)}</span>`;
      btn.addEventListener('click', () => {
        rerollPillar(state.activeModalTable, item.valor);
        closeDrawers();
        showToast(`Aplicado: ${item.texto}`);
      });
      browser.appendChild(btn);
    });
  }

  function renderAll() {
    applyElementTheme();
    renderHeader();
    renderStage();
  }

  // --- Persistence & Export ---
  function migrateLegacyCases() {
    try {
      const legacyRaw = localStorage.getItem(LEGACY_CASES_KEY);
      if (!legacyRaw) return;
      const legacy = JSON.parse(legacyRaw);
      if (!Array.isArray(legacy) || legacy.length === 0) return;
      const current = loadSavedMissions();
      const ids = new Set(current.map((x) => x.caseId));
      legacy.forEach((c) => { if (!ids.has(c.caseId)) current.push({ ...c, elementId: 'ordem', elementName: 'Ordo Realitas' }); });
      localStorage.setItem(MISSIONS_KEY, JSON.stringify(current));
      localStorage.removeItem(LEGACY_CASES_KEY);
    } catch (_) {}
  }

  function saveDraft() { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(state)); } catch (_) {} }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.mission || !parsed.mission.sujeito) return false;
      Object.assign(state, parsed);
      return true;
    } catch (_) { return false; }
  }

  function loadSavedMissions() {
    try { const raw = localStorage.getItem(MISSIONS_KEY); return raw ? JSON.parse(raw) : []; } catch (_) { return []; }
  }

  function saveCurrentMission() {
    const el = getActiveElement();
    const snapshot = JSON.parse(JSON.stringify({
      caseId: state.caseId, title: state.title || `Caso #${state.caseId}`, titleEdited: state.titleEdited,
      manualElement: state.manualElement, elementId: el.id, elementName: el.nome,
      partySize: state.partySize, partyNex: state.partyNex, fimHistoria: state.fimHistoria,
      premissa: state.premissa, briefing: state.briefing, pistaInicial: state.pistaInicial,
      masterNotes: state.masterNotes, questions: state.questions, prepMode: state.prepMode,
      scenes: state.scenes, pinnedThreats: state.pinnedThreats, npcs: state.npcs,
      locks: state.locks, mission: state.mission, savedAt: new Date().toLocaleString('pt-BR')
    }));

    const list = loadSavedMissions();
    const idx = list.findIndex((x) => x.caseId === snapshot.caseId);
    if (idx >= 0) list[idx] = snapshot;
    else list.unshift(snapshot);
    localStorage.setItem(MISSIONS_KEY, JSON.stringify(list));
    document.getElementById('missions-count').textContent = list.length;
    showToast(`Missão "${snapshot.title}" salva!`);
  }

  function loadMissionIntoState(item) {
    Object.assign(state, {
      caseId: item.caseId, title: item.title, titleEdited: Boolean(item.titleEdited),
      manualElement: item.manualElement || 'auto', partySize: item.partySize || 4, partyNex: item.partyNex || 15,
      fimHistoria: item.fimHistoria || '', premissa: item.premissa || '', briefing: item.briefing || '',
      pistaInicial: item.pistaInicial || '', masterNotes: item.masterNotes || '',
      questions: item.questions || [], prepMode: item.prepMode || 'nenhum', scenes: item.scenes || [],
      pinnedThreats: item.pinnedThreats || { principal: null, secundaria: null },
      npcs: item.npcs || [], locks: item.locks || state.locks, mission: item.mission
    });
    saveDraft();
    renderAll();
  }

  function buildMarkdownFor(src) {
    const m = src.mission;
    const totalNex = (src.partySize || 4) * (src.partyNex || 15);
    const lines = [
      `# ${src.title || 'Missão Ordem Paranormal'} (Caso #${src.caseId})`,
      `**Grupo:** ${src.partySize || 4} agentes · NEX ${src.partyNex || 15}% (VD Equilibrado: ${totalNex})`,
      '',
      '## Estrutura de História',
      `> “${formatSujeitoPhrase(m.sujeito)} ${formatAcaoPhrase(m.acao)} ${formatLocalPhrase(m.local)}. Durante a investigação, o grupo terá a ajuda de ${formatAliadoPhrase(m.aliado)} e poderá encontrar ${formatObjetoPhrase(m.objeto)}. Porém, em determinado momento os agentes serão surpreendidos ${m.evento.frasePrep}.”`,
      '',
      '## Caminho Reverso & Briefing',
      `- **Fim da História:** ${src.fimHistoria || '—'}`,
      `- **Premissa:** ${src.premissa || '—'}`,
      `- **Briefing:** ${src.briefing || '—'}`,
      `- **Pista Inicial:** ${src.pistaInicial || '—'}`,
      src.masterNotes ? `- **Anotações do Mestre:** ${src.masterNotes}` : '',
      ''
    ].filter(Boolean);

    if (src.pinnedThreats && (src.pinnedThreats.principal || src.pinnedThreats.secundaria)) {
      lines.push('## Ameaças Fixadas');
      if (src.pinnedThreats.principal) lines.push(`- **Principal:** ${src.pinnedThreats.principal.nome} (VD ${src.pinnedThreats.principal.vdLabel || src.pinnedThreats.principal.vd}, p. ${src.pinnedThreats.principal.pagina})`);
      if (src.pinnedThreats.secundaria) lines.push(`- **Secundária:** ${src.pinnedThreats.secundaria.nome} (VD ${src.pinnedThreats.secundaria.vdLabel || src.pinnedThreats.secundaria.vd}, p. ${src.pinnedThreats.secundaria.pagina})`);
      lines.push('');
    }
    if (src.scenes && src.scenes.length) {
      lines.push('## Cenas & Pistas');
      src.scenes.forEach((sc) => {
        const urg = D.URGENCIAS.find((u) => u.id === sc.urgencia);
        lines.push(`### ${sc.titulo} (${urg ? `${urg.nome} - ${urg.rodadas} rodadas` : ''})`);
        if (sc.descricao) lines.push(sc.descricao);
        sc.clues.forEach((cl) => lines.push(`- **${cl.dt}:** ${cl.texto}`));
        lines.push('');
      });
    }
    if (src.npcs && src.npcs.length) {
      lines.push('## NPCs do Caso');
      src.npcs.forEach((n) => lines.push(`- **${n.nome}** (${n.papel}, ${n.idade} anos, ${n.origem}) — ${n.aparencias.join('; ')} | ${n.personalidades.join('; ')}.`));
    }
    return lines.join('\n');
  }

  function copyMarkdown(customMd) {
    const md = typeof customMd === 'string' ? customMd : buildMarkdownFor(state);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(md).then(() => showToast('Copiado em Markdown.'), () => fallbackCopy(md));
    } else fallbackCopy(md);
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast('Copiado em Markdown.'); } catch (_) { showToast('Não foi possível copiar.'); }
    document.body.removeChild(ta);
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    while (container.children.length >= 2) container.firstElementChild.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // --- Global Events ---
  function bindGlobalEvents() {
    document.getElementById('btn-top-prev').addEventListener('click', () => setStep(state.currentStep - 1));
    document.getElementById('btn-top-next').addEventListener('click', () => setStep(state.currentStep + 1));
    document.getElementById('btn-open-steps').addEventListener('click', () => {
      const isOpen = document.getElementById('drawer-steps').classList.contains('open');
      if (isOpen) closeDrawers();
      else openDrawer('drawer-steps');
    });
    document.getElementById('btn-import-md-top').addEventListener('click', triggerMdImportPicker);
    document.getElementById('btn-open-missions').addEventListener('click', () => openDrawer('drawer-missions'));
    document.getElementById('btn-save-top').addEventListener('click', saveCurrentMission);

    document.getElementById('btn-menu-missions').addEventListener('click', () => openDrawer('drawer-missions'));
    document.getElementById('btn-menu-tables').addEventListener('click', () => openDrawer('drawer-tables'));
    document.getElementById('btn-menu-import').addEventListener('click', triggerMdImportPicker);
    document.getElementById('btn-menu-new').addEventListener('click', startNewMission);
    document.getElementById('btn-new-from-drawer').addEventListener('click', startNewMission);
    document.getElementById('btn-import-md-drawer').addEventListener('click', triggerMdImportPicker);

    const mdInput = document.getElementById('md-file-input');
    mdInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      mdInput.value = '';
      if (file) handleMdFileUpload(file);
    });

    document.getElementById('btn-ai-close').addEventListener('click', closeAiReviewModal);
    document.getElementById('btn-ai-cancel').addEventListener('click', closeAiReviewModal);
    document.getElementById('ai-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'ai-modal-backdrop') closeAiReviewModal();
    });
    document.getElementById('btn-toggle-ai-key').addEventListener('click', () => {
      const box = document.getElementById('ai-key-box');
      box.hidden = !box.hidden;
      if (!box.hidden) document.getElementById('ai-key-input').value = localStorage.getItem(AI_KEY_STORAGE) || '';
    });
    document.getElementById('btn-save-ai-key').addEventListener('click', () => {
      const val = document.getElementById('ai-key-input').value.trim();
      if (val) localStorage.setItem(AI_KEY_STORAGE, val);
      else localStorage.removeItem(AI_KEY_STORAGE);
      document.getElementById('ai-key-box').hidden = true;
      showToast(val ? 'Chave IA personalizada salva no navegador.' : 'Usando chave IA padrão.');
    });
    document.getElementById('btn-reset-ai-key').addEventListener('click', () => {
      localStorage.removeItem(AI_KEY_STORAGE);
      document.getElementById('ai-key-input').value = '';
      document.getElementById('ai-key-box').hidden = true;
      showToast('Chave IA restaurada para a padrão.');
    });
    document.querySelectorAll('[data-ai-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ta = document.getElementById('ai-user-prompt');
        const snippet = btn.dataset.aiQuick;
        ta.value = ta.value.trim() ? `${ta.value.trim()}\n${snippet}` : snippet;
        ta.focus();
      });
    });
    document.getElementById('btn-ai-accept-as-is').addEventListener('click', () => {
      if (aiImportSession.errorMessage && !aiImportSession.draft) {
        const localDraft = parseMarkdownLocallyFallback(aiImportSession.rawMarkdown, aiImportSession.fileName);
        const hydrated = hydrateImportedMission(localDraft);
        closeAiReviewModal();
        finalizeImportedMission(hydrated, aiImportSession.fileName);
        return;
      }
      if (!aiImportSession.draft) return;
      const hydrated = hydrateImportedMission(aiImportSession.draft);
      closeAiReviewModal();
      finalizeImportedMission(hydrated, aiImportSession.fileName);
    });
    document.getElementById('btn-ai-resolve').addEventListener('click', () => {
      if (aiImportSession.errorMessage && !aiImportSession.draft) {
        retryAiAnalysis();
        return;
      }
      handleAiResolvePrompt();
    });

    document.getElementById('drawer-backdrop').addEventListener('click', closeDrawers);
    document.querySelectorAll('.btn-close-drawer').forEach((b) => b.addEventListener('click', closeDrawers));

    document.getElementById('missions-search').addEventListener('input', (e) => { state.missionsFilter.search = e.target.value; renderMissionsDrawer(); });
    document.querySelectorAll('#missions-el-filter .el-chip').forEach((b) => {
      b.addEventListener('click', () => { state.missionsFilter.element = b.dataset.missionEl; renderMissionsDrawer(); });
    });

    document.querySelectorAll('#modal-table-tabs .tab-pill').forEach((b) => {
      b.addEventListener('click', () => {
        state.activeModalTable = b.dataset.table;
        document.querySelectorAll('#modal-table-tabs .tab-pill').forEach((x) => x.classList.toggle('active', x.dataset.table === state.activeModalTable));
        renderModalTables();
      });
    });

    const dock = document.getElementById('theme-dock');
    const toggleBtn = document.getElementById('btn-theme-toggle');
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dock.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.theme-swatch').forEach((sw) => {
      sw.addEventListener('click', () => {
        state.manualElement = sw.dataset.themeChoice;
        if (!state.titleEdited) state.title = generateAutoTitle();
        const activeEl = getActiveElement();
        state.threatFilter.element = activeEl.id !== 'ordem' ? activeEl.id : 'all';
        saveDraft();
        renderAll();
        dock.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', (e) => {
      if (!dock.contains(e.target)) {
        dock.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const aiBackdrop = document.getElementById('ai-modal-backdrop');
        if (aiBackdrop && !aiBackdrop.hidden) { closeAiReviewModal(); return; }
        closeDrawers();
        dock.classList.remove('is-open');
        return;
      }
      if ((e.key !== 'r' && e.key !== 'R') || e.ctrlKey || e.metaKey || e.altKey) return;
      if (state.currentStep !== 1) return;
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      state.titleEdited = false;
      generateMission(false);
      showToast('Dados rolados! (Atalho R)');
    });
  }

  // --- AI Markdown Mission Importer (Background Gemini + Interactive Review) ---
  const AI_KEY_STORAGE = 'ordo_ai_key_v1';
  const DEFAULT_AI_KEY_PARTS = ['QVEuQWI4Uk42SVk2Y2RZUjRm', 'WG9qZ0JoZWgyekZCbXZlX3VP', 'b0d6THRPNFpneDZBa05oUkE='];
  const AI_MODELS = ['gemini-3-flash-preview', 'gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-helium'];

  const aiImportSession = {
    busy: false,
    fileName: '',
    rawMarkdown: '',
    draft: null,
    aiSummary: '',
    issues: [],
    errorMessage: ''
  };

  function getGeminiApiKey() {
    try {
      const custom = localStorage.getItem(AI_KEY_STORAGE);
      if (custom && custom.trim()) return custom.trim();
    } catch (_) {}
    return DEFAULT_AI_KEY_PARTS.map((p) => atob(p)).join('');
  }

  function triggerMdImportPicker() {
    closeDrawers();
    if (aiImportSession.busy) {
      showToast('A IA já está analisando um arquivo em segundo plano...');
      return;
    }
    const input = document.getElementById('md-file-input');
    if (input) input.click();
  }

  function setAiBgLoading(active, message) {
    aiImportSession.busy = active;
    const el = document.getElementById('ai-bg-indicator');
    const txt = document.getElementById('ai-bg-status-text');
    if (!el) return;
    if (message && txt) txt.textContent = message;
    el.hidden = !active;
  }

  function openAiReviewModal() {
    const backdrop = document.getElementById('ai-modal-backdrop');
    if (!backdrop) return;
    renderAiReviewModal();
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add('is-open'));
  }

  function closeAiReviewModal() {
    const backdrop = document.getElementById('ai-modal-backdrop');
    if (!backdrop || backdrop.hidden) return;
    backdrop.classList.remove('is-open');
    setTimeout(() => { backdrop.hidden = true; }, 220);
  }

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function generateUniqueCaseId() {
    const used = new Set(loadSavedMissions().map((m) => m.caseId));
    used.add(state.caseId);
    for (let i = 0; i < 50; i++) {
      const candidate = `OR-${String(roll(8999) + 1000)}`;
      if (!used.has(candidate)) return candidate;
    }
    return `OR-${String(Date.now()).slice(-4)}`;
  }

  function extractJsonFromGeminiResponse(data) {
    const parts = (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
    const text = parts
      .filter((p) => !p.thought && typeof p.text === 'string')
      .map((p) => p.text)
      .join('\n')
      .trim();
    if (!text) throw new Error('A IA retornou uma resposta vazia.');
    const cleaned = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();
    let parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) parsed = parsed[0];
    if (!parsed || typeof parsed !== 'object' || !parsed.missionDraft || typeof parsed.missionDraft !== 'object') {
      throw new Error('Resposta da IA sem objeto missionDraft válido.');
    }
    return parsed;
  }

  async function callOrdoGemini(systemText, userText) {
    const apiKey = getGeminiApiKey();
    if (!apiKey) throw new Error('Chave da API Google Gemini não configurada.');

    let lastErr = null;
    for (const model of AI_MODELS) {
      const useThinking = model.startsWith('gemini-3');
      for (const allowThinking of (useThinking ? [true, false] : [false])) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 25000);
        try {
          const generationConfig = { responseMimeType: 'application/json', temperature: 0.2 };
          if (allowThinking) generationConfig.thinkingConfig = { thinkingBudget: 256 };

          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              signal: controller.signal,
              body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemText }] },
                contents: [{ role: 'user', parts: [{ text: userText }] }],
                generationConfig
              })
            }
          );
          clearTimeout(timer);

          if (!res.ok) {
            const errJson = await res.json().catch(() => ({}));
            const msg = (errJson && errJson.error && errJson.error.message) || `HTTP ${res.status}`;
            lastErr = new Error(`${model}: ${msg}`);
            if (res.status === 400 && allowThinking && /thinking/i.test(msg)) continue;
            break;
          }

          const data = await res.json();
          return extractJsonFromGeminiResponse(data);
        } catch (err) {
          clearTimeout(timer);
          lastErr = err;
          if (err && err.name === 'AbortError') {
            lastErr = new Error(`${model}: tempo limite excedido.`);
            break;
          }
          break;
        }
      }
    }
    throw lastErr || new Error('Falha ao conectar com os modelos Gemini.');
  }

  function buildOrdoAiSystemPrompt() {
    const mapList = (arr) => arr.filter((x) => !x.doubleRoll).map((x) => `${x.valor}:${x.texto}`).join(' | ');
    const threatsList = D.AMEACAS.map((a) => `${a.nome} (VD ${a.vdLabel || a.vd}, ${a.elemento})`).join('; ');
    const origensList = D.ORIGENS.map((o) => `${o.nome} (${o.pericias})`).join('; ');

    return [
      'Você é o Arquivista-Chefe da Ordo Realitas (Ordem Paranormal RPG v1.3).',
      'Sua tarefa é ler um arquivo Markdown (.md) de missão enviado pelo mestre, mapear TODOS os dados para o formato oficial do gerador de missões (6 passos) sem perder ou corromper nada que foi mencionado no arquivo, e auditar rigorosamente o que está faltando ou estranho.',
      '',
      'TABELAS OFICIAIS DO LIVRO (use os IDs numéricos exatos):',
      `- SUJEITOS (1..8): ${mapList(D.SUJEITOS)}`,
      `- ACOES (1..9, informe 1 ou 2 IDs no array "valores"): ${mapList(D.ACOES)}`,
      `- LOCAIS (1..19, informe 1 ou 2 IDs no array "valores" + status "habitado"|"abandonado"|null): ${mapList(D.LOCAIS)}`,
      `- ALIADOS (1..4, se 4 informe agenteStatus "na ativa"|"aposentado"): ${mapList(D.ALIADOS)}`,
      `- OBJETOS (1..5, informe 1 ou 2 IDs no array "valores", tipo "Arma"|"Proteção"|"Equipamento geral/acessório"|null, mods 0|1|2|null): ${mapList(D.OBJETOS)}`,
      `- EVENTOS (1..12): ${mapList(D.EVENTOS)}`,
      `- ELEMENTOS válidos: "auto", "sangue", "morte", "conhecimento", "energia", "medo"`,
      `- AMEAÇAS OFICIAIS (use o nome exato se corresponder): ${threatsList}`,
      `- ORIGENS OFICIAIS: ${origensList}`,
      `- TIPOS DE ALIADO: "acolito", "faz-tudo", "guerrilheiro", "socorrista"`,
      `- URGÊNCIAS DE CENA: "muito-baixo", "baixo", "medio", "alto", "muito-alto"`,
      `- MODOS DE PREPARAÇÃO: "nenhum", "pouco", "bastante"`,
      '',
      'REGRAS INVIOLÁVEIS:',
      '1. NADA PODE SER PERDIDO: Preserve todas as informações, detalhes de história, regras especiais, rituais, itens customizados, falas, salas extras e ameaças homebrew mencionadas no .md. Se algo não couber em um campo específico (ex: criatura homebrew ou regra de cena extra), inclua na descrição da cena ou em "masterNotes".',
      '2. NÃO INVENTE silenciosamente o que faltou na primeira leitura se o usuário não pediu ainda: mapeie o que existe, use valores neutros/base apenas onde estruturalmente obrigatório e REPORTE em "issues" tudo que está faltando ou estranho.',
      '3. AUDITORIA ("issues"): Liste cada lacuna ou estranheza encontrada, como: falta de Briefing, falta de Pista Inicial, falta de Fim da História/Premissa, falta de Aliado, falta de Objeto ou Evento, grupo/NEX ausente, cenas sem pistas/DTs, ameaça com VD muito desproporcional ao NEX*agentes do grupo, criatura mencionada que não existe na lista oficial, ou contradições internas.',
      '4. Quando receber instruções do usuário em uma rodada de revisão, aplique exatamente o que o usuário pediu, mantendo intacto tudo que já estava no .md original, e retorne "issues": [] se todas as pendências tiverem sido resolvidas.',
      '',
      'RESPONDA EXCLUSIVAMENTE EM JSON VÁLIDO COM ESTA ESTRUTURA:',
      '{',
      '  "aiSummary": "Resumo objetivo do que foi encontrado no arquivo",',
      '  "missionDraft": {',
      '    "title": "Título do caso",',
      '    "element": "auto|sangue|morte|conhecimento|energia|medo",',
      '    "partySize": 4,',
      '    "partyNex": 15,',
      '    "pillars": {',
      '      "sujeito": { "valor": 1, "elemento": null },',
      '      "acao": { "valores": [1], "elemento": null },',
      '      "local": { "valores": [2], "status": null },',
      '      "aliado": { "valor": 1, "agenteStatus": null },',
      '      "objeto": { "valores": [4], "tipo": null, "mods": null },',
      '      "evento": { "valor": 1 }',
      '    },',
      '    "fimHistoria": "string",',
      '    "premissa": "string",',
      '    "briefing": "string",',
      '    "pistaInicial": "string",',
      '    "masterNotes": "string",',
      '    "questions": ["string"],',
      '    "prepMode": "nenhum|pouco|bastante",',
      '    "principalThreatName": "Nome exato da ameaça oficial ou null",',
      '    "secundariaThreatName": "Nome exato da ameaça oficial ou null",',
      '    "scenes": [',
      '      { "titulo": "string", "urgencia": "medio", "descricao": "string", "clues": [{ "dt": "DT 15 (Baixa)", "texto": "string" }] }',
      '    ],',
      '    "npcs": [',
      '      { "kind": "sujeito|aliado|destaque|figurante", "papel": "string", "nome": "string", "genero": "f|m", "idade": 30, "origem": "Investigador", "pericias": "string", "funcao": "string", "envolvimento": "string", "objetivo": "string", "aparencias": ["string"], "personalidades": ["string"], "tipoAliado": null, "atributos": { "agi": 1, "for": 1, "int": 2, "pre": 2, "vig": 1 }, "nex": 15, "pvMax": 20, "sanMax": 20, "peMax": 6 }',
      '    ]',
      '  },',
      '  "issues": [',
      '    { "step": "Passo 2 · Briefing", "kind": "faltando|estranho", "description": "string", "suggestion": "string" }',
      '  ]',
      '}'
    ].join('\n');
  }

  function findElementMetaById(id) {
    const norm = normalizeText(id);
    if (!norm) return null;
    return Object.values(D.ELEMENTOS).find((e) => e.id === norm) || null;
  }

  function hydrateImportedMission(rawDraft) {
    const d = rawDraft && typeof rawDraft === 'object' ? rawDraft : {};
    const validElements = new Set(['auto', 'sangue', 'morte', 'conhecimento', 'energia', 'medo']);
    const elChoice = validElements.has(normalizeText(d.element)) ? normalizeText(d.element) : 'auto';

    const partySize = Math.max(1, Math.min(8, Math.round(Number(d.partySize) || 4)));
    const allowedNex = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 99];
    const targetNex = Number.isFinite(Number(d.partyNex)) ? Number(d.partyNex) : 15;
    const partyNex = allowedNex.reduce((best, cur) => (Math.abs(cur - targetNex) < Math.abs(best - targetNex) ? cur : best), 15);

    const p = d.pillars || {};

    // Sujeito
    const sujVal = Math.max(1, Math.min(8, Math.round(Number(p.sujeito && p.sujeito.valor) || 1)));
    const sujObj = resolveSingleSujeito(sujVal);
    if (sujObj.valor === 8) {
      const eMeta = findElementMetaById(p.sujeito && p.sujeito.elemento) || (elChoice !== 'auto' && elChoice !== 'medo' ? findElementMetaById(elChoice) : null);
      if (eMeta) {
        sujObj.elementoId = eMeta.id;
        sujObj.elementoNome = eMeta.nome;
        sujObj.subrolls = [`IA: ${eMeta.nome}`];
      }
    }

    // Ação
    const acaoVals = Array.isArray(p.acao && p.acao.valores) && p.acao.valores.length
      ? p.acao.valores.map((v) => Math.max(1, Math.min(9, Math.round(Number(v) || 1))))
      : [Math.max(1, Math.min(9, Math.round(Number(p.acao && p.acao.valor) || 1)))];
    let acaoObj;
    const applyAcaoEl = (obj) => {
      if (obj.valor === 1 || obj.valor === 2) {
        const eMeta = findElementMetaById(p.acao && p.acao.elemento) || (elChoice !== 'auto' && elChoice !== 'medo' ? findElementMetaById(elChoice) : null);
        if (eMeta) {
          obj.elementoId = eMeta.id;
          obj.elementoNome = eMeta.nome;
          obj.subrolls = [`IA: ${eMeta.nome}`];
        }
      }
      return obj;
    };
    if (acaoVals.length >= 2 && acaoVals[0] !== acaoVals[1]) {
      const a1 = applyAcaoEl(resolveSingleAcao(acaoVals[0]));
      const a2 = applyAcaoEl(resolveSingleAcao(acaoVals[1]));
      acaoObj = {
        valor: 10, doubleRoll: true, parts: [a1, a2],
        elementoId: a1.elementoId || a2.elementoId || null,
        elementoNome: a1.elementoNome || a2.elementoNome || null,
        subrolls: [`1ª: ${a1.valor}`, `2ª: ${a2.valor}`]
      };
    } else {
      acaoObj = applyAcaoEl(resolveSingleAcao(acaoVals[0]));
    }

    // Local
    const locVals = Array.isArray(p.local && p.local.valores) && p.local.valores.length
      ? p.local.valores.map((v) => Math.max(1, Math.min(19, Math.round(Number(v) || 1))))
      : [Math.max(1, Math.min(19, Math.round(Number(p.local && p.local.valor) || 1)))];
    const applyLocStatus = (obj) => {
      const entry = D.LOCAIS.find((l) => l.valor === obj.valor);
      if (entry && entry.statusSubroll && p.local && p.local.status) {
        const isHab = normalizeText(p.local.status).startsWith('hab');
        obj.status = obj.genero === 'f' ? (isHab ? 'habitada' : 'abandonada') : (isHab ? 'habitado' : 'abandonado');
        obj.subrolls = [`IA: ${obj.status}`];
      }
      return obj;
    };
    let localObj;
    if (locVals.length >= 2 && locVals[0] !== locVals[1]) {
      const l1 = applyLocStatus(resolveSingleLocal(locVals[0]));
      const l2 = applyLocStatus(resolveSingleLocal(locVals[1]));
      localObj = { valor: 20, doubleRoll: true, parts: [l1, l2], subrolls: [`1º: ${l1.valor}`, `2º: ${l2.valor}`] };
    } else {
      localObj = applyLocStatus(resolveSingleLocal(locVals[0]));
    }

    // Aliado
    const alVal = Math.max(1, Math.min(4, Math.round(Number(p.aliado && p.aliado.valor) || 1)));
    const aliadoObj = rollAliado(alVal);
    if (alVal === 4 && p.aliado && p.aliado.agenteStatus) {
      aliadoObj.agenteStatus = normalizeText(p.aliado.agenteStatus).includes('aposent') ? 'aposentado' : 'na ativa';
      aliadoObj.subrolls = [`IA: ${aliadoObj.agenteStatus}`];
    }

    // Objeto
    const objVals = Array.isArray(p.objeto && p.objeto.valores) && p.objeto.valores.length
      ? p.objeto.valores.map((v) => Math.max(1, Math.min(5, Math.round(Number(v) || 4))))
      : [Math.max(1, Math.min(5, Math.round(Number(p.objeto && p.objeto.valor) || 4)))];
    const applyObjMeta = (obj) => {
      const entry = D.OBJETOS.find((o) => o.valor === obj.valor);
      if (entry && entry.subroll === 'tipoObjeto' && p.objeto && p.objeto.tipo) {
        const tNorm = normalizeText(p.objeto.tipo);
        obj.tipo = tNorm.includes('arma') ? 'Arma' : tNorm.includes('prote') ? 'Proteção' : 'Equipamento geral/acessório';
        obj.subrolls = [`IA: ${obj.tipo}`];
      }
      if (entry && entry.modsRoll && p.objeto && p.objeto.mods !== null && p.objeto.mods !== undefined) {
        obj.mods = Math.max(0, Math.min(2, Math.round(Number(p.objeto.mods) || 0)));
        obj.subrolls.push(`${obj.mods} modif.`);
      }
      return obj;
    };
    let objetoObj;
    if (objVals.length >= 2 && objVals[0] !== objVals[1]) {
      const o1 = applyObjMeta(resolveSingleObjeto(objVals[0]));
      const o2 = applyObjMeta(resolveSingleObjeto(objVals[1]));
      objetoObj = { valor: 6, doubleRoll: true, parts: [o1, o2], subrolls: [`1º: ${o1.valor}`, `2º: ${o2.valor}`] };
    } else {
      objetoObj = applyObjMeta(resolveSingleObjeto(objVals[0]));
    }

    // Evento
    const evVal = Math.max(1, Math.min(12, Math.round(Number(p.evento && p.evento.valor) || 1)));
    const eventoObj = rollEvento(evVal);

    // Threats
    const findThreat = (name) => {
      if (!name) return null;
      const target = normalizeText(name);
      return D.AMEACAS.find((a) => normalizeText(a.nome) === target)
        || D.AMEACAS.find((a) => normalizeText(a.nome).includes(target) || target.includes(normalizeText(a.nome)))
        || null;
    };
    const principalThreat = findThreat(d.principalThreatName);
    const secundariaThreat = findThreat(d.secundariaThreatName);

    // Prep & Scenes
    const prepMode = D.MODOS_PREPARACAO[d.prepMode] ? d.prepMode : 'pouco';
    const validUrg = new Set(D.URGENCIAS.map((u) => u.id));
    let scenes = Array.isArray(d.scenes) ? d.scenes.filter((s) => s && (s.titulo || s.descricao || (s.clues && s.clues.length))).map((sc, idx) => ({
      titulo: String(sc.titulo || `Cena ${idx + 1}`).trim(),
      urgencia: validUrg.has(sc.urgencia) ? sc.urgencia : 'medio',
      descricao: String(sc.descricao || '').trim(),
      clues: Array.isArray(sc.clues) && sc.clues.length
        ? sc.clues.map((cl) => ({ dt: String((cl && cl.dt) || 'DT 15 (Baixa)').trim(), texto: String((cl && cl.texto) || '').trim() }))
        : [{ dt: 'DT 15 (Baixa)', texto: '' }]
    })) : [];

    // NPCs
    const validKinds = new Set(['sujeito', 'aliado', 'destaque', 'figurante']);
    const validAllyTypes = new Set(D.TIPOS_ALIADO.map((t) => t.id));
    const npcs = Array.isArray(d.npcs) ? d.npcs.filter((n) => n && n.nome).map((n, idx) => {
      const kind = validKinds.has(n.kind) ? n.kind : 'figurante';
      const baseStats = buildNpcStats(kind);
      const idade = Math.max(6, Math.min(99, Math.round(Number(n.idade) || 30)));
      const faixa = idade <= 12 ? 'Criança' : idade <= 17 ? 'Adolescente' : idade <= 24 ? 'Jovem' : idade <= 44 ? 'Adulto' : idade <= 64 ? 'Maduro' : 'Idoso';
      const origMatch = D.ORIGENS.find((o) => normalizeText(o.nome) === normalizeText(n.origem));
      const attrs = n.atributos && typeof n.atributos === 'object' ? {
        agi: Number.isFinite(Number(n.atributos.agi)) ? Number(n.atributos.agi) : baseStats.atributos.agi,
        for: Number.isFinite(Number(n.atributos.for)) ? Number(n.atributos.for) : baseStats.atributos.for,
        int: Number.isFinite(Number(n.atributos.int)) ? Number(n.atributos.int) : baseStats.atributos.int,
        pre: Number.isFinite(Number(n.atributos.pre)) ? Number(n.atributos.pre) : baseStats.atributos.pre,
        vig: Number.isFinite(Number(n.atributos.vig)) ? Number(n.atributos.vig) : baseStats.atributos.vig
      } : baseStats.atributos;

      const pvMax = Math.max(1, Math.round(Number(n.pvMax) || baseStats.vitais.pvMax));
      const sanMax = Math.max(1, Math.round(Number(n.sanMax) || baseStats.vitais.sanMax));
      const peMax = Math.max(1, Math.round(Number(n.peMax) || baseStats.vitais.peMax));

      return {
        id: `npc-imp-${Date.now()}-${idx}-${roll(999)}`,
        kind,
        papel: String(n.papel || (kind === 'sujeito' ? 'Sujeito (Antagonista)' : kind === 'aliado' ? 'Aliado do Caso' : kind === 'destaque' ? 'NPC de Destaque' : 'Figurante')),
        nome: String(n.nome).trim(),
        genero: n.genero === 'f' ? 'f' : 'm',
        idade,
        faixa,
        origem: origMatch ? origMatch.nome : String(n.origem || 'Investigador'),
        pericias: String(n.pericias || (origMatch ? origMatch.pericias : 'Investigação e Percepção')),
        funcao: String(n.funcao || origMatch?.nome || 'Envolvido no caso'),
        envolvimento: String(n.envolvimento || 'ligado aos acontecimentos da missão'),
        objetivo: String(n.objetivo || 'sobreviver e defender seus interesses'),
        aparencias: Array.isArray(n.aparencias) && n.aparencias.length ? n.aparencias.map(String) : ['Traços marcantes descritos no arquivo'],
        personalidades: Array.isArray(n.personalidades) && n.personalidades.length ? n.personalidades.map(String) : ['Comportamento cauteloso'],
        tipoAliado: kind === 'aliado' ? (validAllyTypes.has(n.tipoAliado) ? n.tipoAliado : 'faz-tudo') : null,
        atributos: attrs,
        nex: Math.max(0, Math.min(99, Math.round(Number(n.nex) || baseStats.nex))),
        vitais: { pv: pvMax, pvMax, san: sanMax, sanMax, pe: peMax, peMax }
      };
    }) : [];

    const hydrated = {
      caseId: generateUniqueCaseId(),
      title: String(d.title || '').trim(),
      titleEdited: Boolean(String(d.title || '').trim()),
      manualElement: elChoice,
      partySize,
      partyNex,
      fimHistoria: String(d.fimHistoria || '').trim(),
      premissa: String(d.premissa || '').trim(),
      briefing: String(d.briefing || '').trim(),
      pistaInicial: String(d.pistaInicial || '').trim(),
      masterNotes: String(d.masterNotes || '').trim(),
      questions: Array.isArray(d.questions) && d.questions.length ? d.questions.map(String) : [],
      prepMode,
      scenes,
      pinnedThreats: { principal: principalThreat, secundaria: secundariaThreat },
      npcs,
      mission: { sujeito: sujObj, acao: acaoObj, local: localObj, aliado: aliadoObj, objeto: objetoObj, evento: eventoObj }
    };

    if (!hydrated.scenes.length) {
      const prevMission = state.mission;
      state.mission = hydrated.mission;
      hydrated.scenes = buildSceneTemplates(prepMode);
      state.mission = prevMission;
    }

    return hydrated;
  }

  function finalizeImportedMission(hydrated, sourceLabel) {
    Object.assign(state, {
      caseId: hydrated.caseId,
      title: hydrated.title,
      titleEdited: hydrated.titleEdited,
      manualElement: hydrated.manualElement,
      partySize: hydrated.partySize,
      partyNex: hydrated.partyNex,
      fimHistoria: hydrated.fimHistoria,
      premissa: hydrated.premissa,
      briefing: hydrated.briefing,
      pistaInicial: hydrated.pistaInicial,
      masterNotes: hydrated.masterNotes,
      questions: hydrated.questions,
      prepMode: hydrated.prepMode,
      scenes: hydrated.scenes,
      pinnedThreats: hydrated.pinnedThreats,
      npcs: hydrated.npcs,
      locks: { sujeito: false, acao: false, local: false, aliado: false, objeto: false, evento: false },
      mission: hydrated.mission
    });

    if (!state.title) state.title = generateAutoTitle();
    if (!state.questions.length) state.questions = buildGuidingQuestions();

    const activeEl = getActiveElement();
    state.threatFilter.element = activeEl.id !== 'ordem' ? activeEl.id : 'all';
    if (hydrated.pinnedThreats.principal) state.selectedThreatName = hydrated.pinnedThreats.principal.nome;

    saveCurrentMission();
    saveDraft();
    setStep(6, true);
    showToast(`Missão "${state.title}" importada (${sourceLabel}) e salva em Missões!`);
  }

  function renderAiReviewModal() {
    const sub = document.getElementById('ai-modal-subtitle');
    const mapped = document.getElementById('ai-mapped-summary');
    const issuesEl = document.getElementById('ai-issues-container');
    const promptSec = document.getElementById('ai-prompt-section');
    const acceptBtn = document.getElementById('btn-ai-accept-as-is');
    const resolveBtn = document.getElementById('btn-ai-resolve');

    if (aiImportSession.errorMessage && !aiImportSession.draft) {
      sub.textContent = `Arquivo: ${aiImportSession.fileName} — Falha ao consultar a IA em background.`;
      mapped.innerHTML = '';
      issuesEl.innerHTML = `
        <div class="ai-issue-card is-strange">
          <div class="ai-issue-head">
            <span class="ai-issue-step">Conexão / API Gemini</span>
            <span class="ai-issue-badge">Erro</span>
          </div>
          <p class="ai-issue-desc">${escapeHtml(aiImportSession.errorMessage)}</p>
          <p class="ai-issue-sug">Você pode verificar a Chave IA acima, tentar novamente ou importar localmente sem IA.</p>
        </div>
      `;
      promptSec.hidden = true;
      acceptBtn.textContent = 'Importar Localmente (Sem IA)';
      resolveBtn.textContent = 'Tentar Novamente';
      return;
    }

    const d = aiImportSession.draft || {};
    const scenesCount = Array.isArray(d.scenes) ? d.scenes.length : 0;
    const npcsCount = Array.isArray(d.npcs) ? d.npcs.length : 0;
    const threatText = [d.principalThreatName, d.secundariaThreatName].filter(Boolean).join(' + ') || 'Nenhuma oficial';

    sub.textContent = `${aiImportSession.fileName}${aiImportSession.aiSummary ? ` — ${aiImportSession.aiSummary}` : ''}`;
    mapped.innerHTML = `
      <div class="ai-mapped-cell"><span class="ai-mapped-label">Título</span><span class="ai-mapped-value">${escapeHtml(d.title || 'Sem título')}</span></div>
      <div class="ai-mapped-cell"><span class="ai-mapped-label">Grupo / NEX</span><span class="ai-mapped-value">${d.partySize || 4} agentes · NEX ${d.partyNex ?? 15}%</span></div>
      <div class="ai-mapped-cell"><span class="ai-mapped-label">Elemento</span><span class="ai-mapped-value">${escapeHtml((d.element || 'auto').toUpperCase())}</span></div>
      <div class="ai-mapped-cell"><span class="ai-mapped-label">Ameaças</span><span class="ai-mapped-value">${escapeHtml(threatText)}</span></div>
      <div class="ai-mapped-cell"><span class="ai-mapped-label">Cenas</span><span class="ai-mapped-value">${scenesCount} cena(s)</span></div>
      <div class="ai-mapped-cell"><span class="ai-mapped-label">NPCs</span><span class="ai-mapped-value">${npcsCount} ficha(s)</span></div>
    `;

    const issues = Array.isArray(aiImportSession.issues) ? aiImportSession.issues : [];
    issuesEl.innerHTML = issues.length === 0
      ? '<div class="empty-state">Nenhuma inconsistência restante. Tudo pronto para criar a nova missão!</div>'
      : issues.map((iss) => {
        const isStrange = normalizeText(iss.kind).includes('estranh');
        return `
          <article class="ai-issue-card ${isStrange ? 'is-strange' : 'is-missing'}">
            <div class="ai-issue-head">
              <span class="ai-issue-step">${escapeHtml(iss.step || 'Revisão Geral')}</span>
              <span class="ai-issue-badge">${isStrange ? 'Estranho' : 'Faltando'}</span>
            </div>
            <p class="ai-issue-desc">${escapeHtml(iss.description || '')}</p>
            ${iss.suggestion ? `<p class="ai-issue-sug"><strong>Sugestão:</strong> ${escapeHtml(iss.suggestion)}</p>` : ''}
          </article>
        `;
      }).join('');

    promptSec.hidden = false;
    acceptBtn.textContent = 'Importar Assim Mesmo';
    resolveBtn.textContent = 'Aplicar Instruções com IA';
  }

  async function handleMdFileUpload(file) {
    try {
      const text = await file.text();
      if (!text.trim()) {
        showToast('O arquivo .md está vazio.');
        return;
      }

      aiImportSession.fileName = file.name;
      aiImportSession.rawMarkdown = text;
      aiImportSession.draft = null;
      aiImportSession.aiSummary = '';
      aiImportSession.issues = [];
      aiImportSession.errorMessage = '';

      document.getElementById('ai-user-prompt').value = '';
      setAiBgLoading(true, `IA lendo e avaliando "${file.name}"...`);

      const result = await callOrdoGemini(
        buildOrdoAiSystemPrompt(),
        `Arquivo Markdown (${file.name}):\n\n${text}`
      );

      setAiBgLoading(false);
      aiImportSession.draft = result.missionDraft || {};
      aiImportSession.aiSummary = result.aiSummary || '';
      aiImportSession.issues = Array.isArray(result.issues) ? result.issues : [];

      if (aiImportSession.issues.length === 0) {
        const hydrated = hydrateImportedMission(aiImportSession.draft);
        finalizeImportedMission(hydrated, file.name);
      } else {
        openAiReviewModal();
      }
    } catch (err) {
      setAiBgLoading(false);
      aiImportSession.errorMessage = err && err.message ? err.message : 'Erro desconhecido ao consultar IA.';
      openAiReviewModal();
    }
  }

  async function retryAiAnalysis() {
    if (!aiImportSession.rawMarkdown) return;
    closeAiReviewModal();
    aiImportSession.errorMessage = '';
    setAiBgLoading(true, `IA reavaliando "${aiImportSession.fileName}"...`);
    try {
      const result = await callOrdoGemini(
        buildOrdoAiSystemPrompt(),
        `Arquivo Markdown (${aiImportSession.fileName}):\n\n${aiImportSession.rawMarkdown}`
      );
      setAiBgLoading(false);
      aiImportSession.draft = result.missionDraft || {};
      aiImportSession.aiSummary = result.aiSummary || '';
      aiImportSession.issues = Array.isArray(result.issues) ? result.issues : [];
      if (aiImportSession.issues.length === 0) {
        finalizeImportedMission(hydrateImportedMission(aiImportSession.draft), aiImportSession.fileName);
      } else {
        openAiReviewModal();
      }
    } catch (err) {
      setAiBgLoading(false);
      aiImportSession.errorMessage = err && err.message ? err.message : 'Erro desconhecido ao consultar IA.';
      openAiReviewModal();
    }
  }

  async function handleAiResolvePrompt() {
    const promptText = document.getElementById('ai-user-prompt').value.trim();
    if (!promptText) {
      showToast('Escreva uma instrução no campo acima ou clique em "Importar Assim Mesmo".');
      document.getElementById('ai-user-prompt').focus();
      return;
    }

    const resolveBtn = document.getElementById('btn-ai-resolve');
    resolveBtn.disabled = true;
    resolveBtn.textContent = 'Processando com IA...';
    setAiBgLoading(true, 'IA aplicando suas instruções na missão...');

    try {
      const userPayload = [
        `ARQUIVO ORIGINAL (${aiImportSession.fileName}):`,
        aiImportSession.rawMarkdown,
        '',
        'RASCUNHO ATUAL MAPEADO:',
        JSON.stringify(aiImportSession.draft),
        '',
        'PENDÊNCIAS APONTADAS ANTERIORMENTE:',
        JSON.stringify(aiImportSession.issues),
        '',
        `INSTRUÇÕES DO USUÁRIO PARA PROCEDER:`,
        promptText
      ].join('\n');

      const result = await callOrdoGemini(buildOrdoAiSystemPrompt(), userPayload);
      setAiBgLoading(false);
      resolveBtn.disabled = false;
      resolveBtn.textContent = 'Aplicar Instruções com IA';

      aiImportSession.draft = result.missionDraft;
      aiImportSession.aiSummary = result.aiSummary || aiImportSession.aiSummary;
      aiImportSession.issues = Array.isArray(result.issues) ? result.issues : [];
      aiImportSession.errorMessage = '';

      if (aiImportSession.issues.length === 0) {
        const hydrated = hydrateImportedMission(aiImportSession.draft);
        closeAiReviewModal();
        finalizeImportedMission(hydrated, aiImportSession.fileName);
      } else {
        document.getElementById('ai-user-prompt').value = '';
        renderAiReviewModal();
        showToast('Instruções aplicadas! Revise os pontos restantes abaixo ou importe.');
      }
    } catch (err) {
      setAiBgLoading(false);
      resolveBtn.disabled = false;
      resolveBtn.textContent = 'Aplicar Instruções com IA';
      showToast(`Erro da IA: ${err && err.message ? err.message : 'falha na chamada'}`);
    }
  }

  function parseMarkdownLocallyFallback(mdText, fileName) {
    const lines = String(mdText || '').split(/\r?\n/);
    const titleLine = lines.find((l) => /^#\s+/.test(l));
    const title = titleLine ? titleLine.replace(/^#\s+/, '').trim() : fileName.replace(/\.(md|markdown|txt)$/i, '');
    const normAll = normalizeText(mdText);
    const matchedThreat = D.AMEACAS.find((a) => normAll.includes(normalizeText(a.nome)));
    const elGuess = ['sangue', 'morte', 'conhecimento', 'energia', 'medo'].find((e) => normAll.includes(e)) || 'auto';
    return {
      title,
      element: elGuess,
      partySize: 4,
      partyNex: 15,
      pillars: {},
      fimHistoria: '',
      premissa: '',
      briefing: '',
      pistaInicial: '',
      masterNotes: mdText.trim(),
      prepMode: 'pouco',
      principalThreatName: matchedThreat ? matchedThreat.nome : null,
      secundariaThreatName: null,
      scenes: [],
      npcs: []
    };
  }

  function init() {
    migrateLegacyCases();
    bindGlobalEvents();
    if (loadDraft()) renderAll();
    else generateMission(true);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
