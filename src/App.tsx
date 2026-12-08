import { useMemo, useState } from 'react'
import { ArrowRight, CircleCheck, Database, Sparkles, Target, Trophy } from 'lucide-react'
import { Layout } from './components/Layout'
import { Card, Hint, PrimaryButton, Progress, RestartButton, ScorePill, SectionTitle } from './components/ui'
import { AttributeCard } from './components/AttributeCard'
import { SqlBlock, TablePreview } from './components/SqlPreview'
import { TypeGuide } from './components/TypeGuide'
import { ovaConfig } from './ova.config'
import {
  POINTS_PER_ATTRIBUTE,
  SCENARIOS,
  TOTAL_ATTRIBUTES,
  TOTAL_POINTS,
  attributeKey,
  type ScenarioId,
  type SqlType,
} from './data/scenarios'
import type { Answers } from './lib/sql'

export default function App() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('escola')
  const [answers, setAnswers] = useState<Answers>({})
  const [attempts, setAttempts] = useState<Record<string, number>>({})
  const [wrong, setWrong] = useState<Record<string, SqlType | null>>({})
  const [earned, setEarned] = useState<Record<string, number>>({})
  const [hints, setHints] = useState<Record<string, boolean>>({})

  const scenario = SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0]
  const score = useMemo(() => Object.values(earned).reduce((sum, value) => sum + value, 0), [earned])
  const solvedCount = Object.keys(answers).length
  const allDone = solvedCount === TOTAL_ATTRIBUTES

  const scenarioSolved = (id: ScenarioId) =>
    SCENARIOS.find((item) => item.id === id)!.attributes.filter(
      (attribute) => answers[attributeKey(id, attribute.column)],
    ).length

  const doneHere = scenarioSolved(scenario.id)
  const scenarioComplete = doneHere === scenario.attributes.length

  const pick = (column: string, answer: SqlType, type: SqlType) => {
    const key = attributeKey(scenario.id, column)
    if (answers[key]) return

    if (type === answer) {
      const tries = attempts[key] ?? 0
      const points = tries === 0 ? POINTS_PER_ATTRIBUTE : POINTS_PER_ATTRIBUTE / 2
      setAnswers((prev) => ({ ...prev, [key]: type }))
      setEarned((prev) => ({ ...prev, [key]: points }))
      setWrong((prev) => ({ ...prev, [key]: null }))
    } else {
      setAttempts((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }))
      setWrong((prev) => ({ ...prev, [key]: type }))
    }
  }

  const restart = () => {
    setAnswers({})
    setAttempts({})
    setWrong({})
    setEarned({})
    setHints({})
    setScenarioId('escola')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const nextScenario = () => {
    const index = SCENARIOS.findIndex((item) => item.id === scenario.id)
    const next = SCENARIOS[index + 1]
    if (next) {
      setScenarioId(next.id)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const scenarioIndex = SCENARIOS.findIndex((item) => item.id === scenario.id)
  const hasNext = scenarioIndex < SCENARIOS.length - 1

  return (
    <Layout>
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">
            <Database size={13} aria-hidden="true" /> Banco de Dados · SQL
          </span>
          <h2 className="mt-2 text-2xl font-black leading-tight text-slate-900 sm:text-3xl">{ovaConfig.titulo}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={TOTAL_POINTS} />
          <span className="chip bg-slate-100 text-slate-700">
            <CircleCheck size={13} aria-hidden="true" />
            {solvedCount}/{TOTAL_ATTRIBUTES} campos
          </span>
          <RestartButton onClick={restart} />
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3" role="group" aria-label="Cenários do desafio">
        {SCENARIOS.map((item, index) => {
          const Icon = item.icon
          const done = scenarioSolved(item.id)
          const active = item.id === scenario.id
          const complete = done === item.attributes.length
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              aria-label={`Cenário ${index + 1}: ${item.name}, ${done} de ${item.attributes.length} campos definidos`}
              onClick={() => setScenarioId(item.id)}
              className={`flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition ${
                active
                  ? 'border-brand-500 bg-white shadow-lift ring-1 ring-brand-500'
                  : 'border-slate-200 bg-white/70 hover:border-brand-300 hover:bg-white'
              }`}
            >
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white ${item.accent}`}
                aria-hidden="true"
              >
                <Icon size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-extrabold uppercase tracking-wide text-slate-500">
                  Cenário {index + 1}
                </span>
                <span className="block truncate text-sm font-extrabold text-slate-900">{item.name}</span>
              </span>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black ${
                  complete ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {complete ? <CircleCheck size={11} className="inline" aria-hidden="true" /> : null} {done}/{item.attributes.length}
              </span>
            </button>
          )
        })}
      </div>

      {allDone ? (
        <Card className="mb-4 border-amber-300 bg-gradient-to-br from-amber-50 via-white to-brand-50 animate-pop">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lift">
              <Trophy size={24} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-black text-slate-900">Desafio concluído: as 3 tabelas estão prontas!</h3>
              <p className="text-sm text-slate-600">
                Você definiu {TOTAL_ATTRIBUTES} tipos de dados e marcou {score} de {TOTAL_POINTS} pontos. Copie os
                comandos CREATE TABLE e teste no seu banco.
              </p>
            </div>
            <RestartButton onClick={restart} />
          </div>
        </Card>
      ) : null}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-4" aria-label={`Cenário ${scenario.name}`}>
          <Card>
            <div className="flex items-start gap-3">
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lift ${scenario.accent}`}
                aria-hidden="true"
              >
                <scenario.icon size={22} />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-500">
                  {scenario.system}
                </p>
                <h3 className="text-base font-extrabold text-slate-900">
                  Tabela <code className="rounded bg-slate-100 px-1 font-mono text-brand-700">{scenario.table}</code>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{scenario.context}</p>
              </div>
            </div>

            <div className="mt-3">
              <Progress value={doneHere} max={scenario.attributes.length} label={`Campos definidos em ${scenario.table}`} />
            </div>

            <div className="mt-3">
              {scenarioComplete ? (
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                  <p className="min-w-0 flex-1 text-xs font-bold text-emerald-900">
                    Tabela <span className="font-mono">{scenario.table}</span> criada com sucesso! Confira o comando
                    abaixo.
                  </p>
                  {hasNext ? (
                    <PrimaryButton onClick={nextScenario} className="px-3 py-2 text-xs">
                      Próximo cenário <ArrowRight size={15} aria-hidden="true" />
                    </PrimaryButton>
                  ) : (
                    <span className="chip bg-emerald-600 text-white">
                      <Sparkles size={13} aria-hidden="true" /> Último cenário
                    </span>
                  )}
                </div>
              ) : (
                <Hint>
                  Leia o exemplo de cada campo e escolha o tipo que guarda a informação sem perder dados e sem
                  desperdiçar espaço. Acertou de primeira? Vale 10 pontos. Depois de uma tentativa errada, vale 5.
                </Hint>
              )}
            </div>
          </Card>

          {scenario.attributes.map((attribute, index) => {
            const key = attributeKey(scenario.id, attribute.column)
            return (
              <AttributeCard
                key={key}
                attribute={attribute}
                index={index}
                chosen={answers[key] ?? null}
                attempts={attempts[key] ?? 0}
                lastWrong={wrong[key] ?? null}
                hintOpen={Boolean(hints[key])}
                pointsEarned={earned[key] ?? null}
                onPick={(type) => pick(attribute.column, attribute.answer, type)}
                onToggleHint={() => setHints((prev) => ({ ...prev, [key]: !prev[key] }))}
              />
            )
          })}

          <SqlBlock scenario={scenario} answers={answers} />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <TablePreview scenario={scenario} answers={answers} />

          <Card>
            <SectionTitle icon={<Target size={18} />} title="Sua pontuação" hint="Cada campo vale até 10 pontos" />
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl bg-emerald-50 px-2 py-2">
                <p className="text-[10px] font-bold uppercase text-emerald-700">Primeira tentativa</p>
                <p className="text-lg font-black text-emerald-800">10 pts</p>
              </div>
              <div className="rounded-xl bg-amber-50 px-2 py-2">
                <p className="text-[10px] font-bold uppercase text-amber-700">Depois de errar</p>
                <p className="text-lg font-black text-amber-800">5 pts</p>
              </div>
            </div>
            <p className="mt-2 text-[11px] leading-snug text-slate-500">
              O feedback explica o motivo de cada tipo errado. Aproveite para comparar VARCHAR com TEXT e DECIMAL com
              FLOAT.
            </p>
          </Card>

          <TypeGuide />
        </aside>
      </div>
    </Layout>
  )
}
