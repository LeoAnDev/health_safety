class Inspecao {
  constructor(id, setorId, dataInspecao, itensAvaliados = [], status = 'Aprovado', observacoes = '') {
    this.id = id;
    this.setorId = setorId;
    this.dataInspecao = dataInspecao; // YYYY-MM-DD
    this.itensAvaliados = itensAvaliados; // Array de { nome: string, aprovado: boolean }
    this.status = status; // 'Aprovado', 'Reprovado com Pendências'
    this.observacoes = observacoes;
  }

  adicionarItemAvaliado(nomeItem, aprovado) {
    this.itensAvaliados.push({ nome: nomeItem, aprovado: Boolean(aprovado) });
    this.definirStatusFinal();
    return true;
  }

  definirStatusFinal() {
    const temPendencia = this.itensAvaliados.some(item => !item.aprovado);
    this.status = temPendencia ? 'Reprovado com Pendências' : 'Aprovado';
    return this.status;
  }
}

module.exports = Inspecao;
