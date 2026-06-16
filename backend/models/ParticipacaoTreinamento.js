class ParticipacaoTreinamento {
  constructor(id, colaboradorId, treinamentoId, dataRealizacao, status = 'Pendente') {
    this.id = id;
    this.colaboradorId = colaboradorId;
    this.treinamentoId = treinamentoId;
    this.dataRealizacao = dataRealizacao; // YYYY-MM-DD
    this.status = status; // 'Aprovado', 'Reprovado', 'Pendente'
  }

  atualizarStatus(novoStatus) {
    const validStates = ['Aprovado', 'Reprovado', 'Pendente'];
    if (validStates.includes(novoStatus)) {
      this.status = novoStatus;
      return true;
    }
    return false;
  }
}

module.exports = ParticipacaoTreinamento;
