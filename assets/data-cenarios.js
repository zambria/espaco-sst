window.CENARIOS = [
  {
    id: "operador-sem-epi",
    titulo: "Operador sem EPI",
    contexto: "Você é o auxiliar de SST em ronda pela área de produção e encontra um operador experiente trabalhando sem óculos de proteção e sem protetor auricular. Ele diz que os equipamentos incomodam e que \"nunca aconteceu nada\" em dez anos de empresa. O supervisor está por perto, mas não diz nada.",
    passos: [
      {
        situacao: "Você se aproxima do operador, que continua trabalhando sem os EPIs e parece irritado com a interrupção. O que você faz primeiro?",
        opcoes: [
          { texto: "Aplicar uma advertência na hora, na frente dos colegas, para servir de exemplo.", feedback: "Punir de imediato, sem conversar, gera resistência e não resolve a causa. A NR-6 exige fiscalização do uso, mas a abordagem deve buscar a adesão do trabalhador — advertência é medida disciplinar da empresa, não o primeiro passo de quem quer mudar comportamento.", boa: false },
          { texto: "Pedir para ele pausar a tarefa, conversar em particular e perguntar por que não está usando os EPIs.", feedback: "Correto. Você interrompe a exposição ao risco e investiga a causa: pode ser desconforto, tamanho errado, EPI danificado ou falta de treinamento. A NR-6 obriga o empregador a fornecer EPI adequado e treinar o trabalhador — entender o motivo é o que permite corrigir de verdade.", boa: true },
          { texto: "Anotar o nome dele e seguir a ronda, para não criar conflito com um funcionário antigo.", feedback: "Você viu o risco e não agiu. Se ele se lesionar, a empresa responde por não fiscalizar o uso do EPI, como exige a NR-6, e a sua omissão fica registrada na ronda. Conflito evitado hoje vira acidente amanhã.", boa: false }
        ]
      },
      {
        situacao: "Na conversa, ele mostra que o óculos está riscado e embaça, e o protetor auricular aperta a ponto de dar dor de cabeça. O que você faz?",
        opcoes: [
          { texto: "Providenciar a troca imediata por modelos adequados, conferir o CA válido e registrar a entrega na ficha de EPI.", feedback: "Correto. EPI danificado ou inadequado não protege e desestimula o uso. A NR-6 exige EPI com Certificado de Aprovação (CA) válido, em perfeito estado, fornecido gratuitamente, com registro de entrega. Trocar e registrar resolve o problema e deixa a evidência em ordem.", boa: true },
          { texto: "Dizer que ele precisa se acostumar, porque o EPI é o padrão comprado para todo mundo.", feedback: "EPI padrão que não serve naquele trabalhador não cumpre a NR-6, que exige adequação ao risco e ao usuário. Insistir no desconforto só garante que ele volte a tirar o equipamento assim que você sair da área.", boa: false },
          { texto: "Liberar ele para trabalhar sem óculos até a próxima compra de EPIs, já que o atual está ruim.", feedback: "Inaceitável. Sem proteção, ele não pode ficar exposto ao risco. Se não há EPI adequado disponível, a tarefa precisa ser reorganizada ou suspensa — nunca executada sem proteção.", boa: false }
        ]
      },
      {
        situacao: "Com os EPIs novos, ele volta ao trabalho protegido. O supervisor, que viu tudo calado, continua sem cobrar a equipe. Como você fecha a ocorrência?",
        opcoes: [
          { texto: "Considerar o caso encerrado, já que o operador agora está de EPI.", feedback: "Resolveu o sintoma, não a causa. Se o supervisor não cobra, outros operadores vão repetir o comportamento e o mesmo operador pode voltar a tirar o EPI. A fiscalização do uso é responsabilidade da liderança direta, não só do SST.", boa: false },
          { texto: "Reclamar do supervisor para a equipe dele, dizendo que ele não se importa com segurança.", feedback: "Expor o supervisor diante da equipe destrói a autoridade dele e a sua relação com a área. Você precisa dele como aliado na cobrança diária — sem ele, o SST sozinho não sustenta o uso de EPI.", boa: false },
          { texto: "Registrar a ocorrência, conversar com o supervisor sobre o papel dele na fiscalização e acompanhar a área nos próximos dias.", feedback: "Correto. O registro alimenta o PGR (NR-1) e mostra padrão de comportamento; a conversa alinha a responsabilidade do supervisor prevista na NR-6; e o acompanhamento confirma se a mudança se sustentou. Segurança se faz com liderança presente, não só com ronda do SST.", boa: true }
        ]
      }
    ],
    debrief: "EPI sem uso quase sempre tem uma causa: desconforto, dano, falta de treinamento ou liderança ausente. A NR-6 distribui responsabilidades — empresa fornece e fiscaliza, trabalhador usa e conserva — e o papel do SST é fazer esse sistema funcionar, não apenas punir. Abordagem respeitosa, troca do equipamento e envolvimento do supervisor resolvem mais que qualquer advertência isolada."
  },
  {
    id: "maquina-sem-protecao",
    titulo: "Máquina sem proteção",
    contexto: "Durante uma inspeção, você percebe que a proteção fixa da correia de um equipamento foi removida e está encostada na parede. O operador diz que a proteção atrapalhava a limpeza e que a máquina \"roda melhor assim\". A produção está a todo vapor e a máquina não pode parar, segundo o encarregado.",
    passos: [
      {
        situacao: "A máquina está em operação com partes móveis expostas, ao alcance das mãos de quem passa. Qual é a sua primeira atitude?",
        opcoes: [
          { texto: "Pedir para o operador ter cuidado redobrado e agendar a recolocação da proteção para a próxima parada programada.", feedback: "Parte móvel exposta é risco grave e iminente de amputação. A NR-12 exige proteções que impeçam o acesso às zonas de perigo — \"cuidado redobrado\" não é medida de proteção e a próxima parada pode chegar depois do acidente.", boa: false },
          { texto: "Fotografar a situação e enviar para o grupo da gerência, aguardando orientação.", feedback: "Registrar é importante, mas aguardar orientação com a máquina rodando mantém pessoas expostas a um risco que pode mutilar em segundos. Primeiro se elimina a exposição; o registro vem em seguida.", boa: false },
          { texto: "Parar a máquina com segurança, bloquear a energia e impedir o uso até a proteção ser recolocada.", feedback: "Correto. Diante de risco grave e iminente, a NR-1 garante a interrupção da atividade e a NR-12 proíbe operar máquina com proteção removida ou neutralizada. Parar e bloquear protege as pessoas e só então se discute prazo e produção.", boa: true }
        ]
      },
      {
        situacao: "O encarregado pressiona: \"É só recolocar a proteção com a máquina ligada, rapidinho, sem parar a linha.\" Como você responde?",
        opcoes: [
          { texto: "Autorizar, desde que seja um mecânico experiente a fazer o serviço.", feedback: "Experiência não substitui bloqueio de energia. A NR-12 exige procedimentos de bloqueio e etiquetagem (lockout/tagout) em intervenções: energia desligada, bloqueada e testada antes de qualquer mão perto de parte móvel.", boa: false },
          { texto: "Recusar: a recolocação só acontece com a máquina desligada, bloqueada e com energia zero confirmada.", feedback: "Correto. Intervenção em máquina só com bloqueio de todas as fontes de energia — elétrica, pneumática, hidráulica e gravitacional — conforme a NR-12. \"Rapidinho\" é a frase que antecede boa parte dos acidentes graves com máquinas.", boa: true },
          { texto: "Permitir se o operador ficar com a mão no botão de emergência durante o serviço.", feedback: "Botão de emergência não é dispositivo de bloqueio. Ele não impede uma partida inesperada nem segura energia acumulada. A NR-12 trata parada de emergência como complemento, nunca como substituto do bloqueio.", boa: false }
        ]
      },
      {
        situacao: "A proteção foi recolocada e a máquina liberada. Para evitar que isso se repita, o que você propõe?",
        opcoes: [
          { texto: "Investigar por que a proteção atrapalhava, avaliar uma proteção móvel com intertravamento e reforçar o treinamento dos operadores.", feedback: "Correto. Se a proteção atrapalha a limpeza, o desenho dela está errado — a NR-12 prevê proteções móveis associadas a dispositivos de intertravamento justamente para conciliar acesso e segurança. Corrigir a causa e treinar a equipe evita a próxima remoção.", boa: true },
          { texto: "Soldar a proteção no lugar para ninguém conseguir removê-la de novo.", feedback: "Soldar impede manutenção e limpeza legítimas e pode criar novos riscos. Proteção fixa deve ser removível apenas com ferramenta, como prevê a NR-12 — o problema não é a removibilidade, é a remoção sem bloqueio e sem autorização.", boa: false },
          { texto: "Nada além de registrar: agora que a proteção voltou, o problema acabou.", feedback: "Sem tratar a causa, a proteção volta a sair na próxima limpeza apertada. O PGR da NR-1 pede que desvios virem ação corretiva, não só registro em papel.", boa: false }
        ]
      }
    ],
    debrief: "Máquina sem proteção é um dos riscos mais graves da indústria: a NR-12 existe porque correias, eixos e engrenagens não perdoam distração. A sequência certa é parar, bloquear, corrigir e só então liberar — produção nenhuma justifica operar com zona de perigo exposta. E quando a proteção atrapalha o trabalho, a solução é redesenhar a proteção, não removê-la."
  },
  {
    id: "acidente-com-lesao",
    titulo: "Acidente com lesão",
    contexto: "Você ouve gritos na área de expedição: um ajudante caiu da plataforma de carga e está no chão, consciente, reclamando de dor forte no tornozelo e sem conseguir apoiar o pé. Colegas se aglomeram ao redor e alguém sugere colocá-lo no carro e levar direto ao hospital.",
    passos: [
      {
        situacao: "O trabalhador está no chão, com dor e o tornozelo inchando. Qual é a primeira providência?",
        opcoes: [
          { texto: "Acionar o socorro (brigada/192), manter o trabalhador imóvel e confortável, afastar curiosos e não movimentar a perna lesionada.", feedback: "Correto. Primeiro socorro é preservar a vítima: imobilizar, não forçar movimento e chamar atendimento qualificado. A NR-7 exige que a empresa tenha pessoas treinadas em primeiros socorros e material adequado — é esse plano que deve entrar em ação.", boa: true },
          { texto: "Levantar o trabalhador com ajuda dos colegas e colocá-lo sentado numa cadeira para ele se recuperar.", feedback: "Movimentar sem avaliar pode agravar fratura ou lesão na coluna, comum em quedas. Vítima de queda só se move com técnica e, de preferência, por quem foi treinado para isso.", boa: false },
          { texto: "Colocar gelo, dar um analgésico da gaveta e observar se melhora até o fim do turno.", feedback: "Medicamento sem prescrição e \"esperar melhorar\" atrasam o atendimento e podem mascarar a gravidade. Dor forte e incapacidade de apoiar o pé pedem avaliação médica imediata, não observação no posto de trabalho.", boa: false }
        ]
      },
      {
        situacao: "O trabalhador foi atendido e levado para avaliação médica. O supervisor pergunta se precisa mesmo \"abrir papelada\" por uma torção. O que você faz?",
        opcoes: [
          { texto: "Aguardar o diagnóstico: se for só torção leve, não precisa comunicar nada.", feedback: "A comunicação não depende da gravidade final. A CAT (Comunicação de Acidente de Trabalho) deve ser emitida até o primeiro dia útil seguinte ao acidente, mesmo sem afastamento — esperar o diagnóstico estoura o prazo e prejudica os direitos do trabalhador.", boa: false },
          { texto: "Registrar internamente e deixar a CAT para quando ele voltar do afastamento.", feedback: "CAT atrasada gera multa e pode negar benefícios ao trabalhador. O prazo legal é curto justamente para garantir atendimento e cobertura previdenciária desde o início.", boa: false },
          { texto: "Emitir a CAT dentro do prazo, registrar o acidente e preservar o local e as informações para a investigação.", feedback: "Correto. CAT até o primeiro dia útil seguinte, registro interno completo e preservação de evidências (fotos, condições da plataforma, testemunhas) são o que permite investigar a causa e proteger o trabalhador. Em acidente grave ou fatal, a comunicação às autoridades é imediata.", boa: true }
        ]
      },
      {
        situacao: "Na investigação, descobre-se que a plataforma não tinha guarda-corpo no lado da queda e o trabalhador não usava cinto porque \"era rapidinho\". Como você conduz o fechamento?",
        opcoes: [
          { texto: "Concluir que foi culpa do trabalhador, que deveria ter usado o cinto, e encerrar o caso.", feedback: "Culpar a vítima encerra a investigação sem corrigir nada. Se faltava guarda-corpo, a proteção coletiva — que vem antes do EPI na hierarquia da NR-1 — já estava ausente. O próximo ajudante cairia do mesmo lugar.", boa: false },
          { texto: "Apontar as causas reais (falta de guarda-corpo, procedimento falho), propor ações corretivas com responsáveis e prazos, e envolver a CIPA na análise.", feedback: "Correto. Investigação boa procura causas do sistema, não culpados: proteção coletiva ausente, tarefa sem procedimento, supervisão falha. A NR-5 prevê a participação da CIPA na análise dos acidentes, e as ações entram no plano do PGR (NR-1) com prazo e dono.", boa: true },
          { texto: "Recomendar apenas um treinamento de reciclagem para toda a equipe de expedição.", feedback: "Treinamento sozinho não corrige plataforma sem guarda-corpo. Sem medida de engenharia e de organização do trabalho, a empresa está treinando pessoas para conviver com um risco que deveria ter sido eliminado.", boa: false }
        ]
      }
    ],
    debrief: "Em acidente com lesão, a ordem é: socorrer, comunicar e investigar. Primeiros socorros sem movimentar a vítima, CAT dentro do prazo legal e investigação focada nas causas do sistema — não na culpa do trabalhador — são o que separa uma empresa que aprende de uma que repete o acidente. O registro bem feito protege o trabalhador e alimenta a prevenção."
  },
  {
    id: "dds-dialogo-diario-de-seguranca",
    titulo: "DDS: o diálogo diário de segurança",
    contexto: "É segunda-feira, 7h da manhã, e você vai conduzir o DDS da equipe de manutenção, com 15 trabalhadores antes do início das tarefas. Na semana anterior houve um quase-acidente com uma escada, e hoje a equipe fará trabalho em altura no telhado do galpão. O pessoal chega com sono e pressa para começar.",
    passos: [
      {
        situacao: "Você tem 10 minutos de DDS. Como você abre a conversa?",
        opcoes: [
          { texto: "Ler um texto genérico sobre \"a importância da segurança\" que você baixou da internet.", feedback: "Texto genérico não conecta com a tarefa do dia e a equipe desliga em dois minutos. DDS funciona quando fala do risco concreto que aquelas pessoas vão enfrentar naquela manhã.", boa: false },
          { texto: "Avisar que quem não assinar a lista de presença vai ser descontado, para garantir participação.", feedback: "Ameaça transforma o DDS em obrigação burocrática. Assinatura sem atenção não protege ninguém — e a lista de presença serve como registro do diálogo, não como instrumento de punição.", boa: false },
          { texto: "Contar o quase-acidente da escada da semana passada e perguntar à equipe o que pode dar errado no trabalho de hoje.", feedback: "Correto. Começar por um fato real e próximo prende a atenção e abre espaço para a equipe falar. O DDS é diálogo: quem executa a tarefa conhece riscos que o papel não mostra, e a NR-1 valoriza a participação dos trabalhadores na gestão de riscos.", boa: true }
        ]
      },
      {
        situacao: "Um trabalhador experiente diz: \"No telhado eu já subi mil vezes sem cinto e nunca caí.\" A equipe ri. Como você reage?",
        opcoes: [
          { texto: "Acolher a fala sem ridicularizar, lembrar que queda de altura é das maiores causas de morte no trabalho e revisar juntos os pontos de ancoragem e o uso do cinto paraquedista.", feedback: "Correto. Você não humilha quem falou — se humilhar, ninguém mais abre a boca nos próximos DDS — mas não deixa a ideia passar. A NR-35 exige cinto tipo paraquedista com talabarte conectado a ponto de ancoragem em trabalho acima de 2 metros, sem exceção para quem tem experiência.", boa: true },
          { texto: "Ignorar o comentário e seguir o roteiro para não perder tempo.", feedback: "Silêncio diante dessa fala soa como concordância. A equipe sai do DDS achando que subir sem cinto é aceitável — exatamente o comportamento que o diálogo deveria prevenir.", boa: false },
          { texto: "Responder que, se ele cair, o problema é dele, e que a empresa não vai se responsabilizar.", feedback: "Além de não educar, é juridicamente errado: a responsabilidade pela segurança é do empregador, que deve fornecer proteção, treinar e fiscalizar. Essa fala ainda destrói a confiança da equipe no SST.", boa: false }
        ]
      },
      {
        situacao: "Ao final, dois trabalhadores relatam que um dos cintos está com a fivela danificada e que a linha de vida do telhado está frouxa. O que você faz?",
        opcoes: [
          { texto: "Agradecer, anotar e dizer que vai verificar \"quando der\", liberando a equipe para subir.", feedback: "Cinto danificado e linha de vida frouxa são defeitos que podem matar. Liberar a subida assim anula tudo o que foi conversado e expõe a empresa e os trabalhadores a um risco conhecido e registrado.", boa: false },
          { texto: "Segurar o início da tarefa, retirar o cinto danificado de uso, providenciar a inspeção da linha de vida e só liberar com os equipamentos íntegros.", feedback: "Correto. O DDS cumpriu o papel dele: revelar um risco antes do acidente. A NR-35 exige inspeção dos equipamentos de proteção contra queda antes do uso e a retirada dos danificados. Atrasar o início é infinitamente mais barato que um acidente.", boa: true },
          { texto: "Pedir para eles usarem o cinto danificado com cuidado, já que é o único disponível.", feedback: "Equipamento de proteção contra queda danificado não se usa \"com cuidado\": ele simplesmente não protege. Sem equipamento íntegro, não há trabalho em altura.", boa: false }
        ]
      }
    ],
    debrief: "DDS bom é curto, concreto e dialogado: fala da tarefa do dia, escuta quem executa e termina com decisão prática. Ele não substitui o treinamento formal exigido pela NR-1 e pelas NRs específicas, como a NR-35, mas é a ferramenta diária que mantém o risco na conversa. Quando o DDS revela um defeito, segurar a tarefa é a prova de que ele funciona."
  },
  {
    id: "fiscalizacao-do-mte",
    titulo: "A fiscalização do MTE chegou",
    contexto: "Às 10h de uma terça-feira, dois Auditores-Fiscais do Trabalho chegam à portaria da empresa para uma fiscalização de rotina em SST. O gerente está em reunião externa, e você, como auxiliar de SST, é chamado para acompanhar a visita. A empresa tem PGR e PCMSO atualizados, mas você sabe que há pendências: algumas fichas de EPI sem assinatura e um treinamento vencido.",
    passos: [
      {
        situacao: "Os fiscais se identificam na portaria e pedem para entrar e falar com o responsável. Qual é a sua primeira atitude?",
        opcoes: [
          { texto: "Pedir para aguardarem na portaria enquanto você \"organiza a casa\" e avisa todo mundo para se comportar.", feedback: "Impedir ou retardar a entrada do Auditor-Fiscal é infração e cria péssima impressão. O fiscal tem livre acesso aos locais de trabalho, e a tentativa de maquiar a empresa costuma ser percebida — e anotada.", boa: false },
          { texto: "Recebê-los com cordialidade, acompanhar a visita, avisar a gerência e o SESMT e se colocar à disposição para apresentar documentos e áreas.", feedback: "Correto. Acompanhar a fiscalização é direito e dever da empresa: você apresenta as áreas, providencia documentos e registra o que for solicitado. Transparência e organização contam a favor da empresa, conforme a NR-28, que trata da fiscalização e das penalidades.", boa: true },
          { texto: "Dizer que o responsável não está e pedir para voltarem outro dia com agendamento.", feedback: "Fiscalização não precisa de agendamento e a ausência do gerente não a impede. Recusar a visita pode gerar auto de infração por embaraço à fiscalização.", boa: false }
        ]
      },
      {
        situacao: "Durante a visita, o fiscal pede as fichas de entrega de EPI e os certificados de treinamento. Você sabe que há fichas sem assinatura e um treinamento vencido. O que você faz?",
        opcoes: [
          { texto: "Entregar só as fichas completas e dizer que o restante está \"em outro arquivo\", torcendo para ele não insistir.", feedback: "Esconder documento é má-fé e, se descoberto, agrava a situação muito além da pendência original. Fiscal experiente percebe a seleção e passa a desconfiar de tudo o que a empresa apresenta.", boa: false },
          { texto: "Correr para colher as assinaturas que faltam antes de entregar as fichas.", feedback: "Assinatura colhida às pressas durante a fiscalização é falsificação de registro. Além de não enganar o fiscal, pode gerar responsabilização muito mais séria que a falta da assinatura.", boa: false },
          { texto: "Apresentar os documentos como estão, reconhecer as pendências e mostrar o que já está sendo feito para regularizar.", feedback: "Correto. Pendência reconhecida com plano de correção demonstra gestão funcionando; documento maquiado demonstra o contrário. O fiscal pode lavrar auto de infração pela irregularidade, mas a postura transparente evita agravantes e facilita prazos de regularização.", boa: true }
        ]
      },
      {
        situacao: "Ao final, o fiscal lavra um auto de infração por uma irregularidade e fixa prazo para correção de outra. O gerente, já de volta, pergunta o que fazer. Você orienta:",
        opcoes: [
          { texto: "Registrar tudo, montar plano de ação com responsáveis e prazos, corrigir as irregularidades e avaliar, com o jurídico, se cabe defesa no prazo legal.", feedback: "Correto. A empresa tem prazo para apresentar defesa administrativa, mas a prioridade é corrigir a irregularidade — defender sem corrigir não resolve o risco nem a próxima fiscalização. Plano de ação documentado mostra boa-fé e protege os trabalhadores.", boa: true },
          { texto: "Ignorar o auto, porque \"fiscalização sempre dá em nada\".", feedback: "Auto de infração ignorado vira multa, e multa não paga vira dívida ativa. Além disso, a irregularidade continua existindo e pode ser cobrada de novo, com penalidade maior por reincidência, nos termos da NR-28.", boa: false },
          { texto: "Procurar o fiscal para \"conversar\" e pedir que ele retire o auto em troca de agilidade na correção.", feedback: "Pedir retirada de auto fora do processo legal é conduta indevida e pode configurar tentativa de corrupção. O caminho correto é o administrativo: defesa formal, se houver fundamento, e correção comprovada.", boa: false }
        ]
      }
    ],
    debrief: "Fiscalização do MTE não é visita de cortesia nem emboscada: é o Estado verificando se a empresa cumpre as NRs. Receber bem, acompanhar, apresentar documentos sem maquiagem e corrigir o que foi apontado é a postura que protege a empresa e os trabalhadores. Quem mantém PGR, PCMSO, fichas de EPI e treinamentos em dia o ano todo não precisa temer a terça-feira em que o fiscal aparece."
  },
  {
    id: "trabalhador-novato-primeiro-dia",
    titulo: "O novato no primeiro dia",
    contexto: "Um ajudante de 19 anos começa hoje no setor de expedição, seu primeiro emprego com carteira assinada. O supervisor, apertado com a demanda, quer colocá-lo direto na separação de pedidos, inclusive operando a transpalete elétrica. Você é o auxiliar de SST responsável pela integração dele.",
    passos: [
      {
        situacao: "O supervisor diz: \"Integração depois; hoje ele já precisa produzir.\" Como você conduz o primeiro dia?",
        opcoes: [
          { texto: "Aceitar: ele aprende na prática, acompanhando os colegas mais antigos.", feedback: "Aprender \"na prática\" sem integração é como novatos se acidentam na primeira semana. A NR-1 exige treinamento admissional antes do início das atividades, apresentando riscos do setor e medidas de prevenção.", boa: false },
          { texto: "Fazer uma integração rápida de 10 minutos só para colher a assinatura na lista e liberar para a produção.", feedback: "Assinatura sem conteúdo é papel que não protege ninguém — nem o novato, nem a empresa. Se acontecer um acidente, a lista assinada sem treinamento real vira prova contra a empresa.", boa: false },
          { texto: "Garantir a integração antes da tarefa: riscos do setor, regras de segurança, EPI, rotas de fuga e a quem recorrer em caso de dúvida ou acidente.", feedback: "Correto. O treinamento admissional da NR-1 deve ocorrer antes de o trabalhador assumir a função, cobrindo os riscos da atividade e as medidas de controle. Produção do primeiro dia não vale o acidente da primeira semana.", boa: true }
        ]
      },
      {
        situacao: "Na integração, você entrega os EPIs do setor. O que mais é indispensável nesse momento?",
        opcoes: [
          { texto: "Entregar os EPIs com CA válido, ensinar o uso e a conservação, registrar na ficha de entrega e confirmar que ele sabe usar cada item.", feedback: "Correto. A NR-6 exige fornecimento gratuito, treinamento sobre uso adequado e registro de entrega. Entregar sem ensinar é só transferir o equipamento — proteção de verdade exige que ele saiba colocar, ajustar e cuidar.", boa: true },
          { texto: "Entregar os EPIs e dizer para ele observar como os colegas usam.", feedback: "Colega pode usar errado e ensinar errado. A obrigação de treinar o uso do EPI é da empresa, conforme a NR-6 — não pode ser delegada ao improviso do setor.", boa: false },
          { texto: "Dizer que os EPIs serão entregues na semana que vem, quando chegar o próximo lote.", feedback: "Sem EPI, ele não pode ficar exposto aos riscos do setor. Se o equipamento não está disponível, a tarefa precisa esperar ou ser reorganizada — começar sem proteção não é opção.", boa: false }
        ]
      },
      {
        situacao: "O supervisor insiste em colocá-lo na transpalete elétrica ainda hoje, embora ele nunca tenha operado o equipamento. Você decide:",
        opcoes: [
          { texto: "Autorizar, desde que um colega experiente fique ao lado dele o tempo todo.", feedback: "Acompanhamento não substitui capacitação. A NR-11 exige que operadores de equipamentos de movimentação de cargas sejam habilitados e treinados; colocar um novato sem treinamento, mesmo acompanhado, mantém o risco e a irregularidade.", boa: false },
          { texto: "Não autorizar a operação até ele passar pelo treinamento específico do equipamento; enquanto isso, ele atua em tarefas compatíveis, acompanhado por um padrinho experiente.", feedback: "Correto. Equipamento de movimentação só com treinamento e autorização, conforme a NR-11. Começar por tarefas de menor risco, com acompanhamento planejado, integra o novato sem expô-lo ao que ele ainda não domina.", boa: true },
          { texto: "Autorizar só para cargas leves e em área sem circulação de pessoas.", feedback: "Carga leve em transpalete elétrica ainda esmaga pé e derruba prateleira. A exigência de capacitação da NR-11 não tem exceção para \"uso leve\" — ou ele está treinado e autorizado, ou não opera.", boa: false }
        ]
      }
    ],
    debrief: "Trabalhador novo é trabalhador em risco: não conhece o ambiente, os equipamentos nem os atalhos perigosos do setor. Integração antes da tarefa (NR-1), EPI com treinamento e registro (NR-6) e capacitação específica antes de operar equipamentos (NR-11) são o mínimo do primeiro dia. A pressa do supervisor se resolve com planejamento, não pulando etapas."
  },
  {
    id: "pressao-da-producao-area-insegura",
    titulo: "Pressão da produção para liberar área insegura",
    contexto: "Após uma manutenção, você inspeciona uma área de utilidades e encontra vazamento de vapor numa tubulação e o piso escorregadio com óleo, sem isolamento nem sinalização. O gerente de produção quer liberar a área imediatamente para não atrasar a entrega de um pedido grande e diz que \"o pessoal toma cuidado\".",
    passos: [
      {
        situacao: "O gerente pressiona pela liberação imediata da área como está. Qual é a sua posição?",
        opcoes: [
          { texto: "Não liberar: manter a área isolada e sinalizada até o vazamento ser reparado e o piso limpo, explicando os riscos de queimadura e queda.", feedback: "Correto. Vazamento de vapor e piso com óleo são riscos concretos de queimadura grave e queda. A NR-1 assegura a interrupção de atividade com risco grave e iminente, e liberar área nessas condições transfere para os trabalhadores um risco que a empresa conhece.", boa: true },
          { texto: "Liberar com a condição de todos usarem botas antiderrapantes e luvas.", feedback: "EPI não corrige vazamento de vapor nem piso contaminado. Na hierarquia de controles da NR-1, eliminação e proteção coletiva vêm antes do EPI — liberar assim é trocar engenharia por esperança.", boa: false },
          { texto: "Liberar só para os trabalhadores mais experientes, que conhecem a área.", feedback: "Experiência não torna vapor menos quente nem óleo menos escorregadio. Risco grave não se gerencia escolhendo quem vai se expor a ele.", boa: false }
        ]
      },
      {
        situacao: "O gerente insiste: \"Se atrasar a entrega, o prejuízo é enorme e vai cair na sua conta.\" Como você responde à pressão?",
        opcoes: [
          { texto: "Ceder e liberar, registrando que a decisão foi do gerente para se proteger.", feedback: "Registrar a pressão não absolve quem liberou área insegura sabendo do risco. Se alguém se queimar, a responsabilidade alcança a empresa e os envolvidos na liberação — papel assinado sob pressão não é escudo.", boa: false },
          { texto: "Manter a interdição, apresentar alternativas (reparo emergencial, rota alternativa, remanejamento da produção) e escalar a decisão ao SESMT e à direção, se necessário.", feedback: "Correto. Você não está só dizendo \"não\": está oferecendo caminhos para produzir com segurança e levando a decisão ao nível certo. É assim que o SST ganha autoridade — firmeza no risco, flexibilidade na solução.", boa: true },
          { texto: "Dizer que vai liberar se ele assinar um termo assumindo toda a responsabilidade.", feedback: "Termo de responsabilidade não transfere o dever legal de proteger os trabalhadores nem anula as NRs. Documento assim não protege a empresa, o gerente nem você — e a área continua perigosa.", boa: false }
        ]
      },
      {
        situacao: "A direção apoia a interdição, o reparo é feito e a área é liberada com segurança, com atraso de algumas horas na entrega. Como você fecha o episódio?",
        opcoes: [
          { texto: "Comemorar a vitória sobre a produção e contar o caso para a fábrica toda.", feedback: "Transformar o episódio em disputa de ego envenena a relação com a produção, de quem você vai precisar na próxima interdição. O objetivo é cultura de segurança, não troféu.", boa: false },
          { texto: "Não registrar nada, para não criar atrito com o gerente de produção.", feedback: "Sem registro, o episódio some e a lição se perde: na próxima manutenção, a área volta a ser entregue suja e a pressão se repete. Registrar fatos, sem tom de acusação, é parte do trabalho do SST.", boa: false },
          { texto: "Registrar a ocorrência, as condições encontradas e as ações tomadas, e propor melhorias para que a próxima manutenção já entregue a área limpa e testada.", feedback: "Correto. O registro documenta a decisão e alimenta o PGR (NR-1); a melhoria no processo de manutenção — checklist de entrega de área, teste de vazamento, limpeza — evita que o conflito se repita. Segurança boa é a que vira processo, não a que depende de herói.", boa: true }
        ]
      }
    ],
    debrief: "Pressão por produção é o teste mais comum — e mais importante — da atuação em SST. A resposta não é ceder nem bater de frente por ego: é manter a área segura, explicar o risco com clareza, oferecer alternativas e escalar quando preciso. Atraso de horas se recupera; queimadura grave e queda com fratura, não — e a lei, da NR-1 à NR-3, está do lado de quem interrompe o risco."
  }
];
