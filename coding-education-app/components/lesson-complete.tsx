'use client'

import { Heart, Target, Trophy, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useLocale } from '@/lib/i18n'

export function LessonComplete({
  failed,
  correctCount,
  total,
  earnedXp,
  onDone,
}: {
  failed: boolean
  correctCount: number
  total: number
  earnedXp: number
  onDone: () => void
}) {
  const { ui } = useLocale()
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-6 py-10">
      <div className="flex w-full max-w-md flex-col items-center gap-8 text-center">
        <div
          className={cn(
            'flex size-24 items-center justify-center rounded-full',
            failed ? 'bg-destructive/15 text-destructive' : 'bg-accent text-brand',
          )}
        >
          {failed ? <Heart className="size-12" /> : <Trophy className="size-12" />}
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-extrabold text-balance">
            {failed ? ui.heartsUsedUp : ui.lessonComplete}
          </h1>
          <p className="font-semibold text-muted-foreground text-pretty">
            {failed ? ui.failedMessage : ui.successMessage}
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-3">
          <StatCard
            icon={<Zap className="size-5" />}
            label={ui.earnedXp}
            value={`+${earnedXp}`}
            tone="gold"
          />
          <StatCard
            icon={<Target className="size-5" />}
            label={ui.accuracy}
            value={`${accuracy}%`}
            tone="brand"
          />
        </div>

        <p className="text-sm font-bold text-muted-foreground">
          {total} {ui.questionsLabel} {correctCount} {ui.correctMessage}
        </p>

        <Button
          size="lg"
          onClick={onDone}
          className="h-13 w-full rounded-2xl border-b-4 border-brand-dark bg-brand text-base font-extrabold text-brand-foreground hover:bg-brand active:border-b-0 active:translate-y-1"
        >
          {failed ? ui.returnPath : ui.continueButton}
        </Button>
      </div>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode
  label: string
  value: string
  tone: 'gold' | 'brand'
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-1 rounded-2xl border-2 border-b-4 bg-card px-4 py-4',
        tone === 'gold' ? 'border-gold/60' : 'border-brand/50',
      )}
    >
      <span className={cn('flex items-center gap-1.5 text-sm font-bold', tone === 'gold' ? 'text-gold' : 'text-brand')}>
        {icon}
        {label}
      </span>
      <span className="text-2xl font-extrabold tabular-nums">{value}</span>
    </div>
  )
}
