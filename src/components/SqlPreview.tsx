import { useState } from 'react'
import { CircleCheck, Code, Copy, Table } from 'lucide-react'
import { Card, GhostButton, Progress, SectionTitle } from './ui'
import { TYPE_META, type Scenario } from '../data/scenarios'
import { buildSql, planColumns, type Answers } from '../lib/sql'

export function TablePreview({ scenario, answers }: { scenario: Scenario; answers: Answers }) {
  const columns = planColumns(scenario, answers)
  const doneCount = columns.filter((column) => column.done).length
  const complete = doneCount === columns.length

  return (
    <Card>
      <SectionTitle icon={<Table size={18} />} title="Tabela em construção" hint={`Tabela ${scenario.table}`} />
      <Progress value={doneCount} max={columns.length} label="Campos definidos" />

      <ul className="mt-3 space-y-0.5" aria-label={`Campos da tabela ${scenario.table}`}>
        {columns.map((column) => (
          <li
            key={column.attribute.column}
            className="flex items-center gap-2 rounded-lg px-2 py-1 text-[11px] odd:bg-slate-50"
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                column.done ? TYPE_META[column.attribute.answer].dot : 'bg-slate-300'
              }`}
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1 truncate font-mono font-semibold text-slate-700">
              {column.attribute.column}
            </span>
            <span
              className={`shrink-0 font-mono text-[10px] font-bold ${
                column.done ? 'text-slate-700' : 'text-slate-400'
              }`}
            >
              {column.done ? column.attribute.sqlType : '?'}
            </span>
            <span className="sr-only">{column.done ? 'tipo definido' : 'tipo pendente'}</span>
          </li>
        ))}
      </ul>

      {complete ? (
        <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-800 animate-pop">
          <CircleCheck size={15} aria-hidden="true" /> Tabela pronta para criar no banco!
        </p>
      ) : (
        <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-[11px] font-semibold text-slate-500">
          Faltam {columns.length - doneCount} campo(s) para fechar a tabela.
        </p>
      )}
    </Card>
  )
}

export function SqlBlock({ scenario, answers }: { scenario: Scenario; answers: Answers }) {
  const [copied, setCopied] = useState(false)
  const columns = planColumns(scenario, answers)
  const complete = columns.every((column) => column.done)
  const sql = buildSql(scenario, answers)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sql)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <SectionTitle
          icon={<Code size={18} />}
          title="Comando CREATE TABLE gerado"
          hint="O SQL é atualizado a cada tipo confirmado"
        />
        <GhostButton onClick={copy} aria-label="Copiar comando SQL" className="px-3 py-2 text-xs">
          {copied ? <CircleCheck size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          {copied ? 'Copiado!' : 'Copiar SQL'}
        </GhostButton>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-slate-900 p-3 shadow-inner sm:p-4">
        <div className="w-max min-w-[430px] font-mono text-[11px] leading-6 sm:text-xs">
          <div>
            <span className="text-brand-300">CREATE TABLE</span>{' '}
            <span className="text-amber-300">{scenario.table}</span> <span className="text-slate-400">(</span>
          </div>
          {columns.map((column, index) => (
            <div key={column.attribute.column} className="flex items-baseline gap-2 pl-2">
              <span className={`w-[8.5rem] shrink-0 ${column.done ? 'text-slate-100' : 'text-slate-500'}`}>
                {column.attribute.column}
              </span>
              <span className="w-[7.5rem] shrink-0">
                <span
                  className={`rounded px-1 ${
                    column.done ? TYPE_META[column.attribute.answer].dark : 'bg-slate-700/70 text-slate-400'
                  }`}
                >
                  {column.sqlType}
                </span>
              </span>
              <span className="text-slate-400">{column.done ? column.constraints : ''}</span>
              <span className="text-slate-500">{index < columns.length - 1 ? ',' : ''}</span>
            </div>
          ))}
          <div className="text-slate-400">);</div>
        </div>
      </div>

      <p className="mt-2 text-[11px] text-slate-500">
        Campos com <span className="font-mono font-bold text-slate-700">?</span> ainda não têm tipo definido. Ao final,
        você pode copiar o comando e executá-lo no MySQL ou MariaDB.
      </p>

      {complete ? (
        <div className="mt-4 overflow-x-auto rounded-xl border border-emerald-200 bg-emerald-50/60 p-2">
          <p className="mb-1 px-1 text-[11px] font-extrabold uppercase tracking-wide text-emerald-800">
            Como ficariam os dados
          </p>
          <table className="w-full min-w-[560px] border-collapse text-left text-[11px]">
            <thead>
              <tr>
                {scenario.attributes.map((attribute) => (
                  <th key={attribute.column} scope="col" className="border-b border-emerald-200 px-2 py-1 font-extrabold text-emerald-900">
                    {attribute.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scenario.sampleRows.map((row, rowIndex) => (
                <tr key={rowIndex} className="odd:bg-white/60">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="max-w-[180px] truncate px-2 py-1 text-slate-700" title={cell}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </Card>
  )
}
