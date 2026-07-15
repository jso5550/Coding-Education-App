'use client'

import { useMemo } from 'react'
import { ArrowDown, X } from 'lucide-react'
import type { OrderBlocksExercise } from '@/lib/lessons'
import { cn } from '@/lib/utils'
import { useLocale } from '@/lib/i18n'

type Status = 'answering' | 'correct' | 'wrong'

// 결정적 셔플: 같은 문제는 항상 같은 순서로 섞이도록
function shuffle(arr: string[]): string[] {
  const a = [...arr]
  let seed = arr.join('|').length * 7 + 13
  for (let i = a.length - 1; i > 0; i--) {
    seed = (seed * 9301 + 49297) % 233280
    const j = Math.floor((seed / 233280) * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  // 우연히 정답과 같으면 앞뒤를 뒤집어 살짝 흔든다
  if (a.join('\n') === arr.join('\n') && a.length > 1) {
    ;[a[0], a[a.length - 1]] = [a[a.length - 1], a[0]]
  }
  return a
}

export function OrderBlocks({
  exercise,
  value,
  onChange,
  status,
}: {
  exercise: OrderBlocksExercise
  value: string[]
  onChange: (v: string[]) => void
  status: Status
}) {
  const { ui } = useLocale()
  const locked = status !== 'answering'
  const shuffled = useMemo(() => shuffle(exercise.blocks), [exercise.blocks])

  // 뱅크: 아직 배치하지 않은 블록 (중복 블록도 개수 기준으로 처리)
  const bank = useMemo(() => {
    const remaining = [...shuffled]
    for (const v of value) {
      const idx = remaining.indexOf(v)
      if (idx !== -1) remaining.splice(idx, 1)
    }
    return remaining
  }, [shuffled, value])

  function place(block: string) {
    if (locked) return
    onChange([...value, block])
  }

  function removeAt(index: number) {
    if (locked) return
    onChange(value.filter((_, i) => i !== index))
  }

  return (
    <div className="flex flex-col gap-4">
      {/* 정답 조립 영역 */}
      <div
        className={cn(
          'flex min-h-28 flex-col gap-2 rounded-2xl border-2 border-dashed p-3',
          status === 'correct' && 'border-brand bg-accent/50',
          status === 'wrong' && 'border-destructive bg-destructive/10',
          status === 'answering' && 'border-border bg-secondary/40',
        )}
      >
        {value.length === 0 && (
          <p className="m-auto text-sm font-semibold text-muted-foreground">
            {ui.placeBlocks}
          </p>
        )}
        {value.map((block, i) => (
          <button
            key={`${block}-${i}`}
            type="button"
            disabled={locked}
            onClick={() => removeAt(i)}
            className={cn(
              'flex items-center justify-between gap-2 rounded-xl border-2 border-b-4 border-border bg-card px-3 py-2.5 text-left font-mono text-sm font-bold transition active:border-b-2 active:translate-y-[2px]',
              !locked && 'hover:border-destructive/60',
            )}
          >
            <span className="whitespace-pre">{block}</span>
            {!locked && <X className="size-4 shrink-0 text-muted-foreground" />}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-center text-muted-foreground">
        <ArrowDown className="size-4" />
      </div>

      {/* 블록 뱅크 */}
      <div className="flex flex-col gap-2">
        {bank.map((block, i) => (
          <button
            key={`${block}-bank-${i}`}
            type="button"
            disabled={locked}
            onClick={() => place(block)}
            className="flex items-center rounded-xl border-2 border-b-4 border-border bg-secondary px-3 py-2.5 text-left font-mono text-sm font-bold transition hover:bg-accent active:border-b-2 active:translate-y-[2px] disabled:opacity-50"
          >
            <span className="whitespace-pre">{block}</span>
          </button>
        ))}
        {bank.length === 0 && (
          <p className="text-center text-sm font-semibold text-muted-foreground">
            {ui.placedAllBlocks}
          </p>
        )}
      </div>
    </div>
  )
}
