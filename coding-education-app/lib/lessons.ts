import type { Locale } from './locale'

export type LocalizedString = Record<Locale, string>

export type ExerciseBaseDefinition = {
  id: string
  prompt: LocalizedString
}

export type MultipleChoiceExerciseDefinition = ExerciseBaseDefinition & {
  type: 'multiple-choice'
  code?: string
  options: LocalizedString[]
  answer: number
  explanation?: LocalizedString
}

export type FillBlankExerciseDefinition = ExerciseBaseDefinition & {
  type: 'fill-blank'
  code: LocalizedString | string
  options: LocalizedString[]
  answer: string
  explanation?: LocalizedString
}

export type OrderBlocksExerciseDefinition = ExerciseBaseDefinition & {
  type: 'order-blocks'
  blocks: Array<LocalizedString | string>
  explanation?: LocalizedString
}

export type CodeInputExerciseDefinition = ExerciseBaseDefinition & {
  type: 'code-input'
  code?: string
  accepted: string[]
  placeholder?: string
  explanation?: LocalizedString
}

export type ExerciseDefinition =
  | MultipleChoiceExerciseDefinition
  | FillBlankExerciseDefinition
  | OrderBlocksExerciseDefinition
  | CodeInputExerciseDefinition

export type LessonDefinition = {
  id: string
  unitId: string
  title: LocalizedString
  subtitle: LocalizedString
  exercises: ExerciseDefinition[]
}

export type UnitDefinition = {
  id: string
  title: LocalizedString
  description: LocalizedString
}

export type ExerciseBase = {
  id: string
  prompt: string
}

export type MultipleChoiceExercise = ExerciseBase & {
  type: 'multiple-choice'
  code?: string
  options: string[]
  answer: number
  explanation?: string
}

export type FillBlankExercise = ExerciseBase & {
  type: 'fill-blank'
  code: string
  options: string[]
  answer: string
  explanation?: string
}

export type OrderBlocksExercise = ExerciseBase & {
  type: 'order-blocks'
  blocks: string[]
  explanation?: string
}

export type CodeInputExercise = ExerciseBase & {
  type: 'code-input'
  code?: string
  accepted: string[]
  placeholder?: string
  explanation?: string
}

export type Exercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | OrderBlocksExercise
  | CodeInputExercise

export type Lesson = {
  id: string
  unitId: string
  title: string
  subtitle: string
  exercises: Exercise[]
}

export type Unit = {
  id: string
  title: string
  description: string
}

const units: UnitDefinition[] = [
  {
    id: 'u1',
    title: {
      ko: '파이썬 첫걸음',
      en: 'Python Basics',
      es: 'Fundamentos de Python',
      zh: 'Python 基础',
      pt: 'Fundamentos de Python',
      nl: 'Python basis',
    },
    description: {
      ko: 'print, 변수, 자료형',
      en: 'print, variables, data types',
      es: 'print, variables, tipos de datos',
      zh: 'print、变量、数据类型',
      pt: 'print, variáveis, tipos de dados',
      nl: 'print, variabelen, datatypes',
    },
  },
  {
    id: 'u2',
    title: {
      ko: '조건과 반복',
      en: 'Conditions and loops',
      es: 'Condicionales y bucles',
      zh: '条件与循环',
      pt: 'Condições e loops',
      nl: 'Voorwaarden en lussen',
    },
    description: {
      ko: 'if, for, while',
      en: 'if, for, while',
      es: 'if, for, while',
      zh: 'if, for, while',
      pt: 'if, for, while',
      nl: 'if, for, while',
    },
  },
  {
    id: 'u3',
    title: {
      ko: '함수와 리스트',
      en: 'Functions and lists',
      es: 'Funciones y listas',
      zh: '函数与列表',
      pt: 'Funções e listas',
      nl: 'Functies en lijsten',
    },
    description: {
      ko: '함수, 리스트, 논리',
      en: 'functions, lists, logic',
      es: 'funciones, listas, lógica',
      zh: '函数、列表、逻辑',
      pt: 'funções, listas, lógica',
      nl: 'functies, lijsten, logica',
    },
  },
]

