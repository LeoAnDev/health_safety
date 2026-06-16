class Treinamento {
  constructor(id, nome, descricao, cargaHoraria = 8, validadeMeses = 12) {
    this.id = id;
    this.nome = nome;
    this.descricao = descricao;
    this.cargaHoraria = Number(cargaHoraria);
    this.validadeMeses = Number(validadeMeses);
  }

  calcularProximaReciclagem(dataUltimoTreinamento) {
    const dataUltimo = new Date(dataUltimoTreinamento);
    const dataProxima = new Date(dataUltimo.setMonth(dataUltimo.getMonth() + this.validadeMeses));
    return dataProxima.toISOString().split('T')[0];
  }
}

module.exports = Treinamento;
