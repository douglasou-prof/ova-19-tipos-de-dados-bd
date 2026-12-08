export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 19,
  slug: "ova-19-tipos-de-dados-bd",
  titulo: "Caça ao Tipo de Dado Ideal",
  tituloCurto: "Tipos de Dados",
  subtitulo: "Escolha INT, VARCHAR, DECIMAL, DATE ou BOOLEAN para cada atributo.",
  disciplina: "Banco de Dados",
  disciplinasVinculadas: ["Banco de Dados", "Linguagem SQL"],
  descricao:
    "Desafio em que o estudante escolhe o tipo de dado SQL adequado para atributos reais de um sistema, com justificativas e alertas sobre desperdício ou perda de precisão.",
  objetivos: [
    "Selecionar tipos de dados coerentes com a natureza da informação.",
    "Reconhecer riscos de usar tipos inadequados.",
    "Compreender armazenamento, precisão e validação.",
    "Documentar a estrutura de uma tabela.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-19-tipos-de-dados-bd",
}
