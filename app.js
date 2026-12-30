(function () {
  'use strict';

  const D = window.OrdoData;
  const DRAFT_KEY = 'ordo_draft_v2';
  const MISSIONS_KEY = 'ordo_missoes_v2';
  const LEGACY_CASES_KEY = 'ordo_cases_v1';

  const state = {
    currentView: 'builder',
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
    npcs: [],
    npcGenderPref: 'random',
    activeModalTable: 'sujeito',
    threatFilter: { element: 'all', diff: 'balanced', search: '' },
    missionsFilter: { element: 'all', search: '' },
    locks: {
      sujeito: false,
      acao: false,
      local: false,
      aliado: false,
      objeto: false,
      evento: false
    },
    mission: {
      sujeito: null,
      acao: null,
      local: null,
      aliado: null,
      objeto: null,
      evento: null
    }
  };

  // --- Dice Helpers ---
  function roll(sides) {
    return Math.floor(Math.random() * sides) + 1;
  }

  function roll2d20() {
    return roll(20) + roll(20);
  }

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
      valor: entry.valor,
      texto: entry.texto,
      artigo: entry.artigo,
      genero: entry.genero,
      humano: entry.humano,
      elementoId: null,
      elementoNome: null,
      subrolls: []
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

  function rollSujeito(forcedVal) {
    return resolveSingleSujeito(forcedVal || roll(8));
  }

  function resolveSingleAcao(val) {
    const entry = D.ACOES.find((a) => a.valor === val);
    const res = {
      valor: entry.valor,
      texto: entry.texto,
      elementoId: null,
      elementoNome: null,
      subrolls: []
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

  function rollAcao(forcedVal) {
    const v = forcedVal || roll(10);
    if (v === 10) {
      const first = roll(9);
      let second = roll(9);
      while (second === first) second = roll(9);
      const a1 = resolveSingleAcao(first);
      const a2 = resolveSingleAcao(second);
      return {
        valor: 10,
        doubleRoll: true,
        parts: [a1, a2],
        elementoId: a1.elementoId || a2.elementoId || null,
        elementoNome: a1.elementoNome || a2.elementoNome || null,
        subrolls: [`1ª: 1d9=${first}`, ...a1.subrolls, `2ª: 1d9=${second}`, ...a2.subrolls]
      };
    }
    return resolveSingleAcao(v);
  }

  function resolveSingleLocal(val) {
    const entry = D.LOCAIS.find((l) => l.valor === val);
    const res = {
      valor: entry.valor,
      texto: entry.texto,
      genero: entry.genero,
      prep: entry.prep,
      status: null,
      subrolls: []
    };
    if (entry.statusSubroll) {
      const sRoll = roll(6);
      const isHabitado = sRoll % 2 === 0;
      const adj = entry.genero === 'f'
        ? (isHabitado ? 'habitada' : 'abandonada')
        : (isHabitado ? 'habitado' : 'abandonado');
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
        valor: 20,
        doubleRoll: true,
        parts: [l1, l2],
        subrolls: [`1º: 1d19=${first}`, ...l1.subrolls, `2º: 1d19=${second}`, ...l2.subrolls]
      };
    }
    return resolveSingleLocal(v);
  }

  function rollAliado(forcedVal) {
    const v = forcedVal || roll(4);
    const entry = D.ALIADOS.find((a) => a.valor === v);
    const res = {
      valor: entry.valor,
      texto: entry.texto,
      artigo: entry.artigo,
      agenteStatus: null,
      subrolls: []
    };
    if (entry.subroll === 'agenteStatus') {
      const sRoll = roll(6);
      const ativa = sRoll % 2 === 0;
      res.agenteStatus = ativa ? 'na ativa' : 'aposentado';
      res.subrolls.push(`1d6=${sRoll}: ${res.agenteStatus}`);
    }
    return res;
  }

  function resolveSingleObjeto(val) {
    const entry = D.OBJETOS.find((o) => o.valor === val);
    const res = {
      valor: entry.valor,
      texto: entry.texto,
      artigo: entry.artigo,
      tipo: null,
      mods: null,
      subrolls: []
    };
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
        valor: 6,
        doubleRoll: true,
        parts: [o1, o2],
        subrolls: [`1º: 1d5=${first}`, ...o1.subrolls, `2º: 1d5=${second}`, ...o2.subrolls]
      };
    }
    return resolveSingleObjeto(v);
  }

  function rollEvento(forcedVal) {
    const v = forcedVal || roll(12);
    const entry = D.EVENTOS.find((e) => e.valor === v);
    return {
      valor: entry.valor,
      texto: entry.texto,
      frasePrep: entry.frasePrep,
      subrolls: []
    };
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
    if (a.elementoNome) {
      txt = txt.replace('uma criatura', `uma criatura de ${a.elementoNome}`);
    }
    return txt;
  }

  function formatAcaoPhrase(a) {
    if (!a) return '';
    if (a.doubleRoll && a.parts) {
      return `${formatAcaoSingle(a.parts[0])} e ${formatAcaoSingle(a.parts[1])}`;
    }
    return formatAcaoSingle(a);
  }

  function formatLocalSingle(l) {
    const nome = l.texto.toLowerCase();
    const status = l.status ? ` ${l.status}` : '';
    return `${l.prep} ${nome}${status}`;
  }

  function formatLocalPhrase(l) {
    if (!l) return '';
    if (l.doubleRoll && l.parts) {
      return `${formatLocalSingle(l.parts[0])} e ${formatLocalSingle(l.parts[1])}`;
    }
    return formatLocalSingle(l);
  }

  function formatAliadoPhrase(al) {
    if (!al) return '';
    let base = `${al.artigo} ${al.texto.charAt(0).toLowerCase() + al.texto.slice(1)}`;
    if (al.agenteStatus) base += ` (${al.agenteStatus})`;
    return base;
  }

  function formatObjetoSingle(o) {
    const tipoLower = o.tipo ? o.tipo.toLowerCase() : '';
    const art = o.tipo === 'Arma' || o.tipo === 'Proteção' ? 'uma' : 'um';
    if (o.valor === 1) return `${art} ${tipoLower}`;
    if (o.valor === 3) {
      const modText = o.mods === 1 ? '1 modificação' : `${o.mods} modificações`;
      return `${art} ${tipoLower} com ${modText}`;
    }
    if (o.valor === 5) {
      const adj = o.tipo === 'Arma' || o.tipo === 'Proteção' ? 'amaldiçoada' : 'amaldiçoado';
      return `${art} ${tipoLower} ${adj}`;
    }
    return `${o.artigo} ${o.texto.charAt(0).toLowerCase() + o.texto.slice(1)}`;
  }

  function formatObjetoPhrase(o) {
    if (!o) return '';
    if (o.doubleRoll && o.parts) {
      return `${formatObjetoSingle(o.parts[0])} e ${formatObjetoSingle(o.parts[1])}`;
    }
    return formatObjetoSingle(o);
  }

  function getElementById(id) {
    return (
      Object.values(D.ELEMENTOS).find((e) => e.id === id) ||
      D.ELEMENTOS_EXTRA[id] ||
      D.ELEMENTOS_EXTRA.ordem
    );
  }

  function getActiveElement() {
    if (state.manualElement && state.manualElement !== 'auto') {
      return getElementById(state.manualElement);
    }
    const m = state.mission;
    const elemId =
      (m.sujeito && m.sujeito.elementoId) ||
      (m.acao && m.acao.elementoId) ||
      null;
    return elemId ? getElementById(elemId) : D.ELEMENTOS_EXTRA.ordem;
  }

  function applyElementTheme() {
    const el = getActiveElement();
    const root = document.documentElement;
    root.style.setProperty('--el-color', el.cor);
    root.style.setProperty('--el-glow', el.corBrilho);
    root.style.setProperty('--el-border', el.borda);

    document.getElementById('brand-seal').innerHTML = el.svg;

    const badge = document.getElementById('active-element-badge');
    badge.innerHTML = `${el.svg}<span>${escapeHtml(el.nome)}</span>`;
    document.getElementById('active-element-motto').textContent = el.lema;

    document.querySelectorAll('.el-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.el === state.manualElement);
    });
  }

  function generateAutoTitle() {
    const m = state.mission;
    const loc = m.local && m.local.doubleRoll ? m.local.parts[0] : m.local;
    const el = getActiveElement();
    if (!loc) return 'Novo Caso Paranormal';
    const locName = loc.texto
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .replace(/\b(De|Da|Do|Dos|Ou)\b/g, (w) => w.toLowerCase());
    const prep = loc.genero === 'f' ? 'da' : loc.genero === 'mp' ? 'dos' : 'do';
    const statusSuffix = loc.status ? ` ${loc.status.charAt(0).toUpperCase() + loc.status.slice(1)}` : '';
    if (el && el.id !== 'ordem') {
      return `O Caso ${prep} ${locName}${statusSuffix} (${el.nome})`;
    }
    return `O Mistério ${prep} ${locName}${statusSuffix}`;
  }

  function buildGuidingQuestions() {
    const m = state.mission;
    const qs = [];
    const suj = m.sujeito ? m.sujeito.texto.toLowerCase() : 'antagonista';
    const loc = m.local ? formatLocalPhrase(m.local) : 'local';

    if (m.sujeito && m.sujeito.valor === 1) {
      qs.push('Como esse inocente curioso entrou em contato com o paranormal e por que continuou?');
    } else if (m.sujeito && m.sujeito.valor === 6) {
      qs.push('Por que o ex-agente rompeu com a Ordo Realitas — vingança, trauma ou métodos extremos?');
    } else if (m.sujeito && m.sujeito.valor === 7) {
      qs.push('Quem está sendo manipulado pelo item amaldiçoado neste momento e qual sua vulnerabilidade?');
    } else {
      qs.push(`Qual é a motivação real de "${suj}" para agir ${loc}?`);
    }

    qs.push('Como a Ordo Realitas descobriu o caso e qual é a pista inicial concreta do briefing?');

    if (m.acao && (m.acao.valor === 3 || m.acao.valor === 4 || m.acao.valor === 5)) {
      qs.push('Que indício paranormal (ritual, lodo, sigilo ou item) conecta esse crime ao Outro Lado?');
    } else {
      qs.push('Qual é a sequência de 2 a 3 pistas que liga o local inicial ao clímax?');
    }

    if (m.evento && m.evento.valor === 5) {
      qs.push('Quais sinais sutis podem sugerir a traição do aliado antes da revelação no clímax?');
    } else if (m.evento && m.evento.valor === 6) {
      qs.push('O que o "inimigo" estava tentando evitar ou proteger que cria um dilema moral para os agentes?');
    } else {
      qs.push(`Em que momento do meio/fim da missão ocorre "${m.evento ? m.evento.texto.toLowerCase() : 'o evento'}"?`);
    }

    return qs;
  }

  function buildSceneTemplates(mode) {
    const m = state.mission;
    const locMain = m.local ? (m.local.doubleRoll ? m.local.parts[0].texto : m.local.texto) : 'Local Principal';
    const sujName = m.sujeito ? m.sujeito.texto : 'Antagonista';

    if (mode === 'nenhum') {
      return [
        {
          titulo: `Cena 1 — ${locMain}`,
          urgencia: 'medio',
          descricao: `Ponto de chegada dos agentes para investigar as ações de ${sujName}.`,
          clues: [
            { dt: 'DT 15 (Baixa)', texto: 'O que o antagonista está fazendo no local.' },
            { dt: 'DT 20 (Média)', texto: 'Para onde ele foi ou onde está o foco paranormal.' },
            { dt: 'DT 25 (Alta)', texto: 'Poderes, fraqueza ou enigma da ameaça principal.' }
          ]
        }
      ];
    }

    if (mode === 'pouco') {
      return [
        {
          titulo: `Principal 1 — ${locMain}`,
          urgencia: 'medio',
          descricao: 'Local mais provável ligado à pista inicial do briefing.',
          clues: [
            { dt: 'DT 15 (Baixa)', texto: 'Vestígio evidente deixado pelo antagonista.' },
            { dt: 'DT 20 (Média)', texto: 'Indício das habilidades ou elemento da ameaça.' },
            { dt: 'DT 25 (Alta)', texto: 'Conexão direta com o próximo local principal.' }
          ]
        },
        {
          titulo: 'Principal 2 — Ponto de Convergência',
          urgencia: 'alto',
          descricao: 'Onde o ritual, cativeiro ou manifestação está prestes a ocorrer.',
          clues: [
            { dt: 'DT 15 (Baixa)', texto: 'Sinais de preparação recente ou vítimas.' },
            { dt: 'DT 20 (Média)', texto: 'Localização do objeto ou fraqueza do ritual.' },
            { dt: 'DT 25 (Alta)', texto: 'Antecipação do Evento inesperado.' }
          ]
        },
        {
          titulo: 'Secundário — Delegacia / Arquivo / Testemunha',
          urgencia: 'baixo',
          descricao: 'Local alternativo caso os agentes busquem contexto externo.',
          clues: [
            { dt: 'DT 15 (Baixa)', texto: 'Pista única de apoio que redireciona para os locais principais.' }
          ]
        }
      ];
    }

    return [
      {
        titulo: `Principal 1 — ${locMain}`,
        urgencia: 'baixo',
        descricao: 'Cena de investigação inicial com testemunhas e pistas físicas.',
        clues: [
          { dt: 'DT 15 (Baixa)', texto: 'Pista verdadeira conectando à motivação do sujeito.' },
          { dt: 'DT 20 (Média)', texto: 'Pista falsa: aponta para um suspeito inocente.' },
          { dt: 'DT 25 (Alta)', texto: 'Detalhe oculto que revela a verdade por trás do caso.' }
        ]
      },
      {
        titulo: 'Principal 2 — Refúgio ou Laboratório',
        urgencia: 'medio',
        descricao: 'Cena de tensão crescente com presença de NPCs relevantes.',
        clues: [
          { dt: 'DT 15 (Baixa)', texto: 'Registros, diários ou componentes ritualísticos.' },
          { dt: 'DT 20 (Média)', texto: 'Pista sobre o Objeto da missão.' },
          { dt: 'DT 25 (Alta)', texto: 'Fraqueza específica da ameaça ou reviravolta.' }
        ]
      },
      {
        titulo: 'Clímax — Confronto / Interrupção',
        urgencia: 'muito-alto',
        descricao: 'Cena final onde o Evento surpreende o grupo.',
        clues: [
          { dt: 'DT 20 (Média)', texto: 'Forma alternativa de conter ou resolver o dilema moral.' }
        ]
      }
    ];
  }

  // --- Mission Generation ---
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
    setView('builder');
    setStep(1);
    showToast(`Novo caso iniciado (#${state.caseId}).`);
  }

  function generateMission(forceAll) {
    if (forceAll || !state.caseId || state.caseId === 'OR-0000') {
      state.caseId = `OR-${String(roll(8999) + 1000)}`;
    }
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

    if (state.scenes.length === 0) {
      state.scenes = buildSceneTemplates(state.prepMode);
    }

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
  function pickOrigem(sum) {
    return D.ORIGENS.find((o) => sum >= o.min && sum <= o.max) || D.ORIGENS[0];
  }

  function pickIdade() {
    const d = roll(20);
    const faixa = D.FAIXAS_ETARIAS.find((f) => d >= f.min && d <= f.max);
    return { faixa: faixa.nome, idade: faixa.base + roll(faixa.dado) };
  }

  function pickTraits(count) {
    const apList = [];
    const persList = [];
    const usedApIdx = new Set();
    const usedPersIdx = new Set();
    const usedApGroups = new Set();
    const usedPersGroups = new Set();

    let guard = 0;
    while (apList.length < count && guard < 120) {
      guard++;
      const r = roll2d20();
      const entry = D.CARACTERISTICAS[r];
      if (!entry || usedApIdx.has(r)) continue;
      if (entry.grupoAp && usedApGroups.has(entry.grupoAp)) continue;
      usedApIdx.add(r);
      if (entry.grupoAp) usedApGroups.add(entry.grupoAp);
      apList.push(entry.aparencia);
    }

    guard = 0;
    while (persList.length < count && guard < 120) {
      guard++;
      const r = roll2d20();
      const entry = D.CARACTERISTICAS[r];
      if (!entry || usedPersIdx.has(r)) continue;
      if (entry.grupoPers && usedPersGroups.has(entry.grupoPers)) continue;
      usedPersIdx.add(r);
      if (entry.grupoPers) usedPersGroups.add(entry.grupoPers);
      persList.push(entry.personalidade);
    }

    return { apList, persList };
  }

  function generateNpc(kind) {
    const gender = state.npcGenderPref === 'random'
      ? (roll(2) === 1 ? 'f' : 'm')
      : state.npcGenderPref;

    const row = roll(20) - 1;
    const colRoll = roll(6);
    const col = colRoll <= 2 ? 0 : colRoll <= 4 ? 1 : 2;
    const nome = gender === 'f' ? D.NOMES_FEM[row][col] : D.NOMES_MASC[row][col];

    const origem = pickOrigem(roll2d20());
    const idadeObj = pickIdade();
    const isDestaque = kind === 'destaque' || kind === 'sujeito';
    const traits = pickTraits(isDestaque ? 3 : 1);

    let papel = 'Figurante';
    let funcao = origem.nome;
    let envolvimento = 'presenciei algo suspeito no local';
    let objetivo = 'ficar em segurança e evitar problemas';
    let tipoAliado = null;

    if (kind === 'sujeito') {
      papel = 'Sujeito (Antagonista)';
      const suj = state.mission.sujeito;
      funcao = suj ? `${suj.texto} (${origem.nome})` : origem.nome;
      envolvimento = state.mission.acao
        ? `estou ligado ao caso (${formatAcaoPhrase(state.mission.acao)})`
        : 'estou por trás dos eventos paranormais do caso';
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
      id: `npc-${Date.now()}-${roll(999)}`,
      kind,
      papel,
      nome,
      genero: gender,
      idade: idadeObj.idade,
      faixa: idadeObj.faixa,
      origem: origem.nome,
      pericias: origem.pericias,
      funcao,
      envolvimento,
      objetivo,
      aparencias: traits.apList,
      personalidades: traits.persList,
      tipoAliado
    });

    saveDraft();
    renderNpcs();
    showToast(`${nome} (${papel}) adicionado.`);
  }

  // --- VD & Threats ---
  function getVdMetrics() {
    const total = Math.max(0, state.partySize * state.partyNex);
    return {
      total,
      easy: Math.round(total * 0.5),
      balanced: total,
      hard: Math.round(total * 1.5),
      veteranHard: total * 2
    };
  }

  function classifyThreatDiff(vd, total) {
    if (total === 0) return vd <= 20 ? 'balanced' : 'hard';
    if (vd < total * 0.75) return 'easy';
    if (vd <= total * 1.25) return 'balanced';
    return 'hard';
  }

  // --- Navigation ---
  function setView(viewName) {
    state.currentView = viewName;
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    document.getElementById('view-builder').hidden = viewName !== 'builder';
    document.getElementById('view-missions').hidden = viewName !== 'missions';
    if (viewName === 'missions') {
      renderMissionsList();
    }
    saveDraft();
  }

  function setStep(stepNum) {
    state.currentStep = Math.max(1, Math.min(6, stepNum));
    document.querySelectorAll('.step-pill').forEach((btn) => {
      const n = Number(btn.dataset.step);
      btn.classList.toggle('active', n === state.currentStep);
      btn.classList.toggle('done', n < state.currentStep);
    });
    document.querySelectorAll('.step-panel').forEach((panel, idx) => {
      const active = idx + 1 === state.currentStep;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });

    document.getElementById('btn-prev-step').disabled = state.currentStep === 1;
    const nextBtn = document.getElementById('btn-next-step');
    nextBtn.textContent = state.currentStep === 6 ? 'Salvar em Missões' : 'Próximo Passo →';
    document.getElementById('wizard-progress').textContent = `Passo ${state.currentStep} de 6`;

    if (state.currentStep === 6) {
      renderDossierSummary();
    }

    saveDraft();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- Rendering ---
  function renderStep1() {
    document.getElementById('case-id').textContent = `CASO #${state.caseId}`;
    const titleInput = document.getElementById('mission-title');
    if (titleInput.value !== state.title) titleInput.value = state.title;

    applyElementTheme();

    // Story sentence
    const m = state.mission;
    const el = document.getElementById('story-sentence');
    el.innerHTML = '';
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
      if (p.type === 'text') {
        el.appendChild(document.createTextNode(p.value));
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'story-token';
        btn.textContent = p.value;
        btn.title = `Clique para re-rolar ${p.key}`;
        btn.addEventListener('click', () => rerollPillar(p.key));
        el.appendChild(btn);
      }
    });

    // 6 Pillars
    const grid = document.getElementById('pillars-grid');
    grid.innerHTML = '';
    const defs = [
      { key: 'sujeito', label: 'Sujeito', die: '1d8', table: D.SUJEITOS, format: formatSujeitoPhrase },
      { key: 'acao', label: 'Ação', die: '1d10', table: D.ACOES, format: formatAcaoPhrase },
      { key: 'local', label: 'Local', die: '1d20', table: D.LOCAIS, format: formatLocalPhrase },
      { key: 'aliado', label: 'Aliado', die: '1d4', table: D.ALIADOS, format: formatAliadoPhrase },
      { key: 'objeto', label: 'Objeto', die: '1d6', table: D.OBJETOS, format: formatObjetoPhrase },
      { key: 'evento', label: 'Evento', die: '1d12', table: D.EVENTOS, format: (e) => (e ? e.texto : '') }
    ];

    defs.forEach((def) => {
      const valObj = state.mission[def.key];
      const locked = state.locks[def.key];

      const card = document.createElement('article');
      card.className = `pillar-card${locked ? ' is-locked' : ''}`;

      const top = document.createElement('div');
      top.className = 'pillar-top';

      const titleGroup = document.createElement('div');
      titleGroup.className = 'pillar-title-group';
      const nameSpan = document.createElement('span');
      nameSpan.className = 'pillar-name';
      nameSpan.textContent = def.label;
      const dieBadge = document.createElement('span');
      dieBadge.className = 'die-badge';
      dieBadge.textContent = `${def.die}=${valObj ? valObj.valor : '-'}`;
      titleGroup.append(nameSpan, dieBadge);

      const actions = document.createElement('div');
      actions.className = 'pillar-actions';

      const lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.className = `icon-btn${locked ? ' active' : ''}`;
      lockBtn.textContent = locked ? 'Travado' : 'Travar';
      lockBtn.addEventListener('click', () => {
        state.locks[def.key] = !state.locks[def.key];
        saveDraft();
        renderStep1();
      });

      const rollBtn = document.createElement('button');
      rollBtn.type = 'button';
      rollBtn.className = 'icon-btn';
      rollBtn.textContent = 'Rolar';
      rollBtn.addEventListener('click', () => rerollPillar(def.key));

      actions.append(lockBtn, rollBtn);
      top.append(titleGroup, actions);

      const valDiv = document.createElement('div');
      valDiv.className = 'pillar-value';
      valDiv.textContent = def.format(valObj);

      card.append(top, valDiv);

      if (valObj && valObj.subrolls && valObj.subrolls.length > 0) {
        const subRow = document.createElement('div');
        subRow.className = 'subroll-row';
        valObj.subrolls.forEach((sr) => {
          const pill = document.createElement('span');
          pill.className = 'subroll-pill';
          pill.textContent = sr;
          subRow.appendChild(pill);
        });
        card.appendChild(subRow);
      }

      const select = document.createElement('select');
      select.className = 'pillar-select';
      select.setAttribute('aria-label', `Selecionar ${def.label}`);
      def.table.forEach((item) => {
        const opt = document.createElement('option');
        opt.value = item.valor;
        opt.textContent = `${item.valor}. ${item.texto}`;
        if (valObj && valObj.valor === item.valor) opt.selected = true;
        select.appendChild(opt);
      });
      select.addEventListener('change', (e) => rerollPillar(def.key, Number(e.target.value)));
      card.appendChild(select);

      const tip = document.createElement('details');
      tip.className = 'pillar-tip';
      tip.innerHTML = `<summary>Nota do livro (pp. 155–156)</summary><p>${escapeHtml(D.DICAS_ELEMENTOS[def.key])}</p>`;
      card.appendChild(tip);

      grid.appendChild(card);
    });
  }

  function renderStep2() {
    document.getElementById('fim-input').value = state.fimHistoria;
    document.getElementById('premissa-input').value = state.premissa;
    document.getElementById('briefing-input').value = state.briefing;
    document.getElementById('pista-inicial-input').value = state.pistaInicial;
    document.getElementById('master-notes-input').value = state.masterNotes;

    const qList = document.getElementById('questions-list');
    qList.innerHTML = '';
    state.questions.forEach((q) => {
      const li = document.createElement('li');
      li.textContent = q;
      qList.appendChild(li);
    });
  }

  function renderStep3() {
    const vd = getVdMetrics();
    document.getElementById('vd-easy').textContent = vd.easy;
    document.getElementById('vd-balanced').textContent = vd.balanced;
    document.getElementById('vd-hard').textContent = vd.hard;
    document.getElementById('vd-vet').textContent = vd.veteranHard;

    document.querySelectorAll('#threat-el-pills .el-filter').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.threatEl === state.threatFilter.element);
    });

    renderPinnedSlot('principal', 'pinned-principal-content');
    renderPinnedSlot('secundaria', 'pinned-secundaria-content');

    const list = document.getElementById('threats-list');
    list.innerHTML = '';
    const search = state.threatFilter.search.trim().toLowerCase();

    const filtered = D.AMEACAS.filter((a) => {
      if (state.threatFilter.element !== 'all' && a.elemento !== state.threatFilter.element) return false;
      if (state.threatFilter.diff !== 'all' && classifyThreatDiff(a.vd, vd.total) !== state.threatFilter.diff) return false;
      if (search && !`${a.nome} ${a.categoria}`.toLowerCase().includes(search)) return false;
      return true;
    }).sort((a, b) => a.vd - b.vd);

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Nenhuma ameaça encontrada com estes filtros. Tente mudar a dificuldade para "Todas" ou outro elemento.';
      list.appendChild(empty);
      return;
    }

    filtered.forEach((a) => {
      const elMeta = getElementById(a.elemento);
      const item = document.createElement('div');
      item.className = 'threat-item';

      item.innerHTML =
        `<div class="threat-item-top">` +
          `<span class="threat-name">${escapeHtml(a.nome)}</span>` +
          `<span class="threat-vd">VD ${escapeHtml(String(a.vdLabel || a.vd))}</span>` +
        `</div>` +
        `<div class="threat-meta">${escapeHtml(a.categoria)} · p. ${a.pagina}</div>`;

      item.style.borderLeft = `3px solid ${elMeta.cor}`;

      const actions = document.createElement('div');
      actions.className = 'threat-actions';

      const btnP = document.createElement('button');
      btnP.type = 'button';
      btnP.className = 'threat-btn';
      btnP.textContent = 'Fixar Principal';
      btnP.addEventListener('click', () => {
        state.pinnedThreats.principal = a;
        saveDraft();
        renderStep3();
        showToast(`${a.nome} fixada como Ameaça Principal.`);
      });

      const btnS = document.createElement('button');
      btnS.type = 'button';
      btnS.className = 'threat-btn';
      btnS.textContent = 'Fixar Secundária';
      btnS.addEventListener('click', () => {
        state.pinnedThreats.secundaria = a;
        saveDraft();
        renderStep3();
        showToast(`${a.nome} fixada como Ameaça Secundária.`);
      });

      actions.append(btnP, btnS);
      item.appendChild(actions);
      list.appendChild(item);
    });
  }

  function renderPinnedSlot(slotKey, elementId) {
    const container = document.getElementById(elementId);
    const threat = state.pinnedThreats[slotKey];
    container.innerHTML = '';

    if (!threat) {
      container.textContent = 'Nenhuma selecionada';
      return;
    }

    const txt = document.createElement('span');
    txt.textContent = `${threat.nome} (VD ${threat.vdLabel || threat.vd} · p. ${threat.pagina})`;

    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'icon-btn';
    rm.textContent = 'Remover';
    rm.addEventListener('click', () => {
      state.pinnedThreats[slotKey] = null;
      saveDraft();
      renderStep3();
    });

    container.append(txt, rm);
  }

  function renderStep4() {
    document.querySelectorAll('.prep-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.prepMode === state.prepMode);
    });

    const container = document.getElementById('scenes-list');
    container.innerHTML = '';

    state.scenes.forEach((scene, idx) => {
      const card = document.createElement('div');
      card.className = 'scene-card';

      const head = document.createElement('div');
      head.className = 'scene-head';

      const titleIn = document.createElement('input');
      titleIn.type = 'text';
      titleIn.className = 'scene-title-input';
      titleIn.value = scene.titulo;
      titleIn.placeholder = 'Nome da cena ou local...';
      titleIn.addEventListener('input', (e) => {
        scene.titulo = e.target.value;
        saveDraft();
      });

      const urgSel = document.createElement('select');
      urgSel.className = 'scene-urgency';
      urgSel.setAttribute('aria-label', 'Urgência da Investigação');
      D.URGENCIAS.forEach((u) => {
        const opt = document.createElement('option');
        opt.value = u.id;
        opt.textContent = `Urgência: ${u.nome} (${u.rodadas} rodadas)`;
        if (scene.urgencia === u.id) opt.selected = true;
        urgSel.appendChild(opt);
      });
      urgSel.addEventListener('change', (e) => {
        scene.urgencia = e.target.value;
        saveDraft();
      });

      const rmBtn = document.createElement('button');
      rmBtn.type = 'button';
      rmBtn.className = 'icon-btn';
      rmBtn.textContent = 'Remover';
      rmBtn.addEventListener('click', () => {
        state.scenes.splice(idx, 1);
        saveDraft();
        renderStep4();
      });

      head.append(titleIn, urgSel, rmBtn);

      const descIn = document.createElement('input');
      descIn.type = 'text';
      descIn.className = 'scene-desc-input';
      descIn.value = scene.descricao;
      descIn.placeholder = 'Breve descrição sensorial da cena...';
      descIn.addEventListener('input', (e) => {
        scene.descricao = e.target.value;
        saveDraft();
      });

      const cluesGrid = document.createElement('div');
      cluesGrid.className = 'clues-grid';

      scene.clues.forEach((clue, cIdx) => {
        const row = document.createElement('div');
        row.className = 'clue-row';

        const dtSpan = document.createElement('span');
        dtSpan.className = 'clue-dt';
        dtSpan.textContent = clue.dt;

        const clueIn = document.createElement('input');
        clueIn.type = 'text';
        clueIn.className = 'clue-input';
        clueIn.value = clue.texto;
        clueIn.placeholder = 'Descrição da pista...';
        clueIn.addEventListener('input', (e) => {
          clue.texto = e.target.value;
          saveDraft();
        });

        const delClue = document.createElement('button');
        delClue.type = 'button';
        delClue.className = 'icon-btn';
        delClue.textContent = '×';
        delClue.title = 'Remover pista';
        delClue.addEventListener('click', () => {
          scene.clues.splice(cIdx, 1);
          saveDraft();
          renderStep4();
        });

        row.append(dtSpan, clueIn, delClue);
        cluesGrid.appendChild(row);
      });

      const addClueBtn = document.createElement('button');
      addClueBtn.type = 'button';
      addClueBtn.className = 'btn btn-ghost btn-sm';
      addClueBtn.style.alignSelf = 'flex-start';
      addClueBtn.textContent = '+ Adicionar Pista';
      addClueBtn.addEventListener('click', () => {
        scene.clues.push({ dt: 'DT 20 (Média)', texto: '' });
        saveDraft();
        renderStep4();
      });

      card.append(head, descIn, cluesGrid, addClueBtn);
      container.appendChild(card);
    });
  }

  function renderNpcs() {
    const list = document.getElementById('npc-list');
    list.innerHTML = '';

    if (state.npcs.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Nenhum NPC gerado ainda. Use os botões acima para criar o Sujeito, o Aliado ou Figurantes.';
      list.appendChild(empty);
      return;
    }

    state.npcs.forEach((npc, idx) => {
      const card = document.createElement('article');
      card.className = 'npc-card';

      const head = document.createElement('div');
      head.className = 'npc-head';
      head.innerHTML =
        `<h3 class="npc-name">${escapeHtml(npc.nome)} (${npc.idade} anos · ${escapeHtml(npc.faixa)})</h3>` +
        `<span class="npc-role-badge">${escapeHtml(npc.papel)}</span>`;

      const script = document.createElement('p');
      script.className = 'npc-script';
      script.textContent =
        `“Eu sou ${npc.nome} e sou ${npc.funcao}. Me envolvi com o caso porque ${npc.envolvimento} e quero ${npc.objetivo}.”`;

      const details = document.createElement('div');
      details.className = 'npc-details';
      details.innerHTML =
        `<div><strong>Origem:</strong> ${escapeHtml(npc.origem)} (${escapeHtml(npc.pericias)})</div>` +
        `<div><strong>Aparência:</strong> ${escapeHtml(npc.aparencias.join('; '))}</div>` +
        `<div><strong>Personalidade:</strong> ${escapeHtml(npc.personalidades.join('; '))}</div>`;

      card.append(head, script, details);

      if (npc.kind === 'aliado') {
        const allyBox = document.createElement('div');
        allyBox.className = 'ally-box';

        const sel = document.createElement('select');
        sel.className = 'ally-select';
        sel.setAttribute('aria-label', 'Tipo de Aliado');
        D.TIPOS_ALIADO.forEach((t) => {
          const opt = document.createElement('option');
          opt.value = t.id;
          opt.textContent = `Tipo de Aliado: ${t.nome}`;
          if (npc.tipoAliado === t.id) opt.selected = true;
          sel.appendChild(opt);
        });

        const rulesDiv = document.createElement('div');
        rulesDiv.className = 'ally-rules';
        const updateAllyText = () => {
          const chosen = D.TIPOS_ALIADO.find((t) => t.id === npc.tipoAliado) || D.TIPOS_ALIADO[0];
          rulesDiv.innerHTML =
            `<div><strong>Bônus:</strong> ${escapeHtml(chosen.bonus)}</div>` +
            `<div><strong>${escapeHtml(chosen.habilidadeNome)} (1 PE):</strong> ${escapeHtml(chosen.habilidadeDesc)}</div>`;
        };
        updateAllyText();

        sel.addEventListener('change', (e) => {
          npc.tipoAliado = e.target.value;
          updateAllyText();
          saveDraft();
        });

        allyBox.append(sel, rulesDiv);
        card.appendChild(allyBox);
      }

      const actions = document.createElement('div');
      actions.className = 'npc-card-actions';

      const rerollBtn = document.createElement('button');
      rerollBtn.type = 'button';
      rerollBtn.className = 'btn btn-ghost btn-sm';
      rerollBtn.textContent = 'Re-rolar';
      rerollBtn.addEventListener('click', () => {
        state.npcs.splice(idx, 1);
        generateNpc(npc.kind);
      });

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'btn btn-ghost btn-sm';
      removeBtn.textContent = 'Remover';
      removeBtn.addEventListener('click', () => {
        state.npcs.splice(idx, 1);
        saveDraft();
        renderNpcs();
      });

      actions.append(rerollBtn, removeBtn);
      card.appendChild(actions);
      list.appendChild(card);
    });
  }

  function renderDossierSummary() {
    const m = state.mission;
    const vd = getVdMetrics();
    const el = getActiveElement();
    const container = document.getElementById('dossier-summary');

    const storyText =
      `“${formatSujeitoPhrase(m.sujeito)} ${formatAcaoPhrase(m.acao)} ${formatLocalPhrase(m.local)}. ` +
      `Durante a investigação, o grupo terá a ajuda de ${formatAliadoPhrase(m.aliado)} e poderá encontrar ${formatObjetoPhrase(m.objeto)}. ` +
      `Porém, em determinado momento os agentes serão surpreendidos ${m.evento ? m.evento.frasePrep : ''}.”`;

    let html = `
      <div class="summary-section">
        <h3>${escapeHtml(state.title || `Caso #${state.caseId}`)}</h3>
        <p class="summary-kv"><strong>Caso:</strong> #${escapeHtml(state.caseId)} · <strong>Elemento:</strong> ${escapeHtml(el.nome)} · <strong>Grupo:</strong> ${state.partySize} agentes (NEX ${state.partyNex}%, VD equilibrado ${vd.balanced})</p>
        <p class="summary-kv">${escapeHtml(storyText)}</p>
      </div>
      <div class="divider"></div>
      <div class="summary-section">
        <h3>História &amp; Briefing</h3>
        <p class="summary-kv"><strong>Fim da História:</strong> ${escapeHtml(state.fimHistoria || '—')}</p>
        <p class="summary-kv"><strong>Premissa:</strong> ${escapeHtml(state.premissa || '—')}</p>
        <p class="summary-kv"><strong>Briefing:</strong> ${escapeHtml(state.briefing || '—')}</p>
        <p class="summary-kv"><strong>Pista Inicial:</strong> ${escapeHtml(state.pistaInicial || '—')}</p>
        ${state.masterNotes ? `<p class="summary-kv"><strong>Anotações:</strong> ${escapeHtml(state.masterNotes)}</p>` : ''}
      </div>
      <div class="divider"></div>
      <div class="summary-section">
        <h3>Ameaças Fixadas</h3>
        <p class="summary-kv"><strong>Principal:</strong> ${state.pinnedThreats.principal ? escapeHtml(`${state.pinnedThreats.principal.nome} (VD ${state.pinnedThreats.principal.vdLabel || state.pinnedThreats.principal.vd}, p. ${state.pinnedThreats.principal.pagina})`) : 'Nenhuma'}</p>
        <p class="summary-kv"><strong>Secundária:</strong> ${state.pinnedThreats.secundaria ? escapeHtml(`${state.pinnedThreats.secundaria.nome} (VD ${state.pinnedThreats.secundaria.vdLabel || state.pinnedThreats.secundaria.vd}, p. ${state.pinnedThreats.secundaria.pagina})`) : 'Nenhuma'}</p>
      </div>
    `;

    if (state.scenes.length > 0) {
      html += `<div class="divider"></div><div class="summary-section"><h3>Cenas &amp; Pistas (${state.scenes.length})</h3>`;
      state.scenes.forEach((sc) => {
        const urg = D.URGENCIAS.find((u) => u.id === sc.urgencia);
        html += `<p class="summary-kv"><strong>${escapeHtml(sc.titulo)}</strong> (${urg ? `${urg.nome}, ${urg.rodadas} rodadas` : ''}) — ${escapeHtml(sc.descricao || '')}</p>`;
        sc.clues.forEach((cl) => {
          html += `<p class="summary-kv" style="padding-left:14px;">• <strong>${escapeHtml(cl.dt)}:</strong> ${escapeHtml(cl.texto)}</p>`;
        });
      });
      html += `</div>`;
    }

    if (state.npcs.length > 0) {
      html += `<div class="divider"></div><div class="summary-section"><h3>NPCs do Caso (${state.npcs.length})</h3>`;
      state.npcs.forEach((n) => {
        html += `<p class="summary-kv"><strong>${escapeHtml(n.nome)}</strong> (${escapeHtml(n.papel)}, ${n.idade} anos, ${escapeHtml(n.origem)}) — ${escapeHtml(n.aparencias.join(', '))} | ${escapeHtml(n.personalidades.join(', '))}</p>`;
      });
      html += `</div>`;
    }

    container.innerHTML = html;
  }

  function renderMissionsList() {
    const missions = loadSavedMissions();
    document.getElementById('missions-count').textContent = missions.length;

    document.querySelectorAll('#missions-el-filter .el-filter').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.missionEl === state.missionsFilter.element);
    });

    const list = document.getElementById('missions-list');
    list.innerHTML = '';

    const search = state.missionsFilter.search.trim().toLowerCase();
    const filtered = missions.filter((m) => {
      const elId = m.elementId || 'ordem';
      if (state.missionsFilter.element !== 'all' && elId !== state.missionsFilter.element) return false;
      if (search) {
        const hay = `${m.title} ${m.caseId} ${m.elementName || ''}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = missions.length === 0
        ? 'Você ainda não salvou nenhuma missão. Crie uma no passo a passo e clique em "Salvar Missão".'
        : 'Nenhuma missão corresponde aos filtros selecionados.';
      list.appendChild(empty);
      return;
    }

    filtered.forEach((item) => {
      const elMeta = getElementById(item.elementId || 'ordem');
      const card = document.createElement('article');
      card.className = 'mission-card';
      card.style.setProperty('--card-el', elMeta.cor);

      const summaryText = item.mission && item.mission.sujeito
        ? `${formatSujeitoPhrase(item.mission.sujeito)} ${formatAcaoPhrase(item.mission.acao)} ${formatLocalPhrase(item.mission.local)}.`
        : '';

      card.innerHTML =
        `<div class="mission-card-top">` +
          `<h3 class="mission-card-title">${escapeHtml(item.title || `Caso #${item.caseId}`)}</h3>` +
          `<span class="element-badge" style="color:${elMeta.cor};border-color:${elMeta.borda};background:${elMeta.corBrilho}">${elMeta.svg}<span>${escapeHtml(elMeta.nome)}</span></span>` +
        `</div>` +
        `<div class="mission-card-meta">CASO #${escapeHtml(item.caseId)} · Salva em ${escapeHtml(item.savedAt)}</div>` +
        `<p class="mission-card-summary">${escapeHtml(summaryText)}</p>` +
        `<div class="mission-card-stats">` +
          `<span>${item.partySize || 4} agentes · NEX ${item.partyNex || 15}%</span>` +
          `<span>· ${(item.scenes || []).length} cenas</span>` +
          `<span>· ${(item.npcs || []).length} NPCs</span>` +
        `</div>`;

      const actions = document.createElement('div');
      actions.className = 'mission-card-actions';

      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'btn btn-primary btn-sm';
      openBtn.textContent = 'Abrir';
      openBtn.addEventListener('click', () => {
        loadMissionIntoState(item);
        setView('builder');
        setStep(1);
        showToast(`Missão "${item.title}" aberta.`);
      });

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-ghost btn-sm';
      copyBtn.textContent = 'Copiar MD';
      copyBtn.addEventListener('click', () => copyMarkdown(buildMarkdownFor(item)));

      const dupBtn = document.createElement('button');
      dupBtn.type = 'button';
      dupBtn.className = 'btn btn-ghost btn-sm';
      dupBtn.textContent = 'Duplicar';
      dupBtn.addEventListener('click', () => {
        const copy = JSON.parse(JSON.stringify(item));
        copy.caseId = `OR-${String(roll(8999) + 1000)}`;
        copy.title = `${copy.title} (Cópia)`;
        copy.savedAt = new Date().toLocaleString('pt-BR');
        const all = loadSavedMissions();
        all.unshift(copy);
        localStorage.setItem(MISSIONS_KEY, JSON.stringify(all));
        renderMissionsList();
        showToast('Missão duplicada na lista.');
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-ghost btn-sm';
      delBtn.textContent = 'Excluir';
      delBtn.addEventListener('click', () => {
        const next = loadSavedMissions().filter((x) => x.caseId !== item.caseId);
        localStorage.setItem(MISSIONS_KEY, JSON.stringify(next));
        renderMissionsList();
        showToast('Missão removida da lista.');
      });

      actions.append(openBtn, copyBtn, dupBtn, delBtn);
      card.appendChild(actions);
      list.appendChild(card);
    });
  }

  function renderModalTables() {
    const browser = document.getElementById('table-browser');
    browser.innerHTML = '';
    const map = {
      sujeito: D.SUJEITOS,
      acao: D.ACOES,
      local: D.LOCAIS,
      aliado: D.ALIADOS,
      objeto: D.OBJETOS,
      evento: D.EVENTOS
    };
    const rows = map[state.activeModalTable] || [];
    rows.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tbl-row';
      btn.innerHTML = `<span class="tbl-num">${item.valor}</span><span>${escapeHtml(item.texto)}</span>`;
      btn.addEventListener('click', () => {
        rerollPillar(state.activeModalTable, item.valor);
        document.getElementById('tables-modal').hidden = true;
        showToast(`Aplicado: ${item.texto}`);
      });
      browser.appendChild(btn);
    });
  }

  function renderAll() {
    renderStep1();
    renderStep2();
    renderStep3();
    renderStep4();
    renderNpcs();
    if (state.currentStep === 6) renderDossierSummary();
    document.getElementById('missions-count').textContent = loadSavedMissions().length;
  }

  // --- Persistence & Migration ---
  function migrateLegacyCases() {
    try {
      const legacyRaw = localStorage.getItem(LEGACY_CASES_KEY);
      if (!legacyRaw) return;
      const legacy = JSON.parse(legacyRaw);
      if (!Array.isArray(legacy) || legacy.length === 0) return;
      const current = loadSavedMissions();
      const existingIds = new Set(current.map((x) => x.caseId));
      legacy.forEach((c) => {
        if (!existingIds.has(c.caseId)) {
          current.push({ ...c, elementId: 'ordem', elementName: 'Ordo Realitas' });
        }
      });
      localStorage.setItem(MISSIONS_KEY, JSON.stringify(current));
      localStorage.removeItem(LEGACY_CASES_KEY);
    } catch (_) {
      // Ignore migration errors
    }
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.mission || !parsed.mission.sujeito) return false;
      Object.assign(state, parsed);
      return true;
    } catch (_) {
      return false;
    }
  }

  function loadSavedMissions() {
    try {
      const raw = localStorage.getItem(MISSIONS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveCurrentMission() {
    const el = getActiveElement();
    const snapshot = JSON.parse(JSON.stringify({
      caseId: state.caseId,
      title: state.title || `Caso #${state.caseId}`,
      titleEdited: state.titleEdited,
      manualElement: state.manualElement,
      elementId: el.id,
      elementName: el.nome,
      partySize: state.partySize,
      partyNex: state.partyNex,
      fimHistoria: state.fimHistoria,
      premissa: state.premissa,
      briefing: state.briefing,
      pistaInicial: state.pistaInicial,
      masterNotes: state.masterNotes,
      questions: state.questions,
      prepMode: state.prepMode,
      scenes: state.scenes,
      pinnedThreats: state.pinnedThreats,
      npcs: state.npcs,
      locks: state.locks,
      mission: state.mission,
      savedAt: new Date().toLocaleString('pt-BR')
    }));

    const list = loadSavedMissions();
    const existingIdx = list.findIndex((x) => x.caseId === snapshot.caseId);
    if (existingIdx >= 0) {
      list[existingIdx] = snapshot;
    } else {
      list.unshift(snapshot);
    }
    localStorage.setItem(MISSIONS_KEY, JSON.stringify(list));
    document.getElementById('missions-count').textContent = list.length;
    if (state.currentView === 'missions') renderMissionsList();
    showToast(`Missão "${snapshot.title}" salva na lista Missões!`);
  }

  function loadMissionIntoState(item) {
    Object.assign(state, {
      caseId: item.caseId,
      title: item.title,
      titleEdited: Boolean(item.titleEdited),
      manualElement: item.manualElement || 'auto',
      partySize: item.partySize || 4,
      partyNex: item.partyNex || 15,
      fimHistoria: item.fimHistoria || '',
      premissa: item.premissa || '',
      briefing: item.briefing || '',
      pistaInicial: item.pistaInicial || '',
      masterNotes: item.masterNotes || '',
      questions: item.questions || [],
      prepMode: item.prepMode || 'nenhum',
      scenes: item.scenes || [],
      pinnedThreats: item.pinnedThreats || { principal: null, secundaria: null },
      npcs: item.npcs || [],
      locks: item.locks || state.locks,
      mission: item.mission
    });
    document.getElementById('party-size').value = state.partySize;
    document.getElementById('party-nex').value = state.partyNex;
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
      if (src.pinnedThreats.principal) {
        const p = src.pinnedThreats.principal;
        lines.push(`- **Principal:** ${p.nome} (VD ${p.vdLabel || p.vd}, p. ${p.pagina})`);
      }
      if (src.pinnedThreats.secundaria) {
        const s = src.pinnedThreats.secundaria;
        lines.push(`- **Secundária:** ${s.nome} (VD ${s.vdLabel || s.vd}, p. ${s.pagina})`);
      }
      lines.push('');
    }

    if (src.scenes && src.scenes.length > 0) {
      lines.push('## Cenas & Pistas');
      src.scenes.forEach((sc) => {
        const urg = D.URGENCIAS.find((u) => u.id === sc.urgencia);
        lines.push(`### ${sc.titulo} (${urg ? `${urg.nome} - ${urg.rodadas} rodadas` : ''})`);
        if (sc.descricao) lines.push(sc.descricao);
        sc.clues.forEach((cl) => lines.push(`- **${cl.dt}:** ${cl.texto}`));
        lines.push('');
      });
    }

    if (src.npcs && src.npcs.length > 0) {
      lines.push('## NPCs do Caso');
      src.npcs.forEach((n) => {
        lines.push(`- **${n.nome}** (${n.papel}, ${n.idade} anos, ${n.origem}) — Aparência: ${n.aparencias.join('; ')}. Personalidade: ${n.personalidades.join('; ')}.`);
      });
    }

    return lines.join('\n');
  }

  function copyMarkdown(customMd) {
    const md = typeof customMd === 'string' ? customMd : buildMarkdownFor(state);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(md).then(
        () => showToast('Missão copiada em Markdown.'),
        () => fallbackCopy(md)
      );
    } else {
      fallbackCopy(md);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Missão copiada em Markdown.');
    } catch (_) {
      showToast('Não foi possível copiar automaticamente.');
    }
    document.body.removeChild(ta);
  }

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- Events ---
  function bindEvents() {
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });

    document.querySelectorAll('.step-pill').forEach((btn) => {
      btn.addEventListener('click', () => setStep(Number(btn.dataset.step)));
    });

    document.getElementById('btn-prev-step').addEventListener('click', () => setStep(state.currentStep - 1));
    document.getElementById('btn-next-step').addEventListener('click', () => {
      if (state.currentStep === 6) {
        saveCurrentMission();
        setView('missions');
      } else {
        setStep(state.currentStep + 1);
      }
    });

    document.getElementById('btn-save-top').addEventListener('click', saveCurrentMission);
    document.getElementById('btn-save-final').addEventListener('click', () => {
      saveCurrentMission();
      setView('missions');
    });

    document.getElementById('btn-fresh-mission').addEventListener('click', startNewMission);
    document.getElementById('btn-new-from-list').addEventListener('click', startNewMission);

    document.getElementById('btn-roll-all').addEventListener('click', () => {
      state.titleEdited = false;
      generateMission(false);
      showToast('Dados rolados!');
    });

    document.querySelectorAll('.el-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.manualElement = btn.dataset.el;
        if (!state.titleEdited) state.title = generateAutoTitle();
        const activeEl = getActiveElement();
        state.threatFilter.element = activeEl.id !== 'ordem' ? activeEl.id : 'all';
        saveDraft();
        renderStep1();
        renderStep3();
      });
    });

    document.getElementById('mission-title').addEventListener('input', (e) => {
      state.title = e.target.value;
      state.titleEdited = true;
      saveDraft();
    });

    // Step 2
    document.getElementById('fim-input').addEventListener('input', (e) => { state.fimHistoria = e.target.value; saveDraft(); });
    document.getElementById('premissa-input').addEventListener('input', (e) => { state.premissa = e.target.value; saveDraft(); });
    document.getElementById('briefing-input').addEventListener('input', (e) => { state.briefing = e.target.value; saveDraft(); });
    document.getElementById('pista-inicial-input').addEventListener('input', (e) => { state.pistaInicial = e.target.value; saveDraft(); });
    document.getElementById('master-notes-input').addEventListener('input', (e) => { state.masterNotes = e.target.value; saveDraft(); });
    document.getElementById('btn-refresh-questions').addEventListener('click', () => {
      state.questions = buildGuidingQuestions();
      saveDraft();
      renderStep2();
    });

    // Step 3
    document.getElementById('party-size').addEventListener('input', (e) => {
      state.partySize = Math.max(1, Math.min(8, Number(e.target.value) || 1));
      saveDraft();
      renderStep3();
    });
    document.getElementById('party-nex').addEventListener('change', (e) => {
      state.partyNex = Number(e.target.value) || 0;
      saveDraft();
      renderStep3();
    });
    document.querySelectorAll('#threat-el-pills .el-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.threatFilter.element = btn.dataset.threatEl;
        renderStep3();
      });
    });
    document.getElementById('filter-threat-diff').addEventListener('change', (e) => {
      state.threatFilter.diff = e.target.value;
      renderStep3();
    });
    document.getElementById('filter-threat-search').addEventListener('input', (e) => {
      state.threatFilter.search = e.target.value;
      renderStep3();
    });

    // Step 4
    document.querySelectorAll('.prep-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.prepMode = btn.dataset.prepMode;
        saveDraft();
        renderStep4();
      });
    });
    document.getElementById('btn-apply-template').addEventListener('click', () => {
      state.scenes = buildSceneTemplates(state.prepMode);
      saveDraft();
      renderStep4();
      showToast('Modelo de cenas gerado.');
    });
    document.getElementById('btn-add-scene').addEventListener('click', () => {
      state.scenes.push({
        titulo: `Cena ${state.scenes.length + 1} — Novo Local`,
        urgencia: 'medio',
        descricao: '',
        clues: [
          { dt: 'DT 15 (Baixa)', texto: '' },
          { dt: 'DT 20 (Média)', texto: '' },
          { dt: 'DT 25 (Alta)', texto: '' }
        ]
      });
      saveDraft();
      renderStep4();
    });

    // Step 5
    document.querySelectorAll('[data-gender]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.npcGenderPref = btn.dataset.gender;
        document.querySelectorAll('[data-gender]').forEach((b) => {
          b.classList.toggle('active', b.dataset.gender === state.npcGenderPref);
        });
      });
    });
    document.getElementById('btn-gen-sujeito').addEventListener('click', () => generateNpc('sujeito'));
    document.getElementById('btn-gen-aliado').addEventListener('click', () => generateNpc('aliado'));
    document.getElementById('btn-gen-figurante').addEventListener('click', () => generateNpc('figurante'));
    document.getElementById('btn-gen-destaque').addEventListener('click', () => generateNpc('destaque'));

    // Step 6
    document.getElementById('btn-copy-md').addEventListener('click', () => copyMarkdown());
    document.getElementById('btn-print').addEventListener('click', () => window.print());

    // Missions view filters
    document.getElementById('missions-search').addEventListener('input', (e) => {
      state.missionsFilter.search = e.target.value;
      renderMissionsList();
    });
    document.querySelectorAll('#missions-el-filter .el-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.missionsFilter.element = btn.dataset.missionEl;
        renderMissionsList();
      });
    });

    // Tables Modal
    document.getElementById('btn-open-tables').addEventListener('click', () => {
      renderModalTables();
      document.getElementById('tables-modal').hidden = false;
    });
    document.getElementById('btn-close-tables').addEventListener('click', () => {
      document.getElementById('tables-modal').hidden = true;
    });
    document.getElementById('tables-modal').addEventListener('click', (e) => {
      if (e.target.id === 'tables-modal') document.getElementById('tables-modal').hidden = true;
    });
    document.querySelectorAll('#modal-table-tabs .tbl-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeModalTable = btn.dataset.table;
        document.querySelectorAll('#modal-table-tabs .tbl-pill').forEach((b) => {
          b.classList.toggle('active', b.dataset.table === state.activeModalTable);
        });
        renderModalTables();
      });
    });

    // Keyboard shortcut 'R' on Step 1
    document.addEventListener('keydown', (e) => {
      if ((e.key !== 'r' && e.key !== 'R') || e.ctrlKey || e.metaKey || e.altKey) return;
      if (state.currentView !== 'builder' || state.currentStep !== 1) return;
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      state.titleEdited = false;
      generateMission(false);
      showToast('Dados rolados! (Atalho R)');
    });
  }

  function init() {
    migrateLegacyCases();
    bindEvents();
    if (loadDraft()) {
      document.getElementById('party-size').value = state.partySize;
      document.getElementById('party-nex').value = state.partyNex;
      renderAll();
      setView(state.currentView || 'builder');
      setStep(state.currentStep || 1);
    } else {
      generateMission(true);
      setView('builder');
      setStep(1);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
