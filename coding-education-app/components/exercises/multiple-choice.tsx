'use client'

import { Check, X } from 'lucide-react'
import type { MultipleChoiceExercise } from '@/lib/lessons'
import { cn } from '@/lib/utils'
import { CodeBlock } from '@/components/code-block'

type Status = 'answering' | 'correct' | 'wrong'

export function MultipleChoice({
  exercise,
  value,
  onChange,
  status,
}: {
  exercise: MultipleChoiceExercise
  value: number | null
  onChange: (v: number) => void
  status: Status
}) {
  const locked = status !== 'answering'

  return (
    <div className="flex flex-col gap-5">
      {exercise.code && <CodeBlock code={exercise.code} />}

      <div className="grid gap-3">
        {exercise.options.map((option, i) => {
          const selected = value === i
          const isCorrectOption = i === exercise.answer
          const showCorrect = locked && isCorrectOption
          const showWrong = locked && selected && !isCorrectOption

          return (
            <button
              key={i}
              type="button"
              disabled={locked}
              onClick={() => onChange(i)}
              aria-pressed={selected}
              className={cn(
                'flex items-center gap-3 rounded-2xl border-2 border-b-4 bg-card px-4 py-4 text-left font-bold transition active:border-b-2 active:translate-y-[2px]',
                !selected && !locked && 'border-border hover:bg-secondary',
                selected && !locked && 'border-brand bg-accent text-accent-foreground',
                showCorrect && 'border-brand bg-accent text-accent-foreground',
                showWrong && 'border-destructive bg-destructive/10 text-destructive',
                locked && !showCorrect && !showWrong && 'opacity-60',
              )}
            >
              <span
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-lg border-2 text-sm',
                  selected || showCorrect ? 'border-current' : 'border-border text-muted-foreground',
                )}
              >
                {showCorrect ? (
                  <Check className="size-4" />
                ) : showWrong ? (
                  <X className="size-4" />
                ) : (
                  i + 1
                )}
              </span>
              <span className="font-mono text-[15px] leading-snug">{option}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
