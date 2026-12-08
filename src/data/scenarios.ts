import { BookOpen, School, Store } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type SqlType = 'INT' | 'VARCHAR' | 'DECIMAL' | 'DATE' | 'BOOLEAN' | 'TEXT'

export const SQL_TYPES: SqlType[] = ['INT', 'VARCHAR', 'DECIMAL', 'DATE', 'BOOLEAN', 'TEXT']

type TypeMeta = {
  label: SqlType
  name: string
  summary: string
  tone: string
  dark: string
  dot: string
}

export const TYPE_META: Record<SqlType, TypeMeta> = {
  INT: {
    label: 'INT',
    name: 'Inteiro',
    summary: 'Números inteiros: 1, 42, 2026',
    tone: 'border-sky-300 bg-sky-50 text-sky-800 hover:border-sky-500 hover:bg-sky-100',
    dark: 'bg-sky-500/15 text-sky-200',
    dot: 'bg-sky-500',
  },
  VARCHAR: {
    label: 'VARCHAR',
    name: 'Texto curto',
    summary: 'Textos com tamanho limitado: nomes, códigos',
    tone: 'border-violet-300 bg-violet-50 text-violet-800 hover:border-violet-500 hover:bg-violet-100',
    dark: 'bg-violet-500/15 text-violet-200',
    dot: 'bg-violet-500',
  },
  DECIMAL: {
    label: 'DECIMAL',
    name: 'Decimal exato',
    summary: 'Valores com casas decimais: preços, notas',
    tone: 'border-amber-300 bg-amber-50 text-amber-900 hover:border-amber-500 hover:bg-amber-100',
    dark: 'bg-amber-500/15 text-amber-200',
    dot: 'bg-amber-500',
  },
  DATE: {
    label: 'DATE',
    name: 'Data',
    summary: 'Datas no formato AAAA-MM-DD',
    tone: 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:border-emerald-500 hover:bg-emerald-100',
    dark: 'bg-emerald-500/15 text-emerald-200',
    dot: 'bg-emerald-500',
  },
  BOOLEAN: {
    label: 'BOOLEAN',
    name: 'Lógico',
    summary: 'Apenas TRUE ou FALSE',
    tone: 'border-rose-300 bg-rose-50 text-rose-800 hover:border-rose-500 hover:bg-rose-100',
    dark: 'bg-rose-500/15 text-rose-200',
    dot: 'bg-rose-500',
  },
  TEXT: {
    label: 'TEXT',
    name: 'Texto longo',
    summary: 'Parágrafos e descrições extensas',
    tone: 'border-slate-300 bg-slate-100 text-slate-800 hover:border-slate-500 hover:bg-slate-200',
    dark: 'bg-slate-500/25 text-slate-200',
    dot: 'bg-slate-500',
  },
}

export type Attribute = {
  column: string
  label: string
  example: string
  answer: SqlType
  sqlType: string
  constraints: string
  hint: string
  why: string
  traps?: Partial<Record<SqlType, string>>
}

export type ScenarioId = 'escola' | 'loja' | 'biblioteca'

export type Scenario = {
  id: ScenarioId
  name: string
  system: string
  table: string
  icon: LucideIcon
  accent: string
  context: string
  sampleRows: string[][]
  attributes: Attribute[]
}

