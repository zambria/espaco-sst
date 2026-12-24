// Podcast "Segurança em Cinco Minutos" — um episódio por NR (série completa: 38 episódios, incluindo as revogadas NR-2 e NR-27).
// Para adicionar um episódio novo: copie o mp3 para a pasta audio/ e
// acrescente um objeto nesta lista. As NRs sem episódio aparecem
// automaticamente como "em breve" na página do podcast.
window.PODCAST = {
  serie: "Segurança em Cinco Minutos",
  descricao: "Um episódio curto para cada Norma Regulamentadora — as 36 vigentes e as 2 revogadas, com o motivo da revogação — direto ao ponto, do jeito que cai em prova e em entrevista. Com Rafael e Marina.",
  episodios: [
    {
      nr: 1,
      titulo: "NR-1: a norma que organiza o jogo",
      arquivo: "audio/nr01-seguranca-em-cinco-minutos.mp3",
      duracao: "5min17s",
      data: "2026-12-13",
      topicos: [
        "O que a NR-1 regulamenta e por que ela é a base de todas as outras",
        "GRO × PGR: o processo vivo e o documento que o registra",
        "Inventário de riscos e plano de ação, as duas peças do PGR",
        "Direitos e deveres de empregador e trabalhador, ordem de serviço",
        "Direito de recusa diante de risco grave e iminente",
        "Riscos psicossociais no gerenciamento de riscos",
        "Na prática: o auxiliar de SST no inventário de riscos de um depósito"
      ],
      perguntas: [
        "Qual é a diferença entre GRO e PGR?",
        "Quais são as duas peças principais do PGR, e para que serve cada uma?",
        "Em que situação o trabalhador pode exercer o direito de recusa, e ele pode ser punido por isso?"
      ]
    },
    {
      nr: 2,
      revogada: true,
      titulo: "NR-2 (revogada): a inspeção prévia que acabou",
      arquivo: "audio/nr02-seguranca-em-cinco-minutos.mp3",
      duracao: "6min06s",
      data: "2026-12-13",
      topicos: [
        "O que era a Inspeção Prévia: aprovação das instalações antes de abrir",
        "Certificado de Aprovação de Instalações (CAI) e declaração de instalações",
        "Por que caiu: norma parada desde 1983 e sem estrutura para inspecionar todo estabelecimento novo",
        "Revogação pela Portaria SEPRT nº 915/2019, na revisão e desburocratização das NRs",
        "O que vale hoje: GRO/PGR da NR-1 desde o primeiro dia, levantamento preliminar de perigos",
        "Pegadinha: CAI não é obrigação atual; são 36 NRs vigentes de 38 numeradas"
      ],
      perguntas: [
        "O que a NR-2 exigia, e qual documento era emitido depois da inspeção?",
        "Qual portaria revogou a NR-2, em que ano, e em que contexto?",
        "Hoje, o que substitui a inspeção prévia quando um estabelecimento novo vai começar a funcionar?"
      ]
    },
    {
      nr: 3,
      titulo: "NR-3: Embargo e Interdição",
      arquivo: "audio/nr03-seguranca-em-cinco-minutos.mp3",
      duracao: "5min49s",
      data: "2026-12-13",
      topicos: [
        "Grave e iminente risco: conceito e caracterização",
        "Diferença entre embargo (obra) e interdição (atividade, máquina, setor ou estabelecimento)",
        "Auditor fiscal do trabalho: quem decreta, termo e relatório técnico",
        "Excesso de risco: consequência, probabilidade e risco de referência",
        "Salários durante a paralisação e levantamento da medida",
        "Recurso administrativo em dez dias",
        "Exemplo prático: empilhadeira com freio falhando interditada num depósito"
      ],
      perguntas: [
        "qual é a diferença entre embargo e interdição?",
        "quem pode decretar essas medidas, e com base em quê?",
        "durante a paralisação, o trabalhador recebe salário? E como a empresa consegue o levantamento da medida?"
      ]
    },
    {
      nr: 4,
      titulo: "NR-4: SESMT — Serviços Especializados em Segurança e Medicina do Trabalho",
      arquivo: "audio/nr04-seguranca-em-cinco-minutos.mp3",
      duracao: "5min43s",
      data: "2026-12-13",
      topicos: [
        "Dimensionamento: número de empregados e grau de risco (1 a 4)",
        "Grau de risco válido: maior entre atividade principal e preponderante",
        "Os cinco profissionais do SESMT e suas jornadas",
        "Atribuições ligadas ao PGR, à CIPA e ao PCMSO",
        "Modalidades: individual, regionalizado, estadual e compartilhado",
        "Registro eletrônico no portal gov.br e terceirização",
        "Exemplo prático: empresa de grau de risco 3 com 120 empregados"
      ],
      perguntas: [
        "quais são as duas variáveis do dimensionamento do SESMT, e qual grau de risco vale?",
        "quais são os cinco profissionais que podem compor o SESMT?",
        "onde é feito o registro do SESMT hoje, e qual é a relação dele com a CIPA e com o PGR?"
      ]
    },
    {
      nr: 5,
      titulo: "NR-5: CIPA — Comissão Interna de Prevenção de Acidentes e de Assédio",
      arquivo: "audio/nr05-seguranca-em-cinco-minutos.mp3",
      duracao: "5min46s",
      data: "2026-12-13",
      topicos: [
        "Nome atual com 'e de Assédio' e prevenção da violência no trabalho",
        "Dimensionamento por estabelecimento e representante da NR-5",
        "Composição paritária: designados e eleitos em voto secreto",
        "Presidente, vice-presidente e mandato de um ano com uma reeleição",
        "Estabilidade do eleito: da candidatura até um ano após o mandato",
        "Reuniões mensais, SIPAT, mapa de riscos e treinamento de 8 a 20 horas",
        "Exemplo prático: renovação da CIPA e apoio ao processo eleitoral"
      ],
      perguntas: [
        "qual é o nome atual completo da CIPA, e o que mudou com ele?",
        "quem indica o presidente, quem escolhe o vice-presidente, e quanto dura o mandato dos eleitos?",
        "desde quando até quando vale a estabilidade do empregado eleito, e que tipo de dispensa ela veda?"
      ]
    },
    {
      nr: 6,
      titulo: "NR-6: EPI — Equipamento de Proteção Individual",
      arquivo: "audio/nr06-seguranca-em-cinco-minutos.mp3",
      duracao: "5min41s",
      data: "2026-12-13",
      topicos: [
        "Definição de EPI e o Certificado de Aprovação (CA)",
        "Hierarquia da prevenção: proteção coletiva antes do EPI",
        "Quando o EPI deve ser fornecido",
        "Obrigações da organização: fornecer, treinar, fiscalizar, repor e higienizar",
        "Obrigações do empregado no uso, guarda e comunicação de defeitos",
        "Ficha de registro de fornecimento do EPI",
        "Exemplo prático: operadores sem luva e com bota desgastada no descarregamento"
      ],
      perguntas: [
        "o que é o cê á, e por que um equipamento sem cê á não pode ser utilizado como EPI?",
        "na hierarquia da prevenção, quem vem antes, a proteção coletiva ou o EPI? E em que situações o EPI deve ser fornecido?",
        "cite três obrigações da organização e duas do empregado em relação ao EPI."
      ]
    },
    {
      nr: 7,
      titulo: "NR-7: PCMSO — Programa de Controle Médico de Saúde Ocupacional",
      arquivo: "audio/nr07-seguranca-em-cinco-minutos.mp3",
      duracao: "5min33s",
      data: "2026-12-13",
      topicos: [
        "Objetivo preventivo do PCMSO e ligação com o inventário de riscos do PGR",
        "Os cinco exames: admissional, periódico, retorno, mudança de riscos e demissional",
        "ASO: aptidão sem diagnóstico e sigilo do prontuário",
        "Médico do trabalho responsável e custeio pelo empregador",
        "Relatório analítico anual e retorno ao PGR",
        "Exemplo prático: organização da semana de exames periódicos no depósito"
      ],
      perguntas: [
        "de onde o PCMSO tira os riscos que ele deve acompanhar?",
        "quais são os cinco exames obrigatórios, e em que momento cada um acontece?",
        "o que o á ésse ó informa para a empresa, e o que ele não pode revelar?"
      ]
    },
    {
      nr: 8,
      titulo: "NR-8: Edificações",
      arquivo: "audio/nr08-seguranca-em-cinco-minutos.mp3",
      duracao: "5min52s",
      data: "2026-12-13",
      topicos: [
        "Requisitos das edificações para segurança e conforto",
        "Pé-direito: remissão ao código de obras local e os 3 metros da CLT",
        "Pisos sem saliências ou depressões e aberturas protegidas",
        "Escadas, rampas, cargas suportadas e antiderrapante",
        "Guarda-corpo e rodapé nos andares acima do solo",
        "Proteção contra intempéries: fogo, umidade, calor e ruído",
        "Exemplo prático: vistoria predial num centro de distribuição"
      ],
      perguntas: [
        "a NR-8 fixa a altura do pé-direito e do guarda-corpo, ou ela remete a outra regra?",
        "o que a norma exige dos pisos, das aberturas e das escadas e rampas?",
        "contra o que a edificação precisa proteger o trabalhador, na parte das intempéries?"
      ]
    },
    {
      nr: 9,
      titulo: "NR-9: Avaliação e Controle das Exposições a Agentes Físicos, Químicos e Biológicos",
      arquivo: "audio/nr09-seguranca-em-cinco-minutos.mp3",
      duracao: "5min30s",
      data: "2026-12-13",
      topicos: [
        "Fim do PPRA: o PGR da NR-1 gerencia os riscos",
        "Agentes físicos, químicos e biológicos",
        "Análise preliminar e avaliação qualitativa ou quantitativa",
        "Limites de tolerância da NR-15 e nível de ação",
        "Hierarquia de controle: fonte, EPC, medidas administrativas e EPI por último",
        "Registro no inventário de riscos, plano de ação e ligação com o PCMSO",
        "Exemplo prático: avaliação de ruído numa área de corte"
      ],
      perguntas: [
        "a NR-9 ainda cria o PPRA? Se não, quem gerencia os riscos hoje?",
        "qual é a diferença entre avaliação qualitativa e quantitativa, e com que limites a gente compara o resultado?",
        "qual é a ordem da hierarquia de controle, e por que o EPI fica por último?"
      ]
    },
    {
      nr: 10,
      titulo: "NR-10: Segurança em Instalações e Serviços em Eletricidade",
      arquivo: "audio/nr10-seguranca-em-cinco-minutos.mp3",
      duracao: "5min47s",
      data: "2026-12-13",
      topicos: [
        "Choque elétrico e arco elétrico",
        "Desenergização como medida coletiva prioritária: os seis passos",
        "Zonas de risco, controlada e livre",
        "Qualificado, habilitado, capacitado e autorizado",
        "Curso básico de 40 horas, reciclagem bienal e curso complementar do SEP",
        "Prontuário das instalações acima de 75 kW e proibição de adornos",
        "Exemplo prático: papel do auxiliar numa manutenção de quadro elétrico"
      ],
      perguntas: [
        "quais são os seis passos da desenergização, na ordem?",
        "qual é a diferença entre zona de risco e zona controlada, e quem pode entrar nelas?",
        "quanto dura o curso básico, de quanto em quanto tempo é a reciclagem, e qual é o seu papel, como auxiliar, num serviço elétrico?"
      ]
    },
    {
      nr: 11,
      titulo: "NR-11: Transporte, Movimentação, Armazenagem e Manuseio de Materiais",
      arquivo: "audio/nr11-seguranca-em-cinco-minutos.mp3",
      duracao: "5min31s",
      data: "2026-12-13",
      topicos: [
        "Equipamentos de movimentação e carga máxima visível",
        "Operador de empilhadeira: treinamento, cartão com foto e validade de um ano",
        "Buzina, vias demarcadas e separação de pedestres",
        "Armazenagem: capacidade do piso, saídas livres e afastamento de 50 cm da parede",
        "Empilhamento estável e pilhas de sacos",
        "Transporte manual de sacos até 60 metros e limites de peso da CLT",
        "Exemplo prático: ronda num centro de distribuição de materiais de construção"
      ],
      perguntas: [
        "o que o operador de empilhadeira precisa ter, e qual é a validade do cartão dele?",
        "quais são as regras principais da armazenagem, incluindo o afastamento mínimo da parede?",
        "qual é o limite de distância para o transporte manual de um saco, e de onde vem o limite de sessenta quilos?"
      ]
    },
    {
      nr: 12,
      titulo: "NR-12: Segurança no Trabalho em Máquinas e Equipamentos",
      arquivo: "audio/nr12-seguranca-em-cinco-minutos.mp3",
      duracao: "5min59s",
      data: "2026-12-13",
      topicos: [
        "Prioridade: proteção coletiva, medidas administrativas e proteção individual",
        "Proteções fixas e móveis e dispositivos de intertravamento nas zonas de perigo",
        "Arranjo físico, circulação e parada de emergência",
        "Manutenção registrada por profissional habilitado ou qualificado",
        "Bloqueio e etiquetagem (LOTO) e energia zero",
        "Capacitação dos operadores e inventário de máquinas",
        "Exemplo prático: vistoria na oficina com esmeril, furadeira, serra e prensa"
      ],
      perguntas: [
        "qual é a diferença entre proteção fixa e proteção móvel, e o que o intertravamento faz?",
        "como funciona o bloqueio e a etiquetagem numa manutenção?",
        "quem pode operar e manter a máquina, e o que a norma exige de capacitação e de inventário?"
      ]
    },
    {
      nr: 13,
      titulo: "NR-13: Caldeiras, Vasos de Pressão, Tubulações e Tanques Metálicos de Armazenamento",
      arquivo: "audio/nr13-seguranca-em-cinco-minutos.mp3",
      duracao: "5min29s",
      data: "2026-12-13",
      topicos: [
        "Pressão como energia acumulada e risco de explosão",
        "Categorias das caldeiras (A e B) e dos vasos de pressão (1 a 5)",
        "Inspeções inicial, periódica e extraordinária",
        "PLH — Profissional Legalmente Habilitado",
        "Prontuário, placa, registro de segurança, manual e PMTA",
        "Válvula de segurança, manômetro e grave e iminente risco",
        "Exemplo prático: controle de prazos e documentos de caldeira e vasos de ar comprimido"
      ],
      perguntas: [
        "por que um equipamento sob pressão é risco de explosão, e não só de vazamento?",
        "quais são os três tipos de inspeção de segurança da NR-13, e quando acontece cada um?",
        "quem é o pê éle agá, e qual é o papel do auxiliar de SST diante de uma caldeira ou de um vaso de pressão?"
      ]
    },
    {
      nr: 14,
      titulo: "NR-14: Fornos",
      arquivo: "audio/nr14-seguranca-em-cinco-minutos.mp3",
      duracao: "5min31s",
      data: "2026-12-13",
      topicos: [
        "Construção sólida e revestimento refratário",
        "Calor radiante dentro dos limites de tolerância da NR-15",
        "Local de instalação, acúmulo de gases e chaminé",
        "Escadas e plataformas de acesso seguras",
        "Fornos a combustível gasoso ou líquido: proteção contra explosão e retrocesso da chama",
        "Manutenção só com o forno frio e EPI térmico",
        "Exemplo prático: ronda numa cerâmica com degrau solto, parede quente e cheiro de gás"
      ],
      perguntas: [
        "para que serve o revestimento refratário, e qual norma define o limite do calor que pode escapar?",
        "quais são as duas proteções exigidas nos fornos a combustível gasoso ou líquido?",
        "por que o local de instalação e a chaminé são itens de segurança, e não só de projeto?"
      ]
    },
    {
      nr: 15,
      titulo: "NR-15: Atividades e Operações Insalubres",
      arquivo: "audio/nr15-seguranca-em-cinco-minutos.mp3",
      duracao: "5min48s",
      data: "2026-12-13",
      topicos: [
        "O que é insalubridade e limite de tolerância",
        "Os três jeitos de enquadramento nos anexos da norma",
        "Laudo de caracterização por engenheiro de segurança ou médico do trabalho",
        "Adicional de 10%, 20% ou 40% sobre o salário mínimo, sem soma de agentes",
        "Fim do adicional com a eliminação ou neutralização do risco",
        "Prevenir (NR-9 e PGR) x caracterizar (NR-15) x LTCAT previdenciário",
        "Exemplo prático: avaliação de ruído numa serralheria como auxiliar de SST"
      ],
      perguntas: [
        "quais são os três graus de insalubridade, os percentuais e sobre qual base eles incidem?",
        "quem pode caracterizar a insalubridade por laudo, e o que acontece com o adicional se o risco for eliminado ou neutralizado?",
        "qual é a diferença entre prevenir, com NR-9 e PGR, e caracterizar, com a NR-15?"
      ]
    },
    {
      nr: 16,
      titulo: "NR-16: Atividades e Operações Perigosas",
      arquivo: "audio/nr16-seguranca-em-cinco-minutos.mp3",
      duracao: "5min51s",
      data: "2026-12-13",
      topicos: [
        "Risco acentuado: explosivos, inflamáveis, energia elétrica e radiações ionizantes",
        "Segurança pessoal ou patrimonial, agentes de trânsito e trabalho em motocicleta",
        "Exposição permanente ou intermitente, nunca apenas eventual, e área de risco",
        "Adicional único de 30% sobre o salário-base, sem graus",
        "Laudo de caracterização e exceção das pequenas quantidades de inflamáveis",
        "Não acumulação com o adicional de insalubridade: vale o mais favorável",
        "Exemplo prático: ronda em depósito com tanque de combustível para a frota"
      ],
      perguntas: [
        "quais atividades a NR-16 considera perigosas? Tenta listar sem olhar.",
        "qual é o percentual do adicional, sobre qual base ele incide, e ele tem graus como a insalubridade?",
        "o trabalhador pode receber periculosidade e insalubridade juntas? Se não pode, o que acontece?"
      ]
    },
    {
      nr: 17,
      titulo: "NR-17: Ergonomia",
      arquivo: "audio/nr17-seguranca-em-cinco-minutos.mp3",
      duracao: "5min50s",
      data: "2026-12-13",
      topicos: [
        "Ideia central: adaptar o trabalho ao trabalhador",
        "Avaliação ergonômica preliminar registrada, integrada ao PGR, e quando a AET é exigida",
        "Levantamento, transporte e descarga de cargas",
        "Mobiliário, máquinas e ferramentas e condições ambientais de conforto",
        "Organização do trabalho: ritmo, metas e pausas como prevenção",
        "Anexo de teleatendimento e telemarketing",
        "Exemplo prático: dor no ombro e nas costas na separação de um centro de distribuição"
      ],
      perguntas: [
        "qual é a ideia central da NR-17, adaptar o quê a quem?",
        "qual é a diferença entre a avaliação ergonômica preliminar e a AET, e em que situações a AET é exigida?",
        "além do mobiliário, quais frentes a norma avalia, como cargas, condições ambientais e organização do trabalho?"
      ]
    },
    {
      nr: 18,
      titulo: "NR-18: Segurança e Saúde na Indústria da Construção",
      arquivo: "audio/nr18-seguranca-em-cinco-minutos.mp3",
      duracao: "5min40s",
      data: "2026-12-13",
      topicos: [
        "PGR da obra no lugar do antigo PCMAT, com regra de transição",
        "Projetos do canteiro reunidos no PGR, atualizado a cada etapa, e áreas de vivência",
        "Proteção coletiva contra quedas antes da individual: guarda-corpo e rodapé",
        "Andaimes, escadas e plataformas com projeto, capacitação e liberação",
        "Escavações e instalações elétricas temporárias sem gambiarra",
        "Capacitação admissional, periódica e específica por função",
        "Exemplo prático: vistoria semanal do canteiro como auxiliar de SST"
      ],
      perguntas: [
        "o que substituiu o pê cê eme á tê, e o antigo ainda vale em alguma situação?",
        "o que o PGR da obra reúne além do inventário de riscos e do plano de ação, e com que frequência ele é atualizado?",
        "por que a proteção coletiva contra quedas vem antes da individual, e quais são os elementos do guarda-corpo com rodapé?"
      ]
    },
    {
      nr: 19,
      titulo: "NR-19: Explosivos",
      arquivo: "audio/nr19-seguranca-em-cinco-minutos.mp3",
      duracao: "6min02s",
      data: "2026-12-13",
      topicos: [
        "Fabricação, manuseio, armazenamento e transporte, com fiscalização do Exército",
        "PGR com fatores de risco de incêndio e explosão",
        "Depósitos e paióis: paredes duplas, ventilação, sinalização e monitoramento",
        "Tabelas de Quantidades e Distâncias, depósito barricado, ocupação de 60% e 70 cm até o teto",
        "Incompatibilidade: separar explosivos de iniciadores, pólvoras e fogos de artifício",
        "Proibições no manuseio e regras de transporte por agência reguladora",
        "Exemplo prático: vistoria em paiol de pedreira sem manusear explosivo"
      ],
      perguntas: [
        "o que as Tabelas de Quantidades e Distâncias relacionam, e o que muda no depósito barricado?",
        "quais são os limites de ocupação da área e de distância entre teto e topo do empilhamento?",
        "o que é proibido guardar no mesmo depósito que os explosivos, e quais são as proibições no manuseio?"
      ]
    },
    {
      nr: 20,
      titulo: "NR-20: Inflamáveis e Combustíveis",
      arquivo: "audio/nr20-seguranca-em-cinco-minutos.mp3",
      duracao: "5min40s",
      data: "2026-12-13",
      topicos: [
        "Líquido inflamável x combustível pelo ponto de fulgor",
        "Instalações classes 1, 2 e 3 por atividade e capacidade",
        "Prontuário da instalação e análise de riscos com revisão",
        "Capacitação: Iniciação, Básico, Intermediário e Avançados 1 e 2",
        "Controle de fontes de ignição, permissão de trabalho e contenção de vazamentos",
        "NR-20 previne; quem caracteriza periculosidade é a NR-16",
        "Exemplo prático: auxiliar de SST num posto de combustível classe 1"
      ],
      perguntas: [
        "como se dividem as classes um, dois e três, e onde entra o posto de combustível?",
        "quais documentos formam o prontuário da instalação, e quem pode consultá-lo?",
        "qual curso faz quem entra na área sem contato direto com o processo, e o que o trabalho a quente exige antes de começar?"
      ]
    },
    {
      nr: 21,
      titulo: "NR-21: Trabalhos a Céu Aberto",
      arquivo: "audio/nr21-seguranca-em-cinco-minutos.mp3",
      duracao: "5min30s",
      data: "2026-12-13",
      topicos: [
        "Abrigos obrigatórios, ainda que rústicos, contra as intempéries",
        "Medidas especiais contra insolação, calor, frio, umidade e ventos",
        "Norma exige o resultado; a concretização vem da avaliação de riscos no PGR",
        "Profilaxia de endemias em regiões pantanosas ou alagadiças",
        "Alojamento e moradia da família, com distâncias mínimas da casa e das fossas",
        "Relação com a NR-24 e com a NR-31 do trabalho rural",
        "Exemplo prático: equipe de manutenção externa em semana de calor e chuva"
      ],
      perguntas: [
        "o que a NR-21 exige sobre abrigos nos trabalhos a céu aberto?",
        "contra quais agentes as medidas especiais devem proteger o trabalhador?",
        "quais são as distâncias mínimas da moradia para currais e depósitos de esterco, e das fossas negras para o poço e para a casa?"
      ]
    },
    {
      nr: 22,
      titulo: "NR-22: Segurança e Saúde Ocupacional na Mineração",
      arquivo: "audio/nr22-seguranca-em-cinco-minutos.mp3",
      duracao: "5min54s",
      data: "2026-12-13",
      topicos: [
        "Campo de aplicação: subterrânea, céu aberto, garimpos, beneficiamento e pesquisa",
        "GRO e PGR da mineração: atmosfera explosiva, oxigênio, ventilação e respiração",
        "Plano de trânsito, transporte de pessoas e transportadores contínuos",
        "Poeira mineral com sílica: controle na fonte e limite de exposição",
        "Ventilação no subsolo e desmonte com explosivos sob comando do bláster",
        "CIPAMIN, capacitação e Plano de Atendimento a Emergências",
        "Exemplo prático: inspeção da frente de lavra e da britagem em mina a céu aberto"
      ],
      perguntas: [
        "quais atividades entram no campo de aplicação da NR-22?",
        "o que o PGR da mineração deve considerar sobre atmosfera, oxigênio, ventilação e respiração?",
        "como se controla a poeira com sílica na fonte, e qual é o limite de exposição da sílica cristalina na poeira respirável?"
      ]
    },
    {
      nr: 23,
      titulo: "NR-23: Proteção Contra Incêndios",
      arquivo: "audio/nr23-seguranca-em-cinco-minutos.mp3",
      duracao: "5min26s",
      data: "2026-12-13",
      topicos: [
        "Texto vigente curto e principiológico, com remissão à legislação estadual",
        "Informações obrigatórias ao trabalhador: equipamentos, evacuação e alarme",
        "Saídas de emergência sinalizadas, desobstruídas e sem travamento",
        "Porta corta-fogo nas rotas de fuga, sem calçar aberta",
        "Classes de fogo A, B, C, D e K e compatibilidade do agente extintor",
        "Inspeção e manutenção de extintores e brigada com simulados",
        "Exemplo prático: rota de fuga bloqueada e extintor escondido num depósito"
      ],
      perguntas: [
        "o que a NR-23 vigente exige diretamente, e o que ela remete à legislação estadual?",
        "quais são as três informações que todo trabalhador deve receber sobre incêndio e evacuação?",
        "quais são as classes de fogo á, bê, cê, dê e cá, e por que o agente extintor precisa ser compatível?"
      ]
    },
    {
      nr: 24,
      titulo: "NR-24: Condições Sanitárias e de Conforto",
      arquivo: "audio/nr24-seguranca-em-cinco-minutos.mp3",
      duracao: "5min40s",
      data: "2026-12-13",
      topicos: [
        "Dimensionamento pelo turno com maior contingente de trabalhadores",
        "Instalações sanitárias, lavatórios e chuveiros: proporções por trabalhador",
        "Vestiários, armários com tranca e separação da roupa de trabalho",
        "Local de refeições até 30 e acima de 30 trabalhadores",
        "Água potável sem copo coletivo: bebedouro para cada 50 trabalhadores",
        "Alojamento e vestimenta de trabalho gratuita, sem substituir o EPI",
        "Exemplo prático: cálculo das instalações num depósito com 45 pessoas no maior turno"
      ],
      perguntas: [
        "qual turno serve de base para dimensionar todas as instalações da NR-24?",
        "qual é a proporção de instalação sanitária por trabalhadores, e quando o local de refeições precisa ficar fora da área de trabalho?",
        "como deve ser fornecida a água potável, e o que é proibido nesse fornecimento?"
      ]
    },
    {
      nr: 25,
      titulo: "NR-25: Resíduos Industriais",
      arquivo: "audio/nr25-seguranca-em-cinco-minutos.mp3",
      duracao: "5min33s",
      data: "2026-12-13",
      topicos: [
        "O que é resíduo industrial: sólido, líquido ou gasoso, diferente do doméstico",
        "Reduzir a exposição ocupacional e proibição de lançar contaminantes no ambiente de trabalho",
        "Cadeia completa: coleta, acondicionamento, armazenamento, transporte, tratamento e disposição final",
        "Armazenamento seguro: recipiente fechado, rótulo legível e sem incompatíveis",
        "Rejeitos radioativos e resíduos com risco biológico",
        "Capacitação continuada de quem trabalha com resíduos",
        "Exemplo prático: tambores de óleo usado sem rótulo, um vazando na passagem"
      ],
      perguntas: [
        "o que caracteriza um resíduo como industrial, e em quais formas ele pode aparecer?",
        "o que a norma proíbe lançar ou liberar no ambiente de trabalho, e qual é a sequência de etapas até a disposição final?",
        "quem deve ser capacitado, de que forma, e sobre o quê?"
      ]
    },
    {
      nr: 26,
      titulo: "NR-26: Sinalização e Identificação de Segurança",
      arquivo: "audio/nr26-seguranca-em-cinco-minutos.mp3",
      duracao: "5min23s",
      data: "2026-12-13",
      topicos: [
        "Cores de segurança remetidas às normas técnicas oficiais",
        "Significado clássico: vermelho, laranja, amarelo, verde, azul, violeta e branco",
        "Cores das tubulações de líquidos e gases",
        "Classificação de produtos químicos pelo GHS e rótulo preventivo",
        "Ficha de dados de segurança com 16 seções e acesso dos trabalhadores",
        "Treinamento sobre rótulo, ficha, riscos e emergência, sem carga horária fixada",
        "Exemplo prático: borrifador sem rótulo com líquido não identificado na limpeza"
      ],
      perguntas: [
        "onde está a tabela de cores que a NR-26 manda seguir, e o que significam vermelho, laranja, amarelo, verde e azul?",
        "quais elementos o rótulo preventivo do produto perigoso deve conter, e quem elabora a ficha de dados de segurança?",
        "sobre o que o trabalhador deve ser treinado, e a norma fixa a carga horária desse treinamento?"
      ]
    },
    {
      nr: 27,
      revogada: true,
      titulo: "NR-27 (revogada): o registro do técnico continua",
      arquivo: "audio/nr27-seguranca-em-cinco-minutos.mp3",
      duracao: "6min47s",
      data: "2026-12-13",
      topicos: [
        "O que era a NR-27: registro profissional prévio do técnico de segurança no Ministério do Trabalho",
        "Por que caiu: procedimento administrativo não é regra de prevenção para as empresas",
        "Revogação pela Portaria MTE nº 262/2008, que manteve a obrigação e mudou o balcão do registro",
        "Base atual: Lei nº 7.410/1985 e Portaria MTP nº 671/2021",
        "Hoje o registro é pelo SIRPWEB, gratuito, com cartão digital após o deferimento",
        "Pegadinhas: não existe conselho profissional de técnicos; diploma sem registro não habilita"
      ],
      perguntas: [
        "O que a NR-27 regulamentava, e por que ela era diferente das outras normas?",
        "Qual portaria revogou a NR-27, em que ano, e o que ela fez com o registro?",
        "Hoje, onde e como o técnico de segurança faz o registro profissional?"
      ]
    },
    {
      nr: 28,
      titulo: "NR-28: Fiscalização e Penalidades",
      arquivo: "audio/nr28-seguranca-em-cinco-minutos.mp3",
      duracao: "5min14s",
      data: "2026-12-13",
      topicos: [
        "Fiscalização pelo auditor-fiscal do trabalho e auto de infração",
        "Critério da dupla visita: instrução e prazo antes de autuar, com exceções",
        "Termo de notificação: prazo inicial de até 60 dias e prorrogação até 120 dias",
        "Multas pelos Anexos 1 e 2: grau da infração e número de empregados",
        "Embargo e interdição em risco grave e iminente (critérios da NR-3)",
        "Defesa e recurso em 10 dias, com redução de 50% ao renunciar ao recurso",
        "Exemplo prático: receber o auditor numa distribuidora, apresentar PGR, exames, fichas de EPI, treinamentos e atas da CIPA, e acompanhar o plano de correção"
      ],
      perguntas: [
        "O que é o critério da dupla visita, e ele significa que a empresa nunca é multada na primeira inspeção?",
        "Qual é o prazo máximo inicial do termo de notificação, e até onde ele pode ser prorrogado?",
        "Como o valor da multa é definido na NR-28, e o que acontece em caso de risco grave e iminente?"
      ]
    },
    {
      nr: 29,
      titulo: "NR-29: Segurança e Saúde no Trabalho Portuário",
      arquivo: "audio/nr29-seguranca-em-cinco-minutos.mp3",
      duracao: "5min11s",
      data: "2026-12-13",
      topicos: [
        "Trabalhador portuário avulso e o papel do OGMO",
        "SESSTP para o avulso, SESMT para empregados próprios e CPATP paritária",
        "Lingamento de cargas: peso conhecido, acessórios marcados, ângulo máximo de 120 graus e ninguém sobre ou sob a carga",
        "Sinaleiro capacitado e capítulos de contêineres, granéis, cargas perigosas e porões, ligados ao PGR",
        "Plano de Controle de Emergência (PCE) e Plano de Ajuda Mútua (PAM), com simulados",
        "Exemplo prático: conferir capacitação, EPIs, lingas e estropos e isolamento da área antes de descarregar contêineres, retirando estropo cortado de uso"
      ],
      perguntas: [
        "Quem é o trabalhador portuário avulso, e qual é o papel do OGMO?",
        "Qual é a diferença entre o sésse esse tê pê e a cê pê á tê pê?",
        "Cite três regras do lingamento de cargas e diga para que servem o pê cê ê e o pê á eme."
      ]
    },
    {
      nr: 30,
      titulo: "NR-30: Segurança e Saúde no Trabalho Aquaviário",
      arquivo: "audio/nr30-seguranca-em-cinco-minutos.mp3",
      duracao: "5min20s",
      data: "2026-12-13",
      topicos: [
        "Aplicação a embarcações comerciais, vida a bordo e anexo da pesca comercial",
        "PGRTA por embarcação, revisto a cada três anos ou quando necessário",
        "Grupo de Segurança e Saúde no Trabalho a Bordo (GSSTB): obrigatório a partir de 500 de arqueação bruta, sob o comandante",
        "Riscos a bordo: homem ao mar, convés molhado, altura, carga, máquinas, ruído, calor, incêndio e espaços confinados",
        "Sobrevivência e acesso seguro: colete salva-vidas, boia com luz, retinida e convés iluminado e desobstruído",
        "Manutenção com análise de risco e permissão de até 24 horas; altura interrompida por pouca luz, chuva, vento, ondas ou balanço",
        "Exemplo prático: conferir PGRTA da embarcação, grupo constituído e treinado e coletes, registrando acesso obstruído e boia longe do embarque"
      ],
      perguntas: [
        "O PGR tê á é feito por empresa ou por embarcação, e de quanto em quanto tempo ele é revisto?",
        "A partir de quantos de arqueação bruta o grupo de segurança a bordo é obrigatório, e quem responde por ele?",
        "Em que situações o trabalho em altura a bordo deve ser interrompido imediatamente?"
      ]
    },
    {
      nr: 31,
      titulo: "NR-31: Segurança e Saúde no Trabalho Rural",
      arquivo: "audio/nr31-seguranca-em-cinco-minutos.mp3",
      duracao: "5min24s",
      data: "2026-12-13",
      topicos: [
        "Siglas próprias do campo: PGRTR, CIPATR (a partir de 20 empregados) e SESTR (a partir de 51)",
        "PGRTR por estabelecimento, custeado pelo empregador e revisto a cada três anos",
        "Agrotóxicos: exposição direta e indireta, capacitação mínima de 20 horas e proibições de manipulação",
        "Intervalo de reentrada sinalizado, EPI, banho e descontaminação do aplicador",
        "Máquinas agrícolas: proteções, tomada de potência, partida/parada seguras e operador capacitado",
        "Vivência, água potável sem copo coletivo e cuidados com o calor a céu aberto",
        "Exemplo prático: impedir a entrada da equipe em talhão recém-aplicado antes do fim da reentrada e conferir banho e descontaminação"
      ],
      perguntas: [
        "Como se chamam, no campo, o programa de riscos, a comissão e o serviço especializado?",
        "Qual é a capacitação mínima de quem manipula agrotóxico, e o que é o intervalo de reentrada?",
        "A partir de quantos empregados a comissão rural e o serviço especializado rural se tornam obrigatórios?"
      ]
    },
    {
      nr: 32,
      titulo: "NR-32: Segurança e Saúde em Serviços de Saúde",
      arquivo: "audio/nr32-seguranca-em-cinco-minutos.mp3",
      duracao: "5min39s",
      data: "2026-12-13",
      topicos: [
        "Risco biológico e gerenciamento por setor, incluindo limpeza, lavanderia, manutenção e apoio",
        "Lavatório exclusivo para higiene das mãos: luva não substitui a lavagem das mãos",
        "Proibições nos postos: fumar, adornos, lentes de contato, alimentos e bebidas e calçados abertos",
        "Perfurocortantes: descarte por quem usou, em coletor próprio, sem reencape nem desconexão manual de agulhas",
        "Acidente com material biológico: atendimento imediato e comunicação do acidente; vacinação gratuita contra tétano, difteria e hepatite B",
        "Riscos químicos e quimioterápicos, radiações ionizantes, resíduos e barreira na lavanderia",
        "Exemplo prático: numa clínica, corrigir coletor acima do limite, reencape de agulha e limpeza sem luva adequada, registrando e reforçando o treinamento"
      ],
      perguntas: [
        "O que é risco biológico, e por que luva não substitui lavar as mãos?",
        "Quem descarta o perfurocortante, onde ele é descartado, e o que é proibido fazer com a agulha?",
        "Quais vacinas a norma cita nominalmente, e quem paga por elas?"
      ]
    },
    {
      nr: 33,
      titulo: "NR-33: Segurança e Saúde nos Trabalhos em Espaços Confinados",
      arquivo: "audio/nr33-seguranca-em-cinco-minutos.mp3",
      duracao: "5min22s",
      data: "2026-12-13",
      topicos: [
        "Definição: não projetado para ocupação contínua, meios limitados de entrada/saída e atmosfera perigosa existente ou possível",
        "Permissão de Entrada e Trabalho (PET) obrigatória, válida por uma jornada, e papel do responsável técnico",
        "Papéis do supervisor de entrada, do vigia (que nunca entra para resgatar) e do trabalhador autorizado",
        "Medição e monitoramento contínuo da atmosfera: oxigênio entre 19,5% e 23%",
        "Ventilação nunca com oxigênio puro, isolamento/bloqueio de energias, sinalização e cadastro dos espaços",
        "Plano de resgate com equipe capacitada e simulados; capacitação de 16h (autorizado/vigia), 40h (supervisor) e reciclagem anual de 8h",
        "Exemplo prático: acompanhar a limpeza de um reservatório conferindo cadastro, PET, detector, ventilação, vigia e resgate pronto"
      ],
      perguntas: [
        "Quais são os três requisitos que definem um espaço confinado?",
        "O que é a PET, quem emite, e pode haver entrada sem ela?",
        "Qual é o papel do vigia, e por que ele nunca deve entrar para fazer o resgate?"
      ]
    },
    {
      nr: 34,
      titulo: "NR-34: Construção, Reparação e Desmonte Naval",
      arquivo: "audio/nr34-seguranca-em-cinco-minutos.mp3",
      duracao: "5min47s",
      data: "2026-12-13",
      topicos: [
        "Organização no estaleiro: responsável designado, proteções prévias e interrupção se ficar perigoso",
        "Análise Preliminar de Risco (APR) e Permissão de Trabalho (PT) válida só pelo turno; DDS e capacitação de 6h admissional e 4h periódica",
        "Trabalho a quente: inspeção preliminar, proteção contra incêndio, controle de fumos e proibição de cilindro de gás em confinado",
        "Pintura: área isolada, renovação de ar e parada/evacuação a 10% do limite inferior de explosividade",
        "Jateamento sem areia e hidrojateamento de alta pressão com limites de tempo e gatilho sem trava",
        "Movimentação de cargas com operador capacitado, checklist, sinaleiro visível e ninguém sob carga suspensa; desmonte naval e PRE",
        "Exemplo prático: liberar solda de reparo em tanque conferindo APR, PT do turno, ausência de inflamável, cilindro fora, ventilação e DDS"
      ],
      perguntas: [
        "Qual é a diferença entre análise preliminar de risco e permissão de trabalho, e qual é a validade da permissão?",
        "Na pintura, o que acontece a dez por cento do limite inferior de explosividade?",
        "Cite três cuidados da movimentação de cargas."
      ]
    },
    {
      nr: 35,
      titulo: "NR-35: Trabalho em Altura",
      arquivo: "audio/nr35-seguranca-em-cinco-minutos.mp3",
      duracao: "5min32s",
      data: "2026-12-13",
      topicos: [
        "Definição: diferença de nível acima de 2 metros do nível inferior, com risco de queda",
        "Hierarquia do planejamento: evitar, eliminar o risco de queda e minimizar as consequências",
        "Análise de risco e permissão de trabalho para atividade não rotineira, válida só pelo turno",
        "Trabalhador capacitado, apto e formalmente autorizado; capacitação inicial de 8h e reciclagem bienal de 8h, presencial desde 2026",
        "Proteção coletiva primeiro e sistema individual: ancoragem, elemento de ligação e cinturão paraquedista, com impacto máximo de 6 kN",
        "Inspeção dos equipamentos na aquisição, antes de cada trabalho e periódica a cada 12 meses; resgate planejado do trabalhador suspenso",
        "Exemplo prático: acompanhar troca de telha em galpão conferindo análise, permissão, equipe, cinturão, ancoragem e área isolada, suspendendo com vento forte"
      ],
      perguntas: [
        "Qual é a definição de trabalho em altura, e qual é a hierarquia do planejamento?",
        "Quanto dura a capacitação inicial, de quanto em quanto tempo é a reciclagem, e o que mais o trabalhador precisa além de capacitado?",
        "Quais são as três peças do sistema de proteção individual contra quedas, e quando os equipamentos são inspecionados?"
      ]
    },
    {
      nr: 36,
      titulo: "NR-36: Abate e Processamento de Carnes e Derivados",
      arquivo: "audio/nr36-seguranca-em-cinco-minutos.mp3",
      duracao: "5min11s",
      data: "2026-12-13",
      topicos: [
        "Organização do trabalho em frigoríficos: ritmo da linha, repetitividade, frio, piso molhado e carga pesada",
        "Velocidade da linha considerando afiação, limpeza, troca de posto e ajuste do assento; efetivo compatível com a demanda",
        "Pausas psicofisiológicas mínimas por jornada: 20, 45 e 60 minutos, em pausas de 10 a 20 minutos fora da primeira/última hora",
        "Pausa do frio: 20 minutos após 1h40 de trabalho contínuo em ambiente artificialmente frio, sem acumular com a psicofisiológica",
        "Postos com boa postura e assento; rodízio de atividades complementa, mas não substitui, as pausas",
        "Facas com empunhadura apropriada, máquinas conforme anexo e NR-12 e levantamento de cargas com ajudas mecânicas",
        "Exemplo prático: auditar a desossa conferindo escala de pausas, rodízio, empunhadura das facas, EPI e ajuda mecânica nas caixas pesadas"
      ],
      perguntas: [
        "Quais são os tempos mínimos de pausa psicofisiológica conforme a jornada?",
        "Qual é a pausa de quem trabalha em ambiente artificialmente frio, e depois de quanto tempo ela é devida?",
        "O rodízio de atividades pode substituir as pausas previstas na norma? Por quê?"
      ]
    },
    {
      nr: 37,
      titulo: "NR-37: Segurança e Saúde em Plataformas de Petróleo",
      arquivo: "audio/nr37-seguranca-em-cinco-minutos.mp3",
      duracao: "5min15s",
      data: "2026-12-13",
      topicos: [
        "Plataformas fixas e flutuantes: mesmas condições para terceirizados, PGR e PCMSO por plataforma e CIPLAT",
        "Acesso por helicóptero como regra e embarcação só em condições definidas ou emergência; ASO válido para todo o embarque",
        "Treinamentos: básico de 6h antes do primeiro embarque, avançado de 8h na área operacional, briefing a cada embarque, salvatagem e escape de aeronave submersa",
        "Espaço confinado e altura com permissão aprovada pela operadora, em diálogo com NR-33 e NR-35",
        "Plano de Resposta a Emergências (PRE) com simulados, direito de interromper tarefa em risco grave e iminente e remoção aeromédica",
        "Vivência a bordo, detecção de incêndio e gases, substâncias perigosas e movimentação de cargas sem ninguém sob a carga",
        "Exemplo prático: receber equipe de manutenção conferindo ASO, treinamentos e salvatagem, acompanhar briefing, permissão do tanque e DDS"
      ],
      perguntas: [
        "Qual é a regra de acesso à plataforma, e quando a embarcação é admitida?",
        "Quais são os treinamentos exigidos antes e a cada embarque, e de quantas horas é cada um?",
        "O que é o PRE, e qual é o direito do trabalhador diante de risco grave e iminente?"
      ]
    },
    {
      nr: 38,
      titulo: "NR-38: Limpeza Urbana e Manejo de Resíduos Sólidos",
      arquivo: "audio/nr38-seguranca-em-cinco-minutos.mp3",
      duracao: "5min18s",
      data: "2026-12-13",
      topicos: [
        "Coleta, transbordo, varrição, capina, poda, triagem de recicláveis, praias e bueiros: norma de rua",
        "Perfurocortantes escondidos no lixo: luva contra cortantes/perfurantes e PCMSO com vacinas contra tétano e hepatite B",
        "Caminhão coletor compactador: controles laterais, parada de emergência dos dois lados, equipe na lateral e ninguém atrás",
        "Ré só enxergando todos, com câmera e sinal sonoro; plataforma traseira só no setor de coleta, até 10 km/h",
        "Trânsito e céu aberto: varrição no contrafluxo, sinalização, chapéu, protetor solar, capa de chuva e vestimenta refletiva gratuita",
        "Pontos de apoio nas rotas, água potável e fresca, material para as mãos e coleta sem levantar carga acima do ombro; capacitação de 4h teóricas e 4h práticas e primeiros dez dias acompanhado por trabalhador experiente",
        "Exemplo prático: acompanhar rota de madrugada conferindo luva, vestimenta refletiva, câmera, sinal sonoro e parada de emergência, e registrar ponto de apoio longe e água acabando"
      ],
      perguntas: [
        "Por que ninguém fica atrás do caminhão na compactação e na marcha à ré?",
        "O que o Programa de Controle Médico de Saúde Ocupacional prevê para quem lida com lixo e perfurocortantes?",
        "Além do equipamento de proteção individual, o que a empresa garante nas rotas de quem trabalha na rua?"
      ]
    }
  ]
};

