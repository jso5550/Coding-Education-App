'use client'

import {
  Check,
  ChevronDown,
  Lock,
  Play,
  Flag,
  Terminal,
} from 'lucide-react'
import { getLessons, getUnits, type Lesson } from '@/lib/lessons'
import type { Progress } from '@/hooks/use-progress'
import type { UIStrings } from '@/lib/locale'
import { cn } from '@/lib/utils'
import { StatsHeader } from '@/components/stats-header'
import { useLocale } from '@/lib/i18n'

type NodeState = 'completed' | 'current' | 'locked'

export function LearningPath({
  progress,
  onStartLesson,
}: {
  progress: Progress
  onStartLesson: (lessonId: string) => void
}) {
  const { locale, ui } = useLocale()
  const lessons = getLessons(locale)
  const units = getUnits(locale)
  const firstIncompleteIndex = lessons.findIndex(
    (l) => !progress.completedLessons.includes(l.id),
  )
  const currentId =
    firstIncompleteIndex === -1 ? null : lessons[firstIncompleteIndex].id
  const allDone = firstIncompleteIndex === -1

  function stateFor(lesson: Lesson): NodeState {
    if (progress.completedLessons.includes(lesson.id)) return 'completed'
    if (lesson.id === currentId) return 'current'
    return 'locked'
  }

  let lastUnitId = ''
  let index = 0

  return (
    <div className="min-h-dvh bg-background pb-20">
      <StatsHeader progress={progress} />

      <main className="mx-auto w-full max-w-md px-4">
        {/* START 터미널 노드 */}
        <div className="flex flex-col items-center pt-6">
          <TerminalNode label={ui.startLabel} done />
          <Connector active />
        </div>

        {lessons.map((lesson) => {
          const state = stateFor(lesson)
          index += 1
          const showUnitHeader = lesson.unitId !== lastUnitId
          lastUnitId = lesson.unitId
          const unit = units.find((u) => u.id === lesson.unitId)
          const unitIdx = units.findIndex((u) => u.id === lesson.unitId) + 1

          return (
            <div key={lesson.id} className="flex flex-col items-center">
              {showUnitHeader && unit && (
                <>
                  <ModuleHeader
                    index={unitIdx}
                    title={unit.title}
                    description={unit.description}
                  />
                  <Connector active={state !== 'locked'} />
                </>
              )}

              <LessonNode
                lesson={lesson}
                index={index}
                state={state}
                onClick={() => onStartLesson(lesson.id)}
                ui={ui}
              />
              <Connector active={state === 'completed'} />
            </div>
          )
        })}

        {/* END 터미널 노드 */}
        <div className="flex flex-col items-center">
          <TerminalNode label={allDone ? ui.doneLabel : ui.endLabel} done={allDone} finish />
        </div>

        <p className="pb-4 pt-8 text-center font-mono text-xs text-muted-foreground text-pretty">
          {ui.moreModules}
        </p>
      </main>
    </div>
  )
}

/* 위/아래 노드를 잇는 화살표 커넥터 */
function Connector({ active }: { active?: boolean }) {
  return (
    <div className="flex flex-col items-center" aria-hidden>
      <span
        className={cn(
          'h-6 w-0.5',
          active ? 'bg-brand' : 'bg-border',
        )}
      />
      <ChevronDown
        className={cn(
          '-mt-1.5 size-4',
          active ? 'text-brand' : 'text-border',
        )}
        strokeWidth={3}
      />
    </div>
  )
}

/* START / END 같은 터미널(둥근) 노드 */
function TerminalNode({
  label,
  done,
  finish,
}: {
  label: string
  done?: boolean
  finish?: boolean
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-full border px-5 py-2 font-mono text-sm font-bold tracking-widest',
        done
          ? 'border-brand bg-brand/15 text-brand'
          : 'border-border bg-card text-muted-foreground',
      )}
    >
      {finish ? (
        <Flag className="size-4" strokeWidth={2.5} />
      ) : (
        <Terminal className="size-4" strokeWidth={2.5} />
      )}
      {label}
    </div>
  )
}

/* 모듈(유닛) 헤더 - 코드 주석 배너 스타일 */
function ModuleHeader({
  index,
  title,
  description,
}: {
  index: number
  title: string
  description: string
}) {
  const idx = String(index).padStart(2, '0')
  return (
    <div className="mt-2 w-full rounded-lg border border-border bg-card px-4 py-3">
      <div className="font-mono text-xs text-muted-foreground">
        <span className="text-code-purple">def</span>{' '}
        <span className="text-code-blue">module_{idx}</span>
        <span className="text-muted-foreground">():</span>
      </div>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-base font-extrabold text-foreground">{title}</span>
        <span className="font-mono text-xs text-muted-foreground">
          # {description}
        </span>
      </div>
    </div>
  )
}

/* 레슨 = 순서도의 프로세스 노드 */
function LessonNode({
  lesson,
  index,
  state,
  onClick,
  ui,
}: {
  lesson: Lesson
  index: number
  state: NodeState
  onClick: () => void
  ui: UIStrings
}) {
  const locked = state === 'locked'
  const idx = String(index).padStart(2, '0')

  return (
    <button
      type="button"
      disabled={locked}
      onClick={onClick}
      aria-label={`${lesson.title} ${ui.lessonLabel}${locked ? ui.lessonLockedSuffix : ''}`}
      className={cn(
        'group relative flex w-full items-center gap-4 rounded-xl border p-4 text-left transition',
        state === 'completed' &&
          'border-brand/40 bg-card hover:border-brand/70',
        state === 'current' &&
          'border-brand bg-brand/10 shadow-[0_0_0_1px_var(--brand),0_8px_24px_-8px_var(--brand)]',
        locked &&
          'cursor-not-allowed border-dashed border-border bg-card/50 opacity-60',
      )}
    >
      {/* 상태 마커 */}
      <span
        className={cn(
          'grid size-11 shrink-0 place-items-center rounded-lg border font-mono text-sm font-bold',
          state === 'completed' && 'border-brand bg-brand text-brand-foreground',
          state === 'current' && 'border-brand bg-brand text-brand-foreground',
          locked && 'border-border bg-secondary text-muted-foreground',
        )}
      >
        {state === 'completed' && <Check className="size-6" strokeWidth={3} />}
        {state === 'current' && <Play className="size-5 fill-current" />}
        {locked && <Lock className="size-4" />}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wide">
          <span
            className={cn(
              locked ? 'text-muted-foreground' : 'text-brand',
            )}
          >
            step_{idx}
          </span>
          <span className="text-muted-foreground">
            · {lesson.exercises.length} {ui.questionsLabel}
          </span>
        </div>
        <div
          className={cn(
            'mt-0.5 truncate font-extrabold',
            locked ? 'text-muted-foreground' : 'text-foreground',
          )}
        >
          {lesson.title}
        </div>
        <div className="truncate text-sm text-muted-foreground">
          {lesson.subtitle}
        </div>
      </div>

      {state === 'current' && (
        <span className="shrink-0 rounded-md bg-brand px-2.5 py-1 font-mono text-xs font-bold text-brand-foreground">
          {'> RUN'}
        </span>
      )}
    </button>
  )
}
