(function (global) {
  'use strict';

  const ELEMENT_SVGS = {
    sangue: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 2.5C12 2.5 6 10 6 14.5a6 6 0 0 0 12 0C18 10 12 2.5 12 2.5Z"/><path d="M10 15.5c0 1.4 1 2.5 2.5 2.5"/></svg>',
    morte: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 12a1.5 1.5 0 1 0 1.5-1.5 3 3 0 0 0-3 3 4.8 4.8 0 0 0 4.8 4.8A6.5 6.5 0 0 0 21 12a9 9 0 1 0-9 9"/></svg>',
    conhecimento: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/><path d="M12 3v2M12 19v2"/></svg>',
    energia: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10.5H13L13 2Z"/></svg>',
    medo: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke-dasharray="3 2.5"/><path d="M12 6.5 14.5 12 12 17.5 9.5 12Z"/></svg>',
    realidade: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',
    ordem: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 4.5 14 10l5.5 2-5.5 2-2 5.5-2-5.5-5.5-2L10 10Z"/></svg>'
  };

  const ELEMENTOS = {
    1: {
      id: 'sangue',
      nome: 'Sangue',
      cor: '#DC2626',
      corBrilho: 'rgba(220, 38, 38, 0.16)',
      borda: 'rgba(220, 38, 38, 0.45)',
      lema: 'Tudo começa pelo Sangue. Dor, obsessão, carne e sentimentos extremos.',
      svg: ELEMENT_SVGS.sangue
    },
    2: {
      id: 'morte',
      nome: 'Morte',
      cor: '#D4D4D8',
      corBrilho: 'rgba(161, 161, 170, 0.12)',
      borda: 'rgba(161, 161, 170, 0.4)',
      lema: 'A espiral do tempo e o Lodo. Tudo tem um começo e um fim.',
      svg: ELEMENT_SVGS.morte
    },
    3: {
      id: 'conhecimento',
      nome: 'Conhecimento',
      cor: '#E5B84B',
      corBrilho: 'rgba(229, 184, 75, 0.15)',
      borda: 'rgba(229, 184, 75, 0.45)',
      lema: 'Saber tudo é perder tudo. Sigilos, mente, segredos e razão fria.',
      svg: ELEMENT_SVGS.conhecimento
    },
    4: {
      id: 'energia',
      nome: 'Energia',
      cor: '#A855F7',
      corSecundaria: '#22D3EE',
      corBrilho: 'rgba(168, 85, 247, 0.16)',
      borda: 'rgba(168, 85, 247, 0.5)',
      lema: 'O Caos é inevitável. Acaso, eletricidade, fogo e transformação constante.',
      svg: ELEMENT_SVGS.energia
    }
  };

  const ELEMENTOS_EXTRA = {
    medo: {
      id: 'medo',
      nome: 'Medo',
      cor: '#E2E8F0',
      corBrilho: 'rgba(226, 232, 240, 0.12)',
      borda: 'rgba(226, 232, 240, 0.35)',
      lema: 'O Medo é infinito. A força primordial que invoca o Outro Lado.',
      svg: ELEMENT_SVGS.medo
    },
    realidade: {
      id: 'realidade',
      nome: 'Realidade',
      cor: '#94A3B8',
      corBrilho: 'rgba(148, 163, 184, 0.12)',
      borda: 'rgba(148, 163, 184, 0.35)',
      lema: 'Ameaças mundanas: criminosos, cultistas, forças policiais e fauna.',
      svg: ELEMENT_SVGS.realidade
    },
    ordem: {
      id: 'ordem',
      nome: 'Ordo Realitas',
      cor: '#BBA268',
      corBrilho: 'rgba(187, 162, 104, 0.14)',
      borda: 'rgba(187, 162, 104, 0.42)',
      lema: 'Arquivo confidencial da Ordo Realitas. Investigue, contenha e sobreviva.',
      svg: ELEMENT_SVGS.ordem
    }
  };

  const SUJEITOS = [
    { valor: 1, texto: 'Inocente curioso', artigo: 'um', genero: 'm', humano: true },
    { valor: 2, texto: 'Criminoso', artigo: 'um', genero: 'm', humano: true },
    { valor: 3, texto: 'Pessoa influente (magnata, político…)', artigo: 'uma', genero: 'f', humano: true },
    { valor: 4, texto: 'Bando cultista', artigo: 'um', genero: 'm', humano: true },
    { valor: 5, texto: 'Cultista independente', artigo: 'um', genero: 'm', humano: true },
    { valor: 6, texto: 'Ex-agente da Ordo Realitas', artigo: 'um', genero: 'm', humano: true },
    { valor: 7, texto: 'Item amaldiçoado', artigo: 'um', genero: 'm', humano: false },
    { valor: 8, texto: 'Criatura paranormal', artigo: 'uma', genero: 'f', humano: false, subroll: 'elemento' }
  ];

  const ACOES = [
    { valor: 1, texto: 'Invocou uma criatura de propósito', subroll: 'elemento' },
    { valor: 2, texto: 'Invocou uma criatura sem querer', subroll: 'elemento' },
    { valor: 3, texto: 'Está sequestrando inocentes' },
    { valor: 4, texto: 'Está assassinando inocentes' },
    { valor: 5, texto: 'Está usando um ritual ou item amaldiçoado para cometer crimes mundanos (roubo, extorsão…)' },
    { valor: 6, texto: 'Está recrutando cultistas' },
    { valor: 7, texto: 'Está pesquisando um ritual perigoso' },
    { valor: 8, texto: 'Está coletando itens amaldiçoados' },
    { valor: 9, texto: 'Matou um agente da Ordo Realitas' },
    { valor: 10, texto: 'Role duas vezes e combine os resultados', doubleRoll: true }
  ];

  const LOCAIS = [
    { valor: 1, texto: 'Escola', genero: 'f', prep: 'em uma', statusSubroll: true },
    { valor: 2, texto: 'Hospital', genero: 'm', prep: 'em um', statusSubroll: true },
    { valor: 3, texto: 'Vilarejo', genero: 'm', prep: 'em um', statusSubroll: true },
    { valor: 4, texto: 'Fazenda', genero: 'f', prep: 'em uma', statusSubroll: true },
    { valor: 5, texto: 'Mata fechada', genero: 'f', prep: 'em uma', statusSubroll: false },
    { valor: 6, texto: 'Becos de metrópole', genero: 'mp', prep: 'em', statusSubroll: false },
    { valor: 7, texto: 'Arranha-céu', genero: 'm', prep: 'em um', statusSubroll: true },
    { valor: 8, texto: 'Grande loja de departamento', genero: 'f', prep: 'em uma', statusSubroll: true },
    { valor: 9, texto: 'Esgoto', genero: 'm', prep: 'em um', statusSubroll: false },
    { valor: 10, texto: 'Zona industrial da cidade', genero: 'f', prep: 'em uma', statusSubroll: true },
    { valor: 11, texto: 'Shopping center', genero: 'm', prep: 'em um', statusSubroll: true },
    { valor: 12, texto: 'Orfanato', genero: 'm', prep: 'em um', statusSubroll: true },
    { valor: 13, texto: 'Museu', genero: 'm', prep: 'em um', statusSubroll: true },
    { valor: 14, texto: 'Cemitério', genero: 'm', prep: 'em um', statusSubroll: false },
    { valor: 15, texto: 'Delegacia ou base militar', genero: 'f', prep: 'em uma', statusSubroll: false },
    { valor: 16, texto: 'Mansão', genero: 'f', prep: 'em uma', statusSubroll: true },
    { valor: 17, texto: 'Antiga sede da Ordo Realitas', genero: 'f', prep: 'em uma', statusSubroll: false },
    { valor: 18, texto: 'Navio', genero: 'm', prep: 'em um', statusSubroll: true },
    { valor: 19, texto: 'Ilha remota', genero: 'f', prep: 'em uma', statusSubroll: false },
    { valor: 20, texto: 'Role duas vezes e combine os resultados', doubleRoll: true }
  ];

  const ALIADOS = [
    { valor: 1, texto: 'Civil alheio ao paranormal', artigo: 'um' },
    { valor: 2, texto: 'Civil exposto ao paranormal', artigo: 'um' },
    { valor: 3, texto: 'Antigo conhecido de um dos agentes (amigo de infância, ex-colega de faculdade ou trabalho, ex-namorado…)', artigo: 'um' },
    { valor: 4, texto: 'Outro agente da Ordo Realitas', artigo: 'um', subroll: 'agenteStatus' }
  ];

  const OBJETOS = [
    { valor: 1, texto: 'Equipamento', artigo: 'um', subroll: 'tipoObjeto' },
    { valor: 2, texto: 'Ingrediente para um ritual poderoso (máscara ritualística, gema rara…)', artigo: 'um' },
    { valor: 3, texto: 'Equipamento com 1d3–1 modificações', artigo: 'um', subroll: 'tipoObjeto', modsRoll: true },
    { valor: 4, texto: 'Artefato com grande valor para a Ordem (tomo antigo, relíquia ancestral…)', artigo: 'um' },
    { valor: 5, texto: 'Item amaldiçoado', artigo: 'um', subroll: 'tipoObjeto' },
    { valor: 6, texto: 'Role duas vezes (ignorando novos resultados “6”)', doubleRoll: true }
  ];

  const EVENTOS = [
    { valor: 1, texto: 'O aparecimento de uma/outra criatura paranormal de grande poder', frasePrep: 'pelo aparecimento de uma/outra criatura paranormal de grande poder' },
    { valor: 2, texto: 'A chegada de reforços inimigos', frasePrep: 'pela chegada de reforços inimigos' },
    { valor: 3, texto: 'Uma doença paranormal/maldição afetando o aliado', frasePrep: 'por uma doença paranormal/maldição afetando o aliado' },
    { valor: 4, texto: 'Civis se revoltando contra eles', frasePrep: 'por civis se revoltando contra eles' },
    { valor: 5, texto: 'A revelação de que o aliado era o vilão', frasePrep: 'pela revelação de que o aliado era o vilão' },
    { valor: 6, texto: 'A revelação de que as ações do inimigo eram justificadas', frasePrep: 'pela revelação de que as ações do inimigo eram justificadas' },
    { valor: 7, texto: 'Perda de seus equipamentos (por furto, falha tecnológica…)', frasePrep: 'pela perda de seus equipamentos (por furto, falha tecnológica…)' },
    { valor: 8, texto: 'Ter que proteger um civil', frasePrep: 'por terem que proteger um civil' },
    { valor: 9, texto: 'Perda de comunicação com a Ordo Realitas e acesso ao sistema de crédito', frasePrep: 'pela perda de comunicação com a Ordo Realitas e acesso ao sistema de crédito' },
    { valor: 10, texto: 'Agentes da lei os importunando', frasePrep: 'por agentes da lei os importunando' },
    { valor: 11, texto: 'Um desastre (incêndio, tempestade, furacão, blecaute, agitação civil…)', frasePrep: 'por um desastre (incêndio, tempestade, furacão, blecaute, agitação civil…)' },
    { valor: 12, texto: 'O aparecimento de um antigo inimigo', frasePrep: 'pelo aparecimento de um antigo inimigo' }
  ];

  const DICAS_ELEMENTOS = {
    sujeito: 'O principal antagonista da missão. Pode ser ativamente mau ou alguém agindo por engano ou desespero. Um "inocente curioso" encontrou o paranormal sem querer; um "ex-agente" pode buscar vingança ou lutar sozinho; um "item amaldiçoado" manipula pessoas aos seus propósitos.',
    acao: 'O que o sujeito está fazendo que desencadeia o caso. Se a ação parecer mundana (como matar inocentes), responda por que a Ordo Realitas foi acionada: há um ritual, um enfraquecimento da Membrana ou um item amaldiçoado envolvido?',
    local: 'O ambiente principal da história e seu clima geral. A missão não precisa se passar inteira ali, mas o local dita o tom — rural em uma fazenda, corporativo em um arranha-céu, ou claustrofóbico em um esgoto.',
    aliado: 'Pode aparecer já no início (quem chamou a Ordem) ou surgir mais tarde se o grupo empacar. Não precisa de ficha completa: escolha um Tipo de Aliado (p. 171) para ajudá-los sem roubar o protagonismo.',
    objeto: 'Recompensa ou achado importante da investigação, espólio de combate ou presente do Aliado. Escolha algo coerente com o Sujeito, o Local e o Aliado.',
    evento: 'Reviravolta que quebra a linearidade da trama. Deve ocorrer no meio ou perto do fim da missão — nunca no início. Exige soluções criativas ou apresenta dilemas morais sem resposta fácil.'
  };

  const TIPOS_ALIADO = [
    {
      id: 'acolito',
      nome: 'Acólito',
      descricao: 'Uma pessoa envolvida com o paranormal, com conhecimento suficiente para auxiliar em rituais.',
      bonus: 'Você recebe +O em testes de Ocultismo e não precisa manipular componentes ritualísticos para conjurar rituais (o aliado faz isso por você).',
      habilidadeNome: 'Conjuração Conjunta',
      habilidadeDesc: 'Quando conjura um ritual, você pode gastar 1 PE para aumentar a DT contra esse ritual em +2.'
    },
    {
      id: 'faz-tudo',
      nome: 'Faz-Tudo',
      descricao: 'O faz-tudo é uma pessoa treinada em uma ou mais perícias e possui bastante prática com elas.',
      bonus: 'Escolha duas perícias exceto Luta e Pontaria. Você é considerado treinado nessas perícias.',
      habilidadeNome: 'Dica Valiosa',
      habilidadeDesc: 'Você pode gastar 1 PE para receber +1d6 em um teste de uma das perícias escolhidas.'
    },
    {
      id: 'guerrilheiro',
      nome: 'Guerrilheiro',
      descricao: 'Um soldado, policial ou outro indivíduo treinado para o combate armado.',
      bonus: 'Você recebe +O em testes de ataque.',
      habilidadeNome: 'Ataque Conjunto',
      habilidadeDesc: 'Quando ataca, você pode gastar 1 PE. Se acertar o ataque, causa +1d8 pontos de dano.'
    },
    {
      id: 'socorrista',
      nome: 'Socorrista',
      descricao: 'Um médico, enfermeiro ou outro indivíduo treinado em primeiros socorros e no uso de remédios.',
      bonus: 'Você é considerado treinado em Medicina.',
      habilidadeNome: 'Bolsa de Remédios',
      habilidadeDesc: 'Você pode gastar 1 PE para recuperar 1d8+1 PV de si mesmo ou de um aliado adjacente.'
    }
  ];

  const ORIGENS = [
    { min: 2, max: 8, nome: 'Acadêmico', pericias: 'Ciências e Investigação' },
    { min: 9, max: 10, nome: 'Agente de Saúde', pericias: 'Intuição e Medicina' },
    { min: 11, max: 11, nome: 'Amnésico', pericias: 'Duas à escolha do mestre' },
    { min: 12, max: 13, nome: 'Artista', pericias: 'Artes e Enganação' },
    { min: 14, max: 15, nome: 'Atleta', pericias: 'Acrobacia e Atletismo' },
    { min: 16, max: 16, nome: 'Chef', pericias: 'Fortitude e Profissão (cozinheiro)' },
    { min: 17, max: 17, nome: 'Criminoso', pericias: 'Crime e Furtividade' },
    { min: 18, max: 18, nome: 'Cultista Arrependido', pericias: 'Ocultismo e Religião' },
    { min: 19, max: 19, nome: 'Desgarrado', pericias: 'Fortitude e Sobrevivência' },
    { min: 20, max: 20, nome: 'Engenheiro', pericias: 'Profissão e Tecnologia' },
    { min: 21, max: 21, nome: 'Executivo', pericias: 'Diplomacia e Profissão' },
    { min: 22, max: 23, nome: 'Investigador', pericias: 'Investigação e Percepção' },
    { min: 24, max: 24, nome: 'Lutador', pericias: 'Luta e Reflexos' },
    { min: 25, max: 25, nome: 'Magnata', pericias: 'Diplomacia e Pilotagem' },
    { min: 26, max: 26, nome: 'Mercenário', pericias: 'Iniciativa e Intimidação' },
    { min: 27, max: 27, nome: 'Militar', pericias: 'Pontaria e Tática' },
    { min: 28, max: 28, nome: 'Operário', pericias: 'Fortitude e Profissão' },
    { min: 29, max: 30, nome: 'Policial', pericias: 'Percepção e Pontaria' },
    { min: 31, max: 31, nome: 'Religioso', pericias: 'Religião e Vontade' },
    { min: 32, max: 32, nome: 'Servidor Público', pericias: 'Intuição e Vontade' },
    { min: 33, max: 33, nome: 'Teórico da Conspiração', pericias: 'Investigação e Ocultismo' },
    { min: 34, max: 34, nome: 'T.I.', pericias: 'Investigação e Tecnologia' },
    { min: 35, max: 35, nome: 'Trabalhador Rural', pericias: 'Adestramento e Sobrevivência' },
    { min: 36, max: 36, nome: 'Trambiqueiro', pericias: 'Crime e Enganação' },
    { min: 37, max: 38, nome: 'Universitário', pericias: 'Atualidades e Investigação' },
    { min: 39, max: 40, nome: 'Vítima', pericias: 'Reflexos e Vontade' }
  ];

  const NOMES_FEM = [
    ['Áurea', 'Isadora', 'Vitória'],
    ['Lívia', 'Emília', 'Angélica'],
    ['Lorena', 'Adriana', 'Laís'],
    ['Francisca', 'Ariane', 'Milena'],
    ['Elza', 'Teresa', 'Laura'],
    ['Maiara', 'Rita', 'Isabelle'],
    ['Marcela', 'Alana', 'Olívia'],
    ['Alice', 'Bruna', 'Emma'],
    ['Anna', 'Aurora', 'Charlote'],
    ['Samanta', 'Amanda', 'Clara'],
    ['Jaqueline', 'Helena', 'Valéria'],
    ['Gabriela', 'Elisa', 'Mia'],
    ['Soraia', 'Paola', 'Astrid'],
    ['Mirela', 'Natasha', 'Liana'],
    ['Elisandra', 'Julieta', 'Mônica'],
    ['Andressa', 'Júlia', 'Alessandra'],
    ['Carina', 'Vivian', 'Natália'],
    ['Lavínia', 'Catarina', 'Ingrid'],
    ['Luísa', 'Érica', 'Cordelia'],
    ['Daniela', 'Larissa', 'Luna']
  ];

  const NOMES_MASC = [
    ['Carlos', 'Mateus', 'Teodoro'],
    ['Neto', 'Tomás', 'Reginaldo'],
    ['Tadeu', 'Joaquim', 'José'],
    ['Ângelo', 'Heitor', 'Alceu'],
    ['Douglas', 'Geraldo', 'Lorenzo'],
    ['Eric', 'Alfredo', 'Diogo'],
    ['Alex', 'Samuel', 'Cícero'],
    ['Álvaro', 'Adriano', 'Érico'],
    ['Reinaldo', 'Igor', 'Guilherme'],
    ['Sérgio', 'Osvaldo', 'Evandro'],
    ['Cássio', 'Hugo', 'Vicente'],
    ['Júlio', 'Valdomiro', 'Benedito'],
    ['Nicolas', 'Conrado', 'Nelson'],
    ['Armando', 'Sebastião', 'Renan'],
    ['Cauã', 'Jorge', 'Davi'],
    ['Vítor', 'Roberto', 'Arthur'],
    ['Mauro', 'Arnoldo', 'Saulo'],
    ['Henrique', 'Breno', 'Antenor'],
    ['Fabrício', 'Renato', 'Túlio'],
    ['Giovane', 'Aurélio', 'Osmar']
  ];

  const FAIXAS_ETARIAS = [
    { min: 1, max: 1, nome: 'Criança', base: 6, dado: 6 },
    { min: 2, max: 2, nome: 'Adolescente', base: 12, dado: 4 },
    { min: 3, max: 5, nome: 'Jovem', base: 16, dado: 8 },
    { min: 6, max: 15, nome: 'Adulto', base: 24, dado: 20 },
    { min: 16, max: 18, nome: 'Maduro', base: 44, dado: 20 },
    { min: 19, max: 20, nome: 'Idoso', base: 64, dado: 20 }
  ];

  const CARACTERISTICAS = {
    2: { aparencia: 'Caolho', personalidade: 'Muito religioso, cita passagens sagradas', grupoAp: 'olhos', grupoPers: null },
    3: { aparencia: 'Marcas de queimadura na pele', personalidade: 'Segue as leis ao pé da letra', grupoAp: null, grupoPers: null },
    4: { aparencia: 'Sardas no rosto', personalidade: 'Não consegue decorar nomes próprios', grupoAp: null, grupoPers: null },
    5: { aparencia: 'Nariz torto ou quebrado', personalidade: 'Está sempre arrumando o cabelo', grupoAp: 'nariz', grupoPers: null },
    6: { aparencia: 'Cabelos coloridos (lilás, anil…)', personalidade: 'Enérgico, não deixa ninguém ficar parado', grupoAp: 'cabeloCor', grupoPers: 'energia' },
    7: { aparencia: 'Gago', personalidade: 'Romântico e acredita no bem de todos', grupoAp: 'fala', grupoPers: 'otimismo' },
    8: { aparencia: 'Rosto de traços delicados', personalidade: 'Ansioso e rói unhas', grupoAp: 'rosto', grupoPers: null },
    9: { aparencia: 'Olheiras profundas', personalidade: 'Metódico e perfeccionista', grupoAp: null, grupoPers: null },
    10: { aparencia: 'Postura encurvada', personalidade: 'Se irrita facilmente e não leva desaforo pra casa', grupoAp: 'postura', grupoPers: null },
    11: { aparencia: 'Usa roupas velhas, desbotadas ou esfarrapadas', personalidade: 'Observador e curioso', grupoAp: 'roupas', grupoPers: null },
    12: { aparencia: 'Muito baixo', personalidade: 'Ambicioso e calculista', grupoAp: 'altura', grupoPers: null },
    13: { aparencia: 'Nariz grande', personalidade: 'Simpático e festeiro', grupoAp: 'nariz', grupoPers: 'social' },
    14: { aparencia: 'Cicatriz no rosto', personalidade: 'Pensativo e distraído', grupoAp: null, grupoPers: null },
    15: { aparencia: 'Acima do peso', personalidade: 'Respeitoso e educado', grupoAp: 'corpo', grupoPers: 'etiqueta' },
    16: { aparencia: 'Baixo', personalidade: 'Cuidadoso, pensa antes de falar', grupoAp: 'altura', grupoPers: 'impulso' },
    17: { aparencia: 'Tatuagens pequenas', personalidade: 'Corajoso', grupoAp: 'tatuagem', grupoPers: 'coragem' },
    18: { aparencia: 'Rosto angular e elegante', personalidade: 'Empolgado e falastrão', grupoAp: 'rosto', grupoPers: 'falaTag' },
    19: { aparencia: 'Postura altiva', personalidade: 'Sério e formal', grupoAp: 'postura', grupoPers: 'formalidade' },
    20: { aparencia: 'Magro', personalidade: 'Inocente e otimista', grupoAp: 'corpo', grupoPers: 'otimismo' },
    21: { aparencia: 'Alto', personalidade: 'Teimoso', grupoAp: 'altura', grupoPers: null },
    22: { aparencia: 'Rosto quadrado e firme', personalidade: 'Desconfiado e pessimista', grupoAp: 'rosto', grupoPers: 'otimismo' },
    23: { aparencia: 'Ombros largos', personalidade: 'Brincalhão e informal', grupoAp: null, grupoPers: 'formalidade' },
    24: { aparencia: 'Rosto redondo e simpático', personalidade: 'Tímido e modesto', grupoAp: 'rosto', grupoPers: 'falaTag' },
    25: { aparencia: 'Nariz pequeno', personalidade: 'Covarde', grupoAp: 'nariz', grupoPers: 'coragem' },
    26: { aparencia: 'Usa piercings', personalidade: 'Impulsivo, fala antes de pensar', grupoAp: null, grupoPers: 'impulso' },
    27: { aparencia: 'Usa roupas formais', personalidade: 'Grosseiro e vulgar', grupoAp: 'roupas', grupoPers: 'etiqueta' },
    28: { aparencia: 'Cabelos compridos (até os ombros)', personalidade: 'Fala sem parar e com todo mundo', grupoAp: 'cabelo', grupoPers: 'falaTag' },
    29: { aparencia: 'Tatuagens grandes à mostra', personalidade: 'Gosta de ficar sozinho', grupoAp: 'tatuagem', grupoPers: 'social' },
    30: { aparencia: 'Barba ou maquiagem estilosa', personalidade: 'Mandão e autoritário', grupoAp: null, grupoPers: null },
    31: { aparencia: 'Extremamente alto', personalidade: 'Chato e grudento', grupoAp: 'altura', grupoPers: null },
    32: { aparencia: 'Corte de cabelo estiloso (moicano, undercut…)', personalidade: 'Cínico e insensível', grupoAp: 'cabelo', grupoPers: 'otimismo' },
    33: { aparencia: 'Usa roupas de marca', personalidade: 'Orgulhoso de seu trabalho', grupoAp: 'roupas', grupoPers: null },
    34: { aparencia: 'Cabelos muito compridos (até a cintura)', personalidade: 'Sempre tenta levar vantagem', grupoAp: 'cabelo', grupoPers: null },
    35: { aparencia: 'Tique nervoso no olho', personalidade: 'Responsável e leva sua palavra muito a sério', grupoAp: null, grupoPers: null },
    36: { aparencia: 'Calvo, careca ou cabelo raspado', personalidade: 'Preguiçoso e fica bocejando constantemente', grupoAp: 'cabelo', grupoPers: 'energia' },
    37: { aparencia: 'Olhos grandes e expressivos', personalidade: 'Espirra ou tosse com frequência', grupoAp: 'olhos', grupoPers: null },
    38: { aparencia: 'Banguela', personalidade: 'Gosta de cantarolar alegremente', grupoAp: null, grupoPers: null },
    39: { aparencia: 'Olhos de cor rara (azul, verde, âmbar…)', personalidade: 'Gosta de negociar favores', grupoAp: 'olhos', grupoPers: null },
    40: { aparencia: 'Olhos de cores diferentes', personalidade: 'Supersticioso, carrega amuletos de boa sorte', grupoAp: 'olhos', grupoPers: null }
  };

  const AMEACAS = [
    // Sangue
    { nome: 'Zumbi de Sangue', vd: 20, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 202 },
    { nome: 'Aberração de Carne', vd: 40, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 182 },
    { nome: 'Dama de Sangue', vd: 60, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 190 },
    { nome: 'Zumbi de Sangue Bestial', vd: 100, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 203 },
    { nome: 'Mulher Afogada', vd: 140, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 198 },
    { nome: 'Enpap-X', vd: 180, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 192 },
    { nome: 'Titã de Sangue', vd: 220, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 200 },
    { nome: 'Minotauro', vd: 280, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 196 },
    { nome: 'Carente', vd: 300, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 188 },
    { nome: 'Kerberos', vd: 340, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 194 },
    { nome: 'Aniquilação', vd: 380, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 184 },
    { nome: 'O Diabo', vd: 400, elemento: 'sangue', categoria: 'Criatura de Sangue', pagina: 204 },
    // Morte
    { nome: 'Esqueleto de Lodo', vd: 20, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 217 },
    { nome: 'Succ', vd: 40, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 227 },
    { nome: 'Aracnasita', vd: 80, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 208 },
    { nome: 'Enraizado', vd: 120, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 214 },
    { nome: 'Escutado', vd: 160, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 215 },
    { nome: 'Carniçal Preto da Morte', vd: 200, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 210 },
    { nome: 'Múmia Xipófaga', vd: 240, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 220 },
    { nome: 'Marionete', vd: 280, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 218 },
    { nome: 'Nidere', vd: 320, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 222 },
    { nome: 'Sempiternal', vd: 360, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 225 },
    { nome: 'Ceifador Espiral', vd: 380, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 212 },
    { nome: 'O Deus da Morte', vd: 400, elemento: 'morte', categoria: 'Criatura de Morte', pagina: 228 },
    // Conhecimento
    { nome: 'Existido', vd: 20, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 242 },
    { nome: 'Vulto', vd: 40, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 251 },
    { nome: 'Parasita de Culpa', vd: 60, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 245 },
    { nome: 'Lembrado', vd: 100, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 243 },
    { nome: 'Rastejador Sombrio', vd: 180, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 247 },
    { nome: 'Espreitador', vd: 220, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 238 },
    { nome: 'Ocioso', vd: 260, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 244 },
    { nome: 'Bicho-Papão', vd: 300, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 236 },
    { nome: '???', vd: 340, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 240 },
    { nome: 'Silhueta', vd: 360, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 249 },
    { nome: 'Anjo', vd: 380, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 232 },
    { nome: 'Máscara do Desespero', vd: 400, elemento: 'conhecimento', categoria: 'Criatura de Conhecimento', pagina: 252 },
    // Energia
    { nome: 'Anárquico', vd: 20, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 256 },
    { nome: 'Perturbado de Energia', vd: 40, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 268 },
    { nome: 'Ciborgue', vd: 80, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 264 },
    { nome: 'Anárquico Descontrolado', vd: 120, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 258 },
    { nome: 'Sukkalgir', vd: 160, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 269 },
    { nome: 'Viajante', vd: 200, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 274 },
    { nome: 'Anomiático', vd: 240, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 262 },
    { nome: 'Infecticídio', vd: 280, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 266 },
    { nome: 'Telopsia', vd: 340, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 270 },
    { nome: 'Tempestuoso', vd: 360, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 272 },
    { nome: 'Anomalia', vd: 380, elemento: 'energia', categoria: 'Criatura de Energia', pagina: 260 },
    { nome: 'Anfitrião', vd: 400, vdLabel: '0413', elemento: 'energia', categoria: 'Criatura de Energia', pagina: 276 },
    // Medo
    { nome: 'Degolificada', vd: 320, elemento: 'medo', categoria: 'Criatura de Medo', pagina: 280 },
    // Realidade
    { nome: 'Bandido', vd: 10, elemento: 'realidade', categoria: 'Criminosos & Mercenários', pagina: 284 },
    { nome: 'Cão de Guarda', vd: 10, elemento: 'realidade', categoria: 'Animais', pagina: 288 },
    { nome: 'Enxame de Abelhas', vd: 10, elemento: 'realidade', categoria: 'Animais', pagina: 288 },
    { nome: 'Enxame de Ratos', vd: 10, elemento: 'realidade', categoria: 'Animais', pagina: 288 },
    { nome: 'Capanga', vd: 20, elemento: 'realidade', categoria: 'Criminosos & Mercenários', pagina: 284 },
    { nome: 'Iniciado Cultista', vd: 20, elemento: 'realidade', categoria: 'Cultistas', pagina: 286 },
    { nome: 'Policial', vd: 20, elemento: 'realidade', categoria: 'Policiais', pagina: 287 },
    { nome: 'Javaporco', vd: 20, elemento: 'realidade', categoria: 'Animais', pagina: 289 },
    { nome: 'Soldado de Aluguel', vd: 40, elemento: 'realidade', categoria: 'Criminosos & Mercenários', pagina: 284 },
    { nome: 'Investido Cultista', vd: 40, elemento: 'realidade', categoria: 'Cultistas', pagina: 286 },
    { nome: 'Jacaré', vd: 40, elemento: 'realidade', categoria: 'Animais', pagina: 288 },
    { nome: 'Onça-Pintada', vd: 40, elemento: 'realidade', categoria: 'Animais', pagina: 289 },
    { nome: 'Sucuri', vd: 40, elemento: 'realidade', categoria: 'Animais', pagina: 289 },
    { nome: 'Policial de Elite', vd: 60, elemento: 'realidade', categoria: 'Policiais', pagina: 287 },
    { nome: 'Assassino', vd: 80, elemento: 'realidade', categoria: 'Criminosos & Mercenários', pagina: 285 },
    { nome: 'Chefe de Polícia', vd: 100, elemento: 'realidade', categoria: 'Policiais', pagina: 287 },
    { nome: 'Comandante Mercenário', vd: 120, elemento: 'realidade', categoria: 'Criminosos & Mercenários', pagina: 285 },
    { nome: 'Líder de Culto', vd: 140, elemento: 'realidade', categoria: 'Cultistas', pagina: 286 }
  ];

  const URGENCIAS = [
    { id: 'muito-baixo', nome: 'Muito baixo', rodadas: 6 },
    { id: 'baixo', nome: 'Baixo', rodadas: 5 },
    { id: 'medio', nome: 'Médio', rodadas: 4 },
    { id: 'alto', nome: 'Alto', rodadas: 3 },
    { id: 'muito-alto', nome: 'Muito alto', rodadas: 2 }
  ];

  const MODOS_PREPARACAO = {
    nenhum: {
      id: 'nenhum',
      nome: 'Nenhum Tempo',
      tempo: '10–15 min',
      resumo: 'Trama direta para jogar agora: 1 a 2 cenas de investigação com 3 pistas cada (DT 15, 20 e 25) apontando o que o antagonista faz, para onde foi e suas fraquezas.'
    },
    pouco: {
      id: 'pouco',
      nome: 'Pouco Tempo',
      tempo: 'até 1 hora',
      resumo: 'Lista com 2 a 3 locais principais (descrição + lista de pistas) e 2 a 3 locais secundários (descrição + 1 pista), destacando habilidades do antagonista como pistas.'
    },
    bastante: {
      id: 'bastante',
      nome: 'Bastante Tempo',
      tempo: '+ de 1 hora',
      resumo: 'Mistério completo construído de trás para frente: briefing com pista inicial, pistas falsas, reviravoltas, NPCs relevantes e cenas variadas (investigação, ação e interlúdio).'
    }
  };

  global.OrdoData = {
    ELEMENT_SVGS,
    ELEMENTOS,
    ELEMENTOS_EXTRA,
    SUJEITOS,
    ACOES,
    LOCAIS,
    ALIADOS,
    OBJETOS,
    EVENTOS,
    DICAS_ELEMENTOS,
    TIPOS_ALIADO,
    ORIGENS,
    NOMES_FEM,
    NOMES_MASC,
    FAIXAS_ETARIAS,
    CARACTERISTICAS,
    AMEACAS,
    URGENCIAS,
    MODOS_PREPARACAO
  };
})(window);
