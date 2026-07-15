'use client'

import { Flame, Heart, Zap } from 'lucide-react'
import type { Progress } from '@/hooks/use-progress'
import { LanguageSwitcher } from '@/components/language-switcher'
import { useLocale } from '@/lib/i18n'

export function StatsHeader({ progress }: { progress: Progress }) {
  const { ui } = useLocale()

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-md items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2 font-extrabold">
          <span className="grid size-7 place-items-center rounded-md bg-brand font-mono text-sm text-brand-foreground">
            {'>_'}
          </span>
          <span className="font-mono text-base tracking-tight">EveryCoding</span>
        </div>

        <div className="flex items-center gap-3.5 text-sm font-extrabold">
          <LanguageSwitcher />
          <Stat icon={<Flame className="size-5 fill-streak text-streak" />} value={progress.streak} label={ui.streak} />
          <Stat icon={<Zap className="size-5 fill-gold text-gold" />} value={progress.xp} label={ui.xp} />
          <Stat icon={<Heart className="size-5 fill-heart text-heart" />} value={5} label={ui.hearts} />
        </div>
      </div>
    </header>
  )
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode
  value: number
  label: string
}) {
  return (
    <div className="flex items-center gap-1" title={label}>
      {icon}
      <span className="tabular-nums">{value}</span>
    </div>
  )
}
