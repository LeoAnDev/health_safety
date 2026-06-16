/**
 * SafeWork - Testes de Unidade e Integração do Backend (POO)
 * Executado em Node.js puro sem frameworks externos.
 */

const assert = require('assert');
const Colaborador = require('./models/Colaborador');
const Setor = require('./models/Setor');
const Cargo = require('./models/Cargo');
const Epi = require('./models/Epi');
const EntregaEpi = require('./models/EntregaEpi');
const Acidente = require('./models/Acidente');
const ExameMedico = require('./models/ExameMedico');
const Treinamento = require('./models/Treinamento');
const ParticipacaoTreinamento = require('./models/ParticipacaoTreinamento');
const Inspecao = require('./models/Inspecao');
const Database = require('./models/Database');

function executarTestes() {
  console.log('========================================================');
  console.log('           SafeWork - Iniciando Testes de POO           ');
  console.log('========================================================\n');

  let testesPassaram = 0;
  let totalTestes = 0;

  function testar(titulo, fn) {
    totalTestes++;
    try {
      fn();
      console.log(`  ✔️ [PASS] ${titulo}`);
      testesPassaram++;
    } catch (err) {
      console.error(`  ❌ [FAIL] ${titulo}`);
      console.error(`     Erro: ${err.message}`);
    }
  }

  // Teste 1: Colaborador
  testar('Classe Colaborador: Atributos e atualização de status', () => {
    const colab = new Colaborador(1, 'Carlos Eduardo', '12345678901', 2, 3, '2026-01-10');
    assert.strictEqual(colab.id, 1);
    assert.strictEqual(colab.nome, 'Carlos Eduardo');
    assert.strictEqual(colab.status, 'Ativo');
    
    const sucesso = colab.atualizarStatus('Inativo');
    assert.strictEqual(sucesso, true);
    assert.strictEqual(colab.status, 'Inativo');

    const falha = colab.atualizarStatus('StatusInvalido');
    assert.strictEqual(falha, false);
    assert.strictEqual(colab.status, 'Inativo');
  });

  // Teste 2: Setor e Cargo
  testar('Classes Setor e Cargo: Métodos básicos', () => {
    const setor = new Setor(1, 'Produção', 'Roberto Oliveira', 'Galpão A');
    setor.atualizarDados('Produção Metalúrgica', 'Roberto Silva', 'Galpão A1');
    assert.strictEqual(setor.nome, 'Produção Metalúrgica');
    assert.strictEqual(setor.responsavel, 'Roberto Silva');
    assert.strictEqual(setor.localizacao, 'Galpão A1');

    const cargo = new Cargo(1, 'Eletricista', 'Serviços de rede elétrica', 'Alto');
    assert.strictEqual(cargo.obterDescricaoCompleta(), 'Eletricista (Alto) - Serviços de rede elétrica');
  });

  // Teste 3: EPI CA e Estoque
  testar('Classe Epi: Validade CA e controle de estoque', () => {
    const dataFutura = '2030-12-31';
    const dataPassada = '2024-01-01';
    
    const epiNovo = new Epi(1, 'Óculos de Segurança', 'Incolor', 'CA123', dataFutura, 10);
    assert.strictEqual(epiNovo.estaVencido(), false);
    
    const epiVencido = new Epi(2, 'Protetor Auricular', 'Tipo plug', 'CA456', dataPassada, 5);
    assert.strictEqual(epiVencido.estaVencido(), true);

    const estoqueAtualizado = epiNovo.atualizarEstoque(5); // +5 unidades
    assert.strictEqual(estoqueAtualizado, true);
    assert.strictEqual(epiNovo.quantidadeEstoque, 15);

    const estoqueNegativo = epiNovo.atualizarEstoque(-20); // Tenta retirar mais do que existe (-20)
    assert.strictEqual(estoqueNegativo, false);
    assert.strictEqual(epiNovo.quantidadeEstoque, 15); // Mantém estoque antigo
  });

  // Teste 4: Entrega de EPI
  testar('Classe EntregaEpi: Vencimento de uso e devolução', () => {
    const entrega = new EntregaEpi(1, 1, 1, '2026-01-01', 1, 90);
    
    // Verifica expiração em 2026-06-15 (hoje simulado)
    const expirada = entrega.estaExpirada('2026-06-15');
    assert.strictEqual(expirada, true);
    assert.strictEqual(entrega.status, 'Expirado');

    // Registra devolução
    entrega.registrarDevolucao('2026-06-15');
    assert.strictEqual(entrega.status, 'Devolvido');
    assert.strictEqual(entrega.dataDevolucao, '2026-06-15');
  });

  // Teste 5: Inspeções de Segurança
  testar('Classe Inspecao: Checklist e resultado final', () => {
    const inspecao = new Inspecao(1, 1, '2026-06-10');
    assert.strictEqual(inspecao.status, 'Aprovado');

    inspecao.adicionarItemAvaliado('Extintores livres', true);
    assert.strictEqual(inspecao.status, 'Aprovado');

    inspecao.adicionarItemAvaliado('Saídas de emergência limpas', false);
    assert.strictEqual(inspecao.status, 'Reprovado com Pendências');
  });

  // Teste 6: Banco de Dados em Memória (CRUD e Relatórios)
  testar('Classe Database: Métodos de CRUD e Relatórios', () => {
    const db = new Database();
    
    // Testa Ler Todos
    const colaboradores = db.lerTodos('colaboradores');
    assert.ok(colaboradores.length >= 4);

    // Testa Criar Novo
    const novoColab = db.criar('colaboradores', {
      nome: 'Juliana Castro',
      cpf: '98765432100',
      cargoId: 3,
      setorId: 3,
      dataAdmissao: '2026-06-10',
      status: 'Ativo'
    });
    assert.strictEqual(novoColab.nome, 'Juliana Castro');
    assert.strictEqual(db.lerTodos('colaboradores').length, colaboradores.length);

    // Testa Ler Específico
    const buscado = db.ler('colaboradores', novoColab.id);
    assert.ok(buscado !== null);
    assert.strictEqual(buscado.nome, 'Juliana Castro');

    // Testa Atualizar
    db.atualizar('colaboradores', novoColab.id, { nome: 'Juliana Castro Santos' });
    assert.strictEqual(db.ler('colaboradores', novoColab.id).nome, 'Juliana Castro Santos');

    // Testa Deletar
    const deletado = db.deletar('colaboradores', novoColab.id);
    assert.strictEqual(deletado, true);
    assert.strictEqual(db.ler('colaboradores', novoColab.id), null);

    // Testa Geração de Relatórios
    const stats = db.gerarRelatorioEstatistico();
    assert.ok(stats.colaboradores.total >= 4);
    assert.ok(stats.epis.totalEstoque > 0);

    const acidentesPorSetor = db.gerarRelatorioAcidentesPorSetor();
    assert.ok(acidentesPorSetor.length > 0);
    assert.strictEqual(acidentesPorSetor[0].setorNome, 'Produção');

    const treinosPendentes = db.gerarRelatorioTreinamentosPendentes();
    assert.ok(Array.isArray(treinosPendentes));
  });

  console.log(`\n========================================================`);
  console.log(`   Resultado final: ${testesPassaram}/${totalTestes} testes passaram.`);
  console.log(`========================================================\n`);

  if (testesPassaram === totalTestes) {
    console.log('🎉 Todos os testes de POO e regras de negócio passaram com sucesso!');
    process.exit(0);
  } else {
    console.error('❌ Alguns testes falharam. Verifique os erros listados acima.');
    process.exit(1);
  }
}

executarTestes();