const lessons: LessonDefinition[] = [
  {
    id: 'l1',
    unitId: 'u1',
    title: {
      ko: '화면에 출력하기',
      en: 'Printing to the screen',
      es: 'Imprimir en pantalla',
      zh: '输出到屏幕',
      pt: 'Imprimir na tela',
      nl: 'Afdrukken naar scherm',
    },
    subtitle: {
      ko: 'print 함수',
      en: 'The print function',
      es: 'La función print',
      zh: 'print 函数',
      pt: 'A função print',
      nl: 'De print-functie',
    },
    exercises: [
      {
        id: 'l1e1',
        type: 'multiple-choice',
        prompt: {
          ko: '화면에 글자를 출력하는 함수는 무엇일까요?',
          en: 'Which function prints text to the screen?',
          es: '¿Qué función imprime texto en la pantalla?',
          zh: '哪个函数将文本打印到屏幕？',
          pt: 'Qual função imprime texto na tela?',
          nl: 'Welke functie drukt tekst op het scherm af?',
        },
        options: [
          { ko: 'print()', en: 'print()', es: 'print()', zh: 'print()', pt: 'print()', nl: 'print()' },
          { ko: 'echo()', en: 'echo()', es: 'echo()', zh: 'echo()', pt: 'echo()', nl: 'echo()' },
          { ko: 'console.log()', en: 'console.log()', es: 'console.log()', zh: 'console.log()', pt: 'console.log()', nl: 'console.log()' },
          { ko: 'say()', en: 'say()', es: 'say()', zh: 'say()', pt: 'say()', nl: 'say()' },
        ],
        answer: 0,
        explanation: {
          ko: '파이썬에서는 print() 함수로 값을 화면에 출력합니다.',
          en: 'In Python, print() displays values on the screen.',
          es: 'En Python, print() muestra valores en la pantalla.',
          zh: '在 Python 中，print() 将值显示在屏幕上。',
          pt: 'Em Python, print() exibe valores na tela.',
          nl: 'In Python toont print() waarden op het scherm.',
        },
      },
      {
        id: 'l1e2',
        type: 'fill-blank',
        prompt: {
          ko: '빈칸을 채워 "안녕"을 출력해 보세요.',
          en: 'Fill in the blank to print "Hello".',
          es: 'Completa el espacio para imprimir "Hola".',
          zh: '填空以打印 "你好"。',
          pt: 'Complete o espaço para imprimir "Olá".',
          nl: 'Vul de lege plek in om "Hallo" af te drukken.',
        },
        code: {
          ko: '___("안녕")',
          en: '___("Hello")',
          es: '___("Hola")',
          zh: '___("你好")',
          pt: '___("Olá")',
          nl: '___("Hallo")',
        },
        options: [
          { ko: 'print', en: 'print', es: 'print', zh: 'print', pt: 'print', nl: 'print' },
          { ko: 'output', en: 'output', es: 'output', zh: 'output', pt: 'output', nl: 'output' },
          { ko: 'write', en: 'write', es: 'write', zh: 'write', pt: 'write', nl: 'write' },
          { ko: 'show', en: 'show', es: 'show', zh: 'show', pt: 'show', nl: 'show' },
        ],
        answer: 'print',
        explanation: {
          ko: 'print("안녕") 은 화면에 안녕을 출력합니다.',
          en: 'print("Hello") prints Hello on the screen.',
          es: 'print("Hola") imprime Hola en la pantalla.',
          zh: 'print("你好") 会在屏幕上打印 你好。',
          pt: 'print("Olá") imprime Olá na tela.',
          nl: 'print("Hallo") drukt Hallo op het scherm af.',
        },
      },
      {
        id: 'l1e3',
        type: 'code-input',
        prompt: {
          ko: 'Hello 를 출력하는 코드를 직접 작성해 보세요.',
          en: 'Write code to print Hello.',
          es: 'Escribe código para imprimir Hola.',
          zh: '编写代码打印 Hello。',
          pt: 'Escreva o código para imprimir Olá.',
          nl: 'Schrijf code om Hallo af te drukken.',
        },
        accepted: ['print("Hello")', "print('Hello')"],
        placeholder: 'print("...")',
        explanation: {
          ko: '문자열은 따옴표로 감싸고 print()로 출력합니다.',
          en: 'Strings are wrapped in quotes and printed with print().',
          es: 'Las cadenas se envuelven en comillas y se imprimen con print().',
          zh: '字符串用引号包裹，并使用 print() 打印。',
          pt: 'Strings são colocadas entre aspas e impressas com print().',
          nl: 'Strings worden tussen aanhalingstekens gezet en met print() weergegeven.',
        },
      },
      {
        id: 'l1e4',
        type: 'multiple-choice',
        prompt: {
          ko: '다음 코드의 출력 결과는 무엇일까요?',
          en: 'What does this code print?',
          es: '¿Qué imprime este código?',
          zh: '这段代码打印什么？',
          pt: 'O que este código imprime?',
          nl: 'Wat drukt deze code af?',
        },
        code: 'print(3 + 4)',
        options: [
          { ko: '7', en: '7', es: '7', zh: '7', pt: '7', nl: '7' },
          { ko: '3 + 4', en: '3 + 4', es: '3 + 4', zh: '3 + 4', pt: '3 + 4', nl: '3 + 4' },
          { ko: '"7"', en: '"7"', es: '"7"', zh: '"7"', pt: '"7"', nl: '"7"' },
          { ko: '34', en: '34', es: '34', zh: '34', pt: '34', nl: '34' },
        ],
        answer: 0,
        explanation: {
          ko: 'print 안의 수식이 먼저 계산되어 7이 출력됩니다.',
          en: 'The expression inside print is evaluated first, so it prints 7.',
          es: 'La expresión dentro de print se evalúa primero, por lo que imprime 7.',
          zh: 'print 内的表达式先计算，所以输出 7。',
          pt: 'A expressão dentro do print é avaliada primeiro, então imprime 7.',
          nl: 'De expressie in print wordt eerst geëvalueerd, dus het drukt 7 af.',
        },
      },
    ],
  },
  {
    id: 'l2',
    unitId: 'u1',
    title: {
      ko: '변수에 담기',
      en: 'Storing values in variables',
      es: 'Almacenando valores en variables',
      zh: '存储到变量',
      pt: 'Armazenando valores em variáveis',
      nl: 'Waarden toewijzen aan variabelen',
    },
    subtitle: {
      ko: '변수와 대입',
      en: 'Variables and assignment',
      es: 'Variables y asignación',
      zh: '变量与赋值',
      pt: 'Variáveis e atribuição',
      nl: 'Variabelen en toewijzing',
    },
    exercises: [
      {
        id: 'l2e1',
        type: 'multiple-choice',
        prompt: {
          ko: '변수 name 에 "코딩" 을 저장하는 올바른 코드는?',
          en: 'Which code stores "Coding" in variable name?',
          es: '¿Qué código guarda "Codificación" en la variable name?',
          zh: '哪个代码将 "Coding" 存储到变量 name？',
          pt: 'Qual código armazena "Coding" na variável name?',
          nl: 'Welke code slaat "Coding" op in variabele name?',
        },
        options: [
          { ko: 'name = "코딩"', en: 'name = "Coding"', es: 'name = "Codificación"', zh: 'name = "Coding"', pt: 'name = "Coding"', nl: 'name = "Coding"' },
          { ko: 'name == "코딩"', en: 'name == "Coding"', es: 'name == "Codificación"', zh: 'name == "Coding"', pt: 'name == "Coding"', nl: 'name == "Coding"' },
          { ko: '"코딩" = name', en: '"Coding" = name', es: '"Codificación" = name', zh: '"Coding" = name', pt: '"Coding" = name', nl: '"Coding" = name' },
          { ko: 'name -> "코딩"', en: 'name -> "Coding"', es: 'name -> "Codificación"', zh: 'name -> "Coding"', pt: 'name -> "Coding"', nl: 'name -> "Coding"' },
        ],
        answer: 0,
        explanation: {
          ko: '= 는 오른쪽 값을 왼쪽 변수에 저장하는 대입 연산자입니다.',
          en: '= stores the right-hand value in the left-hand variable.',
          es: '= almacena el valor de la derecha en la variable de la izquierda.',
          zh: '= 将右侧的值存储到左侧变量中。',
          pt: '= armazena o valor da direita na variável da esquerda.',
          nl: '= slaat de rechterwaarde op in de linker variabele.',
        },
      },
      {
        id: 'l2e2',
        type: 'fill-blank',
        prompt: {
          ko: '변수 age 에 숫자 20 을 저장하는 코드를 완성하세요.',
          en: 'Complete the code to store the number 20 in variable age.',
          es: 'Completa el código para almacenar el número 20 en la variable age.',
          zh: '完成代码，将数字 20 存储到变量 age 中。',
          pt: 'Complete o código para armazenar o número 20 na variável age.',
          nl: 'Vul de code in om het getal 20 op te slaan in variabele age.',
        },
        code: 'age ___ 20',
        options: [
          { ko: '=', en: '=', es: '=', zh: '=', pt: '=', nl: '=' },
          { ko: '==', en: '==', es: '==', zh: '==', pt: '==', nl: '==' },
          { ko: ':', en: ':', es: ':', zh: ':', pt: ':', nl: ':' },
          { ko: '=>', en: '=>', es: '=>', zh: '=>', pt: '=>', nl: '=>' },
        ],
        answer: '=',
        explanation: {
          ko: '변수에 값을 저장할 때는 = 를 사용합니다.',
          en: 'Use = to store a value in a variable.',
          es: 'Usa = para almacenar un valor en una variable.',
          zh: '使用 = 将值存储到变量中。',
          pt: 'Use = para armazenar um valor em uma variável.',
          nl: 'Gebruik = om een waarde op te slaan in een variabele.',
        },
      },
      {
        id: 'l2e3',
        type: 'code-input',
        prompt: {
          ko: '변수 x 에 숫자 10 을 저장하는 코드를 작성하세요.',
          en: 'Write code that stores the number 10 in variable x.',
          es: 'Escribe código que guarde el número 10 en la variable x.',
          zh: '编写代码，将数字 10 存储到变量 x。',
          pt: 'Escreva código que armazena o número 10 em x.',
          nl: 'Schrijf code die het getal 10 opslaat in variabele x.',
        },
        accepted: ['x = 10', 'x=10'],
        placeholder: 'x = ...',
        explanation: {
          ko: 'x = 10 은 x 라는 이름의 상자에 10을 담습니다.',
          en: 'x = 10 stores 10 in the variable named x.',
          es: 'x = 10 guarda 10 en la variable llamada x.',
          zh: 'x = 10 将 10 存储在名为 x 的变量中。',
          pt: 'x = 10 armazena 10 na variável chamada x.',
          nl: 'x = 10 slaat 10 op in de variabele genaamd x.',
        },
      },
      {
        id: 'l2e4',
        type: 'order-blocks',
        prompt: {
          ko: '순서대로 배열해 name 을 저장하고 출력하세요.',
          en: 'Arrange the code to save name and print it.',
          es: 'Ordena el código para guardar name e imprimirlo.',
          zh: '排列代码以保存 name 并打印它。',
          pt: 'Organize o código para armazenar name e imprimi-lo.',
          nl: 'Sorteer de code om name op te slaan en af te drukken.',
        },
        blocks: [
          {
            ko: 'name = "홍길동"',
            en: 'name = "John Doe"',
            es: 'name = "Juan Pérez"',
            zh: 'name = "张三"',
            pt: 'name = "João Silva"',
            nl: 'name = "Jan Jansen"',
          },
          'print(name)',
        ],
        explanation: {
          ko: '먼저 변수에 값을 저장한 뒤, 그 변수를 출력합니다.',
          en: 'First save the value in the variable, then print it.',
          es: 'Primero guarda el valor en la variable, luego imprímelo.',
          zh: '先将值保存到变量，然后打印它。',
          pt: 'Primeiro armazene o valor na variável, depois imprima-o.',
          nl: 'Sla eerst de waarde op in de variabele, druk het dan af.',
        },
      },
    ],
  },
  {
    id: 'l3',
    unitId: 'u1',
    title: {
      ko: '자료형 이해하기',
      en: 'Understanding data types',
      es: 'Entendiendo los tipos de datos',
      zh: '理解数据类型',
      pt: 'Entendendo tipos de dados',
      nl: 'Datatypes begrijpen',
    },
    subtitle: {
      ko: '문자열과 숫자',
      en: 'Strings and numbers',
      es: 'Cadenas y números',
      zh: '字符串与数字',
      pt: 'Strings e números',
      nl: 'Strings en getallen',
    },
    exercises: [
      {
        id: 'l3e1',
        type: 'multiple-choice',
        prompt: {
          ko: '다음 중 "문자열(str)" 은 무엇일까요?',
          en: 'Which of the following is a string (str)?',
          es: '¿Cuál de los siguientes es una cadena (str)?',
          zh: '以下哪个是字符串 (str)？',
          pt: 'Qual dos seguintes é uma string (str)?',
          nl: 'Welke van de volgende is een string (str)?',
        },
        options: [
          { ko: '"123"', en: '"123"', es: '"123"', zh: '"123"', pt: '"123"', nl: '"123"' },
          { ko: '123', en: '123', es: '123', zh: '123', pt: '123', nl: '123' },
          { ko: '3.14', en: '3.14', es: '3.14', zh: '3.14', pt: '3.14', nl: '3.14' },
          { ko: 'True', en: 'True', es: 'True', zh: 'True', pt: 'True', nl: 'True' },
        ],
        answer: 0,
        explanation: {
          ko: '따옴표로 감싸면 숫자처럼 보여도 문자열입니다.',
          en: 'If it is wrapped in quotes, it is a string even if it looks like a number.',
          es: 'Si está entre comillas, es una cadena aunque parezca un número.',
          zh: '如果用引号包裹，即使看起来像数字也是字符串。',
          pt: 'Se estiver entre aspas, é uma string mesmo parecendo um número.',
          nl: 'Als het tussen aanhalingstekens staat, is het een string, zelfs als het op een nummer lijkt.',
        },
      },
      {
        id: 'l3e2',
        type: 'multiple-choice',
        prompt: {
          ko: 'type(3.14) 의 결과 자료형은?',
          en: 'What type does type(3.14) return?',
          es: '¿Qué tipo devuelve type(3.14)?',
          zh: 'type(3.14) 返回什么类型？',
          pt: 'Qual tipo retorna type(3.14)?',
          nl: 'Welk type geeft type(3.14) terug?',
        },
        code: 'print(type(3.14))',
        options: [
          { ko: 'float', en: 'float', es: 'float', zh: 'float', pt: 'float', nl: 'float' },
          { ko: 'int', en: 'int', es: 'int', zh: 'int', pt: 'int', nl: 'int' },
          { ko: 'str', en: 'str', es: 'str', zh: 'str', pt: 'str', nl: 'str' },
          { ko: 'bool', en: 'bool', es: 'bool', zh: 'bool', pt: 'bool', nl: 'bool' },
        ],
        answer: 0,
        explanation: {
          ko: '소수점이 있는 숫자는 float(실수) 형입니다.',
          en: 'Numbers with a decimal point are float values.',
          es: 'Los números con decimal son valores float.',
          zh: '带小数点的数字是 float 类型。',
          pt: 'Números com ponto decimal são float.',
          nl: 'Getallen met een decimaalpunt zijn float.',
        },
      },
      {
        id: 'l3e3',
        type: 'fill-blank',
        prompt: {
          ko: '숫자 5 를 문자열로 바꾸는 코드를 완성하세요.',
          en: 'Complete the code to convert the number 5 to a string.',
          es: 'Completa el código para convertir el número 5 a cadena.',
          zh: '完成代码，将数字 5 转换为字符串。',
          pt: 'Complete o código para converter o número 5 em string.',
          nl: 'Vul de code in om het getal 5 naar een string te converteren.',
        },
        code: '___(5)',
        options: [
          { ko: 'str', en: 'str', es: 'str', zh: 'str', pt: 'str', nl: 'str' },
          { ko: 'int', en: 'int', es: 'int', zh: 'int', pt: 'int', nl: 'int' },
          { ko: 'float', en: 'float', es: 'float', zh: 'float', pt: 'float', nl: 'float' },
          { ko: 'text', en: 'text', es: 'text', zh: 'text', pt: 'text', nl: 'text' },
        ],
        answer: 'str',
        explanation: {
          ko: 'str() 함수는 값을 문자열로 변환합니다.',
          en: 'The str() function converts values to strings.',
          es: 'La función str() convierte valores a cadenas.',
          zh: 'str() 函数将值转换为字符串。',
          pt: 'A função str() converte valores em strings.',
          nl: 'De str()-functie zet waarden om naar strings.',
        },
      },
      {
        id: 'l3e4',
        type: 'code-input',
        prompt: {
          ko: '문자열 "10" 을 정수로 바꾸는 코드를 작성하세요.',
          en: 'Write code to convert the string "10" to an integer.',
          es: 'Escribe código para convertir la cadena "10" a entero.',
          zh: '编写代码将字符串 "10" 转换为整数。',
          pt: 'Escreva código para converter a string "10" em inteiro.',
          nl: 'Schrijf code om de string "10" naar een geheel getal te converteren.',
        },
        accepted: ['int("10")', "int('10')"],
        placeholder: 'int("...")',
        explanation: {
          ko: 'int() 함수는 문자열이나 실수를 정수로 변환합니다.',
          en: 'The int() function converts strings or floats to integers.',
          es: 'La función int() convierte cadenas o floats en enteros.',
          zh: 'int() 函数将字符串或浮点数转换为整数。',
          pt: 'A função int() converte strings ou floats em inteiros.',
          nl: 'De int()-functie zet strings of floats om in gehele getallen.',
        },
      },
    ],
  },
  {
    id: 'l4',
    unitId: 'u2',
    title: {
      ko: '조건 분기',
      en: 'Conditional branching',
      es: 'Ramas condicionales',
      zh: '条件分支',
      pt: 'Ramificação condicional',
      nl: 'Voorwaardelijke vertakkingen',
    },
    subtitle: {
      ko: 'if 문',
      en: 'if statement',
      es: 'sentencia if',
      zh: 'if 语句',
      pt: 'instrução if',
      nl: 'if-verklaring',
    },
    exercises: [
      {
        id: 'l4e1',
        type: 'multiple-choice',
        prompt: {
          ko: '조건이 참일 때만 코드를 실행하는 키워드는?',
          en: 'Which keyword runs code only when a condition is true?',
          es: '¿Qué palabra clave ejecuta código solo cuando una condición es verdadera?',
          zh: '哪个关键字仅在条件为真时运行代码？',
          pt: 'Qual palavra-chave executa código apenas quando uma condição é verdadeira?',
          nl: 'Welke sleutelwoord voert code alleen uit als een voorwaarde waar is?',
        },
        options: [
          { ko: 'if', en: 'if', es: 'if', zh: 'if', pt: 'if', nl: 'if' },
          { ko: 'for', en: 'for', es: 'for', zh: 'for', pt: 'for', nl: 'for' },
          { ko: 'def', en: 'def', es: 'def', zh: 'def', pt: 'def', nl: 'def' },
          { ko: 'while', en: 'while', es: 'while', zh: 'while', pt: 'while', nl: 'while' },
        ],
        answer: 0,
        explanation: {
          ko: 'if 는 조건이 참(True)일 때 안쪽 코드를 실행합니다.',
          en: 'if executes the inner code only when the condition is True.',
          es: 'if ejecuta el código interno solo cuando la condición es verdadera.',
          zh: 'if 仅在条件为 True 时执行内部代码。',
          pt: 'if executa o código interno apenas quando a condição é verdadeira.',
          nl: 'if voert de binnenste code alleen uit als de voorwaarde waar is.',
        },
      },
      {
        id: 'l4e2',
        type: 'fill-blank',
        prompt: {
          ko: 'x 가 10 보다 큰지 검사하는 조건을 완성하세요.',
          en: 'Complete the condition to check if x is greater than 10.',
          es: 'Completa la condición para comprobar si x es mayor que 10.',
          zh: '完成条件以检查 x 是否大于 10。',
          pt: 'Complete a condição para verificar se x é maior que 10.',
          nl: 'Maak de voorwaarde af om te controleren of x groter is dan 10.',
        },
        code: 'if x ___ 10:',
        options: [
          { ko: '>', en: '>', es: '>', zh: '>', pt: '>', nl: '>' },
          { ko: '=<', en: '=<', es: '=<', zh: '=<', pt: '=<', nl: '=<'},
          { ko: '=>', en: '=>', es: '=>', zh: '=>', pt: '=>', nl: '=>'},
          { ko: '><', en: '><', es: '><', zh: '><', pt: '><', nl: '><' }
        ],
        answer: '>',
        explanation: {
          ko: '> 는 왼쪽이 오른쪽보다 큰지 비교합니다.',
          en: '> checks if the left side is greater than the right side.',
          es: '> comprueba si la izquierda es mayor que la derecha.',
          zh: '> 用于检查左边是否大于右边。',
          pt: '> verifica se o lado esquerdo é maior que o direito.',
          nl: '> controleert of de linkerkant groter is dan de rechterkant.',
        },
      },
      {
        id: 'l4e3',
        type: 'order-blocks',
        prompt: {
          ko: 'score 가 60 이상이면 "합격" 을 출력하는 코드를 배열하세요.',
          en: 'Arrange the code to print "Pass" when score is 60 or above.',
          es: 'Ordena el código para imprimir "Aprobado" cuando score sea 60 o más.',
          zh: '排列代码，当 score 大于等于 60 时打印 "合格"。',
          pt: 'Organize o código para imprimir "Aprovado" quando score for 60 ou mais.',
          nl: 'Rangschik de code om "Geslaagd" af te drukken wanneer score 60 of meer is.',
        },
        blocks: ['score = 80', 'if score >= 60:', '    print("Pass")'],
        explanation: {
          ko: '변수 설정 → 조건 검사 → 들여쓰기된 실행 코드 순서입니다.',
          en: 'Set the variable, check the condition, then run the indented code.',
          es: 'Establece la variable, comprueba la condición y ejecuta el código indentado.',
          zh: '设置变量、检查条件，然后运行缩进代码。',
          pt: 'Defina a variável, verifique a condição e execute o código indentado.',
          nl: 'Stel de variabele in, controleer de voorwaarde en voer de ingesprongen code uit.',
        },
      },
      {
        id: 'l4e4',
        type: 'multiple-choice',
        prompt: {
          ko: '조건이 거짓일 때 실행되는 블록의 키워드는?',
          en: 'Which keyword runs when the condition is false?',
          es: '¿Qué palabra clave se ejecuta cuando la condición es falsa?',
          zh: '条件为假时执行的关键字是什么？',
          pt: 'Qual palavra-chave é executada quando a condição é falsa?',
          nl: 'Welk sleutelwoord wordt uitgevoerd wanneer de voorwaarde onwaar is?',
        },
        code: 'if x > 0:\n    print("Positive")\n____:\n    print("Negative")',
        options: [
          { ko: 'else', en: 'else', es: 'else', zh: 'else', pt: 'else', nl: 'else' },
          { ko: 'elseif', en: 'elseif', es: 'elseif', zh: 'elseif', pt: 'elseif', nl: 'elseif' },
          { ko: 'otherwise', en: 'otherwise', es: 'otherwise', zh: 'otherwise', pt: 'otherwise', nl: 'otherwise' },
          { ko: 'end', en: 'end', es: 'end', zh: 'end', pt: 'end', nl: 'end' },
        ],
        answer: 0,
        explanation: {
          ko: 'else 는 if 조건이 거짓일 때 실행됩니다.',
          en: 'else is executed when the if condition is false.',
          es: 'else se ejecuta cuando la condición if es falsa.',
          zh: '当 if 条件为假时，else 会执行。',
          pt: 'else é executado quando a condição if é falsa.',
          nl: 'else wordt uitgevoerd wanneer de if-voorwaarde onwaar is.',
        },
      },
    ],
  },
  {
    id: 'l5',
    unitId: 'u2',
    title: {
      ko: '반복하기',
      en: 'Repeating with for',
      es: 'Repetición con for',
      zh: '使用 for 重复',
      pt: 'Repetindo com for',
      nl: 'Herhalen met for',
    },
    subtitle: {
      ko: 'for 문',
      en: 'for loop',
      es: 'bucle for',
      zh: 'for 循环',
      pt: 'laço for',
      nl: 'for-lus',
    },
    exercises: [
      {
        id: 'l5e1',
        type: 'multiple-choice',
        prompt: {
          ko: '0, 1, 2 를 차례로 만들어내는 코드는?',
          en: 'Which code generates 0, 1, 2 in order?',
          es: '¿Qué código genera 0, 1, 2 en orden?',
          zh: '哪个代码按顺序生成 0、1、2？',
          pt: 'Qual código gera 0, 1, 2 em ordem?',
          nl: 'Welke code genereert 0, 1, 2 op volgorde?',
        },
        options: [
          { ko: 'range(3)', en: 'range(3)', es: 'range(3)', zh: 'range(3)', pt: 'range(3)', nl: 'range(3)' },
          { ko: 'range(1,3)', en: 'range(1,3)', es: 'range(1,3)', zh: 'range(1,3)', pt: 'range(1,3)', nl: 'range(1,3)' },
          { ko: 'loop(3)', en: 'loop(3)', es: 'loop(3)', zh: 'loop(3)', pt: 'loop(3)', nl: 'loop(3)' },
          { ko: 'count(3)', en: 'count(3)', es: 'count(3)', zh: 'count(3)', pt: 'count(3)', nl: 'count(3)' },
        ],
        answer: 0,
        explanation: {
          ko: 'range(3) 은 0, 1, 2 를 만듭니다.',
          en: 'range(3) produces 0, 1, 2.',
          es: 'range(3) produce 0, 1, 2.',
          zh: 'range(3) 生成 0、1、2。',
          pt: 'range(3) gera 0, 1, 2.',
          nl: 'range(3) genereert 0, 1, 2.',
        },
      },
      {
        id: 'l5e2',
        type: 'fill-blank',
        prompt: {
          ko: 'i 를 사용해 3번 반복하는 코드를 완성하세요.',
          en: 'Complete the code to loop 3 times with i.',
          es: 'Completa el código para repetir 3 veces con i.',
          zh: '完成代码，使 i 重复 3 次。',
          pt: 'Complete o código para repetir 3 vezes com i.',
          nl: 'Vul de code in om 3 keer met i te herhalen.',
        },
        code: 'for i ___ range(3):',
        options: [
          { ko: 'in', en: 'in', es: 'in', zh: 'in', pt: 'in', nl: 'in' },
          { ko: 'of', en: 'of', es: 'of', zh: 'of', pt: 'of', nl: 'of' },
          { ko: 'to', en: 'to', es: 'to', zh: 'to', pt: 'to', nl: 'to' },
          { ko: 'from', en: 'from', es: 'from', zh: 'from', pt: 'from', nl: 'from' },
        ],
        answer: 'in',
        explanation: {
          ko: 'for 변수 in 반복대상: 형태로 작성합니다.',
          en: 'Use for variable in iterable: syntax.',
          es: 'Usa la sintaxis for variable in iterable:.',
          zh: '使用 for 变量 in 可迭代对象: 形式。',
          pt: 'Use a sintaxe for variável in iterável:.',
          nl: 'Gebruik de syntaxis for variabele in iterable:.',
        },
      },
      {
        id: 'l5e3',
        type: 'order-blocks',
        prompt: {
          ko: '0부터 2까지 숫자를 출력하는 코드를 배열하세요.',
          en: 'Arrange the code to print numbers from 0 to 2.',
          es: 'Ordena el código para imprimir números del 0 al 2.',
          zh: '排列代码以打印 0 到 2 的数字。',
          pt: 'Organize o código para imprimir números de 0 a 2.',
          nl: 'Rangschik de code om nummers van 0 tot 2 af te drukken.',
        },
        blocks: ['for i in range(3):', '    print(i)'],
        explanation: {
          ko: 'for 줄 다음에 들여쓰기로 반복 실행할 코드를 씁니다.',
          en: 'Place the repeated code indented under the for line.',
          es: 'Coloca el código repetido con sangría debajo de la línea for.',
          zh: '将重复执行的代码缩进写在 for 行下面。',
          pt: 'Coloque o código repetido indentado abaixo da linha for.',
          nl: 'Plaats de herhaalde code ingesprongen onder de for-regel.',
        },
      },
      {
        id: 'l5e4',
        type: 'code-input',
        prompt: {
          ko: '0부터 4까지 5개의 숫자를 만드는 range 코드를 작성하세요.',
          en: 'Write range code that makes 5 numbers from 0 to 4.',
          es: 'Escribe el código range que genera 5 números del 0 al 4.',
          zh: '编写 range 代码生成从 0 到 4 的 5 个数字。',
          pt: 'Escreva o código range que cria 5 números de 0 a 4.',
          nl: 'Schrijf range-code die 5 nummers van 0 tot 4 maakt.',
        },
        accepted: ['range(5)'],
        placeholder: 'range(...)',
        explanation: {
          ko: 'range(5) 는 0,1,2,3,4 를 만듭니다.',
          en: 'range(5) creates 0,1,2,3,4.',
          es: 'range(5) crea 0,1,2,3,4.',
          zh: 'range(5) 生成 0,1,2,3,4。',
          pt: 'range(5) cria 0,1,2,3,4.',
          nl: 'range(5) maakt 0,1,2,3,4.',
        },
      },
    ],
  },
  {
    id: 'l6',
    unitId: 'u2',
    title: {
      ko: '조건 반복',
      en: 'Conditional repetition',
      es: 'Repetición condicional',
      zh: '条件重复',
      pt: 'Repetição condicional',
      nl: 'Voorwaardelijke herhaling',
    },
    subtitle: {
      ko: 'while 문',
      en: 'while loop',
      es: 'bucle while',
      zh: 'while 循环',
      pt: 'loop while',
      nl: 'while-lus',
    },
    exercises: [
      {
        id: 'l6e1',
        type: 'multiple-choice',
        prompt: {
          ko: '조건이 참인 동안 계속 반복하는 키워드는?',
          en: 'Which keyword repeats while a condition is true?',
          es: '¿Qué palabra clave repite mientras una condición es verdadera?',
          zh: '哪个关键字在条件为真时重复执行？',
          pt: 'Qual palavra-chave repete enquanto uma condição é verdadeira?',
          nl: 'Welk sleutelwoord herhaalt terwijl een voorwaarde waar is?',
        },
        options: [
          { ko: 'while', en: 'while', es: 'while', zh: 'while', pt: 'while', nl: 'while' },
          { ko: 'if', en: 'if', es: 'if', zh: 'if', pt: 'if', nl: 'if' },
          { ko: 'for', en: 'for', es: 'for', zh: 'for', pt: 'for', nl: 'for' },
          { ko: 'repeat', en: 'repeat', es: 'repeat', zh: 'repeat', pt: 'repeat', nl: 'repeat' },
        ],
        answer: 0,
        explanation: {
          ko: 'while 은 조건이 참인 동안 반복합니다.',
          en: 'while repeats as long as the condition is true.',
          es: 'while repite mientras la condición sea verdadera.',
          zh: 'while 在条件为真时重复执行。',
          pt: 'while repete enquanto a condição for verdadeira.',
          nl: 'while herhaalt zolang de voorwaarde waar is.',
        },
      },
      {
        id: 'l6e2',
        type: 'order-blocks',
        prompt: {
          ko: 'n 이 0이 될 때까지 1씩 줄이며 반복하는 코드를 배열하세요.',
          en: 'Arrange the code that decreases n by 1 until it reaches 0.',
          es: 'Ordena el código que disminuye n en 1 hasta que llegue a 0.',
          zh: '排列代码，使 n 每次减少 1 直到变为 0。',
          pt: 'Organize o código que diminui n em 1 até chegar a 0.',
          nl: 'Rangschik de code die n met 1 vermindert totdat het 0 wordt.',
        },
        blocks: ['n = 3', 'while n > 0:', '    print(n)', '    n = n - 1'],
        explanation: {
          ko: '초기값 → 조건 → 출력 → 값 감소 순서로 무한루프를 방지합니다.',
          en: 'Use initial value, condition, print, then decrease to avoid infinite loops.',
          es: 'Usa valor inicial, condición, imprimir y luego disminuir para evitar bucles infinitos.',
          zh: '按 初始值 → 条件 → 打印 → 减少 值 的顺序，防止无限循环。',
          pt: 'Use valor inicial, condição, imprimir, depois diminuir para evitar loops infinitos.',
          nl: 'Gebruik beginwaarde, voorwaarde, print en daarna verlagen om oneindige lussen te vermijden.',
        },
      },
      {
        id: 'l6e3',
        type: 'multiple-choice',
        prompt: {
          ko: '반복을 즉시 멈추는 키워드는?',
          en: 'Which keyword stops a loop immediately?',
          es: '¿Qué palabra clave detiene un bucle inmediatamente?',
          zh: '哪个关键字立即停止循环？',
          pt: 'Qual palavra-chave para um loop imediatamente?',
          nl: 'Welk sleutelwoord stopt een lus onmiddellijk?',
        },
        options: [
          { ko: 'break', en: 'break', es: 'break', zh: 'break', pt: 'break', nl: 'break' },
          { ko: 'stop', en: 'stop', es: 'stop', zh: 'stop', pt: 'stop', nl: 'stop' },
          { ko: 'exit', en: 'exit', es: 'exit', zh: 'exit', pt: 'exit', nl: 'exit' },
          { ko: 'pass', en: 'pass', es: 'pass', zh: 'pass', pt: 'pass', nl: 'pass' },
        ],
        answer: 0,
        explanation: {
          ko: 'break 는 반복문을 즉시 빠져나옵니다.',
          en: 'break exits the loop immediately.',
          es: 'break sale del bucle inmediatamente.',
          zh: 'break 立即退出循环。',
          pt: 'break sai do loop imediatamente.',
          nl: 'break verlaat de lus onmiddellijk.',
        },
      },
      {
        id: 'l6e4',
        type: 'fill-blank',
        prompt: {
          ko: 'count 를 1 증가시키는 코드를 완성하세요.',
          en: 'Complete the code to increase count by 1.',
          es: 'Completa el código para aumentar count en 1.',
          zh: '完成代码，使 count 增加 1。',
          pt: 'Complete o código para aumentar count em 1.',
          nl: 'Maak de code af om count met 1 te verhogen.',
        },
        code: 'count = count ___ 1',
        options: [
          { ko: '+', en: '+', es: '+', zh: '+', pt: '+', nl: '+' },
          { ko: '++', en: '++', es: '++', zh: '++', pt: '++', nl: '++' },
          { ko: '=+', en: '=+', es: '=+', zh: '=+', pt: '=+', nl: '=+' },
          { ko: 'add', en: 'add', es: 'add', zh: 'add', pt: 'add', nl: 'add' },
        ],
        answer: '+',
        explanation: {
          ko: 'count = count + 1 은 값을 1 늘립니다.',
          en: 'count = count + 1 increases the value by 1.',
          es: 'count = count + 1 aumenta el valor en 1.',
          zh: 'count = count + 1 会将值增加 1。',
          pt: 'count = count + 1 aumenta o valor em 1.',
          nl: 'count = count + 1 verhoogt de waarde met 1.',
        },
      },
    ],
  },
  {
    id: 'l7',
    unitId: 'u3',
    title: {
      ko: '나만의 함수',
      en: 'My own function',
      es: 'Mi propia función',
      zh: '自定义函数',
      pt: 'Minha própria função',
      nl: 'Mijn eigen functie',
    },
    subtitle: {
      ko: 'def, return',
      en: 'def, return',
      es: 'def, return',
      zh: 'def, return',
      pt: 'def, return',
      nl: 'def, return',
    },
    exercises: [
      {
        id: 'l7e1',
        type: 'multiple-choice',
        prompt: {
          ko: '함수를 정의할 때 사용하는 키워드는?',
          en: 'Which keyword defines a function?',
          es: '¿Qué palabra clave define una función?',
          zh: '哪个关键字定义函数？',
          pt: 'Qual palavra-chave define uma função?',
          nl: 'Welk sleutelwoord definieert een functie?',
        },
        options: [
          { ko: 'def', en: 'def', es: 'def', zh: 'def', pt: 'def', nl: 'def' },
          { ko: 'func', en: 'func', es: 'func', zh: 'func', pt: 'func', nl: 'func' },
          { ko: 'function', en: 'function', es: 'function', zh: 'function', pt: 'function', nl: 'function' },
          { ko: 'define', en: 'define', es: 'define', zh: 'define', pt: 'define', nl: 'define' },
        ],
        answer: 0,
        explanation: {
          ko: '파이썬에서는 def 키워드로 함수를 정의합니다.',
          en: 'Python uses def to define functions.',
          es: 'Python usa def para definir funciones.',
          zh: 'Python 使用 def 定义函数。',
          pt: 'Python usa def para definir funções.',
          nl: 'Python gebruikt def om functies te definiëren.',
        },
      },
      {
        id: 'l7e2',
        type: 'fill-blank',
        prompt: {
          ko: 'greet 함수를 정의하는 코드를 완성하세요.',
          en: 'Complete the code to define the greet function.',
          es: 'Completa el código para definir la función greet.',
          zh: '完成代码以定义 greet 函数。',
          pt: 'Complete o código para definir a função greet.',
          nl: 'Maak de code af om de functie greet te definiëren.',
        },
        code: '___ greet():',
        options: [
          { ko: 'def', en: 'def', es: 'def', zh: 'def', pt: 'def', nl: 'def' },
          { ko: 'fun', en: 'fun', es: 'fun', zh: 'fun', pt: 'fun', nl: 'fun' },
          { ko: 'define', en: 'define', es: 'define', zh: 'define', pt: 'define', nl: 'define' },
          { ko: 'func', en: 'func', es: 'func', zh: 'func', pt: 'func', nl: 'func' },
        ],
        answer: 'def',
        explanation: {
          ko: 'def 함수이름(): 형태로 함수를 만듭니다.',
          en: 'Use def functionName(): to create a function.',
          es: 'Usa def nombreFuncion(): para crear una función.',
          zh: '使用 def 函数名(): 创建函数。',
          pt: 'Use def nomeFuncao(): para criar uma função.',
          nl: 'Gebruik def functieNaam(): om een functie te maken.',
        },
      },
      {
        id: 'l7e3',
        type: 'order-blocks',
        prompt: {
          ko: '두 수를 더해 돌려주는 함수를 배열하세요.',
          en: 'Arrange the code for a function that adds two numbers.',
          es: 'Ordena el código para una función que suma dos números.',
          zh: '排列代码以创建一个加两数的函数。',
          pt: 'Organize o código para uma função que soma dois números.',
          nl: 'Rangschik de code voor een functie die twee getallen optelt.',
        },
        blocks: ['def add(a, b):', '    return a + b', 'print(add(2, 3))'],
        explanation: {
          ko: '함수 정의 → 결과 반환(return) → 함수 호출 순서입니다.',
          en: 'Define the function, return the result, then call it.',
          es: 'Define la función, retorna el resultado y luego llámala.',
          zh: '定义函数，返回结果，然后调用它。',
          pt: 'Defina a função, retorne o resultado e depois chame-a.',
          nl: 'Definieer de functie, retourneer het resultaat en roep deze aan.',
        },
      },
      {
        id: 'l7e4',
        type: 'multiple-choice',
        prompt: {
          ko: '함수가 값을 돌려줄 때 사용하는 키워드는?',
          en: 'Which keyword returns a value from a function?',
          es: '¿Qué palabra clave devuelve un valor de una función?',
          zh: '哪个关键字从函数返回值？',
          pt: 'Qual palavra-chave retorna um valor de uma função?',
          nl: 'Welk sleutelwoord geeft een waarde terug uit een functie?',
        },
        options: [
          { ko: 'return', en: 'return', es: 'return', zh: 'return', pt: 'return', nl: 'return' },
          { ko: 'give', en: 'give', es: 'give', zh: 'give', pt: 'give', nl: 'give' },
          { ko: 'output', en: 'output', es: 'output', zh: 'output', pt: 'output', nl: 'output' },
          { ko: 'send', en: 'send', es: 'send', zh: 'send', pt: 'send', nl: 'send' },
        ],
        answer: 0,
        explanation: {
          ko: 'return 은 함수의 결과값을 돌려줍니다.',
          en: 'return sends the function result back.',
          es: 'return devuelve el resultado de la función.',
          zh: 'return 将函数结果返回。',
          pt: 'return devolve o resultado da função.',
          nl: 'return stuurt het functieresultaat terug.',
        },
      },
    ],
  },
  {
    id: 'l8',
    unitId: 'u3',
    title: {
      ko: '리스트 다루기',
      en: 'Working with lists',
      es: 'Trabajando con listas',
      zh: '处理列表',
      pt: 'Trabalhando com listas',
      nl: 'Werken met lijsten',
    },
    subtitle: {
      ko: 'list, 인덱스',
      en: 'lists and indexing',
      es: 'listas e índice',
      zh: '列表与索引',
      pt: 'listas e indexação',
      nl: 'lijsten en indexering',
    },
    exercises: [
      {
        id: 'l8e1',
        type: 'multiple-choice',
        prompt: {
          ko: '리스트를 만드는 올바른 코드는?',
          en: 'Which code creates a list?',
          es: '¿Qué código crea una lista?',
          zh: '哪个代码创建列表？',
          pt: 'Qual código cria uma lista?',
          nl: 'Welke code maakt een lijst?',
        },
        options: [
          { ko: 'nums = [1, 2, 3]', en: 'nums = [1, 2, 3]', es: 'nums = [1, 2, 3]', zh: 'nums = [1, 2, 3]', pt: 'nums = [1, 2, 3]', nl: 'nums = [1, 2, 3]' },
          { ko: 'nums = (1, 2, 3)', en: 'nums = (1, 2, 3)', es: 'nums = (1, 2, 3)', zh: 'nums = (1, 2, 3)', pt: 'nums = (1, 2, 3)', nl: 'nums = (1, 2, 3)' },
          { ko: 'nums = {1, 2, 3}', en: 'nums = {1, 2, 3}', es: 'nums = {1, 2, 3}', zh: 'nums = {1, 2, 3}', pt: 'nums = {1, 2, 3}', nl: 'nums = {1, 2, 3}' },
          { ko: 'nums = <1, 2, 3>', en: 'nums = <1, 2, 3>', es: 'nums = <1, 2, 3>', zh: 'nums = <1, 2, 3>', pt: 'nums = <1, 2, 3>', nl: 'nums = <1, 2, 3>' },
        ],
        answer: 0,
        explanation: {
          ko: '대괄호 [] 로 리스트를 만듭니다.',
          en: 'Lists are created with square brackets [].',
          es: 'Las listas se crean con corchetes [].',
          zh: '列表使用方括号 [] 创建。',
          pt: 'Listas são criadas com colchetes [].',
          nl: 'Lijsten worden gemaakt met vierkante haken [].',
        },
      },
      {
        id: 'l8e2',
        type: 'multiple-choice',
        prompt: {
          ko: '다음 코드의 출력 결과는?',
          en: 'What is the output of this code?',
          es: '¿Cuál es la salida de este código?',
          zh: '这段代码的输出是什么？',
          pt: 'Qual é a saída deste código?',
          nl: 'Wat is de uitvoer van deze code?',
        },
        code: 'nums = [10, 20, 30]\nprint(nums[0])',
        options: [
          { ko: '10', en: '10', es: '10', zh: '10', pt: '10', nl: '10' },
          { ko: '20', en: '20', es: '20', zh: '20', pt: '20', nl: '20' },
          { ko: '30', en: '30', es: '30', zh: '30', pt: '30', nl: '30' },
          { ko: '0', en: '0', es: '0', zh: '0', pt: '0', nl: '0' },
        ],
        answer: 0,
        explanation: {
          ko: '리스트의 인덱스는 0부터 시작하므로 nums[0]은 10입니다.',
          en: 'List indexes start at 0, so nums[0] is 10.',
          es: 'Los índices de lista comienzan en 0, por lo que nums[0] es 10.',
          zh: '列表索引从 0 开始，因此 nums[0] 是 10。',
          pt: 'Os índices de lista começam em 0, então nums[0] é 10.',
          nl: 'Lijstindexen beginnen bij 0, dus nums[0] is 10.',
        },
      },
      {
        id: 'l8e3',
        type: 'fill-blank',
        prompt: {
          ko: '리스트 끝에 값을 추가하는 메서드를 완성하세요.',
          en: 'Complete the method to add a value to the end of the list.',
          es: 'Completa el método para añadir un valor al final de la lista.',
          zh: '完成方法以将值添加到列表末尾。',
          pt: 'Complete o método para adicionar um valor ao final da lista.',
          nl: 'Maak de methode af om een waarde aan het einde van de lijst toe te voegen.',
        },
        code: 'nums.___(40)',
        options: [
          { ko: 'append', en: 'append', es: 'append', zh: 'append', pt: 'append', nl: 'append' },
          { ko: 'add', en: 'add', es: 'add', zh: 'add', pt: 'add', nl: 'add' },
          { ko: 'push', en: 'push', es: 'push', zh: 'push', pt: 'push', nl: 'push' },
          { ko: 'insert', en: 'insert', es: 'insert', zh: 'insert', pt: 'insert', nl: 'insert' },
        ],
        answer: 'append',
        explanation: {
          ko: 'append() 는 리스트 맨 뒤에 값을 추가합니다.',
          en: 'append() adds a value to the end of the list.',
          es: 'append() agrega un valor al final de la lista.',
          zh: 'append() 将一个值添加到列表末尾。',
          pt: 'append() adiciona um valor ao final da lista.',
          nl: 'append() voegt een waarde toe aan het einde van de lijst.',
        },
      },
      {
        id: 'l8e4',
        type: 'code-input',
        prompt: {
          ko: '리스트 nums 의 길이를 구하는 코드를 작성하세요.',
          en: 'Write code to get the length of list nums.',
          es: 'Escribe código para obtener la longitud de la lista nums.',
          zh: '编写代码获取列表 nums 的长度。',
          pt: 'Escreva código para obter o tamanho da lista nums.',
          nl: 'Schrijf code om de lengte van lijst nums te krijgen.',
        },
        accepted: ['len(nums)'],
        placeholder: 'len(...)',
        explanation: {
          ko: 'len() 함수는 리스트의 원소 개수를 알려줍니다.',
          en: 'len() returns the number of items in a list.',
          es: 'len() devuelve el número de elementos en una lista.',
          zh: 'len() 返回列表中的元素数量。',
          pt: 'len() retorna o número de itens em uma lista.',
          nl: 'len() geeft het aantal items in een lijst terug.',
        },
      },
    ],
  },
  {
    id: 'l9',
    unitId: 'u3',
    title: {
      ko: '논리 종합',
      en: 'Logic review',
      es: 'Repaso de lógica',
      zh: '逻辑综合',
      pt: 'Revisão de lógica',
      nl: 'Logische overzicht',
    },
    subtitle: {
      ko: '개념 정리',
      en: 'Concept review',
      es: 'Repaso de conceptos',
      zh: '概念复习',
      pt: 'Revisão de conceitos',
      nl: 'Concepten herzien',
    },
    exercises: [
      {
        id: 'l9e1',
        type: 'multiple-choice',
        prompt: {
          ko: 'True and False 의 결과는?',
          en: 'What is the result of True and False?',
          es: '¿Cuál es el resultado de True and False?',
          zh: 'True and False 的结果是什么？',
          pt: 'Qual é o resultado de True and False?',
          nl: 'Wat is het resultaat van True and False?',
        },
        code: 'print(True and False)',
        options: [
          { ko: 'False', en: 'False', es: 'False', zh: 'False', pt: 'False', nl: 'False' },
          { ko: 'True', en: 'True', es: 'True', zh: 'True', pt: 'True', nl: 'True' },
          { ko: 'None', en: 'None', es: 'None', zh: 'None', pt: 'None', nl: 'None' },
          { ko: '에러', en: 'Error', es: 'Error', zh: '错误', pt: 'Erro', nl: 'Fout' },
        ],
        answer: 0,
        explanation: {
          ko: 'and 는 둘 다 참일 때만 True 입니다.',
          en: 'and returns True only when both values are True.',
          es: 'and devuelve True solo cuando ambos valores son True.',
          zh: 'and 只有在两个值都为 True 时才返回 True。',
          pt: 'and retorna True apenas quando ambos os valores são True.',
          nl: 'and geeft alleen True als beide waarden True zijn.',
        },
      },
      {
        id: 'l9e2',
        type: 'multiple-choice',
        prompt: {
          ko: 'not True 의 결과는?',
          en: 'What is the result of not True?',
          es: '¿Cuál es el resultado de not True?',
          zh: 'not True 的结果是什么？',
          pt: 'Qual é o resultado de not True?',
          nl: 'Wat is het resultaat van not True?',
        },
        options: [
          { ko: 'False', en: 'False', es: 'False', zh: 'False', pt: 'False', nl: 'False' },
          { ko: 'True', en: 'True', es: 'True', zh: 'True', pt: 'True', nl: 'True' },
          { ko: '0', en: '0', es: '0', zh: '0', pt: '0', nl: '0' },
          { ko: '1', en: '1', es: '1', zh: '1', pt: '1', nl: '1' },
        ],
        answer: 0,
        explanation: {
          ko: 'not 은 참/거짓을 뒤집습니다.',
          en: 'not flips True to False and vice versa.',
          es: 'not invierte True a False y viceversa.',
          zh: 'not 将 True 和 False 互换。',
          pt: 'not inverte True para False e vice-versa.',
          nl: 'not keert True om naar False en omgekeerd.',
        },
      },
      {
        id: 'l9e3',
        type: 'order-blocks',
        prompt: {
          ko: '리스트의 모든 값을 출력하는 코드를 배열하세요.',
          en: 'Arrange the code to print all values in the list.',
          es: 'Ordena el código para imprimir todos los valores de la lista.',
          zh: '排列代码以打印列表中的所有值。',
          pt: 'Organize o código para imprimir todos os valores da lista.',
          nl: 'Rangschik de code om alle waarden in de lijst af te drukken.',
        },
        blocks: ['nums = [1, 2, 3]', 'for n in nums:', '    print(n)'],
        explanation: {
          ko: '리스트 생성 → for 로 순회 → 각 값 출력 순서입니다.',
          en: 'Create the list, loop with for, then print each value.',
          es: 'Crea la lista, recorre con for y luego imprime cada valor.',
          zh: '创建列表，用 for 循环，然后打印每个值。',
          pt: 'Crie a lista, use for para percorrer e depois imprima cada valor.',
          nl: 'Maak de lijst, doorloop met for en druk vervolgens elke waarde af.',
        },
      },
      {
        id: 'l9e4',
        type: 'code-input',
        prompt: {
          ko: '5 가 짝수인지 검사하는 조건식을 작성하세요. (나머지 연산 사용)',
          en: 'Write a condition using modulo to check if 5 is even.',
          es: 'Escribe una condición usando módulo para comprobar si 5 es par.',
          zh: '写一个使用取模的条件来检查 5 是否为偶数。',
          pt: 'Escreva uma condição usando módulo para verificar se 5 é par.',
          nl: 'Schrijf een voorwaarde met modulo om te controleren of 5 even is.',
        },
        accepted: ['5 % 2 == 0', '5%2==0'],
        placeholder: '5 % 2 == 0',
        explanation: {
          ko: '% 는 나머지를 구하며, 2로 나눈 나머지가 0이면 짝수입니다.',
          en: '% computes the remainder, and if dividing by 2 gives 0 it is even.',
          es: '% calcula el resto, y si al dividir por 2 da 0 es par.',
          zh: '% 计算余数，若除以 2 余 0，则为偶数。',
          pt: '% calcula o resto, e se dividir por 2 dá 0 é par.',
          nl: '% berekent de rest, en als delen door 2 0 geeft, is het even.',
        },
      },
    ],
  },
]

