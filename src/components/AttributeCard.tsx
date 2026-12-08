import { CircleCheck, Lightbulb, Lock } from 'lucide-react'
import { Feedback, Hint } from './ui'
import {
  GENERIC_TRAP,
  SQL_TYPES,
  TYPE_META,
  type Attribute,
  type SqlType,
} from '../data/scenarios'

type Props = {
  attribute: Attribute
  index: number
  chosen: SqlType | null
  attempts: number
  lastWrong: SqlType | null
  hintOpen: boolean
  pointsEarned: number | null
  onPick: (type: SqlType) => void
  onToggleHint: () => void
}

export function AttributeCard({
  attribute,
  index,
  chosen,
  attempts,
  lastWrong,
  hintOpen,
  pointsEarned,
  onPick,
  onToggleHint,
}: Props) {
  const solved = chosen === attribute.answer
  const hintId = `hint-${attribute.column}`

  return (
    <article
      className={`rounded-2xl border p-3 transition sm:p-4 ${
        solved ? 'border-emerald-300 bg-emerald-50/50 shadow-sm' : 'border-slate-200 bg-white shadow-soft'
      }`}
      aria-labelledby={`attr-title-${attribute.column}`}
    >
      <div className="flex items-start gap-2.5">
        <span
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[11px] font-black text-white ${
            solved ? 'bg-emerald-600' : 'bg-slate-900'
          }`}
          aria-hidden="true"
        >
          {solved ? <CircleCheck size={15} /> : index + 1}
        </span>

        <div className="min-w-0 flex-1">
          <h3 id={`attr-title-${attribute.column}`} className="text-sm font-extrabold leading-tight text-slate-900">
            {attribute.label}
          </h3>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500">
            <code className="rounded bg-slate-100 px-1 py-0.5 font-mono font-bold text-slate-700">
              {attribute.column}
            </code>
            <span className="min-w-0 break-words">
              exemplo: <span className="font-semibold text-slate-700">{attribute.example}</span>
            </span>
          </p>
        </div>

        {solved ? (
          <span className="chip shrink-0 border border-emerald-200 bg-emerald-100 text-emerald-800">
            <CircleCheck size={13} aria-hidden="true" /> {attribute.sqlType}
          </span>
        ) : (
          <button
            type="button"
            onClick={onToggleHint}
            aria-expanded={hintOpen}
            aria-controls={hintId}
            className="chip shrink-0 border border-amber-200 bg-amber-50 text-amber-800 transition hover:bg-amber-100"
          >
            <Lightbulb size={13} aria-hidden="true" /> Dica
          </button>
        )}
      </div>

      {!solved && hintOpen ? (
        <div id={hintId} className="mt-2">
          <Hint>{attribute.hint}</Hint>
        </div>
      ) : null}

      <div
        className="mt-2.5 grid grid-cols-3 gap-1.5 sm:grid-cols-6"
        role="group"
        aria-label={`Escolha o tipo de dado do campo ${attribute.label}`}
      >
        {SQL_TYPES.map((type) => {
          const meta = TYPE_META[type]
          const isAnswer = type === attribute.answer
          const isWrongNow = !solved && lastWrong === type
          const classes = solved
            ? isAnswer
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-slate-200 bg-slate-50 text-slate-400'
            : isWrongNow
              ? 'border-rose-400 bg-rose-50 text-rose-700 animate-shake'
              : meta.tone
          return (
            <button
              key={type}
              type="button"
              onClick={() => onPick(type)}
              disabled={solved}
              aria-pressed={solved ? isAnswer : isWrongNow}
              aria-label={`${meta.label} (${meta.name}) para ${attribute.label}`}
              title={meta.summary}
              className={`flex flex-col items-center justify-center rounded-lg border px-1 py-1.5 text-center transition disabled:cursor-default ${classes}`}
            >
              <span className="font-mono text-[11px] font-black leading-none sm:text-xs">{meta.label}</span>
              <span className="mt-0.5 hidden text-[9px] font-semibold opacity-80 sm:block">{meta.name}</span>
            </button>
          )
        })}
      </div>

      {solved ? (
        <div className="mt-2.5 space-y-2">
          <Feedback status="correct" title={`${attribute.sqlType} é o tipo ideal`}>
            {attribute.why}
          </Feedback>
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
            <Lock size={12} aria-hidden="true" />
            Campo concluído · +{pointsEarned ?? 0} pontos
          </p>
        </div>
      ) : lastWrong ? (
        <div className="mt-2.5 space-y-2">
          <Feedback key={`${lastWrong}-${attempts}`} status="wrong" title={`${lastWrong} não é o ideal para este campo`}>
            {attribute.traps?.[lastWrong] ?? GENERIC_TRAP[lastWrong]}
          </Feedback>
          {attempts >= 2 ? <Hint>{attribute.hint}</Hint> : null}
        </div>
      ) : null}
    </article>
  )
}