export const GENERIC_TRAP: Record<SqlType, string> = {
  INT: 'INT só guarda números inteiros. Textos, datas e valores com vírgula seriam recusados ou truncados pelo banco.',
  VARCHAR: 'VARCHAR é texto. Para números ou datas, isso impede somas, médias e comparações de data, além de permitir digitar "abc" onde deveria existir um valor.',
  DECIMAL: 'DECIMAL é feito para números com casas decimais. Não serve para nomes, datas ou marcações de sim/não.',
  DATE: 'DATE aceita somente datas válidas (AAAA-MM-DD). Não guarda texto, números nem valores monetários.',
  BOOLEAN: 'BOOLEAN aceita apenas TRUE ou FALSE. Texto, número ou data não cabem nesse tipo.',
  TEXT: 'TEXT funciona para textos muito longos. Em informações curtas ou numéricas ele desperdiça espaço e não valida nada.',
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'escola',
    name: 'Escola',
    system: 'Secretaria escolar',
    table: 'alunos',
    icon: School,
    accent: 'from-sky-500 to-brand-600',
    context:
      'O IFPR está migrando o cadastro dos estudantes para um banco de dados. Sua missão é definir o tipo de cada campo da tabela alunos para que nenhuma informação se perca e nenhum espaço seja desperdiçado.',
    sampleRows: [
      ['142', 'Maria Clara de Souza', '8.75', '2010-03-14', 'TRUE', 'Acompanhamento na sala de recursos.'],
      ['143', 'João Pedro Almeida', '6.50', '2009-11-02', 'FALSE', 'Transferido do campus de Cascavel.'],
    ],
    attributes: [
      {
        column: 'matricula',
        label: 'Matrícula',
        example: '142',
        answer: 'INT',
        sqlType: 'INT',
        constraints: 'NOT NULL PRIMARY KEY',
        hint: 'É um número de sequência, sem letras e sem casas decimais. Ele identifica cada aluno.',
        why: 'INT guarda números inteiros em 4 bytes e é perfeito para identificadores sequenciais. Como a matrícula é única, ela vira a chave primária (PRIMARY KEY) da tabela.',
        traps: {
          VARCHAR:
            'Funcionaria, mas a matrícula viraria texto: "0142" e "142" seriam valores diferentes, a ordenação seria alfabética ("100" antes de "99") e nada impediria gravar "ABC" nesse campo.',
          DECIMAL:
            'DECIMAL reserva casas decimais que nunca serão usadas e deixa o identificador mais difícil de ler. Para contadores e códigos, prefira INT.',
          TEXT: 'TEXT é para textos longos. Usar TEXT em uma chave primária deixa o índice pesado e as buscas mais lentas.',
        },
      },
      {
        column: 'nome_completo',
        label: 'Nome completo',
        example: 'Maria Clara de Souza',
        answer: 'VARCHAR',
        sqlType: 'VARCHAR(100)',
        constraints: 'NOT NULL',
        hint: 'É um texto curto, com tamanho máximo previsível (nomes raramente passam de 100 letras).',
        why: 'VARCHAR(100) guarda textos de até 100 caracteres usando só o espaço necessário. O limite funciona como uma validação: nomes absurdamente longos são recusados e a tabela continua organizada.',
        traps: {
          TEXT:
            'TEXT também aceitaria o nome, mas permite textos de até 4 GB sem nenhum limite. Em um campo curto e muito consultado, isso desperdiça espaço e deixa buscas por nome mais lentas.',
          INT: 'INT recusaria "Maria Clara de Souza" na hora: o banco espera um número, não um nome.',
          DATE: 'DATE aceita apenas datas. Um nome jamais caberia nesse campo.',
        },
      },
      {
        column: 'nota_final',
        label: 'Nota final',
        example: '8,75',
        answer: 'DECIMAL',
        sqlType: 'DECIMAL(4,2)',
        constraints: 'NOT NULL',
        hint: 'A nota tem casas decimais e precisa ser exata: 8,75 não pode virar 8 nem 8,7499999.',
        why: 'DECIMAL(4,2) guarda até 99,99 com exatamente 2 casas decimais, sem arredondamentos escondidos. É o tipo correto para notas, dinheiro e qualquer valor que precise de precisão exata.',
        traps: {
          INT:
            'INT cortaria a parte decimal: 8,75 viraria 8 (ou seria recusado). As médias do boletim sairiam erradas. E lembre: mesmo o FLOAT não resolve, pois guarda aproximações binárias e pode produzir 0,30000000004 em uma soma.',
          VARCHAR:
            'Como texto, "8,75" não pode ser somado nem comparado: "10" apareceria antes de "9" na ordenação e a média da turma seria impossível de calcular.',
          TEXT: 'TEXT guardaria a nota como texto puro, sem validação e sem possibilidade de cálculos.',
        },
      },
      {
        column: 'data_nascimento',
        label: 'Data de nascimento',
        example: '2010-03-14',
        answer: 'DATE',
        sqlType: 'DATE',
        constraints: 'NOT NULL',
        hint: 'É uma data de calendário. O banco precisa saber calcular idade e filtrar períodos.',
        why: 'DATE guarda a data no padrão AAAA-MM-DD, valida dias inexistentes (como 31/02) e permite funções como TIMESTAMPDIFF para calcular a idade do estudante automaticamente.',
        traps: {
          VARCHAR:
            'VARCHAR aceitaria "14/03/2010", "2010-13-45" e até "ontem". Como texto, a comparação quebra quando o formato muda e o banco não consegue calcular idade.',
          INT: 'O truque de gravar 20100314 como número impede cálculos de data e confunde qualquer pessoa que leia a tabela.',
          TEXT: 'TEXT não valida data nenhuma e ocupa mais espaço do que o necessário.',
        },
      },
      {
        column: 'ativo',
        label: 'Aluno ativo?',
        example: 'Sim',
        answer: 'BOOLEAN',
        sqlType: 'BOOLEAN',
        constraints: 'NOT NULL DEFAULT TRUE',
        hint: 'Existem apenas duas respostas possíveis: sim ou não.',
        why: 'BOOLEAN aceita somente TRUE ou FALSE, ocupando o mínimo de espaço. A consulta fica legível: WHERE ativo = TRUE lista apenas quem está matriculado.',
        traps: {
          VARCHAR:
            'Com texto, cada pessoa gravaria "S", "Sim", "sim" ou "1". As consultas ficariam inconsistentes e seria preciso padronizar tudo na mão.',
          INT: 'Usar 0 e 1 funciona, mas o significado fica implícito: quem lê a tabela não sabe se 1 é ativo ou inativo.',
          TEXT: 'TEXT é exagero para dois valores e ainda permitiria gravar "talvez".',
        },
      },
      {
        column: 'observacoes',
        label: 'Observações',
        example: 'Aluno acompanhado pela sala de recursos desde 2024. Necessita de tempo extra nas avaliações...',
        answer: 'TEXT',
        sqlType: 'TEXT',
        constraints: '',
        hint: 'Pode ter vários parágrafos de anotações pedagógicas, sem tamanho previsível.',
        why: 'TEXT foi feito para textos longos e sem limite prático. No MySQL/InnoDB o conteúdo fica fora da linha principal, então anotações enormes não atrapalham as consultas rápidas do dia a dia.',
        traps: {
          VARCHAR:
            'VARCHAR(255) cortaria a anotação no meio de uma frase importante. Aumentar para VARCHAR(5000) resolve o corte, mas deixa as ordenações e o limite de tamanho da linha muito mais pesados.',
          INT: 'INT não guarda texto. A anotação seria rejeitada.',
          DATE: 'DATE não guarda texto: apenas datas.',
        },
      },
    ],
  },
  {
    id: 'loja',
    name: 'Loja',
    system: 'E-commerce de informática',
    table: 'produtos',
    icon: Store,
    accent: 'from-amber-500 to-rose-500',
    context:
      'Uma loja de informática quer controlar o catálogo de produtos. Preços precisam fechar certinho na nota fiscal e a ficha técnica pode ter vários parágrafos. Escolha os tipos da tabela produtos.',
    sampleRows: [
      ['1001', 'Fone Bluetooth JBL Tune 520BT', '129.90', '2026-02-10', 'TRUE', 'Bateria de 30 h, USB-C, Bluetooth 5.3.'],
      ['1002', 'Teclado mecânico Redragon Kumara', '219.00', '2026-02-11', 'FALSE', 'Switch outemu red, ABNT2, cabo removível.'],
    ],
    attributes: [
      {
        column: 'codigo',
        label: 'Código do produto',
        example: '1001',
        answer: 'INT',
        sqlType: 'INT',
        constraints: 'NOT NULL PRIMARY KEY',
        hint: 'Número inteiro que identifica o produto no sistema.',
        why: 'INT é ideal para o identificador: ocupa 4 bytes, permite buscas rápidas pelo índice e não aceita letras nem casas decimais.',
        traps: {
          VARCHAR:
            'Como texto, o código perderia a ordenação numérica e permitiria "1001-A". Se um dia precisar de letras, aí sim VARCHAR seria a escolha.',
          DECIMAL: 'DECIMAL traz casas decimais inúteis para um contador de produtos.',
          TEXT: 'TEXT deixa o índice da chave primária pesado sem nenhum ganho.',
        },
      },
      {
        column: 'nome',
        label: 'Nome do produto',
        example: 'Fone Bluetooth JBL Tune 520BT',
        answer: 'VARCHAR',
        sqlType: 'VARCHAR(120)',
        constraints: 'NOT NULL',
        hint: 'Nome curto de vitrine, que precisa caber em uma listagem.',
        why: 'VARCHAR(120) cobre nomes de produtos e ainda limita o tamanho, evitando que um cadastro errado grave um texto gigante no meio da listagem.',
        traps: {
          TEXT: 'TEXT aceitaria até gigabytes de texto para um nome de vitrine. Para campos curtos e muito filtrados, VARCHAR é mais eficiente.',
          INT: 'INT não aceita letras: o nome do produto seria rejeitado.',
        },
      },
      {
        column: 'preco',
        label: 'Preço unitário',
        example: 'R$ 129,90',
        answer: 'DECIMAL',
        sqlType: 'DECIMAL(8,2)',
        constraints: 'NOT NULL',
        hint: 'Dinheiro tem centavos e precisa fechar exatamente na soma da nota fiscal.',
        why: 'DECIMAL(8,2) guarda até 999.999,99 com 2 casas exatas. É o padrão da indústria para dinheiro porque não sofre o arredondamento binário do FLOAT (0,1 + 0,2 pode virar 0,30000000000000004) nem o truncamento do INT.',
        traps: {
          INT:
            'INT arredondaria R$ 129,90 para R$ 130 (ou recusaria o valor). Em 100 vendas, o erro já aparece no caixa.',
          VARCHAR:
            'Como texto, "R$ 129,90" não pode ser somado, nem receber desconto de 10%. Ainda mistura símbolo, vírgula e ponto.',
          TEXT: 'TEXT guardaria o preço como texto sem nenhuma validação ou cálculo possível.',
        },
      },
      {
        column: 'data_cadastro',
        label: 'Data de cadastro',
        example: '2026-02-10',
        answer: 'DATE',
        sqlType: 'DATE',
        constraints: 'NOT NULL DEFAULT CURRENT_DATE',
        hint: 'Data em que o produto entrou no catálogo.',
        why: 'DATE valida o calendário e permite relatórios como "produtos cadastrados nos últimos 30 dias" com uma única comparação de datas.',
        traps: {
          VARCHAR:
            'VARCHAR aceitaria qualquer coisa, inclusive "10/02/2026" ou "fevereiro". Relatórios por período ficariam impossíveis sem conversão manual.',
          INT: 'Número como 20260210 não é uma data para o banco: nenhuma função de data funcionaria.',
          TEXT: 'TEXT não valida nada e ocupa mais espaço que uma data real.',
        },
      },
      {
        column: 'em_promocao',
        label: 'Está em promoção?',
        example: 'Não',
        answer: 'BOOLEAN',
        sqlType: 'BOOLEAN',
        constraints: 'NOT NULL DEFAULT FALSE',
        hint: 'Duas possibilidades: está ou não está em promoção.',
        why: 'BOOLEAN representa exatamente dois estados com 1 byte. A vitrine consulta WHERE em_promocao = TRUE e monta a seção de ofertas sem risco de valores inválidos.',
        traps: {
          VARCHAR:
            'Texto permitiria "sim", "S", "1" e "talvez". Cada inconsistência quebra a vitrine de promoções.',
          INT: 'INT com 0/1 funciona, mas deixa o código menos legível do que TRUE/FALSE.',
        },
      },
      {
        column: 'ficha_tecnica',
        label: 'Ficha técnica',
        example: 'Bateria de 30 h, conexão USB-C, Bluetooth 5.3, peso 160 g...',
        answer: 'TEXT',
        sqlType: 'TEXT',
        constraints: '',
        hint: 'Descrição longa, com vários parágrafos e sem tamanho previsível.',
        why: 'TEXT acomoda descrições extensas sem limite prático e não sobrecarrega as consultas rápidas do catálogo, porque o conteúdo fica armazenado fora da linha principal.',
        traps: {
          VARCHAR:
            'VARCHAR(255) cortaria a ficha no meio. Para caber tudo, seria preciso um VARCHAR enorme, que pesa em ordenações e no limite de linha da tabela.',
          INT: 'INT não guarda texto.',
          BOOLEAN: 'BOOLEAN só aceita TRUE/FALSE.',
        },
      },
    ],
  },
  {
    id: 'biblioteca',
    name: 'Biblioteca',
    system: 'Controle de empréstimos',
    table: 'emprestimos',
    icon: BookOpen,
    accent: 'from-emerald-500 to-teal-600',
    context:
      'A biblioteca do campus registra cada empréstimo de livro. Multas por atraso são calculadas por dia e o resumo da obra ajuda o leitor a escolher. Defina os tipos da tabela emprestimos.',
    sampleRows: [
      ['4821', 'O Cortiço', '2026-03-02', '3.50', 'FALSE', 'Romance naturalista de Aluísio Azevedo.'],
      ['4822', 'Vidas Secas', '2026-03-05', '0.00', 'TRUE', 'Retrato da seca no sertão nordestino.'],
    ],
    attributes: [
      {
        column: 'codigo_livro',
        label: 'Código do livro',
        example: '4821',
        answer: 'INT',
        sqlType: 'INT',
        constraints: 'NOT NULL PRIMARY KEY',
        hint: 'Etiqueta numérica colada no livro, sem letras.',
        why: 'INT identifica o exemplar de forma única e econômica. Como não se repete, é a chave primária da tabela.',
        traps: {
          VARCHAR: 'VARCHAR trataria "4821" como texto: a ordenação deixaria de ser numérica e aceitaria "LIVRO-A".',
          TEXT: 'TEXT pesa no índice da chave primária sem nenhuma vantagem.',
        },
      },
      {
        column: 'titulo',
        label: 'Título do livro',
        example: 'O Cortiço',
        answer: 'VARCHAR',
        sqlType: 'VARCHAR(200)',
        constraints: 'NOT NULL',
        hint: 'Texto curto: títulos raramente passam de 200 caracteres.',
        why: 'VARCHAR(200) acomoda títulos longos e ainda impõe um teto, o que mantém a listagem do acervo previsível e as buscas por título eficientes.',
        traps: {
          TEXT: 'TEXT permite até gigabytes por título. Para um campo curto e pesquisável, VARCHAR é a escolha equilibrada.',
          DATE: 'DATE não guarda texto.',
        },
      },
      {
        column: 'data_emprestimo',
        label: 'Data do empréstimo',
        example: '2026-03-02',
        answer: 'DATE',
        sqlType: 'DATE',
        constraints: 'NOT NULL',
        hint: 'O sistema precisa calcular quantos dias se passaram desde a retirada.',
        why: 'DATE permite calcular atraso com DATEDIFF(CURRENT_DATE, data_emprestimo). O banco valida a data e o relatório de atrasos sai direto, sem conversão de texto.',
        traps: {
          VARCHAR:
            'Como texto, "02/03/2026" não permite calcular dias de atraso. Cada bibliotecário digitaria em um formato diferente.',
          INT: 'INT com 20260302 não é entendido como data por nenhuma função SQL.',
          TEXT: 'TEXT não valida data e ainda desperdiça espaço.',
        },
      },
      {
        column: 'valor_multa',
        label: 'Valor da multa',
        example: 'R$ 3,50',
        answer: 'DECIMAL',
        sqlType: 'DECIMAL(6,2)',
        constraints: 'NOT NULL DEFAULT 0',
        hint: 'Valor em reais, com centavos, que precisa somar certo no caixa.',
        why: 'DECIMAL(6,2) garante exatidão de centavos ao somar multas do mês. O INT perderia os centavos e o FLOAT poderia acumular diferenças invisíveis.',
        traps: {
          INT: 'INT transformaria R$ 3,50 em R$ 3 ou R$ 4. O caixa nunca fecharia.',
          VARCHAR: 'Texto impede somar as multas e aplicar regras como "R$ 1,00 por dia de atraso".',
          TEXT: 'TEXT guarda o valor como texto puro, sem cálculo possível.',
        },
      },
      {
        column: 'devolvido',
        label: 'Já devolvido?',
        example: 'Não',
        answer: 'BOOLEAN',
        sqlType: 'BOOLEAN',
        constraints: 'NOT NULL DEFAULT FALSE',
        hint: 'O livro está na estante da biblioteca ou ainda com o leitor?',
        why: 'BOOLEAN registra o estado com TRUE/FALSE. A consulta de pendências fica simples: WHERE devolvido = FALSE.',
        traps: {
          VARCHAR: 'Com texto, apareceriam "N", "nao", "Não" e "não" — e a lista de pendências ficaria errada.',
          INT: '0/1 funciona, mas esconde o significado: quem lê não sabe se 1 é devolvido ou pendente.',
        },
      },
      {
        column: 'resumo',
        label: 'Resumo da obra',
        example: 'Romance naturalista que retrata a vida em um cortiço carioca do século XIX...',
        answer: 'TEXT',
        sqlType: 'TEXT',
        constraints: '',
        hint: 'Sinopse com vários parágrafos, exibida na página do livro.',
        why: 'TEXT acomoda sinopses longas sem limite prático e fica fora da linha principal da tabela, então não atrapalha a consulta rápida dos empréstimos.',
        traps: {
          VARCHAR:
            'VARCHAR(255) cortaria a sinopse. Um VARCHAR muito grande pesa em ordenações e no limite de tamanho da linha.',
          INT: 'INT não guarda texto.',
          DATE: 'DATE não guarda texto.',
        },
      },
    ],
  },
]

export const attributeKey = (scenarioId: ScenarioId, column: string) => `${scenarioId}.${column}`

export const TOTAL_ATTRIBUTES = SCENARIOS.reduce((sum, scenario) => sum + scenario.attributes.length, 0)
export const POINTS_PER_ATTRIBUTE = 10
export const TOTAL_POINTS = TOTAL_ATTRIBUTES * POINTS_PER_ATTRIBUTE
