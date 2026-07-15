'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Check, Heart, X } from 'lucide-react'
import type { Lesson } from '@/lib/lessons'
import { checkAnswer, isReady, type AnswerValue } from '@/lib/check'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { MultipleChoice } from '@/components/exercises/multiple-choice'
import { FillBlank } from '@/components/exercises/fill-blank'
import { OrderBlocks } from '@/components/exercises/order-blocks'
import { CodeInput } from '@/components/exercises/code-input'
import { LessonComplete } from '@/components/lesson-complete'
import { useLocale } from '@/lib/i18n'

const START_HEARTS = 5
const XP_PER_CORRECT = 10

type Status = 'answering' | 'correct' | 'wrong'

function initialValue(type: string): AnswerValue {
  if (type === 'code-input') return ''
  if (type === 'order-blocks') return []
  return null
}

export function LessonPlayer({
  lesson,
  onExit,
  onFinish,
}: {
  lesson: Lesson
  onExit: () => void
  onFinish: (earnedXp: number, completed: boolean) => void
}) {
  const total = lesson.exercises.length
  const [index, setIndex] = useState(0)
  const [value, setValue] = useState<AnswerValue>(() => initialValue(lesson.exercises[0].type))
  const [status, setStatus] = useState<Status>('answering')
  const [hearts, setHearts] = useState(START_HEARTS)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)
  const [failed, setFailed] = useState(false)

  const exercise = lesson.exercises[index]
  const ready = isReady(exercise, value)

  const progressPct = useMemo(
    () => (finished ? 100 : (index / total) * 100),
    [finished, index, total],
  )

  const handleCheck = useCallback(() => {
    if (status !== 'answering' || !ready) return
    const correct = checkAnswer(exercise, value)
    if (correct) {
      setStatus('correct')
      setCorrectCount((c) => c + 1)
    } else {
      setStatus('wrong')
      setHearts((h) => h - 1)
    }
  }, [status, ready, exercise, value])

  const handleContinue = useCallback(() => {
    if (hearts <= 0 && status === 'wrong') {
      setFailed(true)
      setFinished(true)
      return
    }
    if (index + 1 >= total) {
      setFinished(true)
      return
    }
    const next = index + 1
    setIndex(next)
    setValue(initialValue(lesson.exercises[next].type))
    setStatus('answering')
  }, [hearts, status, index, total, lesson.exercises])

  // 엔터키로 확인/계속 (한글 등 IME 조합 중에는 무시)
  useEffect(() => {
    function onKey(e: any) {
      if (e.key !== 'Enter') return
      const anyE = e as unknown as any
      if (anyE.isComposing || anyE.keyCode === 229) return
      e.preventDefault()
      if (status === 'answering') handleCheck()
      else handleContinue()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [status, handleCheck, handleContinue])

  const { ui } = useLocale()
  const earnedXp = correctCount * XP_PER_CORRECT

  if (finished) {
    return (
      <LessonComplete
        failed={failed}
        correctCount={correctCount}
        total={total}
        earnedXp={earnedXp}
        onDone={() => onFinish(earnedXp, !failed)}
      />
    )
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      {/* 상단: 종료 + 진행바 + 하트 */}
      <header className="flex items-center gap-3 px-4 pb-2 pt-4">
        <button
          type="button"
          onClick={onExit}
          aria-label={ui.lessonExit}
          className="text-muted-foreground transition hover:text-foreground"
        >
          <X className="size-7" />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-brand transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="flex items-center gap-1 font-extrabold text-heart">
          <Heart className="size-6 fill-heart" />
          <span className="tabular-nums">{hearts}</span>
        </div>
      </header>

      {/* 문제 영역 */}
      <main className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mx-auto flex w-full max-w-md flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-wide text-brand">
              {ui.problemLabel} {index + 1} / {total}
            </span>
            <h1 className="text-balance text-xl font-extrabold leading-snug">
              {exercise.prompt}
            </h1>
          </div>

          {exercise.type === 'multiple-choice' && (
            <MultipleChoice
              exercise={exercise}
              value={value as number | null}
              onChange={(v) => setValue(v)}
              status={status}
            />
          )}
          {exercise.type === 'fill-blank' && (
            <FillBlank
              exercise={exercise}
              value={value as string | null}
              onChange={(v) => setValue(v)}
              status={status}
            />
          )}
          {exercise.type === 'order-blocks' && (
            <OrderBlocks
              exercise={exercise}
              value={value as string[]}
              onChange={(v) => setValue(v)}
              status={status}
            />
          )}
          {exercise.type === 'code-input' && (
            <CodeInput
              exercise={exercise}
              value={value as string}
              onChange={(v) => setValue(v)}
              status={status}
            />
          )}
        </div>
      </main>

      {/* 하단 피드백 + 버튼 */}
      <footer
        className={cn(
          'border-t-2 transition-colors',
          status === 'correct' && 'border-transparent bg-accent',
          status === 'wrong' && 'border-transparent bg-destructive/10',
          status === 'answering' && 'border-border bg-background',
        )}
      >
        <div className="mx-auto flex w-full max-w-md flex-col gap-3 px-4 pb-6 pt-4">
          {status !== 'answering' && (
            <div className="flex items-start gap-3">
              <span
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-full',
                  status === 'correct' ? 'bg-brand text-brand-foreground' : 'bg-destructive text-background',
                )}
              >
                {status === 'correct' ? <Check className="size-5" /> : <X className="size-5" />}
              </span>
              <div className="flex flex-col gap-0.5">
                <p
                  className={cn(
                    'text-base font-extrabold',
                    status === 'correct' ? 'text-brand-dark' : 'text-destructive',
                  )}
                >
                  {status === 'correct' ? ui.correctMessage : ui.wrongMessage}
                </p>
                {exercise.explanation && (
                  <p className="text-sm font-semibold leading-snug text-foreground/80">
                    {exercise.explanation}
                  </p>
                )}
              </div>
            </div>
          )}

          {status === 'answering' ? (
            <Button
              size="lg"
              disabled={!ready}
              onClick={handleCheck}
              className="h-13 rounded-2xl border-b-4 border-brand-dark bg-brand text-base font-extrabold text-brand-foreground hover:bg-brand active:border-b-0 active:translate-y-1 disabled:border-b-4 disabled:opacity-100"
            >
              {ui.checkButton}
            </Button>
          ) : (
            <Button
              size="lg"
              onClick={handleContinue}
              className={cn(
                'h-13 rounded-2xl border-b-4 text-base font-extrabold active:border-b-0 active:translate-y-1',
                status === 'correct'
                  ? 'border-brand-dark bg-brand text-brand-foreground hover:bg-brand'
                  : 'border-destructive bg-destructive text-background hover:bg-destructive',
              )}
            >
              {ui.continueButton}
            </Button>
          )}
        </div>
      </footer>
    </div>
  )
}