// Séries longas com Rafael e Marina. Os áudios ficam em audio-longo/ em
// partes de texto (base64 de Opus) e o player monta o arquivo ao clicar,
// para a página não carregar dezenas de MB de uma vez.
window.PODCAST_SERIES = [
  {
    id: "conversa",
    serie: "SST em Conversa",
    descricao: "Bate-papo livre sobre o que move a Segurança e Saúde no Trabalho: portarias, debates da área, cultura de prevenção e os temas do momento, com exemplos práticos.",
    episodios: [
      {
        titulo: "SST em Conversa 12: quem vive das águas também trabalha — pesca artesanal, sol, rede e o direito de voltar para casa",
        duracao: "32min36s",
        data: "2026-12-24",
        descricao: "A pesca artesanal como trabalho: sol durante toda a jornada, queda na água, esforço ao puxar a rede, cortes, motor, poluição dos rios, mulheres pescadoras, sub-registro de acidentes e seguro-defeso, a partir do Projeto Trabalho Saudável e Seguro na Pesca Artesanal, da Fundacentro com o Ministério do Trabalho e Emprego.",
        partes: ["audio-longo/conversa-12.parte1.b64.txt", "audio-longo/conversa-12.parte2.b64.txt"]
      },
      {
        titulo: "SST em Conversa 11: a obra pequena também é canteiro — CANPAT Construção 2027 e a prevenção que começa antes do primeiro tijolo",
        duracao: "31min36s",
        data: "2026-12-23",
        descricao: "A CANPAT Construção 2027 e a prevenção nas pequenas obras: reforma, casa de dois andares e galpão de bairro também são canteiro de obras para a NR-18, com PGR e responsabilidades desde antes do primeiro tijolo.",
        partes: ["audio-longo/conversa-11.parte1.b64.txt", "audio-longo/conversa-11.parte2.b64.txt"]
      },
      {
        titulo: "SST em Conversa 10: quando o acidente entra na folha — o FAP 2027 e o preço de não prevenir",
        duracao: "35min36s",
        data: "2026-12-22",
        descricao: "O Fator Acidentário de Prevenção na vigência de 2027: como o histórico de acidentes e doenças do trabalho mexe na folha de pagamento das empresas e por que prevenir sai mais barato que pagar o agravamento.",
        partes: ["audio-longo/conversa-10.parte1.b64.txt", "audio-longo/conversa-10.parte2.b64.txt"]
      },
      {
        titulo: "SST em Conversa 09: o mapa de 2027 — as NRs que entram na mesa da CTPP, da empilhadeira ao arquivo empoeirado",
        duracao: "32min13s",
        data: "2026-12-21",
        descricao: "A agenda regulatória da CTPP para 2027: quais Normas Regulamentadoras entram na mesa de discussão, o que cada pauta pode mexer na prática e como se preparar antes de a mudança chegar.",
        partes: ["audio-longo/conversa-09.parte1.b64.txt", "audio-longo/conversa-09.parte2.b64.txt"]
      },
      {
        titulo: "SST em Conversa 08: o fiscal que não bate na porta — déficit de auditores, DET, Khronos e o eSocial da SST",
        duracao: "32min51s",
        data: "2026-12-20",
        descricao: "Fiscalização com déficit de auditores-fiscais, o Domicílio Eletrônico Trabalhista, o sistema Khronos e os eventos de SST do eSocial: como o Estado enxerga a empresa mesmo sem bater na porta.",
        partes: ["audio-longo/conversa-08.parte1.b64.txt", "audio-longo/conversa-08.parte2.b64.txt"]
      },
      {
        titulo: "SST em Conversa 07: noventa dias sem multa não são noventa dias sem risco — STF, NR-1 e os fatores psicossociais",
        duracao: "33min52s",
        data: "2026-12-19",
        descricao: "A decisão do STF que prorrogou por 90 dias a suspensão das sanções ligadas a cinco itens da NR-1 sobre fatores psicossociais: a norma segue vigente, as obrigações continuam e o risco não espera a multa voltar.",
        partes: ["audio-longo/conversa-07.parte1.b64.txt", "audio-longo/conversa-07.parte2.b64.txt"]
      },
      {
        titulo: "SST em Conversa 06: a cadeira que denuncia a empresa — cinco anos de NR-17 e o que 12.511 autos de infração revelam",
        duracao: "30min10s",
        data: "2026-12-18",
        descricao: "Cinco anos da redação atual da NR-17, a norma de ergonomia, pelos números da fiscalização: 12.511 autos de infração e o que eles revelam sobre cadeiras, postos de trabalho e organização do trabalho.",
        partes: ["audio-longo/conversa-06.parte1.b64.txt", "audio-longo/conversa-06.parte2.b64.txt"]
      },
      {
        titulo: "SST em Conversa 05: o tênis do coletor, a argamassadeira e a cabine adiada — o que a CTPP aprovou para a NR-38 e a NR-18",
        duracao: "31min40s",
        data: "2026-12-17",
        descricao: "O que a 31ª Reunião Ordinária da CTPP aprovou para a NR-38, do trabalho de limpeza urbana e manejo de resíduos, e para a NR-18, da construção: calçado do coletor, argamassadeira e prazos que ganharam mais tempo.",
        partes: ["audio-longo/conversa-05.parte1.b64.txt", "audio-longo/conversa-05.parte2.b64.txt"]
      },
      {
        titulo: "SST em Conversa 04: um número de um a quatro pode mudar a equipe de segurança — grau de risco, NR-4 e o futuro do SESMT",
        duracao: "30min28s",
        data: "2026-12-16",
        descricao: "Como o grau de risco de 1 a 4, no Anexo I da NR-4, dimensiona o SESMT e muda a estrutura de prevenção de uma empresa: o que já vale hoje, o que as Notas Técnicas da Fundacentro propõem para atividades com potencial de acidentes ampliados e substâncias cancerígenas, e a distância entre a tabela e a prática.",
        partes: ["audio-longo/conversa-04.parte1.b64.txt", "audio-longo/conversa-04.parte2.b64.txt", "audio-longo/conversa-04.parte3.b64.txt", "audio-longo/conversa-04.parte4.b64.txt"]
      },
      {
        titulo: "SST em Conversa 03: calor extremo não é só desconforto — verão, NR-9 e o direito à sombra e à água fresca",
        duracao: "28min04s",
        data: "2026-12-15",
        descricao: "Com o calor forte do verão, a conversa é sobre exposição ao calor como risco ocupacional: avaliação pela NR-9, aclimatização, sombra, água fresca e a diferença entre pagar adicional e prevenir de verdade.",
        partes: ["audio-longo/conversa-03.parte1.b64.txt", "audio-longo/conversa-03.parte2.b64.txt", "audio-longo/conversa-03.parte3.b64.txt"]
      },
      {
        titulo: "SST em Conversa 02: descanso também é prevenção — a nova jornada que começa em 16 de dezembro",
        duracao: "31min27s",
        data: "2026-12-14",
        descricao: "Descanso, fadiga e jornada de trabalho como temas de prevenção: o que muda com a nova jornada, por que pausa é medida de controle e como isso conversa com o PGR e com a ergonomia.",
        partes: ["audio-longo/conversa-02.parte1.b64.txt", "audio-longo/conversa-02.parte2.b64.txt", "audio-longo/conversa-02.parte3.b64.txt", "audio-longo/conversa-02.parte4.b64.txt"]
      },
      {
        titulo: "SST em Conversa 01: saúde mental no PGR, normas novas e o futuro da prevenção",
        duracao: "31min51s",
        data: "2026-12-13",
        descricao: "Estreia da série: saúde mental e riscos psicossociais no gerenciamento de riscos, atualizações recentes das normas e para onde caminha a prevenção nas empresas.",
        partes: ["audio-longo/conversa-01.parte1.b64.txt", "audio-longo/conversa-01.parte2.b64.txt", "audio-longo/conversa-01.parte3.b64.txt", "audio-longo/conversa-01.parte4.b64.txt"]
      }
    ]
  },
  {
    id: "profundidade",
    serie: "NR em Profundidade",
    descricao: "Uma Norma Regulamentadora por episódio, sem pressa: história, conceitos, exemplos de campo e as armadilhas que mais aparecem na prática e em prova.",
    episodios: [
      {
        titulo: "NR-9 em profundidade: avaliação e controle das exposições ocupacionais",
        duracao: "49min03s",
        data: "2026-12-13",
        descricao: "Mergulho completo na NR-9: agentes físicos, químicos e biológicos, avaliação qualitativa e quantitativa, limites de tolerância, hierarquia de controles e a ligação com o PGR e com o PCMSO.",
        partes: ["audio-longo/nr9-profundidade.parte1.b64.txt", "audio-longo/nr9-profundidade.parte2.b64.txt", "audio-longo/nr9-profundidade.parte3.b64.txt", "audio-longo/nr9-profundidade.parte4.b64.txt", "audio-longo/nr9-profundidade.parte5.b64.txt"]
      }
    ]
  }
];
