class Setor {
  constructor(id, nome, responsavel, localizacao) {
    this.id = id;
    this.nome = nome;
    this.responsavel = responsavel;
    this.localizacao = localizacao;
  }

  atualizarDados(nome, responsavel, localizacao) {
    this.nome = nome || this.nome;
    this.responsavel = responsavel || this.responsavel;
    this.localizacao = localizacao || this.localizacao;
  }
}

module.exports = Setor;
