'use client'

import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'everycoding-progress-v1'

export type Progress = {
  xp: number
  streak: number
  lastActiveDate: string | null // YYYY-MM-DD
  completedLessons: string[]
}

const defaultProgress: Progress = {
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  completedLessons: [],
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10)
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00')
  const db = new Date(b + 'T00:00:00')
  return Math.round((db.getTime() - da.getTime()) / 86400000)
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(defaultProgress)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = { ...defaultProgress, ...JSON.parse(raw) } as Progress
        // 하루 이상 건너뛰면 연속일 초기화
        if (parsed.lastActiveDate) {
          const gap = daysBetween(parsed.lastActiveDate, todayStr())
          if (gap > 1) parsed.streak = 0
        }
        setProgress(parsed)
      }
    } catch {
      // 무시하고 기본값 사용
    }
    setLoaded(true)
  }, [])

  const persist = useCallback((next: Progress) => {
    setProgress(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // 저장 실패 무시
    }
  }, [])

  const completeLesson = useCallback(
    (lessonId: string, earnedXp: number) => {
      setProgress((prev) => {
        const today = todayStr()
        let streak = prev.streak
        if (prev.lastActiveDate !== today) {
          const gap = prev.lastActiveDate ? daysBetween(prev.lastActiveDate, today) : 999
          streak = gap === 1 ? prev.streak + 1 : 1
        }
        const completedLessons = prev.completedLessons.includes(lessonId)
          ? prev.completedLessons
          : [...prev.completedLessons, lessonId]

        const next: Progress = {
          xp: prev.xp + earnedXp,
          streak,
          lastActiveDate: today,
          completedLessons,
        }
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        } catch {
          // 무시
        }
        return next
      })
    },
    [],
  )

  const reset = useCallback(() => {
    persist(defaultProgress)
  }, [persist])

  return { progress, loaded, completeLesson, reset }
}
