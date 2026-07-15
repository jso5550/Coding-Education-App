'use client'

import type { CodeInputExercise } from '@/lib/lessons'
import { cn } from '@/lib/utils'
import { CodeBlock } from '@/components/code-block'
import { useLocale } from '@/lib/i18n'

type Status = 'answering' | 'correct' | 'wrong'

export function CodeInput({
  exercise,
  value,
  onChange,
  status,
}: {
  exercise: CodeInputExercise
  value: string
  onChange: (v: string) => void
  status: Status
}) {
  const { ui } = useLocale()
  const locked = status !== 'answering'

  return (
    <div className="flex flex-col gap-5">
      {exercise.code && <CodeBlock code={exercise.code} />}

      <div className="flex items-center gap-2 rounded-2xl border-2 border-border bg-foreground px-3 py-1.5 font-mono text-background">
        <span className="select-none text-brand">{'>>>'}</span>
        <input
          type="text"
          value={value}
          disabled={locked}
          onChange={(e) => onChange(e.target.value)}
          placeholder={exercise.placeholder}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label={ui.codeInputLabel}
          className={cn(
            'w-full bg-transparent py-2 text-sm outline-none placeholder:text-background/40',
            status === 'correct' && 'text-brand',
            status === 'wrong' && 'text-destructive',
          )}
        />
      </div>
    </div>
  )
}
