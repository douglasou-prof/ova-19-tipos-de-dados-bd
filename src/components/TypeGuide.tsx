import { BookOpenCheck, ChevronDown, Info } from 'lucide-react'
import { Card } from './ui'
import { SQL_TYPES, TYPE_META } from '../data/scenarios'

const DETAILS: Record<string, string> = {
  INT: '4 bytes · números inteiros de -2.147.483.648 a 2.147.483.647. Use em contadores, códigos e chaves.',
  VARCHAR: 'Texto de tamanho variável, sempre com limite: VARCHAR(50), VARCHAR(100). Só ocupa o espaço usado.',
  DECIMAL: 'Precisão exata: DECIMAL(8,2) = 8 dígitos, 2 depois da vírgula. Obrigatório para dinheiro.',
  DATE: 'Formato AAAA-MM-DD. Aceita funções de data como DATEDIFF e CURRENT_DATE.',
  BOOLEAN: 'TRUE ou FALSE. No MySQL é um apelido para TINYINT(1), mas deixa a intenção clara.',
  TEXT: 'Até 65.535 bytes no MySQL (LONGTEXT vai além). Fica fora da linha principal da tabela.',
}

export function TypeGuide() {
  return (
    <Card className="p-0">
      <details className="group p-4 sm:p-5">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg text-sm font-extrabold text-slate-900">
          <BookOpenCheck size={18} className="text-brand-600" aria-hidden="true" />
          <span className="flex-1">Guia rápido dos tipos</span>
          <ChevronDown
            size={18}
            className="text-slate-400 transition group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>

        <div className="mt-3 space-y-2">
          {SQL_TYPES.map((type) => {
            const meta = TYPE_META[type]
            return (
              <div key={type} className="rounded-xl border border-slate-200 p-2.5">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${meta.dot}`} aria-hidden="true" />
                  <span className="font-mono text-xs font-black text-slate-800">{meta.label}</span>
                  <span className="text-[11px] font-bold text-slate-500">{meta.name}</span>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-slate-600">{DETAILS[type]}</p>
              </div>
            )
          })}

          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-snug text-amber-900">
            <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p>
              <strong>DECIMAL x FLOAT:</strong> o FLOAT guarda uma aproximação binária, então 0,1 + 0,2 pode virar
              0,30000000000000004. Para preços, notas e multas, use sempre DECIMAL.
            </p>
          </div>
        </div>
      </details>
    </Card>
  )
}