function resolveText(value: any, locale: Locale) {
  if (typeof value === 'string') return value
  if (!value) return ''
  return (value[locale] as string) ?? (value.ko as string) ?? Object.values(value)[0] ?? ''
}

function resolveExercise(exercise: ExerciseDefinition, locale: Locale): Exercise {
  const base = {
    id: exercise.id,
    prompt: resolveText(exercise.prompt, locale),
  }

  switch (exercise.type) {
    case 'multiple-choice':
      return {
        ...base,
        type: exercise.type,
        code: exercise.code,
        options: exercise.options.map((option) => resolveText(option, locale)),
        answer: exercise.answer,
        explanation: exercise.explanation ? resolveText(exercise.explanation, locale) : undefined,
      }
    case 'fill-blank':
      return {
        ...base,
        type: exercise.type,
        code: resolveText(exercise.code as any, locale),
        options: exercise.options.map((option) => resolveText(option, locale)),
        answer: exercise.answer,
        explanation: exercise.explanation ? resolveText(exercise.explanation, locale) : undefined,
      }
    case 'order-blocks':
      return {
        ...base,
        type: exercise.type,
        blocks: exercise.blocks.map((b: any) => resolveText(b, locale)),
        explanation: exercise.explanation ? resolveText(exercise.explanation, locale) : undefined,
      }
    case 'code-input':
      return {
        ...base,
        type: exercise.type,
        code: exercise.code,
        accepted: exercise.accepted,
        placeholder: exercise.placeholder,
        explanation: exercise.explanation ? resolveText(exercise.explanation, locale) : undefined,
      }
  }
}

function resolveLesson(lesson: LessonDefinition, locale: Locale): Lesson {
  return {
    id: lesson.id,
    unitId: lesson.unitId,
    title: resolveText(lesson.title, locale),
    subtitle: resolveText(lesson.subtitle, locale),
    exercises: lesson.exercises.map((exercise) => resolveExercise(exercise, locale)),
  }
}

function resolveUnit(unit: UnitDefinition, locale: Locale): Unit {
  return {
    id: unit.id,
    title: resolveText(unit.title, locale),
    description: resolveText(unit.description, locale),
  }
}

export function getLessons(locale: Locale): Lesson[] {
  return lessons.map((lesson) => resolveLesson(lesson, locale))
}

export function getLesson(id: string, locale: Locale): Lesson | undefined {
  return getLessons(locale).find((lesson) => lesson.id === id)
}

export function getUnits(locale: Locale): Unit[] {
  return units.map((unit) => resolveUnit(unit, locale))
}

export function getUnitLessons(unitId: string, locale: Locale): Lesson[] {
  return getLessons(locale).filter((lesson) => lesson.unitId === unitId)
}
