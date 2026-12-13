// Podcast "Segurança em Cinco Minutos" — um episódio por NR.
// Para adicionar um episódio novo: copie o mp3 para a pasta audio/ e
// acrescente um objeto nesta lista. As NRs sem episódio aparecem
// automaticamente como "em breve" na página do podcast.
window.PODCAST = {
  serie: "Segurança em Cinco Minutos",
  descricao: "Um episódio curto para cada Norma Regulamentadora, direto ao ponto, do jeito que cai em prova e em entrevista. Com Sombra e Marina.",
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
    }
  ]
};
