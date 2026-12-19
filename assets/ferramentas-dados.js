// Ferramentas do Espaço SST — dados de apoio (siglas, calculadoras, calendário,
// comparador de revisões, checklists e temas de DDS).
// Tabelas de dimensionamento e de multas transcritas dos textos oficiais das
// Normas Regulamentadoras publicados pelo Ministério do Trabalho e Emprego.
// Confira sempre o texto vigente da norma antes de aplicar qualquer valor.
window.FERRAMENTAS = {

  /* ===================== SIGLAS AGRUPADAS ===================== */
  // As 83 siglas do glossário, cada uma em um único grupo.
  siglasGrupos: [
    {
      id: "orgaos-e-instituicoes",
      nome: "Órgãos e instituições",
      descricao: "Ministérios, conselhos, agências e entidades que regulam, fiscalizam ou pesquisam a segurança e saúde no trabalho.",
      siglas: ["MTE", "CTPP", "OIT", "ABNT", "FUNDACENTRO", "ACGIH", "ISO", "CREA", "INMETRO", "ANVISA", "CEREST", "INSS"]
    },
    {
      id: "documentos-e-programas",
      nome: "Documentos e programas",
      descricao: "Programas, avaliações, permissões e documentos que organizam a prevenção na empresa.",
      siglas: ["GRO", "PGR", "PCMSO", "AEP", "AET", "APR", "AST", "PT", "PET", "FISPQ/FDS", "SGSST", "PPRA", "PCMAT", "PPR", "PCA", "OS"]
    },
    {
      id: "equipamentos-e-protecao",
      nome: "Equipamentos e proteção",
      descricao: "Proteção individual e coletiva, bloqueio de energias, certificação e sistemas de proteção das instalações.",
      siglas: ["EPI", "EPC", "EPR", "PFF", "LOTO", "CA", "AVCB", "CLCB", "ZL/ZC/ZR", "SPDA"]
    },
    {
      id: "saude-e-medicina-do-trabalho",
      nome: "Saúde e medicina do trabalho",
      descricao: "Exames ocupacionais, doenças e distúrbios relacionados ao trabalho e sua classificação.",
      siglas: ["ASO", "PAIR", "LER", "DORT", "CID"]
    },
    {
      id: "normas-e-legislacao",
      nome: "Normas e legislação",
      descricao: "A base legal e técnica da SST: leis, normas regulamentadoras e normas técnicas.",
      siglas: ["SST", "NR", "NR-35", "CLT", "NBR", "NHO", "GHS", "CNAE", "GR"]
    },
    {
      id: "riscos-e-agentes",
      nome: "Riscos e agentes",
      descricao: "Unidades, índices e limites usados para medir a exposição a agentes físicos, químicos e inflamáveis.",
      siglas: ["TLV", "LT", "IBUTG", "dB(A)", "NEN", "LEL/LIE", "UEL/LSE", "IPVS", "GLP", "ppm", "SEP"]
    },
    {
      id: "cargos-funcoes-e-gestao",
      nome: "Cargos, funções e gestão",
      descricao: "Equipes, comissões, profissões e métodos de análise e melhoria contínua da prevenção.",
      siglas: ["SESMT", "CIPA", "TST", "DDS", "ART", "CBO", "MEI", "HAZOP", "FMEA", "PDCA"]
    },
    {
      id: "registros-e-eventos",
      nome: "Registros e eventos (eSocial e previdenciário)",
      descricao: "Comunicações, laudos, contribuições e eventos digitais ligados a acidentes, exposição e benefícios.",
      siglas: ["CAT", "eSocial", "S-2210", "S-2220", "S-2240", "LTCAT", "PPP", "NTEP", "FAP", "RAT"]
    }
  ],

  /* ===================== CALCULADORAS ===================== */
  calculadoras: {

    sesmt: {
      id: "sesmt",
      titulo: "Dimensionamento do SESMT (NR-4)",
      descricao: "Quantidade mínima de profissionais por grau de risco e faixa de trabalhadores no estabelecimento, conforme o Anexo II da NR-4. O grau de risco é o maior entre o da atividade econômica principal (CNPJ) e o da atividade preponderante no estabelecimento, consultado no Anexo I da NR-4 pelo CNAE.",
      fonte: {
        nome: "Ministério do Trabalho e Emprego — NR-4, Anexo II (redação da Portaria MTP nº 2.318, de 3 de agosto de 2022)",
        url: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/sst-portarias/2022/portaria-mtp-no-2-318-nova-nr-04.pdf"
      },
      faixas: [
        { rotulo: "50 a 100", min: 50, max: 100 },
        { rotulo: "101 a 250", min: 101, max: 250 },
        { rotulo: "251 a 500", min: 251, max: 500 },
        { rotulo: "501 a 1.000", min: 501, max: 1000 },
        { rotulo: "1.001 a 2.000", min: 1001, max: 2000 },
        { rotulo: "2.001 a 3.500", min: 2001, max: 3500 },
        { rotulo: "3.501 a 5.000", min: 3501, max: 5000 },
        { rotulo: "Acima de 5.000: acrescentar para cada grupo de 4.000 ou fração acima de 2.000", min: 5001, max: null, adicional: true }
      ],
      // valores: quantidade por faixa, na mesma ordem de "faixas".
      // tempoParcial: true onde o Anexo II marca o profissional com (*).
      // substituivel: true onde o Anexo II marca (***) no auxiliar/técnico de enfermagem.
      graus: [
        {
          grau: 1,
          profissionais: [
            { id: "tecnicoSeguranca", nome: "Técnico de segurança do trabalho", valores: [0, 0, 0, 1, 1, 1, 2, 1], tempoParcial: [false, false, false, false, false, false, false, false] },
            { id: "engenheiroSeguranca", nome: "Engenheiro de segurança do trabalho", valores: [0, 0, 0, 0, 0, 1, 1, 1], tempoParcial: [false, false, false, false, false, true, false, true] },
            { id: "auxiliarTecnicoEnfermagem", nome: "Auxiliar ou técnico de enfermagem do trabalho", valores: [0, 0, 0, 0, 0, 1, 1, 1], tempoParcial: [false, false, false, false, false, false, false, false], substituivel: [false, false, false, false, false, true, false, false] },
            { id: "enfermeiroTrabalho", nome: "Enfermeiro do trabalho", valores: [0, 0, 0, 0, 0, 0, 1, 0], tempoParcial: [false, false, false, false, false, false, true, false] },
            { id: "medicoTrabalho", nome: "Médico do trabalho", valores: [0, 0, 0, 0, 1, 1, 1, 1], tempoParcial: [false, false, false, false, true, true, false, true] }
          ]
        },
        {
          grau: 2,
          profissionais: [
            { id: "tecnicoSeguranca", nome: "Técnico de segurança do trabalho", valores: [0, 0, 0, 1, 1, 2, 5, 1], tempoParcial: [false, false, false, false, false, false, false, false] },
            { id: "engenheiroSeguranca", nome: "Engenheiro de segurança do trabalho", valores: [0, 0, 0, 0, 1, 1, 1, 1], tempoParcial: [false, false, false, false, true, false, false, true] },
            { id: "auxiliarTecnicoEnfermagem", nome: "Auxiliar ou técnico de enfermagem do trabalho", valores: [0, 0, 0, 0, 1, 1, 1, 1], tempoParcial: [false, false, false, false, false, false, false, false], substituivel: [false, false, false, false, true, true, false, false] },
            { id: "enfermeiroTrabalho", nome: "Enfermeiro do trabalho", valores: [0, 0, 0, 0, 0, 0, 1, 0], tempoParcial: [false, false, false, false, false, false, false, false] },
            { id: "medicoTrabalho", nome: "Médico do trabalho", valores: [0, 0, 0, 0, 1, 1, 1, 1], tempoParcial: [false, false, false, false, true, false, false, false] }
          ]
        },
        {
          grau: 3,
          profissionais: [
            { id: "tecnicoSeguranca", nome: "Técnico de segurança do trabalho", valores: [0, 1, 2, 3, 4, 6, 8, 3], tempoParcial: [false, false, false, false, false, false, false, false] },
            { id: "engenheiroSeguranca", nome: "Engenheiro de segurança do trabalho", valores: [0, 0, 0, 1, 1, 1, 2, 1], tempoParcial: [false, false, false, true, false, false, false, false] },
            { id: "auxiliarTecnicoEnfermagem", nome: "Auxiliar ou técnico de enfermagem do trabalho", valores: [0, 0, 0, 0, 1, 1, 1, 1], tempoParcial: [false, false, false, false, false, false, false, false], substituivel: [false, false, false, false, true, false, false, false] },
            { id: "enfermeiroTrabalho", nome: "Enfermeiro do trabalho", valores: [0, 0, 0, 0, 0, 1, 1, 0], tempoParcial: [false, false, false, false, false, false, false, false] },
            { id: "medicoTrabalho", nome: "Médico do trabalho", valores: [0, 0, 0, 1, 1, 1, 2, 1], tempoParcial: [false, false, false, true, false, false, false, false] }
          ]
        },
        {
          grau: 4,
          profissionais: [
            { id: "tecnicoSeguranca", nome: "Técnico de segurança do trabalho", valores: [1, 2, 3, 4, 5, 8, 10, 3], tempoParcial: [false, false, false, false, false, false, false, false] },
            { id: "engenheiroSeguranca", nome: "Engenheiro de segurança do trabalho", valores: [0, 1, 1, 1, 1, 2, 3, 1], tempoParcial: [false, true, true, false, false, false, false, false] },
            { id: "auxiliarTecnicoEnfermagem", nome: "Auxiliar ou técnico de enfermagem do trabalho", valores: [0, 0, 0, 1, 1, 1, 1, 1], tempoParcial: [false, false, false, false, false, false, false, false], substituivel: [false, false, false, true, true, false, false, false] },
            { id: "enfermeiroTrabalho", nome: "Enfermeiro do trabalho", valores: [0, 0, 0, 0, 0, 1, 1, 0], tempoParcial: [false, false, false, false, false, false, false, false] },
            { id: "medicoTrabalho", nome: "Médico do trabalho", valores: [0, 1, 1, 1, 1, 2, 3, 1], tempoParcial: [false, true, true, false, false, false, false, false] }
          ]
        }
      ],
      notas: [
        "Tempo parcial (*): engenheiro de segurança, médico e enfermeiro do trabalho dedicam no mínimo 15 horas por semana; em tempo integral, no mínimo 30 horas por semana, durante o horário de expediente (item 4.3.7 da NR-4).",
        "Técnico de segurança do trabalho e auxiliar ou técnico de enfermagem do trabalho dedicam 44 horas por semana às atividades do SESMT, observada a legislação e as normas coletivas sobre duração do trabalho (item 4.3.5).",
        "Onde há marca (***), o empregador pode optar por contratar um enfermeiro do trabalho em tempo parcial em substituição ao auxiliar ou técnico de enfermagem do trabalho.",
        "Acima de 5.000 trabalhadores, o dimensionamento total considera a faixa de 3.501 a 5.000 acrescida do dimensionamento de cada grupo de 4.000 ou fração acima de 2.000.",
        "Hospitais, ambulatórios, maternidades, casas de saúde e repouso, clínicas e estabelecimentos similares com mais de 500 trabalhadores devem contratar um enfermeiro do trabalho em tempo integral.",
        "A obrigação começa em 50 trabalhadores no grau de risco 4, em 101 no grau 3 e em 501 nos graus 1 e 2; abaixo disso, o Anexo II não exige profissional, sem prejuízo das modalidades regionalizada, estadual e compartilhada previstas na norma."
      ]
    },

    cipa: {
      id: "cipa",
      titulo: "Dimensionamento da CIPA (NR-5)",
      descricao: "Membros efetivos e suplentes por grau de risco e faixa de empregados no estabelecimento, conforme o Quadro I da NR-5. Os números valem para cada lado da comissão: o mesmo quantitativo de representantes dos empregados (eleitos) e de representantes do empregador (designados).",
      fonte: {
        nome: "Ministério do Trabalho e Emprego — NR-5, Quadro I (redação da Portaria MTP nº 422, de 7 de outubro de 2021, com a alteração da Portaria MTP nº 4.219, de 20 de dezembro de 2022)",
        url: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-5-nr-5"
      },
      faixas: [
        { rotulo: "0 a 19", min: 0, max: 19 },
        { rotulo: "20 a 29", min: 20, max: 29 },
        { rotulo: "30 a 50", min: 30, max: 50 },
        { rotulo: "51 a 80", min: 51, max: 80 },
        { rotulo: "81 a 100", min: 81, max: 100 },
        { rotulo: "101 a 120", min: 101, max: 120 },
        { rotulo: "121 a 140", min: 121, max: 140 },
        { rotulo: "141 a 300", min: 141, max: 300 },
        { rotulo: "301 a 500", min: 301, max: 500 },
        { rotulo: "501 a 1.000", min: 501, max: 1000 },
        { rotulo: "1.001 a 2.500", min: 1001, max: 2500 },
        { rotulo: "2.501 a 5.000", min: 2501, max: 5000 },
        { rotulo: "5.001 a 10.000", min: 5001, max: 10000 },
        { rotulo: "Acima de 10.000: acrescentar para cada grupo de 2.500", min: 10001, max: null, adicional: true }
      ],
      // efetivos/suplentes por faixa, na mesma ordem de "faixas". Zero = faixa sem CIPA.
      graus: [
        { grau: 1, efetivos: [0, 0, 0, 0, 1, 1, 1, 1, 2, 4, 5, 6, 8, 1], suplentes: [0, 0, 0, 0, 1, 1, 1, 1, 2, 3, 4, 5, 6, 1] },
        { grau: 2, efetivos: [0, 0, 0, 1, 1, 2, 2, 3, 4, 5, 6, 8, 10, 1], suplentes: [0, 0, 0, 1, 1, 1, 1, 2, 3, 4, 5, 6, 8, 1] },
        { grau: 3, efetivos: [0, 1, 1, 2, 2, 2, 3, 4, 5, 6, 8, 10, 12, 2], suplentes: [0, 1, 1, 1, 1, 1, 2, 2, 4, 4, 6, 8, 8, 2] },
        { grau: 4, efetivos: [0, 1, 2, 3, 3, 4, 4, 4, 5, 6, 9, 11, 13, 2], suplentes: [0, 1, 1, 2, 2, 2, 2, 3, 4, 5, 7, 8, 10, 2] }
      ],
      notas: [
        "A CIPA é constituída por estabelecimento. O grau de risco segue a classificação do Anexo I da NR-4, pelo CNAE.",
        "A comissão é paritária: some o mesmo número de representantes do empregador para chegar ao total de integrantes.",
        "Abaixo do quantitativo do Quadro I, a organização nomeia um representante entre os empregados para auxiliar nas ações de prevenção, nas condições da NR-5; o MEI é dispensado dessa nomeação.",
        "O mandato dos membros eleitos é de um ano, permitida uma reeleição. O treinamento antes da posse tem carga horária mínima conforme o grau de risco: 8 horas (grau 1), 12 horas (grau 2), 16 horas (grau 3) e 20 horas (grau 4)."
      ]
    },

    multaNr28: {
      id: "multa-nr28",
      titulo: "Gradação de multas (NR-28)",
      descricao: "Faixas de multa por número de empregados, grau de infração (I1 a I4) e tipo da infração: segurança do trabalho (S) ou medicina do trabalho (M), conforme o Anexo I da NR-28. O grau e o tipo de cada item de norma constam do Anexo II da NR-28.",
      fonte: {
        nome: "Ministério do Trabalho e Emprego — NR-28, Anexo I e item 28.3.1.1 (texto atualizado, última modificação pela Portaria MTE nº 104, de 29 de janeiro de 2026)",
        url: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-28-atualizada-2026.pdf"
      },
      unidade: "Valores tabelados do Anexo I da NR-28 (o título do anexo traz a gradação em BTN; o item 28.3.1.1 expressa os valores máximos em UFIR). A conversão para reais e o reajuste anual aplicável devem ser conferidos no texto oficial e na regulamentação vigente das multas administrativas trabalhistas.",
      faixas: [
        { rotulo: "1 a 10", min: 1, max: 10 },
        { rotulo: "11 a 25", min: 11, max: 25 },
        { rotulo: "26 a 50", min: 26, max: 50 },
        { rotulo: "51 a 100", min: 51, max: 100 },
        { rotulo: "101 a 250", min: 101, max: 250 },
        { rotulo: "251 a 500", min: 251, max: 500 },
        { rotulo: "501 a 1.000", min: 501, max: 1000 },
        { rotulo: "Mais de 1.000", min: 1001, max: null }
      ],
      // Cada grau traz pares [mínimo, máximo] por faixa, na mesma ordem de "faixas".
      seguranca: {
        I1: [[630, 729], [730, 830], [831, 936], [964, 1104], [1105, 1241], [1242, 1374], [1375, 1507], [1508, 1646]],
        I2: [[1129, 1393], [1394, 1664], [1665, 1935], [1936, 2200], [2201, 2471], [2472, 2748], [2749, 3020], [3021, 3284]],
        I3: [[1691, 2091], [2092, 2495], [2496, 2898], [2899, 3302], [3303, 3718], [3719, 4121], [4122, 4525], [4526, 4929]],
        I4: [[2252, 2792], [2793, 3334], [3335, 3876], [3877, 4418], [4419, 4948], [4949, 5490], [5491, 6033], [6034, 6304]]
      },
      medicina: {
        I1: [[378, 428], [429, 498], [499, 580], [581, 662], [663, 744], [745, 826], [827, 906], [907, 990]],
        I2: [[676, 839], [840, 1002], [1003, 1166], [1167, 1324], [1325, 1482], [1483, 1646], [1647, 1810], [1811, 1973]],
        I3: [[1015, 1254], [1255, 1500], [1501, 1746], [1747, 1986], [1987, 2225], [2226, 2471], [2472, 2717], [2718, 2957]],
        I4: [[1350, 1680], [1681, 1998], [1999, 2320], [2321, 2648], [2649, 2976], [2977, 3297], [3298, 3618], [3619, 3782]]
      },
      reincidencia: {
        descricao: "Em caso de reincidência, embaraço ou resistência à fiscalização, emprego de artifício ou simulação com o objetivo de fraudar a lei, a multa é aplicada no valor máximo previsto no item 28.3.1.1 da NR-28, na forma do parágrafo único do art. 201 da CLT (não se trata de multiplicador sobre a faixa).",
        segurancaUfir: 6304,
        medicinaUfir: 3782
      },
      notas: [
        "O Anexo IA da NR-28 traz gradação própria, em reais, para as multas específicas do trabalho portuário (NR-29); ela não está reproduzida nesta calculadora.",
        "Desde a Portaria MTE nº 104/2026, o item 28.3.3 da NR-28 prevê reajuste anual dos valores de multa na forma do art. 634, § 2º, da CLT e da portaria que regula os parâmetros das multas administrativas trabalhistas — conferir no texto oficial o parâmetro monetário vigente antes de estimar valor em reais.",
        "Nas atividades rurais abrangidas pelo item 28.3.2, a sanção segue o critério do art. 18 da Lei nº 5.889/1973 — conferir no texto oficial."
      ]
    },

    taxas: {
      id: "taxas-tf-tg",
      titulo: "Taxa de frequência (TF) e taxa de gravidade (TG)",
      descricao: "Indicadores clássicos de acidentes: a TF mede quantos acidentes ocorrem por milhão de horas-homem de exposição ao risco; a TG mede o peso desses acidentes em dias perdidos e debitados por milhão de horas-homem.",
      fonte: {
        nome: "ABNT NBR 14280 — Cadastro de acidente do trabalho: procedimento e classificação (norma técnica; consultar o texto da ABNT para o quadro completo de dias a debitar)"
      },
      tf: {
        nome: "Taxa de frequência (TF)",
        formula: "TF = (número de acidentes × 1.000.000) ÷ horas-homem de exposição ao risco",
        observacao: "Calcular separadamente para acidentes com afastamento e sem afastamento, mantendo o mesmo critério entre períodos para permitir comparação."
      },
      tg: {
        nome: "Taxa de gravidade (TG)",
        formula: "TG = ((dias perdidos + dias debitados) × 1.000.000) ÷ horas-homem de exposição ao risco",
        observacao: "Dias perdidos são os dias corridos de afastamento, excetuados o dia do acidente e o dia do retorno. Dias debitados são os valores do quadro da NBR 14280 para morte e incapacidade permanente."
      },
      horasHomem: "Horas-homem de exposição ao risco: soma das horas efetivamente trabalhadas por todos os empregados no período, incluindo horas extras e excluindo férias, folgas e afastamentos.",
      diasDebitados: [
        { lesao: "Morte", dias: 6000 },
        { lesao: "Incapacidade permanente total", dias: 6000 },
        { lesao: "Perda de visão de ambos os olhos em um só acidente", dias: 6000 },
        { lesao: "Membro superior: do cotovelo até a articulação do ombro (inclusive)", dias: 4500 },
        { lesao: "Membro inferior: acima do joelho", dias: 4500 },
        { lesao: "Membro superior: acima do punho até o cotovelo (exclusive)", dias: 3600 },
        { lesao: "Mão, no punho (carpo)", dias: 3000 },
        { lesao: "Membro inferior: acima do tornozelo até a articulação do joelho (exclusive)", dias: 3000 },
        { lesao: "Perda da audição de ambos os ouvidos em um só acidente", dias: 3000 },
        { lesao: "Pé, no tornozelo (tarso)", dias: 2400 },
        { lesao: "Perda de visão de um olho", dias: 1800 },
        { lesao: "Perda da audição de um ouvido", dias: 600 }
      ],
      notas: [
        "Resumo dos principais valores do quadro de dias a debitar da NBR 14280; perdas de dedos e demais lesões seguem o quadro completo da norma — conferir no texto oficial da ABNT.",
        "Lesão permanente não prevista no quadro recebe percentual de 6.000 dias conforme parecer médico, nos termos da norma."
      ]
    }
  },

  /* ===================== CALENDÁRIO ===================== */
  calendario: [
    {
      data: "1978-06-08",
      tipo: "vigencia",
      titulo: "Portaria MTb nº 3.214 aprova as Normas Regulamentadoras",
      descricao: "Marco de origem das NRs de segurança e medicina do trabalho, regulamentando o capítulo da CLT sobre o tema.",
      fonte: { nome: "Ministério do Trabalho e Emprego — NR-4", url: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-4-nr-4" }
    },
    {
      data: "2022-01-03",
      tipo: "vigencia",
      titulo: "Entram em vigor o GRO/PGR da NR-1, a nova NR-5 e a nova NR-17",
      descricao: "O gerenciamento de riscos ocupacionais da NR-1, a CIPA da NR-5 (Portaria MTP nº 422/2021) e a ergonomia da NR-17 (Portaria MTP nº 423/2021) passam a valer na mesma data, de forma integrada.",
      fonte: { nome: "Revista Proteção — NR-17, cinco anos depois", url: "https://protecao.com.br/noticias/geral/nr-17-cinco-anos-depois-o-que-revelam-12-511-autos-de-infracao-de-ergonomia/" }
    },
    {
      data: "2022-11-10",
      tipo: "vigencia",
      titulo: "Nova redação da NR-4 (SESMT) entra em vigor",
      descricao: "Portaria MTP nº 2.318, de 3 de agosto de 2022, publicada no DOU de 12 de agosto de 2022, com vigência 90 dias após a publicação; os SESMT em funcionamento deveriam ser redimensionados a partir de 2 de janeiro de 2023.",
      fonte: { nome: "Ministério do Trabalho e Emprego — Portaria MTP nº 2.318/2022", url: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/sst-portarias/2022/portaria-mtp-no-2-318-nova-nr-04.pdf" }
    },
    {
      data: "2023-03-20",
      tipo: "vigencia",
      titulo: "CIPA passa a ser Comissão Interna de Prevenção de Acidentes e de Assédio",
      descricao: "A Portaria MTP nº 4.219, de 20 de dezembro de 2022, adapta a NR-5 à Lei nº 14.457/2022: novo nome e atribuições de prevenção e combate ao assédio, com vigência a partir de 20 de março de 2023.",
      fonte: { nome: "Ministério do Trabalho e Emprego — NR-5", url: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-5-nr-5" }
    },
    {
      data: "2026-05-26",
      tipo: "vigencia",
      titulo: "Fatores de risco psicossociais entram expressamente no GRO da NR-1",
      descricao: "Passa a vigorar o capítulo 1.5 da NR-1 na redação da Portaria MTE nº 1.419/2024, com vigência adiada pela Portaria MTE nº 765/2025: o gerenciamento de riscos deve incluir os fatores de risco psicossociais relacionados ao trabalho, considerados nas condições de trabalho nos termos da NR-17.",
      fonte: { nome: "Ministério do Trabalho e Emprego — NR-1 (Portarias MTE nº 1.419/2024 e nº 765/2025)" }
    },
    {
      data: "2026-12-08",
      tipo: "revisao",
      titulo: "CTPP delibera mudanças na NR-18 e na NR-38",
      descricao: "Reunião da Comissão Tripartite Paritária Permanente de 8 e 9 de dezembro de 2026: na NR-18, prazos para proteção de argamassadeiras e proteção contra correntes residuais (DR) em máquinas estacionárias; na NR-38, redação mais ampla para calçados de proteção na limpeza urbana, com oito meses para implementação. Os textos ainda serão publicados por portaria.",
      fonte: { nome: "Fundacentro", url: "https://www.gov.br/fundacentro/pt-br/comunicacao/noticias/noticias/2026/dezembro/ctpp-traz-pautas-sobre-escala-5x2-e-nrs-18-e-38" }
    },
    {
      data: "2026-12-16",
      tipo: "revisao",
      titulo: "MTE aprova revisar a NR-20 para operações com caminhões-tanque",
      descricao: "Relatório de Análise de Impacto Regulatório aprova criar requisitos específicos para carregamento e descarregamento de combustíveis com caminhões-tanque. Ainda não há data para a mudança valer; o tema está programado para a reunião da CTPP de setembro de 2027.",
      fonte: { nome: "Revista Proteção", url: "https://protecao.com.br/destaque/nr-20-mte-aprova-revisao-para-operacoes-com-caminhoes-tanque/" }
    },
    {
      data: "2026-12-17",
      tipo: "decisao",
      titulo: "STF prorroga por 90 dias a suspensão das sanções da NR-1 sobre fatores psicossociais",
      descricao: "Decisão do relator nas ações que contestam as regras da NR-1 sobre fatores de risco psicossocial relacionados ao trabalho prorroga a suspensão de multas e outras sanções. A norma continua vigente e a obrigação de identificar, avaliar e controlar esses riscos no PGR permanece; o que segue suspenso é a eficácia punitiva dos itens questionados.",
      fonte: { nome: "JOTA, republicado por Servelatti & Sanchez", url: "https://advogadoembirigui.com.br/jota-jornalismo-feedmendonca-prorroga-suspensao-de-multas-por-descumprimento-de-norma-sobre-saude-mentallucas-mendes/" }
    },
    {
      data: "2026-12-23",
      tipo: "prazo",
      titulo: "Começa a nova prorrogação de 90 dias da suspensão das multas da NR-1",
      descricao: "A prorrogação decidida no STF passa a valer em 23 de dezembro de 2026 e vai até março de 2027, enquanto segue a tentativa de conciliação sobre os itens de fatores psicossociais da NR-1.",
      fonte: { nome: "JOTA, republicado por Servelatti & Sanchez", url: "https://advogadoembirigui.com.br/jota-jornalismo-feedmendonca-prorroga-suspensao-de-multas-por-descumprimento-de-norma-sobre-saude-mentallucas-mendes/" }
    },
    {
      data: "2027-01-03",
      tipo: "vigencia",
      titulo: "NR-17 completa cinco anos da redação atual",
      descricao: "A redação da NR-17 aprovada pela Portaria MTP nº 423/2021, vigente desde 3 de janeiro de 2022, completa cinco anos, com a Avaliação Ergonômica Preliminar (AEP) e a Análise Ergonômica do Trabalho (AET) integradas ao GRO/PGR.",
      fonte: { nome: "Revista Proteção — NR-17, cinco anos depois", url: "https://protecao.com.br/noticias/geral/nr-17-cinco-anos-depois-o-que-revelam-12-511-autos-de-infracao-de-ergonomia/" }
    },
    {
      data: "2027-03-01",
      tipo: "revisao",
      titulo: "Agenda regulatória da CTPP: NR-1, NR-4 e NR-22 em março de 2027",
      descricao: "Pauta prevista na agenda regulatória de 2027 divulgada após a reunião da CTPP de dezembro de 2026 (mês previsto; confirmar a data da reunião no calendário oficial).",
      fonte: { nome: "Fundacentro", url: "https://www.gov.br/fundacentro/pt-br/comunicacao/noticias/noticias/2026/dezembro/ctpp-traz-pautas-sobre-escala-5x2-e-nrs-18-e-38" }
    },
    {
      data: "2027-09-01",
      tipo: "revisao",
      titulo: "Agenda regulatória da CTPP: revisão geral da NR-11 e da NR-20 em setembro de 2027",
      descricao: "Pauta prevista na agenda regulatória de 2027, incluindo a revisão da NR-20 com o tema dos caminhões-tanque (mês previsto; confirmar a data da reunião no calendário oficial).",
      fonte: { nome: "Fundacentro", url: "https://www.gov.br/fundacentro/pt-br/comunicacao/noticias/noticias/2026/dezembro/ctpp-traz-pautas-sobre-escala-5x2-e-nrs-18-e-38" }
    }
  ],

  /* ===================== COMPARADOR ANTES x DEPOIS ===================== */
  comparador: [
    {
      nr: "NR-1",
      titulo: "Fatores de risco psicossociais no gerenciamento de riscos",
      antes: "O GRO/PGR tratava dos riscos de agentes físicos, químicos e biológicos, de acidentes e dos fatores ergonômicos, sem menção expressa aos fatores psicossociais relacionados ao trabalho.",
      depois: "Desde 26 de maio de 2026, o capítulo 1.5 da NR-1 (Portaria MTE nº 1.419/2024, vigência adiada pela Portaria MTE nº 765/2025) determina considerar as condições de trabalho nos termos da NR-17, incluindo os fatores de risco psicossociais relacionados ao trabalho, no inventário de riscos e no plano de ação do PGR. Em dezembro de 2026, o STF prorrogou por 90 dias, a partir de 23 de dezembro, a suspensão das multas e sanções ligadas a esses itens, mantida a obrigação.",
      fonte: { nome: "Ministério do Trabalho e Emprego — NR-1; JOTA (decisão do STF)", url: "https://advogadoembirigui.com.br/jota-jornalismo-feedmendonca-prorroga-suspensao-de-multas-por-descumprimento-de-norma-sobre-saude-mentallucas-mendes/" }
    },
    {
      nr: "NR-5",
      titulo: "CIPA também de prevenção e combate ao assédio",
      antes: "Comissão Interna de Prevenção de Acidentes, voltada à prevenção de acidentes e doenças decorrentes do trabalho, com dimensionamento por grupamentos de setores econômicos.",
      depois: "A redação da Portaria MTP nº 422/2021, vigente desde 3 de janeiro de 2022, dimensiona a CIPA por grau de risco e número de empregados (Quadro I). Com a Lei nº 14.457/2022 e a Portaria MTP nº 4.219/2022, desde 20 de março de 2023 é a Comissão Interna de Prevenção de Acidentes e de Assédio, com atribuições e treinamento voltados também à prevenção e ao combate ao assédio sexual e a outras formas de violência no trabalho.",
      fonte: { nome: "Ministério do Trabalho e Emprego — NR-5", url: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-5-nr-5" }
    },
    {
      nr: "NR-17",
      titulo: "Ergonomia com AEP para todos e AET nas situações previstas",
      antes: "A análise ergonômica do trabalho era o instrumento central, sem a etapa preliminar integrada ao gerenciamento de riscos.",
      depois: "Desde 3 de janeiro de 2022 (Portaria MTP nº 423/2021), a Avaliação Ergonômica Preliminar (AEP) identifica perigos e subsidia as medidas de prevenção, com resultados integrados ao inventário de riscos do PGR; a Análise Ergonômica do Trabalho (AET), estudo aprofundado com etapas definidas, é exigida nas situações previstas na norma, como quando a AEP indica a necessidade ou quando o acompanhamento de saúde sugere causa ligada ao trabalho.",
      fonte: { nome: "Ministério do Trabalho e Emprego — NR-17 (Portaria MTP nº 423/2021)" }
    },
    {
      nr: "NR-4",
      titulo: "SESMT com modalidades e dedicação semanal dos profissionais",
      antes: "Dimensionamento pelo antigo Quadro II, com tempo parcial de no mínimo três horas por dia para engenheiro, médico e enfermeiro do trabalho e SESMT comum entre empresas.",
      depois: "A redação da Portaria MTP nº 2.318/2022, vigente desde novembro de 2022, organiza o SESMT nas modalidades individual, regionalizado, estadual e compartilhado, dimensiona pelo maior grau de risco entre a atividade principal e a preponderante e fixa a dedicação semanal: 44 horas para técnico de segurança e auxiliar ou técnico de enfermagem; mínimo de 15 horas (tempo parcial) ou 30 horas (tempo integral) para engenheiro, médico e enfermeiro do trabalho. O registro é feito em sistema eletrônico no portal gov.br.",
      fonte: { nome: "Ministério do Trabalho e Emprego — Portaria MTP nº 2.318/2022 (nova NR-4)", url: "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/sst-portarias/2022/portaria-mtp-no-2-318-nova-nr-04.pdf" }
    }
  ],

  /* ===================== CHECKLISTS ===================== */
  checklists: [
    {
      id: "inspecao-de-epi",
      titulo: "Inspeção de EPI",
      descricao: "Verificação periódica dos equipamentos de proteção individual em uso, conforme a NR-6: fornecimento gratuito, CA válido, conservação e substituição.",
      itens: [
        "O EPI é o indicado para o risco da tarefa, conforme o inventário de riscos do PGR?",
        "O Certificado de Aprovação (CA) está válido e corresponde ao modelo em uso?",
        "O equipamento está íntegro, sem trincas, cortes, deformações ou partes faltantes?",
        "Tiras, fivelas, elásticos e ajustes funcionam e o EPI está ajustado ao trabalhador?",
        "Lentes, viseiras e filtros estão limpos e sem riscos que prejudiquem a visão ou a respiração?",
        "Luvas e calçados estão sem furos, rasgos ou desgaste excessivo da sola e do revestimento?",
        "Protetores auriculares estão limpos, com vedação adequada e sem ressecamento?",
        "O trabalhador sabe usar, higienizar e guardar o EPI e foi treinado para isso?",
        "Há registro de entrega, com data, modelo, CA e assinatura do trabalhador?",
        "EPI danificado, extraviado ou vencido foi substituído de imediato, sem custo ao trabalhador?",
        "Há estoque de reposição dos tamanhos e modelos usados no setor?",
        "Desvios encontrados foram registrados com responsável e prazo de correção?"
      ]
    },
    {
      id: "dds",
      titulo: "Diálogo Diário de Segurança (DDS)",
      descricao: "Roteiro curto para a conversa de segurança antes da jornada: tema do dia, riscos da tarefa e compromisso da equipe.",
      itens: [
        "Tema do dia definido a partir dos riscos reais das tarefas programadas?",
        "Local e horário permitem participação de toda a equipe, sem pressa?",
        "Riscos principais da tarefa apresentados em linguagem simples, com exemplos do setor?",
        "Medidas de controle e EPIs exigidos reforçados antes do início do trabalho?",
        "Mudanças do dia comunicadas: novas tarefas, equipes, equipamentos ou áreas interditadas?",
        "Espaço aberto para a equipe relatar condições inseguras e quase acidentes?",
        "Compromisso do dia fechado com a equipe: o que cada um vai fazer diferente?",
        "Presença registrada e desvios relatados encaminhados ao responsável, com prazo?"
      ]
    },
    {
      id: "apr",
      titulo: "Análise Preliminar de Risco (APR)",
      descricao: "Análise da tarefa antes da execução: etapas, perigos, riscos, controles e responsáveis, integrada ao gerenciamento de riscos da NR-1.",
      itens: [
        "Tarefa, local, data, equipe e responsável pela análise identificados?",
        "Etapas da tarefa descritas na ordem real de execução?",
        "Perigos de cada etapa levantados: queda, choque, corte, projeção, calor, químicos, ergonomia?",
        "Quem pode ser atingido foi considerado, incluindo terceiros e equipes vizinhas?",
        "Riscos avaliados e priorizados conforme o critério adotado no PGR?",
        "Controles definidos na hierarquia: eliminar, substituir, proteção coletiva, organização do trabalho e, por último, EPI?",
        "EPIs, ferramentas e equipamentos necessários listados e conferidos?",
        "Necessidade de permissão de trabalho, bloqueio de energias ou isolamento da área verificada?",
        "Plano de emergência e comunicação definidos para a tarefa?",
        "Equipe orientada sobre a APR antes de começar e ciente do direito de interromper diante de risco grave e iminente?",
        "Responsáveis e prazos das ações registrados e acompanhados até o fechamento?"
      ]
    },
    {
      id: "permissao-trabalho-em-altura",
      titulo: "Permissão de Trabalho em Altura (NR-35)",
      descricao: "Autorização formal para trabalho acima de 2 metros do nível inferior, com risco de queda: análise de risco, sistemas de proteção e resgate previstos.",
      itens: [
        "Análise de risco da atividade realizada e permissão de trabalho emitida, quando aplicável?",
        "Trabalhadores capacitados, autorizados e com aptidão avaliada para trabalho em altura?",
        "Condições do local avaliadas: acesso, ancoragens, superfícies, obstáculos e área abaixo isolada e sinalizada?",
        "Proteção coletiva priorizada: guarda-corpo, redes ou plataformas onde forem viáveis?",
        "Sistema de proteção individual contra quedas completo, compatível e inspecionado: cinturão, talabarte ou trava-quedas e conectores?",
        "Ponto de ancoragem definido, resistente e posicionado para limitar a queda e o efeito pêndulo?",
        "Ferramentas e materiais amarrados ou transportados sem risco de queda sobre pessoas?",
        "Condições climáticas verificadas: vento, chuva e raios dentro dos limites seguros?",
        "Equipe de resgate, equipamentos e comunicação previstos antes do início?",
        "Tempo de exposição e pausas organizados, com hidratação disponível?",
        "Permissão encerrada ao fim do trabalho, com registro de ocorrências e desvios?"
      ]
    },
    {
      id: "ordem-de-servico-integracao",
      titulo: "Ordem de serviço e integração de novo trabalhador",
      descricao: "Informação dos riscos da função e das medidas de prevenção, conforme a NR-1, e acolhimento seguro de quem está começando.",
      itens: [
        "Ordem de serviço da função elaborada com os riscos ocupacionais e as medidas de prevenção?",
        "Procedimentos de trabalho, proibições e condutas em emergência apresentados ao trabalhador?",
        "EPIs da função entregues gratuitamente, com treinamento de uso, guarda e conservação?",
        "Exame admissional realizado e ASO emitido antes do início das atividades?",
        "Treinamentos obrigatórios da função programados ou concluídos, com registro?",
        "Apresentação do local: rotas de fuga, extintores, saídas de emergência e ponto de encontro?",
        "CIPA, SESMT e canais de comunicação de riscos e de assédio apresentados?",
        "Direito de interromper a atividade diante de risco grave e iminente explicado?",
        "Acompanhamento nos primeiros dias definido, com trabalhador experiente de referência?",
        "Assinatura do trabalhador na ordem de serviço e nos registros de treinamento arquivada?"
      ]
    }
  ],

  /* ===================== BANCO DE TEMAS DE DDS ===================== */
  dds: [
    { tema: "Uso correto do EPI", nr: "NR-6", roteiro: ["EPI só protege se for o certo para o risco e estiver bem ajustado.", "Antes de começar, confira integridade, tiras e vedação do seu equipamento.", "EPI danificado ou vencido: pare e peça a substituição, sem custo para você.", "Guarde limpo e no local certo; EPI jogado no chão perde a proteção."] },
    { tema: "Trabalho em altura: ancoragem sempre", nr: "NR-35", roteiro: ["Acima de 2 metros com risco de queda, cinturão conectado o tempo todo.", "Confira o ponto de ancoragem antes de subir: ele segura a sua queda?", "Ferramenta solta em altura vira projétil: amarre ou desça com segurança.", "Vento forte, chuva ou raio: trabalho em altura espera."] },
    { tema: "Bloqueio e etiquetagem de energias (LOTO)", nr: "NR-10 e NR-12", roteiro: ["Máquina desligada não é máquina segura: energia acumulada também machuca.", "Bloqueie, etiquete e teste a ausência de energia antes de intervir.", "Só quem bloqueou retira o próprio cadeado.", "Na dúvida sobre uma fonte de energia, chame o responsável antes de abrir."] },
    { tema: "Espaço confinado: nunca entrar sem permissão", nr: "NR-33", roteiro: ["Tanque, silo e galeria podem ter ar sem oxigênio ou gás tóxico, sem cheiro de aviso.", "Entrada só com permissão, teste da atmosfera e vigia do lado de fora.", "Vigia não entra para resgatar: ele aciona a equipe de resgate.", "Sentiu tontura ou mal-estar perto da abertura? Afaste-se e avise."] },
    { tema: "Movimentação de cargas com empilhadeira", nr: "NR-11", roteiro: ["Pedestre e empilhadeira não dividem o mesmo espaço sem atenção redobrada.", "Nunca passe sob carga suspensa, nem por um segundo.", "Operador: buzine nas esquinas, respeite a capacidade e baixe a carga ao estacionar.", "Carga instável ou mal amarrada não sai do lugar."] },
    { tema: "Levantamento manual de peso", nr: "NR-17", roteiro: ["Planeje o caminho antes de levantar: livre, curto e sem degrau surpresa.", "Dobre os joelhos, mantenha a carga perto do corpo e evite girar o tronco.", "Peso demais para um só? Peça ajuda ou use carrinho e talha.", "Dor nas costas que se repete é sinal para procurar o serviço de saúde."] },
    { tema: "Proteção das mãos em máquinas", nr: "NR-12", roteiro: ["Proteção retirada para ganhar tempo é o caminho mais curto para o acidente.", "Mão nunca entra na zona de perigo com a máquina em movimento.", "Luva perto de parte girante pode ser puxada: use só o EPI indicado para a tarefa.", "Viu proteção solta ou danificada? Pare e comunique."] },
    { tema: "Produtos químicos e FDS", nr: "NR-26", roteiro: ["Antes de usar um produto novo, leia o rótulo e a Ficha de Dados de Segurança.", "Pictograma no rótulo avisa o perigo: corrosivo, inflamável, tóxico.", "Nunca misture produtos sem orientação: a reação pode liberar gás perigoso.", "Produto sem rótulo não se usa; devolva para identificação."] },
    { tema: "Ruído e proteção auditiva", nr: "NR-15 e NR-6", roteiro: ["Perda auditiva por ruído é silenciosa e não tem volta.", "Protetor auricular só funciona bem colocado, durante todo o tempo de exposição.", "Tirar o protetor por poucos minutos no ruído alto já reduz muito a proteção.", "Zumbido ou dificuldade para ouvir após o turno: avise o serviço de saúde."] },
    { tema: "Calor e hidratação", nr: "NR-15 e NR-21", roteiro: ["Trabalho sob calor pede água antes da sede, em goles frequentes.", "Faça as pausas previstas e procure sombra nos intervalos.", "Tontura, náusea e pele muito quente são sinais de alerta: pare e peça ajuda.", "Roupa leve e proteção contra o sol fazem parte do trabalho a céu aberto."] },
    { tema: "Organização e limpeza do posto de trabalho", nr: "NR-1 e NR-8", roteiro: ["Piso com óleo, cabo atravessado e material no corredor são acidente esperando hora.", "Guardou, limpou, liberou a passagem: a tarefa só termina assim.", "Saída de emergência e extintor nunca ficam bloqueados.", "Viu vazamento ou piso danificado? Sinalize e comunique na hora."] },
    { tema: "Eletricidade: só pessoal autorizado", nr: "NR-10", roteiro: ["Quadro elétrico não é lugar de improviso nem de curiosidade.", "Fio desencapado, tomada quente ou cheiro de queimado: afaste-se e avise a manutenção.", "Água e eletricidade não se misturam: mãos e piso secos ao operar equipamentos.", "Extensão sobrecarregada esquenta e pode iniciar incêndio."] },
    { tema: "Prevenção e combate a incêndio", nr: "NR-23", roteiro: ["Saiba onde ficam o extintor mais próximo e a rota de fuga do seu setor.", "Extintor certo para cada classe de fogo; na dúvida, evacue e acione o alarme.", "Nunca use elevador em incêndio e não volte para buscar objetos.", "Material inflamável longe de fonte de ignição, sempre."] },
    { tema: "Escavações e valas", nr: "NR-18", roteiro: ["Parede de vala sem escoramento pode desabar sem aviso.", "Ninguém entra em escavação sem liberação do responsável.", "Material escavado fica afastado da borda, para não cair sobre a equipe.", "Chuva mudou o terreno? A escavação precisa ser reavaliada."] },
    { tema: "Andaimes seguros", nr: "NR-18 e NR-35", roteiro: ["Andaime só se usa montado completo, nivelado e com guarda-corpo.", "Nada de subir pelo lado de fora ou improvisar tábua como plataforma.", "Rodízio travado e base firme antes de qualquer pessoa subir.", "Material sobre o andaime só o necessário para o trabalho do momento."] },
    { tema: "Soldagem e trabalho a quente", nr: "NR-18 e NR-34", roteiro: ["Faísca de solda alcança longe: retire ou proteja o que pode pegar fogo.", "Máscara, luvas e avental são parte da tarefa, não enfeite.", "Cilindro de gás sempre em pé, amarrado e longe do calor.", "Terminou a solda? Confira o local antes de sair: brasa escondida incendeia depois."] },
    { tema: "Riscos biológicos e perfurocortantes", nr: "NR-32", roteiro: ["Agulha usada vai direto para a caixa de perfurocortantes, sem reencapar.", "Caixa cheia até o limite se fecha e se troca; nunca se esvazia para reusar.", "Luvas e higiene das mãos protegem você e o próximo paciente.", "Acidente com material biológico: lave, comunique e procure atendimento na hora."] },
    { tema: "Ergonomia no posto de trabalho", nr: "NR-17", roteiro: ["Cadeira, mesa e tela ajustadas ao seu corpo, não o contrário.", "Pausas curtas e mudança de postura ao longo do turno previnem dor.", "Repetição e força ao mesmo tempo pedem rodízio e atenção redobrada.", "Desconforto que persiste deve ser relatado: a avaliação ergonômica começa pela escuta."] },
    { tema: "Assédio e respeito no trabalho", nr: "NR-5", roteiro: ["Brincadeira que humilha não é brincadeira: é violência no trabalho.", "A CIPA também atua na prevenção e no combate ao assédio.", "Quem presencia pode acolher, não rir junto e orientar sobre os canais de denúncia.", "Respeito é condição de segurança: equipe que confia, comunica o risco."] },
    { tema: "Saúde mental e organização do trabalho", nr: "NR-1 e NR-17", roteiro: ["Sobrecarga constante, meta impossível e falta de clareza adoecem como qualquer outro risco.", "Fatores psicossociais fazem parte do gerenciamento de riscos da empresa.", "Percebeu que a demanda não cabe no turno? Comunique antes de virar exaustão.", "Cuidar da pausa e do descanso também é prevenção."] },
    { tema: "Comunicação de quase acidentes", nr: "NR-1", roteiro: ["Quase acidente é aviso gratuito: ele mostra onde o acidente mora.", "Relatar não é dedurar; é proteger o próximo turno.", "Descreva o que aconteceu, onde e o que pode ser feito para não repetir.", "Quem comunica condição insegura ajuda a empresa a corrigir antes da lesão."] },
    { tema: "Direito de recusa ao risco grave e iminente", nr: "NR-1", roteiro: ["Diante de risco grave e iminente, você pode interromper a atividade.", "Comunique imediatamente o responsável e aguarde a avaliação.", "Ninguém deve ser punido por proteger a própria vida.", "Voltar ao trabalho só depois que o risco for controlado."] },
    { tema: "Inflamáveis: armazenamento e manuseio", nr: "NR-20", roteiro: ["Combustível só em recipiente apropriado, identificado e fechado.", "Longe de calor, faísca e chama: vapor inflamável não se vê.", "Derramou? Contenha, ventile e avise; nunca lave para o ralo.", "Aterramento e equipotencialização evitam faísca na transferência."] },
    { tema: "Trânsito interno e pedestres", nr: "NR-11 e NR-38", roteiro: ["Use as faixas e caminhos de pedestres, mesmo no trajeto curto.", "Olho no celular e ouvido tampado tiram a sua atenção do veículo que se aproxima.", "Motorista: velocidade interna é de manobra, não de rua.", "Colete refletivo onde houver circulação de veículos e máquinas."] },
    { tema: "Proteção respiratória", nr: "NR-6 e NR-9", roteiro: ["Poeira e fumo que você não vê também atingem o pulmão.", "Respirador precisa vedar no rosto: barba na área de vedação quebra a proteção.", "Filtro certo para cada contaminante e troca no prazo indicado.", "Guardou sujo ou amassado, perdeu a eficácia: limpe e armazene corretamente."] },
    { tema: "Ferramentas manuais", nr: "NR-12", roteiro: ["Ferramenta certa para cada serviço: improviso machuca e estraga.", "Cabo trincado, lâmina cega ou ponta deformada: retire de uso.", "Corte sempre para longe do corpo e com a peça firme.", "Terminou, guardou: ferramenta no chão é tropeço e corte esperando."] },
    { tema: "Trabalho com agrotóxicos", nr: "NR-31", roteiro: ["Aplicação só com capacitação, EPI completo e produto identificado.", "Respeite o período de reentrada na área tratada.", "Nunca coma, beba ou fume durante o manuseio.", "Embalagem vazia tem destino próprio: nunca reutilize para água ou alimento."] },
    { tema: "Coleta de resíduos e limpeza urbana", nr: "NR-38", roteiro: ["Saco pesado ou com vidro aparente se manuseia com cuidado redobrado.", "Nunca corra atrás do veículo coletor nem viaje de forma improvisada.", "Luvas, calçado de proteção e colete refletivo fazem parte do uniforme de segurança.", "Seringa e material cortante no lixo comum são risco para toda a equipe: comunique."] },
    { tema: "Exames ocupacionais e ASO", nr: "NR-7", roteiro: ["Exame admissional, periódico, de retorno e demissional protegem a sua saúde e o seu direito.", "Conte ao médico os sintomas reais: exame não é prova para esconder problema.", "O ASO registra aptidão e riscos avaliados; seus dados clínicos são sigilosos.", "Mudou de função e de risco? O exame de mudança de riscos ocupacionais deve ser feito."] },
    { tema: "Sinalização de segurança", nr: "NR-26", roteiro: ["Placa, cor e faixa no piso comunicam risco antes da palavra.", "Área sinalizada e isolada não se atravessa por atalho.", "Rótulo de produto químico segue o GHS: pictograma e frase de perigo orientam o uso.", "Sinalização apagada ou caída deve ser comunicada para reposição."] }
  ]
};
