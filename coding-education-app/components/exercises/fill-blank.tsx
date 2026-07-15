'use client'

import type { FillBlankExercise } from '@/lib/lessons'
import { cn } from '@/lib/utils'

type Status = 'answering' | 'correct' | 'wrong'

export function FillBlank({
  exercise,
  value,
  onChange,
  status,
}: {
  exercise: FillBlankExercise
  value: string | null
  onChange: (v: string) => void
  status: Status
}) {
  const locked = status !== 'answering'
  const code = exercise.code ?? ''
  const parts = code.split('___')
  const before = parts[0] ?? ''
  const after = parts.slice(1).join('___') ?? ''
  const filled = value ?? '___'

  const blankState =
    status === 'correct' ? 'correct' : status === 'wrong' ? 'wrong' : value ? 'filled' : 'empty'

  return (
    <div className="flex flex-col gap-5">
      <pre className="overflow-x-auto rounded-2xl border-2 border-border bg-foreground px-4 py-3.5 font-mono text-sm leading-relaxed text-background">
        <code>
          {before}
          <span
            className={cn(
              'mx-0.5 inline-flex min-w-16 justify-center rounded-md border-2 border-dashed px-2 py-0.5 align-middle',
              blankState === 'empty' && 'border-background/40 text-background/50',
              blankState === 'filled' && 'border-brand bg-brand/25 text-background',
              blankState === 'correct' && 'border-brand bg-brand/40 text-background',
              blankState === 'wrong' && 'border-destructive bg-destructive/40 text-background',
            )}
          >
            {filled}
          </span>
          {after}
        </code>
      </pre>

      <div className="flex flex-wrap gap-2.5">
        {exercise.options.map((option) => {
          const selected = value === option
          return (
            <button
              key={option}
              type="button"
              disabled={locked}
              onClick={() => onChange(option)}
              aria-pressed={selected}
              className={cn(
                'rounded-xl border-2 border-b-4 bg-card px-4 py-2.5 font-mono text-sm font-bold transition active:border-b-2 active:translate-y-[2px]',
                selected
                  ? 'border-brand bg-accent text-accent-foreground'
                  : 'border-border hover:bg-secondary',
                locked && 'opacity-60',
              )}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}
