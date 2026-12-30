(function (global) {
  "use strict";
  global.OrdoThreatSheets = {
  "Zumbi de Sangue": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 15 · 2d6 mental · NEX 25%+ é imune",
    "sentidos": {
      "percepcao": "1d20+10",
      "iniciativa": "2d20+5"
    },
    "defesa": 17,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "2d20+5",
      "vontade": "1d20+5"
    },
    "pv": {
      "max": 45,
      "machucado": 22,
      "display": "45"
    },
    "resistencias": "Balístico, impacto e perfuração 5, Sangue 10",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 2,
      "for": 2,
      "int": 0,
      "pre": 1,
      "vig": 2
    },
    "pericias": "FURTIVIDADE 2d20+13",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "GARRAS Corpo a corpo x2 TESTE 2d20+5 | DANO 1d6+5 corte VD 20 202 ZUMBI DE SANGUE Quando cadáveres que morreram de forma muito brutal ou dolorosa são abandonados em uma área, servem como uma passagem para a entidade de Sangue devorá-los e tomar controle de…"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA DE SA"
      }
    ]
  },
  "Aberração de Carne": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 15 · 3d6 mental · NEX 30%+ é imune",
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "1d20"
    },
    "defesa": 19,
    "testes": {
      "fortitude": "3d20+10",
      "reflexos": "1d20",
      "vontade": "1d20"
    },
    "pv": {
      "max": 70,
      "machucado": 35,
      "display": "70"
    },
    "resistencias": "Balístico, impacto, perfuração 5, Sangue 10",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 1,
      "for": 3,
      "int": 0,
      "pre": 1,
      "vig": 3
    },
    "pericias": null,
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADA Corpo a corpo x2 TESTE 3d20+10 | DANO 2d6+6 impacto"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "AGARRÃO",
        "detalhes": "Se a aberração de carne acertar um ataque de pancada, ela pode tentar agarrar o alvo (teste 3d20+12). Ela pode manter até dois personagens agarrados por vez."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "ABOCANHAR",
        "detalhes": "A aberração de carne leva até dois personagens agarrados para dentro de sua boca central, que são abocanhados e continuam agarrados. Quando é abocanhado, e no início de cada turno da aberração em que continuar agarrado desta forma, o personagem sofre 3d6…"
      }
    ]
  },
  "Dama de Sangue": {
    "tipoTamanho": "CRIATURA · ENORME",
    "presenca": "DT 20 · 3d6 mental · NEX 35%+ é imune",
    "sentidos": {
      "percepcao": "2d20+10",
      "iniciativa": "2d20"
    },
    "defesa": 20,
    "testes": {
      "fortitude": "2d20+10",
      "reflexos": "2d20+5",
      "vontade": "2d20"
    },
    "pv": {
      "max": 105,
      "machucado": 52,
      "display": "105"
    },
    "resistencias": "Balístico, impacto e perfuração 10, Sangue 20",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 2,
      "for": 3,
      "int": 1,
      "pre": 2,
      "vig": 2
    },
    "pericias": null,
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "TENTÁCULO Corpo a corpo x2 TESTE 3d20+10 | DANO 2d6+5 impacto VD 60"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "ARREMESSAR (Flor Rosa)",
        "detalhes": "A dama de Sangue ergue um personagem em alcance curto e o arremessa a um ponto a sua escolha também em alcance curto. 1d20 personagem sofre 2d6 pontos de dano de impacto e fica caído (Reflexos DT 15 evita todo o efeito). A flor rosa murcha se a dama de…"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "CHUVA DE ÁCIDO (Flor Vermelha)",
        "detalhes": "A dama espirra ácido que derrete carne e corrói metal. Todos os personagens em alcance curto sofrem 4d4 pontos de dano químico (Fortitude DT 15 reduz à metade). A flor vermelha murcha se a dama de Sangue entrar em contato com agrotóxico. Isso faz a dama…"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "ESPINHOS (Flor Amarela)",
        "detalhes": "A dama dispara espinhos em até três alvos em alcance médio. Cada alvo sofre 2d8 pontos de dano de perfuração (Reflexos DT 15 reduz à metade). A flor amarela murcha se a dama de Sangue sofrer 10 pontos de dano de fogo de um único efeito. Isso faz a dama…"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "GRITO DEVASTADOR (Flor Roxa)",
        "detalhes": "A dama emite um grito agudo que afeta a mente e causa confusão. Todos os personagens em alcance curto ficam confusos (Vontade DT 15 evita). Um personagem que falhe no teste pode repeti-lo no final do seu turno. A flor roxa murcha se a dama de Sangue entrar…"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "MIASMA FÉTIDO (Flor Azul)",
        "detalhes": "A dama de Sangue expele um miasma fétido que contamina o ar. Todos os personagens em alcance curto ficam enjoados por 1d4+1 rodadas (Fortitude DT 15 reduz à 1 rodada). A flor azul murcha se a dama de Sangue sofrer dano de eletricidade ou Energia. Isso faz…"
      }
    ]
  },
  "Zumbi de Sangue Bestial": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 20 · 4d6 mental · NEX 45%+ é imune",
    "sentidos": {
      "percepcao": "2d20+10",
      "iniciativa": "2d20+15"
    },
    "defesa": 23,
    "testes": {
      "fortitude": "3d20+10",
      "reflexos": "2d20+5",
      "vontade": "2d20+5"
    },
    "pv": {
      "max": 200,
      "machucado": 100,
      "display": "200"
    },
    "resistencias": "Balístico, impacto e perfuração 5, Sangue 10",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 2,
      "for": 3,
      "int": 0,
      "pre": 2,
      "vig": 3
    },
    "pericias": "FURTIVIDADE 2d20+13",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA DE SANGUE Corpo a corpo TESTE 3d20+15 | DANO 2d10+5 perfuração GARRAS DE SANGUE Corpo a corpo x2 TESTE 3d20+15 | DANO 2d6+5 corte VD 100 203 Uma versão maior, mais forte e brutal de um zumbi de Sangue, os bestiais costumam ser resultado de um…"
      }
    ]
  },
  "Mulher Afogada": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 25 · 4d8 mental · NEX 50%+ é imune",
    "sentidos": {
      "percepcao": "2d20+5",
      "iniciativa": "4d20+10"
    },
    "defesa": 28,
    "testes": {
      "fortitude": "3d20+10",
      "reflexos": "4d20+10",
      "vontade": "2d20+5"
    },
    "pv": {
      "max": 240,
      "machucado": 120,
      "display": "240"
    },
    "resistencias": "Balístico, Energia, impacto e perfuração 10, Sangue 20",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 4,
      "for": 3,
      "int": 2,
      "pre": 2,
      "vig": 3
    },
    "pericias": null,
    "deslocamento": "9m 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo TESTE 3d20+15 | DANO 4d8+8 perfuração GARRAS Corpo a corpo x2 TESTE 3d20+15 | DANO 4d6+6 corte"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "JATO DE SANGUE Distância  CURTO TESTE 4d20+10 | DANO 4d8+8 Sangue"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "SUGAR SANGUE",
        "detalhes": "A mulher afogada devora o corpo de um per- sonagem adjacente que tenha morrido nesta cena, recuperando 40 PV no processo. Ações da Forma de Sangue"
      },
      {
        "tipo": "PADRÃO",
        "titulo": " AFOGAR EM SANGUE",
        "detalhes": "A mulher afogada invade os orifícios do nariz e da boca de um personagem em alcance curto, afogando-o com Sangue. 1d20 personagem fica asfixiado. No início de cada um de seus turnos, pode fazer um teste de Fortitude (DT 24). Se passar, encerra a condição e…"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": " ARRANCAR SANGUE",
        "detalhes": "Toda vez que a mulher afogada é arrancada de um corpo que ela esteja asfixiando com afogar em Sangue, ela carrega consigo parte do san- gue da vítima, causando 6d6 pontos de dano de Sangue e deixando-a fraca."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": " INVADIR ÓRGÃOS",
        "detalhes": "A mulher afogada invade órgãos vitais de um personagem que ela esteja asfixiando com afogar em Sangue. 1d20 personagem sofre 6d6 pontos de dano de Sangue e fica enjoado."
      }
    ]
  },
  "Enpap-X": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 25 · 6d6 mental · NEX 60%+ é imune",
    "sentidos": {
      "percepcao": "2d20+10",
      "iniciativa": "2d20+10"
    },
    "defesa": 36,
    "testes": {
      "fortitude": "3d20+15",
      "reflexos": "2d20+15",
      "vontade": "2d20+10"
    },
    "pv": {
      "max": 360,
      "machucado": 180,
      "display": "360"
    },
    "resistencias": "Balístico, impacto e perfuração 10, Sangue 20",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 2,
      "for": 4,
      "int": 1,
      "pre": 2,
      "vig": 3
    },
    "pericias": null,
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "SOCÃO Corpo a corpo x4 TESTE 4d20+20 | DANO 2d10+10 impacto"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "CORRENTES Distância x3  CURTO TESTE 2d20+15 | DANO 2d8+10 impacto VD 180"
      },
      {
        "tipo": "LIVRE",
        "titulo": "ACORRENTAR",
        "detalhes": "Se o enpap-X acertar um ataque de correntes em um personagem Médio ou menor, pode tentar agarrar o alvo à distância (teste 2d20+17). No começo do seu turno, o enpap-X estrangula cada personagem agarrado desta forma, causando 4d6 pontos de dano de impacto.…"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "FORMA DESENCADEADA",
        "detalhes": "Quando faz um acerto crítico com um socão ou com uma corrente, o enpap-X pode derrubar o alvo ou empurrá-lo 3m na direção oposta."
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "CRESCER",
        "detalhes": "Movido pelo Sangue incontrolável, o enpap-X desenvolve força conforme desfere seus golpes. Sempre que acertar um personagem com seu socão, o enpap-X recebe um bônus cumulativo de +1d6 em suas próximas rolagens de dano até o fim do turno. Ou seja, se…"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "MARCAS DO TERROR",
        "detalhes": "1d20 enpap-X faz com que as marcas em seu corpo brilhem com uma luz dourada, revelando as atrocidades eternizadas em sua pele. Todos os personagem em alcance curto do enpap-X sofrem 4d6 pontos de dano mental (Vontade DT 25 reduz à metade). Um personagem…"
      }
    ]
  },
  "Titã de Sangue": {
    "tipoTamanho": "CRIATURA · ENORME",
    "presenca": "DT 30 · 7d6 mental · NEX 70%+ é imune",
    "sentidos": {
      "percepcao": "1d20+15",
      "iniciativa": "2d20+10"
    },
    "defesa": 35,
    "testes": {
      "fortitude": "4d20+15",
      "reflexos": "2d20+10",
      "vontade": "1d20+10"
    },
    "pv": {
      "max": 550,
      "machucado": 275,
      "display": "550"
    },
    "resistencias": "Balístico, impacto, perfuração e Sangue 20",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 2,
      "for": 5,
      "int": 1,
      "pre": 1,
      "vig": 4
    },
    "pericias": null,
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo TESTE 5d20+25 | DANO 4d12+10 perfuração GARRAS Corpo a corpo x2 TESTE 5d20+25 | DANO 4d8+10 corte"
      },
      {
        "tipo": "LIVRE",
        "titulo": "ESTRAÇALHAR",
        "detalhes": "Se o titã acertar um ser com sua mordida, ele estraçalha o alvo, que sofre 4d12+10 pontos de dano de perfuração e fica sangrando até final da cena (Reflexos DT 30 reduz o dano à metade e evita a condição)."
      }
    ]
  },
  "Minotauro": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 35 · 8d6 mental · NEX 80%+ é imune",
    "sentidos": {
      "percepcao": "3d20+20",
      "iniciativa": "4d20+15"
    },
    "defesa": 44,
    "testes": {
      "fortitude": "5d20+20",
      "reflexos": "4d20+15",
      "vontade": "3d20+10"
    },
    "pv": {
      "max": 750,
      "machucado": 375,
      "display": "750"
    },
    "resistencias": "Balístico, impacto, perfuração e Sangue 20",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 4,
      "for": 5,
      "int": 1,
      "pre": 3,
      "vig": 5
    },
    "pericias": "ATLETISMO 5d20+20",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "CHIFRES Corpo a corpo TESTE 5d20+30 | DANO 6d12+20 perfuração MACHADO Corpo a corpo x2 TESTE 5d20+32 | DANO 4d12+20 corte"
      },
      {
        "tipo": "LIVRE",
        "titulo": "CRAVAR CHIFRES",
        "detalhes": "Se fizer uma investida com seus chifres e acertar o ataque, o minotauro crava seus chifres no alvo, que fica agarrado. Enquanto mantém um ser agarrado dessa forma o minotauro não pode atacar com seus chifres. Porém, no final de cada turno da vítima no qual…"
      }
    ]
  },
  "Carente": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 35 · 7d8 mental · NEX 90%+ é imune",
    "sentidos": {
      "percepcao": "3d20+10",
      "iniciativa": "4d20+15"
    },
    "defesa": 40,
    "testes": {
      "fortitude": "4d20+25",
      "reflexos": "4d20+25",
      "vontade": "3d20+15"
    },
    "pv": {
      "max": 700,
      "machucado": 350,
      "display": "700"
    },
    "resistencias": "Balístico, impacto, perfuração e Sangue 20",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 4,
      "for": 4,
      "int": 2,
      "pre": 3,
      "vig": 4
    },
    "pericias": "ATLETISMO",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "GARRAS DE SANGUE Corpo a corpo x2 TESTE 4d20+35 | DANO 2d8+20 Sangue FERRÃO DE SANGUE Corpo a corpo TESTE 4d20+35 | DANO 2d12+20 Sangue TENTÁCULO Corpo a corpo TESTE 4d20+35 | DANO 2d8+20 Sangue"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "FORMA INFANTIL",
        "detalhes": "1d20 carente se contorce de volta para o corpo da pequena criança para passar em espaços pequenos, se retraindo e expandindo quando achar necessário. Além disso, o carente não consegue abrir a primeira porta para entrar em um lugar. Uma vez que essa porta…"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "RASTEIRA DE TENTÁCULO",
        "detalhes": "Uma vez por rodada, quando fica adjacente a dois ou mais seres, o carente faz um ataque de tentáculo contra um deles. Se o carente acertar o ataque, a vítima fica caída e é empurrada 6m para longe dele."
      },
      {
        "tipo": "LIVRE",
        "titulo": "SUGADA MORTAL",
        "detalhes": "Usando seu ferrão, o carente consegue sugar fluidos e apodrecer os órgãos internos. Um ser atingido pelo ferrão de sangue fica debilitado e enjoado até o fim da cena (Fortitude DT 35 evita)."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "VOCÊ É MINHA MAMÃE?",
        "detalhes": "1d20 carente usa a parte que simula o corpo de uma criança para abraçar um ser adjacente, que fica paralisado até ser solto (Reflexos DT 25 evita). 1d20 carente pode manter o abraço indefinidamente, mas será forçado a soltar o alvo se sofrer dano de…"
      }
    ]
  },
  "Kerberos": {
    "tipoTamanho": "CRIATURA · ENORME",
    "presenca": "DT 35 · 10d6 mental · NEX 99%+ é imune",
    "sentidos": {
      "percepcao": "3d20+20",
      "iniciativa": "4d20+15"
    },
    "defesa": 46,
    "testes": {
      "fortitude": "5d20+25",
      "reflexos": "4d20+20",
      "vontade": "3d20+15"
    },
    "pv": {
      "max": 1150,
      "machucado": 575,
      "display": "1150"
    },
    "resistencias": "Balístico, impacto, perfuração e Sangue 20",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 4,
      "for": 5,
      "int": 0,
      "pre": 3,
      "vig": 5
    },
    "pericias": "ATLETISMO 5d20+25",
    "deslocamento": "18m | 12□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "CHIFRES Corpo a corpo TESTE 5d20+30 | DANO 6d12+20 perfuração MACHADO Corpo a corpo x2 TESTE 5d20+32 | DANO 4d12+20 corte"
      },
      {
        "tipo": "LIVRE",
        "titulo": "CRAVAR CHIFRES",
        "detalhes": "Se fizer uma investida com seus chifres e acertar o ataque, o minotauro crava seus chifres no alvo, que fica agarrado. Enquanto mantém um ser agarrado dessa forma o minotauro não pode atacar com seus chifres. Porém, no fina"
      }
    ]
  },
  "Aniquilação": {
    "tipoTamanho": "CRIATURA · COLOSSAL",
    "presenca": "DT 45 · 9d8 mental",
    "sentidos": {
      "percepcao": "4d20+20",
      "iniciativa": "4d20+20"
    },
    "defesa": 58,
    "testes": {
      "fortitude": "5d20+30",
      "reflexos": "4d20+25",
      "vontade": "4d20+20"
    },
    "pv": {
      "max": 1200,
      "machucado": 600,
      "display": "1200"
    },
    "resistencias": "Dano 50",
    "imunidades": null,
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 4,
      "for": 5,
      "int": 3,
      "pre": 4,
      "vig": 5
    },
    "pericias": "ATLETISMO",
    "deslocamento": "15m | 10□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "GARRAS Corpo a corpo x2 TESTE 5d20+40 | DANO 4d10+30 Sangue TENTÁCULOS ESPINHENTOS Corpo a corpo x2 TESTE 5d20+40 | DANO 2d12+30 Sangue"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "DISPARO DE ESPINHOS Distância x3  MÉDIO TESTE 4d20+40 | DANO 2d10+20 Sangue"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "AGARRÃO",
        "detalhes": "Se a Aniquilação acertar um ataque de tentáculos espinhentos, ela pode tentar agarrar o alvo (teste 5d20+50). Ela pode manter até quatro personagens agarrados por vez."
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "INSTINTO ANIQUILADOR",
        "detalhes": "Sempre que um personagem em alcance curto da Aniquilação se movimenta mais do que 3m, a Aniquilação realiza um ataque de tentáculos espinhentos contra o personagem."
      },
      {
        "tipo": "LIVRE",
        "titulo": "APERTAR E DESTRUIR",
        "detalhes": "No início do seu turno, a Aniquilação aperta os personagens agarrados com seus tentáculos, causando 40 pontos de dano de Sangue."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "BATER AS ASAS",
        "detalhes": "A Aniquilação bate suas asas, criando um som ensurdecedor. Cada personagem em alcance longo sofre 8d6 pontos de dano Mental, é empurrado 6m para longe da Aniquilação e fica atordoado por uma rodada (Fortitude DT 40 reduz o dano à metade e evita os efeitos)."
      }
    ]
  },
  "O Diabo": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 45 · 10d8 mental",
    "sentidos": {
      "percepcao": "6d20+25",
      "iniciativa": "6d20+35"
    },
    "defesa": 66,
    "testes": {
      "fortitude": "6d20+35",
      "reflexos": "6d20+35",
      "vontade": "6d20+35"
    },
    "pv": {
      "max": 1666,
      "machucado": 833,
      "display": "1666"
    },
    "resistencias": "Balístico, impacto e perfuração 20",
    "imunidades": "Atordoado, condições de paralisia,",
    "vulnerabilidades": "Morte",
    "atributos": {
      "agi": 6,
      "for": 6,
      "int": 6,
      "pre": 6,
      "vig": 6
    },
    "pericias": null,
    "deslocamento": "18m | 12□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "ARMA SANGRENTA Corpo a corpo x2 TESTE 6d20+45, crítico x3 | DANO 2d10+50 Sangue CHIFRE DO DIABO Corpo a corpo TESTE 6d20+45, crítico x3 | DANO 2d8+50 Sangue"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "ARMA SANGRENTA Distância x2  MÉDIO TESTE 6d20+45, crítico x3 | DANO 2d10+50 Sangue"
      },
      {
        "tipo": "LIVRE",
        "titulo": "EXPLODIR EM SANGUE",
        "detalhes": "1d20 Diabo é capaz de controlar o sangue de qualquer ser com o qual ele tenha contato direto. Se ele causar dano em um personagem usando sua arma sangrenta, ou se tocar diretamente em uma ferida de um personagem, ele causa 10d6 pontos de dano de Sangue.…"
      },
      {
        "tipo": "LIVRE",
        "titulo": "SANGRAR",
        "detalhes": "Se o Diabo acertar um ataque com seu chifre, pode escolher soltar o apêndice e deixá-lo preso no personagem. Um personagem com um chifre preso em si sofre vulnerabilidade a Sangue até removê-lo. Fazer isso requer uma ação padrão e causa 8d8 pontos de dano…"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "TRANSPORTAR PELO SANGUE",
        "detalhes": "1d20 Diabo pode se movimentar através do Sangue, inclusive daquele que esteja saindo de dentro de um personagem. Com uma ação de movimento, o Diabo pode se deslocar para qualquer espaço que tenha uma grande quantidade de sangue exposta ou adjacente a um…"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "SENHOR DO SANGUE",
        "detalhes": "Uma vez por cena, o Diabo pode invocar e controlar uma ou mais criaturas de Sangue cujo VD total somado seja até 400. As criaturas aparecem em alcance médio do Diabo e agem a partir da próxima rodada, no turno do Diabo, seguindo a vontade dele."
      }
    ]
  },
  "Esqueleto de Lodo": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 14 · 2d4 mental · NEX 25%+ é imune",
    "sentidos": {
      "percepcao": "1d20",
      "iniciativa": "2d20"
    },
    "defesa": 14,
    "testes": {
      "fortitude": "1d20",
      "reflexos": "2d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 40,
      "machucado": 20,
      "display": "40"
    },
    "resistencias": "Corte, impacto e perfuração 5, Morte 10",
    "imunidades": null,
    "vulnerabilidades": "Energia",
    "atributos": {
      "agi": 2,
      "for": 2,
      "int": 0,
      "pre": 1,
      "vig": 1
    },
    "pericias": null,
    "deslocamento": "6m | 4□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "GARRAS Corpo a corpo x2 TESTE 2d20+5 | DANO 2d6+2 corte"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "ESPIRAL DE LODO",
        "detalhes": "1d20 esqueleto se transforma em uma poça de Lodo e se lança para frente como uma espiral perfurante que percorre até 9m em linha reta. Qualquer ser no caminho sofre 2d10 de dano de Morte (Reflexos DT 14 reduz à metade). 1d20 esqueleto então se reforma no…"
      }
    ]
  },
  "Succ": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 15 · 3d6 mental · NEX 30%+ é imune",
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "4d20+5"
    },
    "defesa": 20,
    "testes": {
      "fortitude": "1d20",
      "reflexos": "4d20+10",
      "vontade": "1d20+5"
    },
    "pv": {
      "max": 65,
      "machucado": 32,
      "display": "65"
    },
    "resistencias": "Corte, impacto e perfuração 5, Morte 10",
    "imunidades": null,
    "vulnerabilidades": "Energia",
    "atributos": {
      "agi": 4,
      "for": 2,
      "int": 0,
      "pre": 1,
      "vig": 1
    },
    "pericias": null,
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo TESTE 4d20+10 | DANO 2d8+2 perfuração"
      },
      {
        "tipo": "LIVRE",
        "titulo": "SUCÇÃO",
        "detalhes": "Se acertar um personagem com sua mordida, o succ prende seus dentes no rosto da vítima e então tira o ar de seus pulmões. 1d20 personagem deve fazer um teste de Fortitude (DT 17). Se passar, consegue se soltar. Se falhar, fica inconsciente e, no início do…"
      }
    ]
  },
  "Aracnasita": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 20 · 4d6 mental · NEX 40%+ é imune",
    "sentidos": {
      "percepcao": "1d20+10",
      "iniciativa": "3d20+10"
    },
    "defesa": 23,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "3d20+10",
      "vontade": "1d20+5"
    },
    "pv": {
      "max": 140,
      "machucado": 70,
      "display": "140"
    },
    "resistencias": null,
    "imunidades": "Dano (exceto fogo)",
    "vulnerabilidades": "Energia",
    "atributos": {
      "agi": 3,
      "for": 2,
      "int": 1,
      "pre": 1,
      "vig": 2
    },
    "pericias": "FURTIVIDADE 3d20+8",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo TESTE 2d20+15 | DANO 2d10+10 perfuração VD 80"
      },
      {
        "tipo": "LIVRE",
        "titulo": "ESTACAR",
        "detalhes": "Quando causa dano com sua mordida, a aracnasita pode usar seu Lodo da Morte para prender o alvo no lugar. A vítima sofre +1d10 pontos de dano de Morte e fica agarrada. Ela pode se soltar gastando uma ação padrão e um teste de Atletismo (DT 20). Personagens…"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "DESOVAR ARANHAS",
        "detalhes": "Uma vez por cena, quando ficar machucada, a aracnasita desova diversas aranhas menores, que se espalham em sua volta gerando efeitos diversos. No início de cada turno da aracnasita após isso, ela executa um dos seguintes efeitos, nesta ordem.  No primeiro…"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "DISPARAR TEIA",
        "detalhes": "A aracnasita dispara uma teia em alcance curto. A teia ocupa uma área quadrada com 3m de lado. Per- sonagens na área ou que entrem nela, ficam agarra- dos (Reflexos DT 20 evita). A teia é tomada pelo Lodo da Morte, fazendo com que qualquer personagem que…"
      }
    ]
  },
  "Enraizado": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 20 · 4d6 mental · NEX 50%+ é imune",
    "sentidos": {
      "percepcao": "1d20+10",
      "iniciativa": "3d20+10"
    },
    "defesa": 28,
    "testes": {
      "fortitude": "3d20+10",
      "reflexos": "3d20+10",
      "vontade": "1d20+5"
    },
    "pv": {
      "max": 140,
      "machucado": 70,
      "display": "140"
    },
    "resistencias": "Corte, impacto e perfuração 10, Morte 20",
    "imunidades": null,
    "vulnerabilidades": "Energia",
    "atributos": {
      "agi": 3,
      "for": 3,
      "int": 1,
      "pre": 1,
      "vig": 3
    },
    "pericias": "ATLETISMO 3d20+10",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PUNHO ESPINHENTO Corpo a corpo x2 TESTE 3d20+15 | DANO 2d8+8 impacto mais 2d12 Morte VD 120 Enraizado 215 ESCUTADO Originado de alguém que escutou a “Melodia Espiral” - uma música paranormal proibida, capaz de enlouquecer alguém que a ouve inteira - o…"
      }
    ]
  },
  "Escutado": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 25 · 4d8 mental · NEX 55%+ é imune",
    "sentidos": {
      "percepcao": "2d20+10",
      "iniciativa": "4d20+10"
    },
    "defesa": 29,
    "testes": {
      "fortitude": "3d20+10",
      "reflexos": "4d20+10",
      "vontade": "2d20+5"
    },
    "pv": {
      "max": 290,
      "machucado": 145,
      "display": "290"
    },
    "resistencias": null,
    "imunidades": "Dano",
    "vulnerabilidades": null,
    "atributos": {
      "agi": 4,
      "for": 3,
      "int": 1,
      "pre": 2,
      "vig": 3
    },
    "pericias": null,
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo x2 TESTE 3d20+20 | DANO 3d6+10 perfuração"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "CABEÇA ARREMESSADA Distância x2  CURTO TESTE 4d20+15 | DANO 1d10+10 impacto"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "VOMITAR LODO",
        "detalhes": "Uma vez por cena, na primeira rodada após ser manifestada, cada cópia do escutado despeja um jorro de Lodo em um ser em alcance curto. 1d20 alvo sofre 4d10+10 pontos de dano de Morte e fica lento até o fim da cena (Reflexos DT 25 reduz o dano à metade e…"
      }
    ]
  },
  "Carniçal Preto da Morte": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 30 · 6d6 mental · NEX 65%+ é imune",
    "sentidos": {
      "percepcao": "3d20+15",
      "iniciativa": "4d20+15"
    },
    "defesa": 38,
    "testes": {
      "fortitude": "3d20+15",
      "reflexos": "4d20+15",
      "vontade": "3d20+15"
    },
    "pv": {
      "max": 400,
      "machucado": 200,
      "display": "400"
    },
    "resistencias": "Corte, impacto e perfuração 10, Morte 20",
    "imunidades": "Dano balístico",
    "vulnerabilidades": "Energia",
    "atributos": {
      "agi": 4,
      "for": 4,
      "int": 3,
      "pre": 3,
      "vig": 3
    },
    "pericias": "ATLETISMO 4d20+15",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "GARRA DA MORTE Corpo a corpo x2 TESTE 4d20+25 | DANO 4d10+20 Morte"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "PANCADA PODEROSA",
        "detalhes": "Quando desfere um acerto crítico com sua garra da Morte, o carniçal pode empurrar seu alvo 6m em qualquer direção. Se colidir com um objeto resistente, como uma parede ou um carro, a vítima sofre 4d6 pontos de dano de impacto. Se o objeto for outro ser,…"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "COMANDO",
        "detalhes": "1d20 carniçal dá um comando para um ser em alcance curto, que deve obedecer da forma mais eficiente possível (Vontade DT 29 evita). Em termos de regras, isso gera um dos efeitos básicos do ritual Perturbação (página 137)."
      },
      {
        "tipo": "PADRÃO",
        "titulo": "HIPNOSE",
        "detalhes": "1d20 carniçal domina a mente de um ser em alcance curto (Vontade DT 29 evita). A vítima fica sob controle telepático total do carniçal, e fará tudo que ele mandar, exceto tirar sua própria vida — em termos de jogo, fica sob controle do mestre. No final de…"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "REANIMAR CORPOS",
        "detalhes": "Uma vez por cena, o carniçal usa a Morte para fazer com que até 2d4+2 corpos em alcance médio sejam reanimados. Os reanimados agem de maneira violenta e bestial, atacando o ser mais próximo até serem destruídos. Use a ficha do esqueleto de Lodo para esses…"
      }
    ]
  },
  "Múmia Xipófaga": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 30 · 6d8 mental · NEX 75%+ é imune",
    "sentidos": {
      "percepcao": "3d20+10",
      "iniciativa": "5d20+15"
    },
    "defesa": 35,
    "testes": {
      "fortitude": "4d20+15",
      "reflexos": "5d20+15",
      "vontade": "3d20+10"
    },
    "pv": {
      "max": 400,
      "machucado": 200,
      "display": "400"
    },
    "resistencias": "Corte, impacto e perfuração 10, Morte 20",
    "imunidades": null,
    "vulnerabilidades": "Energia, fogo",
    "atributos": {
      "agi": 5,
      "for": 4,
      "int": 2,
      "pre": 3,
      "vig": 4
    },
    "pericias": null,
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "GARRA ENFAIXADA Corpo a corpo x2 TESTE 4d20+30 | DANO 4d8+30 corte"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "VOMITAR LODO Distância x2  CURTO TESTE 5d20+25 | DANO 3d6+30 Morte mais 3d8 mental"
      },
      {
        "tipo": "LIVRE",
        "titulo": "AGARRADA MUMIFICADORA",
        "detalhes": "Se a múmia acertar um ataque de garra enfaixada ela pode agarrar o alvo (teste 4d20+30). Enquanto estiver agarrada assim, a vítima sofre 4d8+30 pontos de dano de Morte no início de cada um dos seus turnos e a múmia recupera essa mesma quantidade de PV.…"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AMALGAMAR",
        "detalhes": "Enquanto está com 0 PV, a múmia pode amal- gamar um ser morto ou uma criatura de Morte adjacente. Se o fizer, ela se entrelaça com o alvo, tornando-se uma versão mais podero- sa de si mesma; ela recupera 200 PV, passa a atacar três vezes com suas garras…"
      }
    ]
  },
  "Marionete": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 35 · 8d6 mental · NEX 85%+ é imune",
    "sentidos": {
      "percepcao": "5d20+15",
      "iniciativa": "3d20+15"
    },
    "defesa": 40,
    "testes": {
      "fortitude": "2d20+10",
      "reflexos": "3d20+15",
      "vontade": "5d20+20"
    },
    "pv": {
      "max": 700,
      "machucado": 350,
      "display": "700"
    },
    "resistencias": "Corte, impacto, perfuração e Morte 20",
    "imunidades": null,
    "vulnerabilidades": "Energia",
    "atributos": {
      "agi": 3,
      "for": 5,
      "int": 1,
      "pre": 5,
      "vig": 2
    },
    "pericias": null,
    "deslocamento": "6m | 4□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "FOICE ÓSSEA Corpo a corpo x2 TESTE 5d20+30 | DANO 10d8+10 Morte"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "REFLEXOS GUIADOS POR CORDA",
        "detalhes": "Uma vez por rodada, quando um ser se aproxima da marionete o suficiente para ficar adjacente, ela pode fazer um ataque de foice óssea contra esse ser."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "IRONIA DO DESTINO",
        "detalhes": "A marionete executa dois ataques com sua foice óssea em um ser adjacente. Se acertar o segundo ataque, ela agarra a vítima com a arma e pode se deslocar 6m carregando-a consigo. Enquanto estiver agarrando um ser, a mario- nete pode transferir parte de sua…"
      }
    ]
  },
  "Nidere": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 35 · 8d6 mental · NEX 95%+ é imune",
    "sentidos": {
      "percepcao": "6d20+25",
      "iniciativa": "5d20+25"
    },
    "defesa": 50,
    "testes": {
      "fortitude": "5d20+25",
      "reflexos": "5d20+25",
      "vontade": "4d20+15"
    },
    "pv": {
      "max": 800,
      "machucado": 400,
      "display": "800"
    },
    "resistencias": "Corte, impacto, perfuração e Morte 20",
    "imunidades": null,
    "vulnerabilidades": "Energia",
    "atributos": {
      "agi": 5,
      "for": 5,
      "int": 3,
      "pre": 4,
      "vig": 5
    },
    "pericias": "FURTIVIDADE",
    "deslocamento": "24m | 18□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "GARRA INVERTIDA Corpo a corpo x2 TESTE 5d20+35 | DANO 4d10+40 Morte MORDIDA INVERTIDA Corpo a corpo TESTE 5d20+35 | DANO 4d12+40 Morte"
      },
      {
        "tipo": "LIVRE",
        "titulo": "REVERTER",
        "detalhes": "Um ser que sofra dano das garras invertidas é afetado por um surto temporal capaz de apo- drecer a carne. Ele fica enjoado até o final do seu próximo turno."
      },
      {
        "tipo": "LIVRE",
        "titulo": "RASTREAR E ABATER",
        "detalhes": "1d20 nidere causa +6d6 pontos de dano contra seres desprevenidos."
      }
    ]
  },
  "Sempiternal": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 40 · 8d8 mental",
    "sentidos": {
      "percepcao": "5d20+20",
      "iniciativa": "5d20+25"
    },
    "defesa": 53,
    "testes": {
      "fortitude": "4d20+20",
      "reflexos": "5d20+30",
      "vontade": "5d20+25"
    },
    "pv": {
      "max": 990,
      "machucado": 445,
      "display": "990"
    },
    "resistencias": "Corte, impacto e perfuração 20",
    "imunidades": "Condições de paralisia, e dano e",
    "vulnerabilidades": "Energia",
    "atributos": {
      "agi": 5,
      "for": 5,
      "int": 4,
      "pre": 5,
      "vig": 4
    },
    "pericias": null,
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo TESTE 4d20+10 | DANO 2d8+2 perfuração"
      },
      {
        "tipo": "LIVRE",
        "titulo": "SUCÇÃO",
        "detalhes": "Se acertar um personagem com sua mordida, o succ prende seus dentes no rosto da vítima e então tira o ar de seus pulmões. 1d20 personagem deve fazer um teste de Fortitude (DT 17). Se passar, consegue se soltar. Se falhar, fica inconsciente e, no início do…"
      }
    ]
  },
  "Ceifador Espiral": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 45 · 9d8 mental",
    "sentidos": {
      "percepcao": "5d20+20",
      "iniciativa": "5d20+20"
    },
    "defesa": 58,
    "testes": {
      "fortitude": "5d20+25",
      "reflexos": "5d20+25",
      "vontade": "5d20+25"
    },
    "pv": {
      "max": 999,
      "machucado": 499,
      "display": "999"
    },
    "resistencias": "Dano 50",
    "imunidades": "Condições de paralisia,",
    "vulnerabilidades": "Energia",
    "atributos": {
      "agi": 5,
      "for": 5,
      "int": 5,
      "pre": 5,
      "vig": 5
    },
    "pericias": "ATLETISMO 3d20+10",
    "deslocamento": "15m | 10□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "FOICE DA MORTE Corpo a corpo x2 TESTE 5d20+40 | DANO 5d10+20 Morte"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "TRANSPORTE PELO PÓ",
        "detalhes": "Enquanto estiver dentro da área criada por sua habilidade Cinzas das Terras Desoladas, o Ceifador poderá usar uma ação de movimento para se transportar para outro espaço dentro dessa área. Quando terminar esse movimento, ele pode fazer um ataque com sua…"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "CONTEMPLAR A ESPIRAL",
        "detalhes": "1d20 Ceifador Espiral usa sua foice para manifestar a verdadeira espiral da Morte. Todos os seres em alcance médio que consigam vê-lo sofrem 10d10+30 pontos de dano mental (Vontade DT 43 reduz à metade). Um ser que tenha sofrido dano desta habilidade fica…"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "CINZAS DAS TERRAS DESOLADAS",
        "detalhes": "1d20 Ceifador Espiral usa seus muitos braços para realizar um rito de invocação. Uma área de alcance longo em volta de si é tomada pelas cinzas das terras desoladas, um local acelerado pelo tempo onde tudo é transformado em pó. Cada ser dentro da área…"
      }
    ]
  },
  "O Deus da Morte": {
    "tipoTamanho": "AMEAÇA",
    "presenca": "DT 45 · 10d8 mental",
    "sentidos": {
      "percepcao": "5d20+30",
      "iniciativa": "6d20+30"
    },
    "defesa": 60,
    "testes": {
      "fortitude": "7d20+35",
      "reflexos": "6d20+35",
      "vontade": "5d20+35"
    },
    "pv": {
      "max": 2000,
      "machucado": 1000,
      "display": "2000"
    },
    "resistencias": "Corte, impacto e perfuração 20",
    "imunidades": "Atordoado, condições de",
    "vulnerabilidades": "Energia",
    "atributos": {
      "agi": 6,
      "for": 6,
      "int": 5,
      "pre": 5,
      "vig": 7
    },
    "pericias": null,
    "deslocamento": "15m | 10□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "SOCO ESPIRAL Corpo a corpo x2 TESTE 6d20+45 | DANO 5d10+50 Morte"
      },
      {
        "tipo": "LIVRE",
        "titulo": "AGARRÃO",
        "detalhes": "Se o Deus da Morte acertar um ataque de soco espiral em um ser Médio ou menor, pode tentar agarrar o alvo (teste 6d20+47)."
      },
      {
        "tipo": "LIVRE",
        "titulo": "CONTROLAR RELÓGIO INTERNO",
        "detalhes": "No início de cada um de seus turnos, o Deus da Morte encerra até duas condições que o estejam afetando."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "CONTROLAR MORTOS",
        "detalhes": "1d20 Deus da Morte controla qualquer criatura de Morte em alcance longo, fazendo-as percorrer seu deslocamento e realizar um ataque."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "ESPIRAL DESCENDENTE",
        "detalhes": "1d20 Deus da Morte acelera o tempo de um ser que esteja agarrando, mas faz com que ele sinta cada segundo passando, paralisado e sem poder agir. 1d20 ser envelhece 3d20 anos. Para cada ano envelhecido, sofre 1 ponto de dano mental."
      },
      {
        "tipo": "PADRÃO",
        "titulo": "ESPIRAL DESTRUTIVA",
        "detalhes": "1d20 Deus da Morte cria uma enorme espiral de Morte com 12m de raio em alcance longo. Todos os personagens dentro da área sofrem 10d10+50 pontos de dano de Morte (Fortitude DT 45 reduz à metade). VD400 1d20 DEUS DA MORTE MORTE 231 ENIGMA DE MEDO 1d20 Deus…"
      }
    ]
  },
  "Existido": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 14 · 1d6 mental · NEX 25%+ é imune",
    "sentidos": {
      "percepcao": "2d20+5",
      "iniciativa": "1d20+5"
    },
    "defesa": 13,
    "testes": {
      "fortitude": "2d20",
      "reflexos": "1d20",
      "vontade": "2d20+10"
    },
    "pv": {
      "max": 36,
      "machucado": 18,
      "display": "36"
    },
    "resistencias": "Balístico, corte e impacto 5, Conhecimento 10",
    "imunidades": null,
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 1,
      "for": 1,
      "int": 4,
      "pre": 2,
      "vig": 2
    },
    "pericias": "CIÊNCIAS",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADA Corpo a corpo TESTE 1d20+5 | DANO 1d4+1 impacto"
      },
      {
        "tipo": "LIVRE",
        "titulo": "BRILHO ENLOUQUECEDOR",
        "detalhes": "Uma vez por rodada, o existido faz suas marcas douradas brilharem. Todos os seres em alcance médio capazes de vê-lo sofrem 1d6 pontos de dano mental (Vontade DT 14 reduz à metade)."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "FORTALECIMENTO PARANORMAL",
        "detalhes": "Até o fim da cena, o existido recebe +1d20 em todos os testes baseados em Agilidade, Força e Vigor e suas pancadas causam +2d4 pontos de dano de Conheci- mento. 1d20 existido só pode usar esta habilidade se tiver causado dano mental a algum personagem com…"
      }
    ]
  },
  "Vulto": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 15 · 3d6 mental · NEX 30%+ é imune",
    "sentidos": {
      "percepcao": "2d20+5",
      "iniciativa": "4d20+5"
    },
    "defesa": 19,
    "testes": {
      "fortitude": "1d20",
      "reflexos": "4d20+5",
      "vontade": "2d20+5"
    },
    "pv": {
      "max": 60,
      "machucado": 30,
      "display": "60"
    },
    "resistencias": "Balístico, corte e perfuração 5, Conhecimento 10",
    "imunidades": null,
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 4,
      "for": 2,
      "int": 2,
      "pre": 2,
      "vig": 1
    },
    "pericias": "FURTIVIDADE 4d20+10",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "TOQUE MACABRO Corpo a corpo x2 TESTE 4d20+10 | DANO 2d6 Conhecimento"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "PLANTAR PARANOIA",
        "detalhes": "1d20 vulto procura implantar medo e paranoia na mente de suas vítimas ao chacoalhar a Membrana e fazer aparecer coisas que não estão lá de verdade. Cada personagem em alcance médio fica abalado (Vontade DT 15 evita). Se o personagem já estiver abalado,…"
      }
    ]
  },
  "Parasita de Culpa": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 20 · 2d6 mental · NEX 35%+ é imune",
    "sentidos": {
      "percepcao": "4d20",
      "iniciativa": "2d20"
    },
    "defesa": 15,
    "testes": {
      "fortitude": "1d20+10",
      "reflexos": "2d20+10",
      "vontade": "4d20+10"
    },
    "pv": {
      "max": 90,
      "machucado": 45,
      "display": "90"
    },
    "resistencias": null,
    "imunidades": "Dano (exceto causado pelo",
    "vulnerabilidades": null,
    "atributos": {
      "agi": 2,
      "for": 0,
      "int": 4,
      "pre": 4,
      "vig": 1
    },
    "pericias": null,
    "deslocamento": "6m | 4□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADA Corpo a corpo TESTE 1d20 | DANO 1d4 impacto"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "FIXAR",
        "detalhes": "1d20 parasita se aproxima de um personagem dormindo. 1d20 ser tem direito a um teste de Percepção (com penalidade de –OO, por estar dormindo), oposto ao teste de Furtividade do parasita (2d20+15). Se passar, desperta antes que o parasita se fixe nele,…"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "ATORMENTAR",
        "detalhes": "Se estiver fixado a um hospedeiro, o parasita atormenta a mente do ser e de todos que ele estiver mantendo inconscientes. No início de cada cena do sonho, todos os seres dentro do sonho sofrem 2d6 pontos de dano mental (Vontade DT 20 reduz à metade)."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "CÓPIAS DO HOSPEDEIRO",
        "detalhes": "Se estiver fixado a um hospedeiro, o parasita manifesta uma cópia feita de Conhecimento desse ser. A cópia possui as mesmas estatísticas do original, mas tem 20 PV e todo dano que causa é de Conhecimento. 1d20 parasita pode manifestar no máximo quatro…"
      }
    ]
  },
  "Lembrado": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 20 · 4d6 mental · NEX 45%+ é imune",
    "sentidos": {
      "percepcao": "2d20+10",
      "iniciativa": "2d20+10"
    },
    "defesa": 22,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "2d20",
      "vontade": "2d20+10"
    },
    "pv": {
      "max": 180,
      "machucado": 90,
      "display": "180"
    },
    "resistencias": "Balístico, corte e impacto 10, Conhecimento 20",
    "imunidades": null,
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 2,
      "for": 2,
      "int": 4,
      "pre": 2,
      "vig": 2
    },
    "pericias": "CIÊNCIAS 4d20+10",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADA Corpo a corpo x2 TESTE 2d20+5 | DANO 2d4+7 impacto"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "EXPANDIR AURA",
        "detalhes": "1d20 lembrado expande sua aura. Seres em alcance curto sofrem 6d6 pontos de dano mental (Vontade DT 20 reduz à metade). Lembrado LEMBRADO Existem aqueles dentro da Realidade que vivem com um grande nível de exposição paranormal em suas mentes. É inevitável…"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "RETALIAÇÃO",
        "detalhes": "Toda vez que for atacado ou alvo de uma habilidade, o ocioso se teletrans- porta para ficar adjacente ao atacante e faz um ataque corpo a corpo contra ele (teste 5d20+30, dano 4d10+20 de impacto não letal)."
      },
      {
        "tipo": "LIVRE",
        "titulo": "PERMANECER PRÓXIMO",
        "detalhes": "Uma vez por rodada, o ocioso pode se teletransportar para qualquer ponto dentro do campo de visão do alvo."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "ATERRORIZAR",
        "detalhes": "1d20 ocioso fica lá. Parado. Seu corpo dist"
      }
    ]
  },
  "Rastejador Sombrio": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 25 · 6d6 mental · NEX 60%+ é imune",
    "sentidos": {
      "percepcao": "3d20+15",
      "iniciativa": "4d20+15"
    },
    "defesa": 41,
    "testes": {
      "fortitude": "3d20+15",
      "reflexos": "4d20+15",
      "vontade": "3d20+10"
    },
    "pv": {
      "max": 330,
      "machucado": 165,
      "display": "330"
    },
    "resistencias": "Balístico, corte e impacto 10, Conhecimento 20",
    "imunidades": null,
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 4,
      "for": 3,
      "int": 3,
      "pre": 3,
      "vig": 3
    },
    "pericias": "FURTIVIDADE",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "TOQUE DA DOR Corpo a corpo x3 TESTE 4d20+20 | DANO 4d8+5 Conhecimento"
      },
      {
        "tipo": "LIVRE",
        "titulo": "DESESPERO",
        "detalhes": "1d20 toque do rastejador desperta uma sensação de dor e agonia em suas vítimas. Sempre que um ser sofre dano do toque da dor, sofre a mesma quantidade de dano mental (Vontade DT 25 reduz o dano mental à metade). VD 180"
      },
      {
        "tipo": "LIVRE",
        "titulo": "RASTEJAR",
        "detalhes": "1d20 rastejador usa as sombras para se aproximar de seus alvos. Até o início do seu próximo turno, se estiver sob cobertura ou camuflagem, o rastejador recebe +10 em Furtividade e não terá o deslocamento reduzido por se mover furtivamente."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "TENTÁCULOS DAS SOMBRAS",
        "detalhes": "1d20 rastejador coloca suas garras no chão e as fibras que compõem seu corpo são projetadas pelas sombras a até três seres em alcance médio, que ficam agarrados por elas (Reflexos DT 28 evita). Com uma ação de movimento, o rastejador pode arrastar até três…"
      }
    ]
  },
  "Espreitador": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 30 · 7d6 mental · NEX 70%+ é imune",
    "sentidos": {
      "percepcao": "3d20+15",
      "iniciativa": "4d20+15"
    },
    "defesa": 34,
    "testes": {
      "fortitude": "2d20+10",
      "reflexos": "4d20+15",
      "vontade": "3d20+15"
    },
    "pv": {
      "max": 500,
      "machucado": 250,
      "display": "500"
    },
    "resistencias": null,
    "imunidades": "Dano",
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 4,
      "for": 2,
      "int": 3,
      "pre": 3,
      "vig": 2
    },
    "pericias": "FURTIVIDADE 4d20+20",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADA Corpo a corpo x2 TESTE 2d20+10 | DANO 1d6+2 impacto"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "CORRER PELAS FRESTAS",
        "detalhes": "1d20 espreitador pode se teletransportar para qualquer espaço em alcance longo, desde que exista uma pequena fresta em seu caminho (uma fresta é um espaço Pequeno ou menor, completamente delimitado por outro objeto ou superfície, como a fresta de porta…"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "ESPREITAR",
        "detalhes": "Uma vez por cena, se estiver adjacente a um ser que esteja dormindo, o espreitador causa 10d6 pontos de dano mental neste ser (Vontade DT 30 reduz à metade). Se a vítima ficar enlouquecendo devido a este dano, o espreitador pode criar uma cópia observada dela."
      },
      {
        "tipo": "PADRÃO",
        "titulo": "CÓPIA OBSERVADA",
        "detalhes": "1d20 espreitador manifesta uma cópia de um ser que tenha deixado enlouquecendo com sua habilidade Espreitar. A cópia utiliza a mesma ficha do ser, mas causa dano de Conhecimento em vez de seu dano normal, não pode conjurar rituais ou usar habilidades…"
      }
    ]
  },
  "Ocioso": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 35 · 8d6 mental · NEX 80%+ é imune",
    "sentidos": {
      "percepcao": "5d20+15",
      "iniciativa": "1d20"
    },
    "defesa": 37,
    "testes": {
      "fortitude": "3d20+15",
      "reflexos": "1d20",
      "vontade": "5d20+20"
    },
    "pv": {
      "max": 390,
      "machucado": 195,
      "display": "390"
    },
    "resistencias": "Balístico, corte, impacto e Conhecimento 20",
    "imunidades": null,
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 1,
      "for": 5,
      "int": 1,
      "pre": 5,
      "vig": 3
    },
    "pericias": null,
    "deslocamento": "Voo 0m | 0□",
    "acoes": [
      {
        "tipo": "REAÇÃO",
        "titulo": "RETALIAÇÃO",
        "detalhes": "Toda vez que for atacado ou alvo de uma habilidade, o ocioso se teletrans- porta para ficar adjacente ao atacante e faz um ataque corpo a corpo contra ele (teste 5d20+30, dano 4d10+20 de impacto não letal)."
      },
      {
        "tipo": "LIVRE",
        "titulo": "PERMANECER PRÓXIMO",
        "detalhes": "Uma vez por rodada, o ocioso pode se teletransportar para qualquer ponto dentro do campo de visão do alvo."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "ATERRORIZAR",
        "detalhes": "1d20 ocioso fica lá. Parado. Seu corpo distorcido e olhar profundo parecem entrar na alma do alvo, que sofre 4d10+10 pontos de dano mental se estiver adjacente. VD 260 Ocioso 245 PARASITA DE CULPA Uma criatura disforme, que se ali- menta da culpa…"
      }
    ]
  },
  "Bicho-Papão": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 35 · 7d8 mental · NEX 90%+ é imune",
    "sentidos": {
      "percepcao": "5d20+20",
      "iniciativa": "5d20+20"
    },
    "defesa": 41,
    "testes": {
      "fortitude": "4d20+15",
      "reflexos": "5d20+25",
      "vontade": "5d20+20"
    },
    "pv": {
      "max": 750,
      "machucado": 375,
      "display": "750"
    },
    "resistencias": "Balístico, corte, impacto e Conhecimento 20",
    "imunidades": null,
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 5,
      "for": 4,
      "int": 3,
      "pre": 5,
      "vig": 4
    },
    "pericias": "ATLETISMO",
    "deslocamento": "15m | 10□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "GARRAS ATORMENTADORAS Corpo a corpo x3 TESTE 5d20+35 | DANO 4d10+10 Conhecimento"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "ATORMENTAR",
        "detalhes": "1d20 bicho-papão envia sussurros e perturbações para um ser em alcance curto. 1d20 alvo sofre 3d8 pontos de dano mental (Vontade DT 30 reduz à metade). Caso o bicho-papão esteja escondido do alvo, este dano aumenta em +3d8."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "SALTAR E ASSUSTAR",
        "detalhes": "Se estiver escondido de um ser em alcance curto, o bicho-papão pode sair do esconderijo e se aproximar deste ser. Enquanto faz isso, seu corpo aumenta e se retorce, assumindo uma forma assustadora. 1d20 ser do qual o bicho- papão estava escondido sofre…"
      }
    ]
  },
  "???": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 40 · 10d6 mental · NEX 99%+ é imune",
    "sentidos": {
      "percepcao": "5d20+25",
      "iniciativa": "3d20+20"
    },
    "defesa": 50,
    "testes": {
      "fortitude": "3d20+15",
      "reflexos": "3d20+20",
      "vontade": "5d20+25"
    },
    "pv": {
      "max": 750,
      "machucado": 375,
      "display": "750"
    },
    "resistencias": "Balístico, corte e impacto 5, Conhecimento 10",
    "imunidades": "Dano",
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 3,
      "for": 5,
      "int": 5,
      "pre": 5,
      "vig": 3
    },
    "pericias": "CIÊNCIA",
    "deslocamento": "Voo 15m | 10□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "TOQUE SUTIL Corpo a corpo x3 TESTE 5d20+35 | DANO 4d8+10 Conhecimento"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "RAJADA PSÍQUICA Distância x2  EXTREMO TESTE 5d20+35 | DANO 4d10+20 Conhecimento VD 340"
      },
      {
        "tipo": "LIVRE",
        "titulo": "COMANDAR",
        "detalhes": "1d20 Estrangeiro é capaz de comandar mentalmente seres com mente inferior à sua. Sempre que causa dano em um ser com sua rajada psíquica, o Estrangeiro pode dominar a mente do alvo. 1d20 alvo deve passar em um teste de Vontade (DT 35) ou será forçado a…"
      },
      {
        "tipo": "LIVRE",
        "titulo": "APAGAR MEMÓRIA",
        "detalhes": "Um ser que fique insano por conta dos ataques e efeitos do Estrangeiro tem consequências diferentes do habitual. A vítima tem a mente completamente controlada pelo Estrangeiro, que passa a controlar as ações do personagem. Como alternativa, o Estrangeiro…"
      },
      {
        "tipo": "LIVRE",
        "titulo": "OBLÍVIO",
        "detalhes": "Um ser que sofra dano do Toque Sutil esquece momen- taneamente a existência do Estrangeiro (Vontade DT 30 evita). A vítima considera o Estrangeiro invisível e esquece qualquer interação que teve com ele. No final de cada um de seus turnos, o ser deve…"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "INCUBAR",
        "detalhes": "1d20 Estrangeiro toca um ser adjacente e que esteja alheio a sua presença (veja Oblívio) e coloca uma larva dentro dele. Enquanto o ser estiver incubando uma larva, o Estrangeiro tem total acesso a sua mente, lendo pensamentos e memórias dele, mesmo à…"
      }
    ]
  },
  "Silhueta": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 40 · 8d8 mental",
    "sentidos": {
      "percepcao": "5d20+25",
      "iniciativa": "4d20+20"
    },
    "defesa": 55,
    "testes": {
      "fortitude": "4d20+20",
      "reflexos": "4d20+20",
      "vontade": "5d20+25"
    },
    "pv": {
      "max": 500,
      "machucado": 250,
      "display": "500"
    },
    "resistencias": "Dano 30",
    "imunidades": "Condições de paralisia, efeitos",
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 4,
      "for": 4,
      "int": 5,
      "pre": 5,
      "vig": 4
    },
    "pericias": "FURTIVIDADE 4d20+10",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "LIVRE",
        "titulo": "REESCREVER A REALIDADE",
        "detalhes": "Enquanto estiver se deslocando, a silhueta pode reescrever e mudar a Realidade com seus sigilos de Conhecimento. Todos os objetos em alcance curto podem ser transformados em outros, desde que conservem o mesmo tamanho. Seres vivos e o equipamento que…"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "TOQUE DEVASTADOR",
        "detalhes": "A silhueta raramente age de maneira agressiva, mas quando precisa remover algo de seu caminho ela simplesmente o toca, causando o dano de sua aura tangível. A silhueta pode tocar até dois seres e/ou objetos com esta ação. 251 VULTO Em ambientes com a…"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "TOQUE MACABRO Corpo a corpo x2 TESTE 4d20+10 | DANO 2d6 Conhecimento"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "PLANTAR PARANOIA",
        "detalhes": "1d20 vulto procura implantar medo e paranoia na mente de suas vítimas ao chacoalhar a Membrana e fazer aparecer coisas que não estão lá de verdade. Cada personagem em alcance médio fica abalado (Vontade DT 15 evita). Se o personagem já estiver abalado,"
      }
    ]
  },
  "Anjo": {
    "tipoTamanho": "CRIATURA · ENORME",
    "presenca": "DT 40 · 10d6 mental",
    "sentidos": {
      "percepcao": "5d20+25",
      "iniciativa": "4d20+25"
    },
    "defesa": 57,
    "testes": {
      "fortitude": "5d20+25",
      "reflexos": "4d20+25",
      "vontade": "5d20+30"
    },
    "pv": {
      "max": 1111,
      "machucado": 555,
      "display": "1111"
    },
    "resistencias": "Dano 50",
    "imunidades": "Condições de paralisia, dano e",
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 4,
      "for": 5,
      "int": 5,
      "pre": 5,
      "vig": 5
    },
    "pericias": null,
    "deslocamento": "Voo 24m | 16□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "ASAS DO CONHECIMENTO Corpo a corpo x2 TESTE 5d20+40 | DANO 4d10+40 Conhecimento OLHARES DO SABER Distância x2  Longo TESTE 4d20+40 | DANO 6d8+20 Conhecimento"
      },
      {
        "tipo": "LIVRE",
        "titulo": "FAIXAS DETENTORAS",
        "detalhes": "Se o anjo acertar um ataque de asas do Conhecimento em um ser Médio ou menor, pode tentar agarrar o alvo (teste 5d20+45) usando as faixas que prendem suas asas. Um ser agarrado desta forma também fica fascinado. 1d20 anjo pode manter um ser agarrado desta…"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "CHAMAS REVELADORAS",
        "detalhes": "1d20 anjo manifesta um círculo de chamas douradas em volta de si, que se expande em alcance médio. Todos os seres nesta área sofrem 10d8 pontos de dano de Conhecimento (Vontade DT 43 reduz à metade). Um ser que sofra dano dessa habilidade fica com uma…"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "RAIO DOURADO",
        "detalhes": "Uma vez por cena, o anjo dispara um raio dourado de seu olho central. Todos os seres em uma linha de 3m em alcance longo sofrem 15d8+50 pontos de dano de Conhecimento (Reflexos DT 43 reduz à metade). ENIGMA DE MEDO Seres puros de Conhecimento, os anjos…"
      }
    ]
  },
  "Máscara do Desespero": {
    "tipoTamanho": "AMEAÇA",
    "presenca": "DT 45 · 10d8 mental",
    "sentidos": {
      "percepcao": "6d20+35",
      "iniciativa": "4d20+25"
    },
    "defesa": 55,
    "testes": {
      "fortitude": "5d20+35",
      "reflexos": "4d20+25",
      "vontade": "6d20+35"
    },
    "pv": {
      "max": 1200,
      "machucado": 600,
      "display": "1200"
    },
    "resistencias": null,
    "imunidades": "Condições, dano",
    "vulnerabilidades": "Sangue",
    "atributos": {
      "agi": 4,
      "for": 4,
      "int": 6,
      "pre": 6,
      "vig": 5
    },
    "pericias": "CIÊNCIA",
    "deslocamento": "Voo 12m | 8□",
    "acoes": [
      {
        "tipo": "LIVRE",
        "titulo": "CONJURAÇÃO VERDADEIRA",
        "detalhes": "Uma vez por turno, a Máscara do Desespero pode conjurar um ritual de Conhecimento a sua escolha, de qualquer círculo. 1d20 ritual deve ter execução máxima de ação completa e custo máximo de 20 PE. A DT para resistir a ele é 45."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "ONIPRESENÇA",
        "detalhes": "A Máscara do Desespero consegue se deslocar para qualquer local da Realidade, desde que haja algum tipo de sombra ou escuridão, independente da distância. Além disso, ela sabe exatamente tudo que está acontecendo na Realidade ao mesmo tempo. Isso faz com…"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "REESCREVER REALIDADE",
        "detalhes": "A Máscara do Desespero tem o poder único de reescrever a Realidade por completo, alterando as propriedades de seres e objetos em alcance médio. Contra objetos, ela pode mudar a composição, posição e estado da matéria de um objeto de até 1 tonelada. Objetos…"
      }
    ]
  },
  "Anárquico": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 14 · 2d6 mental · NEX 25%+ é imune",
    "sentidos": {
      "percepcao": "-2d20",
      "iniciativa": "3d20+5"
    },
    "defesa": 21,
    "testes": {
      "fortitude": "1d20",
      "reflexos": "3d20+10",
      "vontade": "-2d20"
    },
    "pv": {
      "max": 30,
      "machucado": 15,
      "display": "30"
    },
    "resistencias": "Energia 5",
    "imunidades": null,
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 3,
      "for": 2,
      "int": 0,
      "pre": 0,
      "vig": 1
    },
    "pericias": null,
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADA ERRÁTICA Corpo a corpo TESTE 2d20+5 | DANO 2d12 impacto 257"
      }
    ]
  },
  "Perturbado de Energia": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 15 · 2d8 mental · NEX 30%+ é imune",
    "sentidos": {
      "percepcao": "-2d20",
      "iniciativa": "4d20+10"
    },
    "defesa": 19,
    "testes": {
      "fortitude": "-2d20",
      "reflexos": "4d20+10",
      "vontade": "-2d20"
    },
    "pv": {
      "max": 60,
      "machucado": 30,
      "display": "60"
    },
    "resistencias": "Balístico, corte e perfuração 5, Energia 10",
    "imunidades": "Dano balístico, de corte",
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 4,
      "for": 1,
      "int": 0,
      "pre": 0,
      "vig": 0
    },
    "pericias": null,
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "TOQUE PLASMÁTICO Corpo a corpo x2 TESTE 4d20+10 | DANO 2d12 Energia"
      },
      {
        "tipo": "LIVRE",
        "titulo": "IMPLANTAR CONFUSÃO",
        "detalhes": "Uma vez por rodada, o perturbado de Energia tenta agarrar um personagem que acabou de sofrer dano de seu toque plasmático (teste 4dO+10). Se conseguir, o perturbado começa a implantar imagens na mente do alvo e fazer com que ele reviva experiências…"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA DO OUTRO LADO Corpo a corpo x2 TESTE 3d20+15 | DANO 2d12 mental"
      },
      {
        "tipo": "LIVRE",
        "titulo": "AGARRÃO",
        "detalhes": "Se a sukkalgir acertar um ataque com sua mordida em um ser Médio ou menor, pode agarrar o alvo (teste 3d20+15)."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "GRITO DE DESESPERO",
        "detalhes": "A sukkalgir grita em desespero. Cada ser em alca"
      }
    ]
  },
  "Ciborgue": {
    "tipoTamanho": "CRIATURA · GRANDE",
    "presenca": "DT 15 · 2d6 mental · NEX 40%+ é imune",
    "sentidos": {
      "percepcao": "2d20+5",
      "iniciativa": "3d20+10"
    },
    "defesa": 25,
    "testes": {
      "fortitude": "3d20+10",
      "reflexos": "3d20+5",
      "vontade": "2d20"
    },
    "pv": {
      "max": 160,
      "machucado": 80,
      "display": "160"
    },
    "resistencias": "Balístico, corte e perfuração 10, Energia 20",
    "imunidades": "Condições de paralisia",
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 3,
      "for": 3,
      "int": 2,
      "pre": 2,
      "vig": 3
    },
    "pericias": null,
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "BRAÇO LAMINADO Corpo a corpo x2 TESTE 3d20+10, crítico 18 | DANO 1d12+10 corte Estado BETA"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PUNHO ENERGIZADO Corpo a corpo TESTE 3d20+10 | DANO 2d8+10 impacto"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "INVESTIDA ENERGÉTICA",
        "detalhes": "1d20 ciborgue avança até 24m (18□) e faz um ataque de punho energizado com bônus de +1d20 no teste de ataque. Se acertar, causa +2d8 de dano (para um total de 4d8+10) e derruba o alvo (Fortitude DT 20 evita a queda). Estado GAMA"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR (GAMA)",
        "detalhes": "CANHÃO Distância  LONGO TESTE 3d20+10 | DANO 4d12+5 Energia Estado DELTA"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "RAIO ENERGÉTICO Distância  MÉDIO TESTE 3d20+10 | DANO 1d12+5 Energia"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "CRIAR BARREIRA",
        "detalhes": "1d20 ciborgue expande suas correntes de Energia e cria uma barreira paranormal. Ele recebe +5 na Defesa até o início de seu próximo turno."
      }
    ]
  },
  "Anárquico Descontrolado": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 21 · 4d6 mental · NEX 50%+ é imune",
    "sentidos": {
      "percepcao": "2d20+5",
      "iniciativa": "4d20+10"
    },
    "defesa": 28,
    "testes": {
      "fortitude": "3d20+10",
      "reflexos": "4d20+10",
      "vontade": "2d20+5"
    },
    "pv": {
      "max": 120,
      "machucado": 60,
      "display": "120"
    },
    "resistencias": "Balístico, corte e perfuração 10, Energia 20",
    "imunidades": null,
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 4,
      "for": 3,
      "int": 2,
      "pre": 2,
      "vig": 3
    },
    "pericias": null,
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADA ENERGÉTICA Corpo a corpo x2 TESTE 4d20+15 | DANO 4d12 impacto"
      },
      {
        "tipo": "LIVRE",
        "titulo": "ACELERAÇÃO",
        "detalhes": "Sempre que um personagem sofre dano da pancada energética, entra em estado de aceleração e pode sofrer dano colateral. Em seu próximo turno, se realizar uma ação de movimento e uma ação padrão, ou uma ação completa), o personagem acelerado sofre 4d12…"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "AUTODESTRUIÇÃO",
        "detalhes": "1d20 anárquico concentra Energia no seu corpo e se autodestrói, causando 8d12 pontos de dano de Energia em todos os personagens em alcance curto (Reflexos DT 25 reduz à metade). Personagens adjacentes ao anárquico descontrolado sofrem – OO neste teste de…"
      }
    ]
  },
  "Sukkalgir": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 25 · 4d8 mental · NEX 55%+ é imune",
    "sentidos": {
      "percepcao": "3d20+10",
      "iniciativa": "3d20+10"
    },
    "defesa": 34,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "3d20+10",
      "vontade": "3d20+15"
    },
    "pv": {
      "max": 220,
      "machucado": 110,
      "display": "220"
    },
    "resistencias": "Impacto e Energia 10",
    "imunidades": "Dano balístico, de corte",
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 3,
      "for": 2,
      "int": 3,
      "pre": 3,
      "vig": 2
    },
    "pericias": null,
    "deslocamento": "Voo 18m | 12□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA DO OUTRO LADO Corpo a corpo x2 TESTE 3d20+15 | DANO 2d12 mental"
      },
      {
        "tipo": "LIVRE",
        "titulo": "AGARRÃO",
        "detalhes": "Se a sukkalgir acertar um ataque com sua mordida em um ser Médio ou menor, pode agarrar o alvo (teste 3d20+15)."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "GRITO DE DESESPERO",
        "detalhes": "A sukkalgir grita em desespero. Cada ser em alcance médio sofre 3d12 pontos de dano mental (Vontade DT 20 reduz à metade; estar sob cobertura fornece +5 nesse teste). VD 160 Sukkalgir 270 Telopsia"
      }
    ]
  },
  "Viajante": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 20 · 6d6 mental · NEX 60%+ é imune",
    "sentidos": {
      "percepcao": "4d20+15",
      "iniciativa": "4d20+15"
    },
    "defesa": 34,
    "testes": {
      "fortitude": "2d20+10",
      "reflexos": "4d20+15",
      "vontade": "4d20+15"
    },
    "pv": {
      "max": 360,
      "machucado": 180,
      "display": "360"
    },
    "resistencias": "Balístico, corte e perfuração 10, Energia 20",
    "imunidades": null,
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 4,
      "for": 2,
      "int": 3,
      "pre": 4,
      "vig": 2
    },
    "pericias": null,
    "deslocamento": "9m 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADA Corpo a corpo x2 TESTE 4d20+15 | DANO 2d12+10 impacto"
      },
      {
        "tipo": "LIVRE",
        "titulo": "AGARRÃO",
        "detalhes": "Se o viajante acerta um ataque com sua pancada em um ser Médio ou menor, pode tentar agarrar o alvo (teste 2d20+15)."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "DEVORAR MEMÓRIA",
        "detalhes": "1d20 viajante entra na mente de um ser que esteja agarrando e começa a devorar suas memórias. A vítima sofre 4d12 pontos de dano mental e esquece completamente de uma pessoa (Vontade DT 29 reduz o dano à metade e evita o efeito). Para cada ser que o…"
      }
    ]
  },
  "Anomiático": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 30 · 6d8 mental · NEX 75%+ é imune",
    "sentidos": {
      "percepcao": "4d20+10",
      "iniciativa": "5d20+15"
    },
    "defesa": 41,
    "testes": {
      "fortitude": "3d20+10",
      "reflexos": "5d20+20",
      "vontade": "4d20+15"
    },
    "pv": {
      "max": 600,
      "machucado": 300,
      "display": "600"
    },
    "resistencias": "Balístico, corte e perfuração 10, Energia 20",
    "imunidades": null,
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 5,
      "for": 3,
      "int": 1,
      "pre": 4,
      "vig": 3
    },
    "pericias": null,
    "deslocamento": "18m | 12□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "GARRA DESINTEGRADORA Corpo a corpo x2 TESTE 5d20+30 | DANO 4d12+20 Energia VD 240"
      },
      {
        "tipo": "LIVRE",
        "titulo": "COMPORTAMENTO ERRÁTICO",
        "detalhes": "No começo do seu turno, o anomiático é tomado pelo fluxo de Energia em seu corpo e executa três comportamentos aleatórios. Role 1d6 na tabela abaixo três vezes; o anomiático então executa as ações indicadas na ordem em que forem roladas. Se não puder…"
      }
    ]
  },
  "Infecticídio": {
    "tipoTamanho": "CRIATURA · ENORME",
    "presenca": "DT 35 · 8d6 mental · NEX 85%+ é imune",
    "sentidos": {
      "percepcao": "1d20+10",
      "iniciativa": "3d20+15"
    },
    "defesa": 25,
    "testes": {
      "fortitude": "5d20+20",
      "reflexos": "3d20 +15",
      "vontade": "1d20+15"
    },
    "pv": {
      "max": 600,
      "machucado": 300,
      "display": "600"
    },
    "resistencias": "Balístico, corte, perfuração e Energia 20",
    "imunidades": null,
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 3,
      "for": 5,
      "int": 1,
      "pre": 1,
      "vig": 5
    },
    "pericias": null,
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADAS INFECTADAS Corpo a corpo x3 TESTE 5d20+30 | DANO 4d12+20 Energia"
      },
      {
        "tipo": "LIVRE",
        "titulo": "INFECÇÃO",
        "detalhes": "Um ser que sofra dano das pancadas é infec- tado pelo vírus do infecticídio (Fortitude DT 30 evita; veja página 292). Um ser que passe no teste de resistência fica imune a essa doença até final da cena."
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "CONSUMAÇÃO INSIDIOSA",
        "detalhes": "Se reduzir um ser a 0 PV com suas pancadas infectadas, o infecticídio consome a vítima, recuperando 50 PV."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "ATROPELAR",
        "detalhes": "1d20 infecticídio percorre até o dobro do seu deslocamento, podendo passar pelo espaço de outros seres. Durante esse deslocamento, ele faz um ataque de pancada infectada contra cada ser nos espaços pelos quais passar. Os seus corpos então se tornam…"
      }
    ]
  },
  "Telopsia": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 40 · 10d6 mental · NEX 99%+ é imune",
    "sentidos": {
      "percepcao": "5d20+25",
      "iniciativa": "4d20+20"
    },
    "defesa": 48,
    "testes": {
      "fortitude": "2d20+15",
      "reflexos": "4d20+20",
      "vontade": "5d20+25"
    },
    "pv": {
      "max": 560,
      "machucado": 280,
      "display": "560"
    },
    "resistencias": "Balístico, corte, perfuração e Energia 20",
    "imunidades": "Condições de paralisia",
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 4,
      "for": 2,
      "int": 3,
      "pre": 5,
      "vig": 2
    },
    "pericias": "FURTIVIDADE 4d20+20",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "TOQUE DESINTEGRADOR Corpo a corpo x3 TESTE 4d20+35 | DANO 6d12+30 Energia"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "VIAJAR PELA TELA",
        "detalhes": "1d20 telopsia pode se desmaterializar e se materializar em outra tela ou visor em alcance longo. Em seguida, ele se desloca 9m."
      },
      {
        "tipo": "PADRÃO",
        "titulo": "TELA ZUMBIFICADORA",
        "detalhes": "1d20 telopsia projeta imagens enlouquecedoras em sua tela. Todos os seres em alcance médio sofrem 6d6 pontos de dano mental e ficam confusos até o final da cena (Vontade DT 30 reduz o dano à metade e evita a condição). Um ser que já esteja confuso e falhe…"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "PRENDER NA TELA",
        "detalhes": "1d20 telopsia usa ondas de Energia para desintegrar um ser em alcance curto e materializá-lo dentro de sua tela (Fortitude DT 30 evita). Um ser dentro da tela fica paralisado e sofre 2d12 pontos de dano mental no início de cada um de seus turnos. Cada vez…"
      }
    ]
  },
  "Tempestuoso": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 40 · 8d8 mental",
    "sentidos": {
      "percepcao": "5d20+20",
      "iniciativa": "5d20+25"
    },
    "defesa": 56,
    "testes": {
      "fortitude": "4d20+20",
      "reflexos": "5d20+30",
      "vontade": "5d20+25"
    },
    "pv": {
      "max": 950,
      "machucado": 475,
      "display": "950"
    },
    "resistencias": "Balístico, corte, perfuração e Energia 20",
    "imunidades": "Condições de paralisia",
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 5,
      "for": 4,
      "int": 2,
      "pre": 5,
      "vig": 4
    },
    "pericias": null,
    "deslocamento": "24m | 12□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "GARRAS RADIOATIVAS Corpo a corpo x2* TESTE 5d20+40 | DANO 4d20+20 Energia *As garras radioativas do tempestuoso podem atingir alvos em alcance curto, mesmo sendo ataques corpo a corpo."
      },
      {
        "tipo": "LIVRE",
        "titulo": "RAIO DE ENERGIA RADIOATIVA",
        "detalhes": "Quando acerta dois ataques de garras radioativas em um mesmo ser, o tempestuoso faz com que um raio de energia radioativa seja projetado deste ser em direção a outro alvo em alcance médio. Este alvo sofre 4d20+20 pontos de dano de Energia (Reflexos DT 40…"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "EXPANDIR EM RADIAÇÃO",
        "detalhes": "1d20 tempestuoso concentra energia radioativa em volta de si para depois expandi-la como uma explosão de Energia. Cada ser em alcance longo sofre 10d20+20 pontos de dano de Energia (Reflexos DT 40 reduz à metade). 1d20 próprio tempestuoso perde 100 PV…"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADA Corpo a corpo x2 TESTE 4d20+15 | DANO 2d12+10 impacto"
      },
      {
        "tipo": "LIVRE",
        "titulo": "AGARRÃO",
        "detalhes": "Se o viajante acerta um ataque com sua pancada em um ser Médio ou menor, pode tentar agarrar o alvo (teste 2d20+15)."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "DEVORAR MEMÓRIA",
        "detalhes": "1d20 viajante entra na mente de um ser que esteja agarrando e começa a devorar suas memórias. A vítima sofre 4d12 pontos de dano mental e esquece completamente de uma pessoa (Vontade DT 29 reduz o dano à metade e evita o efeito). Para c"
      }
    ]
  },
  "Anomalia": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 45 · 9d8 mental",
    "sentidos": {
      "percepcao": "—",
      "iniciativa": "—"
    },
    "defesa": 41,
    "testes": {
      "fortitude": "5d20+15",
      "reflexos": "5d20+15",
      "vontade": "5d20+15"
    },
    "pv": {
      "max": 1000,
      "machucado": 500,
      "display": "1000"
    },
    "resistencias": "Balístico, corte e perfuração 10, Energia 20",
    "imunidades": "Dano e todas as condições",
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 1,
      "for": 1,
      "int": 1,
      "pre": 1,
      "vig": 1
    },
    "pericias": null,
    "deslocamento": "0m | 0□",
    "acoes": [
      {
        "tipo": "LIVRE",
        "titulo": "ROMPER CONSCIÊNCIA",
        "detalhes": "No início do turno da anomalia, ela sorteia um ser que esteja em sua linha de visão e tenta romper sua razão transformando suas ondas cerebrais. A vítima sofre 10d6 pontos de dano mental (Vontade DT 41 reduz à metade) e, se ficar insana devido a este dano,…"
      },
      {
        "tipo": "LIVRE",
        "titulo": "MANIPULAR ONDAS DA EXISTÊNCIA",
        "detalhes": "No final do turno da anomalia, ela manipula as ondas eletromagnéticas que compõem a própria existência. Ela pode ativar, desativar ou operar até seis objetos tecnológicos em alcance médio. Como alternativa, pode sobrecarregar estes objetos, gerando uma…"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "MANIFESTAR 1d20 IMPOSSÍVEL",
        "detalhes": "A anomalia invoca uma ou mais criaturas de Energia cujo VD total some até 240. As criaturas aparecem em alcance curto da anomalia e agem a partir da próxima rodada, seguindo seus impulsos caóticos. v ENIGMA DE MEDO A anomalia não deveria existir. Ela é o…"
      }
    ]
  },
  "Anfitrião": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 45 · 10d8 mental",
    "sentidos": {
      "percepcao": "6d20+25",
      "iniciativa": "7d20+35"
    },
    "defesa": 59,
    "testes": {
      "fortitude": "5d20+25",
      "reflexos": "7d20+35",
      "vontade": "6d20+25"
    },
    "pv": {
      "max": 1413,
      "machucado": 706,
      "display": "01413"
    },
    "resistencias": null,
    "imunidades": "Condições de paralisia, dano,",
    "vulnerabilidades": "Conhecimento",
    "atributos": {
      "agi": 7,
      "for": 5,
      "int": 6,
      "pre": 6,
      "vig": 5
    },
    "pericias": null,
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "TEATRO (Amphitruo)",
        "detalhes": "1d20 Anfitrião envia a imagem de um texto praticamente incompreensível para a mente do alvo, que deve decorá-lo em poucos segundos e recitá-lo com perfeição ou sofre 10d6 pontos de dano mental (Artes DT 35 ou Vontade DT 45 evita)."
      },
      {
        "tipo": "PADRÃO",
        "titulo": "QUEIMAR (Aeneas)",
        "detalhes": "1d20 Anfitrião dispara chamas em um cone em alcance médio. Todos os seres nessa área sofrem 10d6+20 pontos de dano de Energia (Reflexos DT 45 reduz à metade)."
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR (Liber)",
        "detalhes": "CORTE CAÓTICO Corpo a corpo TESTE 7d20+45 | DANO 3d12+20 Energia"
      },
      {
        "tipo": "LIVRE",
        "titulo": "ROMANCE FORÇADO (Liber)",
        "detalhes": "Se acertar um ser com seu golpe caótico, o Anfitrião pode escolher outro ser que consiga ver. Os dois seres devem decidir entre si quem sofrerá o dano do ataque (isso deve ser feito antes do dano ser definido)."
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR (Plautus)",
        "detalhes": "LANÇA E ADAGA Corpo a corpo x2 TESTE 7d20+45 | DANO 2d12+20 Energia"
      },
      {
        "tipo": "LIVRE",
        "titulo": "EU SOU 1d20 CAOS (Plautus)",
        "detalhes": "Se acertar um ataque de lança e adaga em um ser desprevenido ou flanqueado, o Anfitrião causa +4d12 pontos de dano de Energia."
      }
    ]
  },
  "Degolificada": {
    "tipoTamanho": "CRIATURA · MÉDIO",
    "presenca": "DT 40 · 9d6 mental · NEX 95%+ é imune",
    "sentidos": {
      "percepcao": "4d20+15",
      "iniciativa": "3d20"
    },
    "defesa": 45,
    "testes": {
      "fortitude": "4d20+20",
      "reflexos": "3d20+15",
      "vontade": "4d20+25"
    },
    "pv": {
      "max": 850,
      "machucado": 425,
      "display": "850"
    },
    "resistencias": null,
    "imunidades": "Dano",
    "vulnerabilidades": null,
    "atributos": {
      "agi": 3,
      "for": 5,
      "int": 3,
      "pre": 4,
      "vig": 4
    },
    "pericias": null,
    "deslocamento": "6m | 4□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PANCADA Corpo a corpo x2 TESTE 5d20+35 | DANO 8d8+20 impacto"
      },
      {
        "tipo": "LIVRE",
        "titulo": "AGARRAR E ESTRANGULAR",
        "detalhes": "Se a degolificada acertar um ataque de pancada em um ser Médio ou menor, ela pode tentar agarrar o alvo (teste 5d20+35). Enquanto estiver agarrado desta forma, o ser também fica asfixiado. A degolificada pode manter até duas criaturas agarradas por vez."
      },
      {
        "tipo": "LIVRE",
        "titulo": "GRITO RASGADO",
        "detalhes": "A degolificada rompe a vedação de sua boca e emite um grito ensurdecedor. Cada ser em alcance médio sofre 4d10+10 pontos de dano mental e um efeito determinado aleatoriamente rolando 1d4 na tabela a seguir (Vontade DT 35 reduz o dano à metade e evita o…"
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "DESFIGURAMENTO CAPILAR",
        "detalhes": "A degolificada usa seus longos cabelos para penetrar os orifícios faciais e seus olhos vazios para perturbar a alma de suas vítimas. Cada ser agarrado por ela sofre 10d6+20 pontos de dano de perfuração (Fortitude DT 35 reduz à meta- de) e 6d10 pontos de…"
      }
    ]
  },
  "Bandido": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20",
      "iniciativa": "2d20+5"
    },
    "defesa": 14,
    "testes": {
      "fortitude": "1d20",
      "reflexos": "2d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 8,
      "machucado": 4,
      "display": "8"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 2,
      "for": 2,
      "int": 1,
      "pre": 1,
      "vig": 1
    },
    "pericias": "Crime 2d20+5, Furtividade 2d20+5",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "FACA Corpo a corpo Teste 2d20+5 | Dano 1d4+2 perfuração"
      },
      {
        "tipo": "LIVRE",
        "titulo": "ATAQUE FURTIVO",
        "detalhes": "Uma vez por rodada, o bandido causa +1d6 pontos de dano com ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou que esteja flanqueando."
      }
    ]
  },
  "Cão de Guarda": {
    "tipoTamanho": "ANIMAL · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+10",
      "iniciativa": "2d20+5"
    },
    "defesa": 14,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "2d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 12,
      "machucado": 6,
      "display": "12"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 2,
      "for": 2,
      "int": 0,
      "pre": 1,
      "vig": 2
    },
    "pericias": "Sobrevivência 1d20+10",
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo Teste 2d20+5 | Dano 1d6+2 corte"
      },
      {
        "tipo": "LIVRE",
        "titulo": "DERRUBAR",
        "detalhes": "Se o cão de guarda acerta um ataque de mordida, pode fazer a manobra derrubar (bônus OO+5)."
      }
    ]
  },
  "Enxame de Abelhas": {
    "tipoTamanho": "ANIMAL (ENXAME) · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "1d20+5"
    },
    "defesa": 15,
    "testes": {
      "fortitude": "-2d20",
      "reflexos": "1d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 10,
      "machucado": 5,
      "display": "10"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 1,
      "for": 0,
      "int": 0,
      "pre": 1,
      "vig": 0
    },
    "pericias": null,
    "deslocamento": "3m | 2□, voo 9m | 6□",
    "acoes": [
      {
        "tipo": "LIVRE",
        "titulo": "ENXAME (Automático)",
        "detalhes": "Pode entrar no espaço ocupado por um ser. No fim do seu turno, causa 2d6 pontos de dano de perfuração a qualquer ser em seu espaço, automaticamente. Sofre metade do dano de ataques com armas e +50% de dano de área."
      },
      {
        "tipo": "LIVRE",
        "titulo": "ZUMBIDO NAUSEANTE",
        "detalhes": "Um ser que sofra dano do enxame de abelhas fica enjoado por 1 rodada (Fortitude DT 15 evita)."
      }
    ]
  },
  "Enxame de Ratos": {
    "tipoTamanho": "ANIMAL (ENXAME) · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "1d20+5"
    },
    "defesa": 13,
    "testes": {
      "fortitude": "1d20+5",
      "reflexos": "1d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 15,
      "machucado": 7,
      "display": "15"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 1,
      "for": 0,
      "int": 0,
      "pre": 1,
      "vig": 1
    },
    "pericias": null,
    "deslocamento": "9m | 6□, escalar/nadar 6m | 4□",
    "acoes": [
      {
        "tipo": "LIVRE",
        "titulo": "ENXAME (Automático)",
        "detalhes": "Pode entrar no espaço ocupado por um ser. No fim do seu turno, causa 2d6 pontos de dano de corte a qualquer ser em seu espaço, automaticamente. Sofre metade do dano de ataques com armas e +50% de dano de área."
      }
    ]
  },
  "Capanga": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "1d20+5"
    },
    "defesa": 13,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "1d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 17,
      "machucado": 8,
      "display": "17"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 1,
      "for": 2,
      "int": 1,
      "pre": 1,
      "vig": 2
    },
    "pericias": "Intimidação 1d20+5",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "BASTÃO Corpo a corpo Teste 2d20+5 | Dano 1d8+7 impacto"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "REVÓLVER À distância  CURTO Teste 1d20+5, crítico 19/x3 | Dano 2d6+5 balístico"
      },
      {
        "tipo": "LIVRE",
        "titulo": "ATAQUE FURTIVO",
        "detalhes": "Uma vez por rodada, o capanga causa +2d6 pontos de dano com ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou que esteja flanqueando."
      }
    ]
  },
  "Iniciado Cultista": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "2d20+5",
      "iniciativa": "1d20"
    },
    "defesa": 16,
    "testes": {
      "fortitude": "1d20",
      "reflexos": "1d20",
      "vontade": "2d20+5"
    },
    "pv": {
      "max": 15,
      "machucado": 7,
      "display": "15"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 1,
      "for": 1,
      "int": 2,
      "pre": 2,
      "vig": 1
    },
    "pericias": "Enganação 2d20+5, Ocultismo 2d20+5",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "FACA Corpo a corpo Teste 1d20, crítico 19 | Dano 1d4+1 corte"
      }
    ]
  },
  "Policial": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "2d20+5"
    },
    "defesa": 19,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "2d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 15,
      "machucado": 7,
      "display": "15"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 2,
      "for": 2,
      "int": 1,
      "pre": 1,
      "vig": 2
    },
    "pericias": null,
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "BASTÃO Corpo a corpo Teste 2d20+5 | Dano 1d8+7 impacto"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PISTOLA À distância  CURTO Teste 2d20+5, crítico 18 | Dano 1d12+5 balístico"
      }
    ]
  },
  "Javaporco": {
    "tipoTamanho": "ANIMAL · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "1d20+5"
    },
    "defesa": 14,
    "testes": {
      "fortitude": "3d20+5",
      "reflexos": "1d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 35,
      "machucado": 17,
      "display": "35"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 1,
      "for": 2,
      "int": 0,
      "pre": 1,
      "vig": 3
    },
    "pericias": null,
    "deslocamento": "12m | 8□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo Teste 2d20+5 | Dano 1d8+4 corte"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "MORDIDA FINAL",
        "detalhes": "Quando é reduzido a 0 PV, o javaporco faz um ataque de mordida contra um oponente aleatório em seu alcance antes de morrer."
      }
    ]
  },
  "Soldado de Aluguel": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "2d20+10"
    },
    "defesa": 18,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "2d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 25,
      "machucado": 12,
      "display": "25"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 2,
      "for": 2,
      "int": 1,
      "pre": 1,
      "vig": 2
    },
    "pericias": null,
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MACHETE Corpo a corpo Teste 2d20+10, crítico 19 | Dano 1d6+9 corte"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "FUZIL DE ASSALTO À distância  MÉDIO Teste 2d20+10, crítico 19/x3 | Dano 2d8+9 balístico"
      },
      {
        "tipo": "COMPLETA",
        "titulo": "ATAQUE EM MOVIMENTO",
        "detalhes": "1d20 soldado de aluguel pode percorrer seu deslocamento e atacar em qualquer ponto durante o movimento. 285"
      }
    ]
  },
  "Investido Cultista": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "2d20+5",
      "iniciativa": "2d20+5"
    },
    "defesa": 17,
    "testes": {
      "fortitude": "1d20",
      "reflexos": "2d20",
      "vontade": "2d20+5"
    },
    "pv": {
      "max": 35,
      "machucado": 17,
      "display": "35"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 2,
      "for": 1,
      "int": 2,
      "pre": 2,
      "vig": 1
    },
    "pericias": "Enganação 2d20+10, Ocultismo 2d20+10",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "FACA Corpo a corpo Teste 2d20+5, crítico 19 | Dano 1d4+1 corte"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "REVÓLVER À distância  CURTO Teste 2d20, crítico 19/x3 | Dano 2d6 balístico"
      }
    ]
  },
  "Jacaré": {
    "tipoTamanho": "ANIMAL · GRANDE",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "1d20+5"
    },
    "defesa": 16,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "1d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 40,
      "machucado": 20,
      "display": "40"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 1,
      "for": 3,
      "int": 0,
      "pre": 1,
      "vig": 2
    },
    "pericias": "Furtividade 1d20+8",
    "deslocamento": "6m | 4□, nadar 9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo Teste 3d20+5 | Dano 1d8+8 corte CAUDA Corpo a corpo Teste 3d20+5 | Dano 1d12impacto"
      },
      {
        "tipo": "LIVRE",
        "titulo": "AGARRÃO",
        "detalhes": "Se o jacaré acertar um ataque de mordida em um ser Médio ou menor, pode tentar agarrar o alvo (teste 3d20+7)."
      }
    ]
  },
  "Onça-Pintada": {
    "tipoTamanho": "ANIMAL · GRANDE",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+10",
      "iniciativa": "3d20+10"
    },
    "defesa": 16,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "3d20+5",
      "vontade": "1d20+5"
    },
    "pv": {
      "max": 55,
      "machucado": 27,
      "display": "55"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 3,
      "for": 3,
      "int": 0,
      "pre": 1,
      "vig": 2
    },
    "pericias": "Furtividade 3d20+13",
    "deslocamento": "12m | 8□, escalar/nadar 6m | 4□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo Teste 3d20+10 | Dano 1d8+5 corte GARRAS Corpo a corpo x2 Teste 3d20+10, crítico 19 | Dano 1d6+5 corte"
      },
      {
        "tipo": "LIVRE",
        "titulo": "AGARRÃO",
        "detalhes": "Se a onça acertar um ataque de mordida em um ser Mé- dio ou menor, ela pode tentar agarrar o alvo (teste 3d20+7)."
      },
      {
        "tipo": "COMPLETA",
        "titulo": "BOTE",
        "detalhes": "A onça faz uma investida e ataca com sua mordida e suas garras. Os três ataques recebem o bônus de +1d20 da investida, mas devem ser feitos contra o mesmo alvo."
      }
    ]
  },
  "Sucuri": {
    "tipoTamanho": "ANIMAL · GRANDE",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "2d20+5"
    },
    "defesa": 16,
    "testes": {
      "fortitude": "3d20+5",
      "reflexos": "2d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 68,
      "machucado": 34,
      "display": "68"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 2,
      "for": 3,
      "int": 0,
      "pre": 1,
      "vig": 3
    },
    "pericias": "Furtividade 2d20+8",
    "deslocamento": "6m | 4□, escalar/nadar 9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "MORDIDA Corpo a corpo Teste 3d20+10 | Dano 1d6+8 corte"
      },
      {
        "tipo": "LIVRE",
        "titulo": "AGARRÃO",
        "detalhes": "Se a sucuri acertar um ataque de mordida em um ser Médio ou menor, ela pode tentar agarrar o alvo (teste 3d20+12)."
      },
      {
        "tipo": "LIVRE",
        "titulo": "CONSTRIÇÃO",
        "detalhes": "No início de cada um dos seus turnos, a sucuri causa 2d6+8 pontos de dano de impacto em qualquer ser que esteja agarrando. 290 PERIGOS Ameaças, sejam mundanas ou sobrenaturais, não são os únicos riscos que agentes da Realidade podem enfrentar em suas…"
      }
    ]
  },
  "Policial de Elite": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "1d20+5",
      "iniciativa": "2d20+5"
    },
    "defesa": 19,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "2d20+5",
      "vontade": "1d20"
    },
    "pv": {
      "max": 15,
      "machucado": 7,
      "display": "15"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 2,
      "for": 2,
      "int": 1,
      "pre": 1,
      "vig": 2
    },
    "pericias": null,
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "BASTÃO Corpo a corpo Teste 2d20+5 | Dano 1d8+7 impacto"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PISTOLA À distância  CURTO Teste 2d20+5, crítico 18 | Dano 1d12+5 balístico"
      }
    ]
  },
  "Assassino": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "3d20+10",
      "iniciativa": "4d20+15"
    },
    "defesa": 26,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "4d20+10",
      "vontade": "3d20+10"
    },
    "pv": {
      "max": 90,
      "machucado": 45,
      "display": "90"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 4,
      "for": 2,
      "int": 3,
      "pre": 3,
      "vig": 2
    },
    "pericias": "Crime 4d20+10, Enganação 3d20+10,",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "FACA Corpo a corpo x2 Teste 4d20+17, crítico 19 | Dano 1d4+11 corte"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PISTOLA À distância x2  CURTO Teste 4d20+15, crítico 16/x4 | Dano 1d12+14 balístico"
      },
      {
        "tipo": "LIVRE",
        "titulo": "ATAQUE FURTIVO",
        "detalhes": "Uma vez por rodada, o assassino causa +4d6 pontos de dano com ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou que esteja flanqueando."
      },
      {
        "tipo": "LIVRE",
        "titulo": "MÃO NA BOCA",
        "detalhes": "Quando faz um ataque corpo a corpo furtivo contra uma pessoa desprevenida, o assassino pode fazer um teste de agarrar (teste 2d20+15). Se agarrar a pessoa, ela não poderá falar enquanto estiver agarrada."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "ASSASSINAR",
        "detalhes": "1d20 assassino analisa um ser em alcance curto. Até o fim de seu próximo turno, seu primeiro Ataque Furtivo que causar dano a ele tem seus dados de dano extras dessa habilidade dobrados."
      }
    ]
  },
  "Chefe de Polícia": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "3d20+15",
      "iniciativa": "2d20+10"
    },
    "defesa": 25,
    "testes": {
      "fortitude": "3d20+10",
      "reflexos": "2d20+10",
      "vontade": "3d20+15"
    },
    "pv": {
      "max": 105,
      "machucado": 52,
      "display": "105"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 2,
      "for": 3,
      "int": 2,
      "pre": 3,
      "vig": 3
    },
    "pericias": null,
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "BASTÃO Corpo a corpo x2 Teste 3d20+15 | Dano 1d8+8 impacto"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "ESPINGARDA À distância x2  CURTO Teste 2d20+17, crítico x3 | Dano 4d6+12 balístico"
      },
      {
        "tipo": "REAÇÃO",
        "titulo": "TEIMOSO",
        "detalhes": "Uma vez por cena, o chefe de polícia pode ignorar um efeito que exija teste de resistência ou reduzir um dano recém sofrido a metade. 288"
      }
    ]
  },
  "Comandante Mercenário": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "3d20+10",
      "iniciativa": "4d20+15"
    },
    "defesa": 26,
    "testes": {
      "fortitude": "2d20+5",
      "reflexos": "4d20+10",
      "vontade": "3d20+10"
    },
    "pv": {
      "max": 90,
      "machucado": 45,
      "display": "90"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 4,
      "for": 2,
      "int": 3,
      "pre": 3,
      "vig": 2
    },
    "pericias": "Crime 4d20+10, Enganação 3d20+10,",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "FACA Corpo a corpo x2 Teste 4d20+17, crítico 19 | Dano 1d4+11 corte"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "PISTOLA À distância x2  CURTO Teste 4d20+15, crítico 16/x4 | Dano 1d12+14 balístico"
      },
      {
        "tipo": "LIVRE",
        "titulo": "ATAQUE FURTIVO",
        "detalhes": "Uma vez por rodada, o assassino causa +4d6 pontos de dano com ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou que esteja flanqueando."
      },
      {
        "tipo": "LIVRE",
        "titulo": "MÃO NA BOCA",
        "detalhes": "Quando faz um ataque corpo a corpo furtivo contra uma pessoa desprevenida, o assassino pode fazer um teste de agarrar (teste 2d20+15). Se agarrar a pessoa, ela não poderá falar enquanto estiver agarrada."
      },
      {
        "tipo": "MOVIMENTO",
        "titulo": "ASSASSINAR",
        "detalhes": "1d20 assassino analisa um ser em alcance curto. Até o fim de seu próximo turno, seu primeiro Ataque Furtivo que causar dano a ele tem seus dados de dano extras dessa habilidade dobrados."
      }
    ]
  },
  "Líder de Culto": {
    "tipoTamanho": "PESSOA · MÉDIO",
    "presenca": null,
    "sentidos": {
      "percepcao": "3d20+10",
      "iniciativa": "2d20+10"
    },
    "defesa": 27,
    "testes": {
      "fortitude": "2d20+10",
      "reflexos": "2d20+5",
      "vontade": "3d20+15"
    },
    "pv": {
      "max": 150,
      "machucado": 75,
      "display": "150"
    },
    "resistencias": null,
    "imunidades": null,
    "vulnerabilidades": null,
    "atributos": {
      "agi": 2,
      "for": 1,
      "int": 3,
      "pre": 3,
      "vig": 2
    },
    "pericias": "Enganação 3d20+15,",
    "deslocamento": "9m | 6□",
    "acoes": [
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "FACA Corpo a corpo Teste 2d20+10, crítico 19 | Dano 1d4+1 corte"
      },
      {
        "tipo": "PADRÃO",
        "titulo": "AGREDIR",
        "detalhes": "REVÓLVER À distância  CURTO Teste 2d20+5, crítico 19/x3 | Dano 2d6 balístico 287 POLICIAIS Agentes da Ordem podem se ver frente a frente com as forças da lei, sejam policiais corruptos ou mesmo controlados pelas entidades."
      }
    ]
  }
};
})(window);
