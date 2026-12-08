import { attributeKey, type Attribute, type Scenario, type SqlType } from '../data/scenarios'

export type Answers = Record<string, SqlType>

export type PlannedColumn = {
  attribute: Attribute
  done: boolean
  sqlType: string
  constraints: string
}

export function planColumns(scenario: Scenario, answers: Answers): PlannedColumn[] {
  return scenario.attributes.map((attribute) => {
    const done = answers[attributeKey(scenario.id, attribute.column)] === attribute.answer
    return {
      attribute,
      done,
      sqlType: done ? attribute.sqlType : '?',
      constraints: done ? attribute.constraints : 'a definir',
    }
  })
}

export function buildSql(scenario: Scenario, answers: Answers): string {
  const columns = planColumns(scenario, answers)
  const widthName = Math.max(...columns.map((column) => column.attribute.column.length))
  const widthType = Math.max(8, ...columns.map((column) => column.sqlType.length))
  const lines = columns.map((column) => {
    const name = column.attribute.column.padEnd(widthName)
    const type = column.sqlType.padEnd(widthType)
    const constraint = column.constraints ? ` ${column.constraints}` : ''
    return `  ${name} ${type}${constraint}`.replace(/\s+$/, '')
  })
  return `CREATE TABLE ${scenario.table} (\n${lines.join(',\n')}\n);`
}
