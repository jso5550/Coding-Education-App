'use client'

'use client'

import { useState } from 'react'
import { getLesson } from '@/lib/lessons'
import { useProgress } from '@/hooks/use-progress'
import { LearningPath } from '@/components/learning-path'
import { LessonPlayer } from '@/components/lesson-player'
import { useLocale } from '@/lib/i18n'

export default function Page() {
  const { progress, loaded, completeLesson } = useProgress()
  const { locale } = useLocale()
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)

  const activeLesson = activeLessonId ? getLesson(activeLessonId, locale) : undefined

  if (!loaded) {
    return (
      <div className="grid min-h-dvh place-items-center bg-background">
        <div className="size-10 animate-spin rounded-full border-4 border-secondary border-t-brand" />
      </div>
    )
  }

  if (activeLesson) {
    return (
      <LessonPlayer
        key={activeLesson.id}
        lesson={activeLesson}
        onExit={() => setActiveLessonId(null)}
        onFinish={(earnedXp, completed) => {
          if (completed) completeLesson(activeLesson.id, earnedXp)
          setActiveLessonId(null)
        }}
      />
    )
  }

  return (
    <LearningPath
      progress={progress}
      onStartLesson={(id) => setActiveLessonId(id)}
    />
  )
}
