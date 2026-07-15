import type { Exercise } from './lessons'

// 코드 입력 비교를 위한 정규화: 공백 정리 + 따옴표 통일 + 소문자화(키워드 관대 비교용은 아님)
function normalize(s: string): string {
  return s
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/'/g, '"')
    .replace(/\s*([(),])\s*/g, '$1')
}

export type AnswerValue = number | string | string[] | null

export function isReady(exercise: Exercise, value: AnswerValue): boolean {
  switch (exercise.type) {
    case 'multiple-choice':
      return typeof value === 'number'
    case 'fill-blank':
      return typeof value === 'string' && value.length > 0
    case 'code-input':
      return typeof value === 'string' && value.trim().length > 0
    case 'order-blocks':
      return Array.isArray(value) && value.length === exercise.blocks.length
  }
}

export function checkAnswer(exercise: Exercise, value: AnswerValue): boolean {
  switch (exercise.type) {
    case 'multiple-choice':
      return value === exercise.answer
    case 'fill-blank':
      return value === exercise.answer
    case 'code-input':
      return (
        typeof value === 'string' &&
        exercise.accepted.some((a) => normalize(a) === normalize(value))
      )
    case 'order-blocks':
      return (
        Array.isArray(value) &&
        value.length === exercise.blocks.length &&
        value.every((b, i) => b === exercise.blocks[i])
      )
  }
}
