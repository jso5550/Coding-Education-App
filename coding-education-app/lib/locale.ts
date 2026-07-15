export type Locale = 'ko' | 'en' | 'es' | 'zh' | 'pt' | 'nl'

export const locales: { code: Locale; label: string }[] = [
  { code: 'ko', label: '한국어' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'zh', label: '中文' },
  { code: 'pt', label: 'Português' },
  { code: 'nl', label: 'Nederlands' },
]

export const defaultLocale: Locale = 'ko'

export type UIStrings = {
  title: string
  description: string
  streak: string
  hearts: string
  xp: string
  questionsLabel: string
  lessonLabel: string
  lessonLockedSuffix: string
  lessonExit: string
  problemLabel: string
  correctMessage: string
  wrongMessage: string
  checkButton: string
  continueButton: string
  lessonComplete: string
  heartsUsedUp: string
  keepGoing: string
  failedMessage: string
  successMessage: string
  returnPath: string
  earnedXp: string
  accuracy: string
  totalScore: string
  placedAllBlocks: string
  placeBlocks: string
  codeInputLabel: string
  moreModules: string
  startLabel: string
  endLabel: string
  doneLabel: string
  languageLabel: string
}

export const uiText: Record<Locale, UIStrings> = {
  ko: {
    title: 'EveryCoding',
    description: '게임처럼 배우는 코드 학습 앱',
    streak: '연속일',
    hearts: '하트',
    xp: 'XP',
    questionsLabel: '문제',
    lessonLabel: '레슨',
    lessonLockedSuffix: ' (잠김)',
    lessonExit: '레슨 나가기',
    problemLabel: '문제',
    correctMessage: '정답이에요!',
    wrongMessage: '아쉬워요',
    checkButton: '확인',
    continueButton: '계속하기',
    lessonComplete: '레슨 완료!',
    heartsUsedUp: '하트를 모두 사용했어요',
    keepGoing: '멋져요! 계속 이 기세를 이어가 볼까요?',
    failedMessage: '좋은 시도였어요! 다시 도전해 보세요.',
    successMessage: '멋져요! 계속 이렇게 해 봐요.',
    returnPath: '학습 경로로 돌아가기',
    earnedXp: '획득 XP',
    accuracy: '정확도',
    totalScore: '정답 수',
    placedAllBlocks: '모든 블록을 배치했어요',
    placeBlocks: '아래 블록을 눌러 순서대로 배치하세요',
    codeInputLabel: '코드 입력',
    moreModules: '// 더 많은 모듈이 곧 배포됩니다',
    startLabel: 'START',
    endLabel: 'END',
    doneLabel: 'DONE',
    languageLabel: '언어',
  },
  en: {
    title: 'EveryCoding',
    description: 'Learn coding with fun, interactive lessons',
    streak: 'Streak',
    hearts: 'Hearts',
    xp: 'XP',
    questionsLabel: 'questions',
    lessonLabel: 'Lesson',
    lessonLockedSuffix: ' (locked)',
    lessonExit: 'Exit lesson',
    problemLabel: 'Question',
    correctMessage: 'Correct!',
    wrongMessage: 'Oops',
    checkButton: 'Check',
    continueButton: 'Continue',
    lessonComplete: 'Lesson complete!',
    heartsUsedUp: 'All hearts are gone',
    keepGoing: 'Nice work! Keep going.',
    failedMessage: 'Nice try! You can try again.',
    successMessage: 'Great job! Keep the momentum going.',
    returnPath: 'Return to path',
    earnedXp: 'Earned XP',
    accuracy: 'Accuracy',
    totalScore: 'Correct answers',
    placedAllBlocks: 'All blocks placed',
    placeBlocks: 'Tap blocks below to place them in order',
    codeInputLabel: 'Code input',
    moreModules: '// More modules are coming soon',
    startLabel: 'START',
    endLabel: 'END',
    doneLabel: 'DONE',
    languageLabel: 'Language',
  },
  es: {
    title: 'EveryCoding',
    description: 'Aprende a programar con lecciones divertidas e interactivas',
    streak: 'Racha',
    hearts: 'Corazones',
    xp: 'XP',
    questionsLabel: 'preguntas',
    lessonLabel: 'Lección',
    lessonLockedSuffix: ' (bloqueado)',
    lessonExit: 'Salir de la lección',
    problemLabel: 'Pregunta',
    correctMessage: '¡Correcto!',
    wrongMessage: '¡Casi!',
    checkButton: 'Verificar',
    continueButton: 'Continuar',
    lessonComplete: '¡Lección completada!',
    heartsUsedUp: 'Se acabaron los corazones',
    keepGoing: '¡Buen trabajo! Sigue así.',
    failedMessage: '¡Buen intento! Puedes intentarlo de nuevo.',
    successMessage: '¡Genial! Sigamos con este ritmo.',
    returnPath: 'Volver al camino',
    earnedXp: 'XP ganada',
    accuracy: 'Precisión',
    totalScore: 'Respuestas correctas',
    placedAllBlocks: 'Todos los bloques han sido colocados',
    placeBlocks: 'Toca los bloques abajo para colocarlos en orden',
    codeInputLabel: 'Entrada de código',
    moreModules: '// Pronto llegarán más módulos',
    startLabel: 'START',
    endLabel: 'END',
    doneLabel: 'DONE',
    languageLabel: 'Idioma',
  },
  zh: {
    title: 'EveryCoding',
    description: '通过有趣的互动课程学习编程',
    streak: '连胜',
    hearts: '心',
    xp: 'XP',
    questionsLabel: '题目',
    lessonLabel: '课程',
    lessonLockedSuffix: '（锁定）',
    lessonExit: '退出课程',
    problemLabel: '题目',
    correctMessage: '答对了！',
    wrongMessage: '再努力一下',
    checkButton: '检查',
    continueButton: '继续',
    lessonComplete: '课程完成！',
    heartsUsedUp: '所有心已用完',
    keepGoing: '做得好！继续保持。',
    failedMessage: '不错的尝试！你可以再试一次。',
    successMessage: '太棒了！继续保持这种节奏。',
    returnPath: '返回学习路径',
    earnedXp: '获得 XP',
    accuracy: '准确率',
    totalScore: '正确答案',
    placedAllBlocks: '已放置所有块',
    placeBlocks: '点击下面的块按顺序排列',
    codeInputLabel: '代码输入',
    moreModules: '// 更多模块即将上线',
    startLabel: 'START',
    endLabel: 'END',
    doneLabel: 'DONE',
    languageLabel: '语言',
  },
  pt: {
    title: 'EveryCoding',
    description: 'Aprenda programação com lições divertidas e interativas',
    streak: 'Sequência',
    hearts: 'Corações',
    xp: 'XP',
    questionsLabel: 'perguntas',
    lessonLabel: 'Lição',
    lessonLockedSuffix: ' (bloqueado)',
    lessonExit: 'Sair da lição',
    problemLabel: 'Pergunta',
    correctMessage: 'Correto!',
    wrongMessage: 'Quase lá',
    checkButton: 'Verificar',
    continueButton: 'Continuar',
    lessonComplete: 'Lição concluída!',
    heartsUsedUp: 'Todos os corações acabaram',
    keepGoing: 'Bom trabalho! Continue assim.',
    failedMessage: 'Boa tentativa! Você pode tentar novamente.',
    successMessage: 'Muito bem! Continue nesse ritmo.',
    returnPath: 'Voltar ao caminho',
    earnedXp: 'XP conquistada',
    accuracy: 'Precisão',
    totalScore: 'Respostas corretas',
    placedAllBlocks: 'Todos os blocos foram posicionados',
    placeBlocks: 'Toque nos blocos abaixo para colocá-los em ordem',
    codeInputLabel: 'Entrada de código',
    moreModules: '// Mais módulos em breve',
    startLabel: 'START',
    endLabel: 'END',
    doneLabel: 'DONE',
    languageLabel: 'Idioma',
  },
  nl: {
    title: 'EveryCoding',
    description: 'Leer programmeren met leuke interactieve lessen',
    streak: 'Reeks',
    hearts: 'Harten',
    xp: 'XP',
    questionsLabel: 'vragen',
    lessonLabel: 'Les',
    lessonLockedSuffix: ' (vergrendeld)',
    lessonExit: 'Les verlaten',
    problemLabel: 'Vraag',
    correctMessage: 'Goed zo!',
    wrongMessage: 'Helaas',
    checkButton: 'Controleren',
    continueButton: 'Doorgaan',
    lessonComplete: 'Les voltooid!',
    heartsUsedUp: 'Alle harten zijn op',
    keepGoing: 'Goed gedaan! Ga zo door.',
    failedMessage: 'Goed geprobeerd! Je kunt het nog een keer proberen.',
    successMessage: 'Top! Ga zo door.',
    returnPath: 'Terug naar pad',
    earnedXp: 'Verdiende XP',
    accuracy: 'Nauwkeurigheid',
    totalScore: 'Correcte antwoorden',
    placedAllBlocks: 'Alle blokken geplaatst',
    placeBlocks: 'Tik de blokken hieronder om ze in volgorde te plaatsen',
    codeInputLabel: 'Code-invoer',
    moreModules: '// Meer modules komen binnenkort',
    startLabel: 'START',
    endLabel: 'END',
    doneLabel: 'DONE',
    languageLabel: 'Taal',
  },
}
