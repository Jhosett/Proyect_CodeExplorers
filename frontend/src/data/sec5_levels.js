// ╔══════════════════════════════════════════════════════════════╗
// ║  SEC 5 · FUNCIONES  —  15 niveles (stage 1-5, 3 lvls cada) ║
// ╚══════════════════════════════════════════════════════════════╝
// Paste these entries inside the levelsDB export object.

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 5 · STAGE 1 — Comprensión del concepto            ║
  // ╚══════════════════════════════════════════════════════════╝

  sec5_stg1_lvl1: {
    id: "sec5_stg1_lvl1", sectionId: "sec5", stageId: "sec5-stage1",
    order: 1, nextLevelId: "sec5_stg1_lvl2",
    title: "La máquina expendedora", objective: "Ordena los pasos del ciclo entrada → proceso → salida de una máquina expendedora",
    difficulty: "fácil", gameType: "parsons", points: 120, maxLives: 3,
    successMessage: "¡Correcto! Así funciona cualquier función: recibe, procesa y entrega.",
    info: {
      topic: "Entrada → Proceso → Salida",
      concepts: ["Función", "Entrada", "Proceso", "Salida", "Modularidad"],
      introduction: "Una función es un bloque reutilizable que recibe datos (entrada), los transforma (proceso) y devuelve un resultado (salida). Como una máquina expendedora: insertas una moneda, seleccionas el producto y la máquina te lo entrega.",
      tip: "Sigue el flujo natural: primero la entrada, luego el proceso interno y al final el resultado.",
    },
    blocks: [
      { id: "b1", type: "action",  label: "Insertar moneda",          sub: "Entrada",          text: "Moneda recibida",       bubble: "¡Moneda!" },
      { id: "b2", type: "action",  label: "Seleccionar producto",      sub: "Entrada",          text: "Producto seleccionado", bubble: "¿Cuál quieres?" },
      { id: "b3", type: "check",   label: "Verificar saldo suficiente",sub: "Proceso interno",  text: "Saldo: OK",             bubble: "Verificando..." },
      { id: "b4", type: "action",  label: "Liberar el producto",       sub: "Proceso interno",  text: "Producto liberado",     bubble: "Procesando" },
      { id: "b5", type: "result",  label: "Entregar producto al usuario", sub: "Salida",        text: "¡Producto entregado!",  bubble: "¡Aquí está!" },
      { id: "d1", type: "action",  label: "Encender la máquina de nuevo", sub: "Paso innecesario", text: "Reiniciando...", bubble: "No hace falta", distractor: true, distractorReason: "La máquina ya está encendida; reiniciarla interrumpe el flujo entrada-proceso-salida." },
      { id: "d2", type: "action",  label: "Devolver la moneda sin procesar", sub: "Saltea el proceso", text: "Moneda devuelta", bubble: "¿Sin producto?", distractor: true, distractorReason: "Devolver la moneda cancela el proceso antes de entregar el resultado." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  sec5_stg1_lvl2: {
    id: "sec5_stg1_lvl2", sectionId: "sec5", stageId: "sec5-stage1",
    order: 2, nextLevelId: "sec5_stg1_lvl3",
    title: "La calculadora humana", objective: "Ordena las etapas del ciclo de una función que calcula el doble de un número",
    difficulty: "medio", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Excelente! Identificaste claramente las tres etapas de una función.",
    info: {
      topic: "Parámetros y valor de retorno",
      concepts: ["Parámetro", "Valor de retorno", "Reutilización"],
      introduction: "Una función matemática como 'doble(n)' recibe un número (parámetro), lo multiplica por 2 (proceso) y devuelve el resultado. Puedes llamarla tantas veces como quieras con diferentes valores.",
      tip: "El parámetro entra, se transforma y el resultado sale. No confundas el proceso (calcular) con la salida (devolver).",
    },
    blocks: [
      { id: "b1", type: "action",  label: "Recibir el número como parámetro",   sub: "Entrada",         text: "n recibido",           bubble: "n = ?" },
      { id: "b2", type: "action",  label: "Multiplicar el número por 2",         sub: "Proceso interno", text: "resultado = n * 2",     bubble: "n × 2" },
      { id: "b3", type: "check",   label: "Verificar que el resultado es correcto", sub: "Validar",      text: "Resultado verificado",  bubble: "¿Correcto?" },
      { id: "b4", type: "result",  label: "Devolver el resultado",               sub: "Salida",          text: "Retorna n * 2",         bubble: "¡Resultado!" },
      { id: "b5", type: "action",  label: "Usar el resultado devuelto",          sub: "Llamada externa", text: "Valor usado",           bubble: "¡Lo tengo!" },
      { id: "d1", type: "action",  label: "Imprimir el número original sin calcular", sub: "Sin proceso", text: "Imprime n", bubble: "No es el doble", distractor: true, distractorReason: "Imprimir n sin multiplicar ignora el proceso de la función." },
      { id: "d2", type: "action",  label: "Dividir el número entre 2",           sub: "Operación equivocada", text: "resultado = n / 2", bubble: "Es la mitad", distractor: true, distractorReason: "Dividir produce la mitad, no el doble del número." },
      { id: "d3", type: "action",  label: "Llamar a la función antes de definirla", sub: "Orden incorrecto", text: "Error", bubble: "¡Aún no existe!", distractor: true, distractorReason: "En Python debes definir la función antes de poder llamarla." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  sec5_stg1_lvl3: {
    id: "sec5_stg1_lvl3", sectionId: "sec5", stageId: "sec5-stage1",
    order: 3, nextLevelId: "sec5_stg2_lvl1",
    title: "El chef modular", objective: "Identifica qué pasos son función (tarea reutilizable) y ordénalos correctamente",
    difficulty: "difícil", gameType: "parsons", points: 240, maxLives: 3,
    successMessage: "¡Genial! Separar la receta en funciones hace el código más limpio y reutilizable.",
    info: {
      topic: "Modularidad y reutilización",
      concepts: ["Función reutilizable", "Parámetro", "Composición"],
      introduction: "Un chef divide su trabajo en tareas especializadas: prepararSalsa(), hornearPan(), montarPlato(). Cada tarea es independiente, recibe ingredientes (parámetros) y entrega algo (retorno). Así se diseñan las funciones.",
      tip: "Las funciones se definen primero y se llaman después. Cada función tiene un único propósito claro.",
    },
    blocks: [
      { id: "b1", type: "action",  label: "Definir función: prepararSalsa(tomate)",  sub: "Definición",    text: "Función definida",    bubble: "def..." },
      { id: "b2", type: "action",  label: "Proceso: triturar y salpimentar tomate",  sub: "Cuerpo",        text: "Salsa lista",          bubble: "Triturando" },
      { id: "b3", type: "result",  label: "Retornar la salsa preparada",             sub: "Retorno",       text: "Retorna salsa",        bubble: "¡Lista!" },
      { id: "b4", type: "action",  label: "Llamar: salsa = prepararSalsa('tomate')", sub: "Llamada",       text: "salsa = resultado",    bubble: "Llamando..." },
      { id: "b5", type: "result",  label: "Usar salsa en el plato final",            sub: "Resultado",     text: "Plato montado",        bubble: "¡A comer!" },
      { id: "d1", type: "action",  label: "Llamar a la función antes de definirla",  sub: "Orden malo", text: "NameError", bubble: "No existe aún", distractor: true, distractorReason: "Python lanzaría NameError porque la función todavía no está definida." },
      { id: "d2", type: "action",  label: "Repetir el proceso de salsa en cada plato", sub: "Sin modularidad", text: "Código repetido", bubble: "Poco eficiente", distractor: true, distractorReason: "Repetir el proceso sin función rompe la modularidad; para eso existen las funciones." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 5 · STAGE 2 — Funciones con bloques               ║
  // ╚══════════════════════════════════════════════════════════╝

  sec5_stg2_lvl1: {
    id: "sec5_stg2_lvl1", sectionId: "sec5", stageId: "sec5-stage2",
    order: 1, nextLevelId: "sec5_stg2_lvl2",
    title: "Saludar al usuario", objective: "Ordena los bloques para definir y llamar a saludar()",
    difficulty: "fácil", gameType: "parsons", points: 120, maxLives: 3,
    successMessage: "¡Hola mundo funcional! Tu primera función Python está lista.",
    info: {
      topic: "Definición y llamada de función",
      concepts: ["def", "print dentro de función", "Llamada sin parámetro"],
      introduction: "En Python una función se crea con `def nombre():` seguido de un bloque indentado. Para ejecutarla escribe su nombre con paréntesis: `nombre()`.",
      tip: "Primero va `def`, luego el cuerpo indentado con `print`, y al final la llamada fuera de la función.",
    },
    blocks: [
      { id: "b1", type: "func",   label: "def saludar():",                   sub: "Define la función",    text: "Función definida",   bubble: "def..." },
      { id: "b2", type: "print",  label: '    print("¡Hola! Bienvenido")',    sub: "Cuerpo de la función", text: "¡Hola! Bienvenido",  bubble: "Hola" },
      { id: "b3", type: "action", label: "saludar()",                         sub: "Llamar la función",    text: "¡Hola! Bienvenido",  bubble: "¡Llamando!" },
      { id: "d1", type: "print",  label: 'print("¡Hola! Bienvenido")',        sub: "Sin indentar", text: "IndentationError", bubble: "Falta sangría", distractor: true, distractorReason: "El print dentro de una función debe estar indentado (4 espacios)." },
      { id: "d2", type: "func",   label: "def saludar()",                     sub: "Falta dos puntos", text: "SyntaxError", bubble: "Faltan los ':'", distractor: true, distractorReason: "En Python toda definición de función termina con dos puntos ':'." },
    ],
    solution: ["b1", "b2", "b3"],
  },

  sec5_stg2_lvl2: {
    id: "sec5_stg2_lvl2", sectionId: "sec5", stageId: "sec5-stage2",
    order: 2, nextLevelId: "sec5_stg2_lvl3",
    title: "El doble del número", objective: "Ordena los bloques para definir doble(n) y usarla",
    difficulty: "medio", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Perfecto! La función recibe n, calcula el doble y lo devuelve.",
    info: {
      topic: "Parámetros y return",
      concepts: ["Parámetro formal", "return", "Variable con resultado"],
      introduction: "Cuando una función tiene parámetros los colocas entre paréntesis en el `def`. Con `return` le dices a Python qué valor devolver al código que la llamó.",
      tip: "El `return` va dentro del cuerpo (indentado). La llamada va fuera y guarda el resultado en una variable.",
    },
    blocks: [
      { id: "b1", type: "func",   label: "def doble(n):",                       sub: "Define la función con parámetro", text: "Función definida",    bubble: "def doble(n)" },
      { id: "b2", type: "return", label: "    return n * 2",                    sub: "Calcula y devuelve",              text: "Retorna n * 2",        bubble: "n × 2" },
      { id: "b3", type: "var",    label: "resultado = doble(5)",                 sub: "Llama y guarda",                  text: "resultado = 10",       bubble: "doble(5) = 10" },
      { id: "b4", type: "print",  label: 'print("El doble es:", resultado)',     sub: "Muestra el resultado",            text: "El doble es: 10",      bubble: "10" },
      { id: "d1", type: "return", label: "return n * 2",                        sub: "Sin indentar", text: "SyntaxError", bubble: "Falta sangría", distractor: true, distractorReason: "El return debe estar indentado dentro de la función." },
      { id: "d2", type: "var",    label: "resultado = doble()",                  sub: "Sin argumento", text: "TypeError", bubble: "¡Falta n!", distractor: true, distractorReason: "doble() requiere un argumento; sin él Python lanza TypeError." },
      { id: "d3", type: "func",   label: "def doble(n, m):",                    sub: "Parámetros de más", text: "Función mal definida", bubble: "¿m para qué?", distractor: true, distractorReason: "doble solo necesita un parámetro n; agregar m es incorrecto." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec5_stg2_lvl3: {
    id: "sec5_stg2_lvl3", sectionId: "sec5", stageId: "sec5-stage2",
    order: 3, nextLevelId: "sec5_stg3_lvl1",
    title: "Área del rectángulo", objective: "Construye la función area(base, altura) que calcula y retorna el área",
    difficulty: "difícil", gameType: "parsons", points: 240, maxLives: 3,
    successMessage: "¡Genial! Una función con dos parámetros y retorno, perfectamente ordenada.",
    info: {
      topic: "Múltiples parámetros",
      concepts: ["Dos parámetros", "return", "Llamada con argumentos"],
      introduction: "Las funciones pueden recibir varios parámetros separados por coma. En la llamada, los argumentos se pasan en el mismo orden en que se declararon.",
      tip: "Define con dos parámetros, retorna su producto, y al llamar pasa ambos valores.",
    },
    blocks: [
      { id: "b1", type: "func",   label: "def area(base, altura):",              sub: "Dos parámetros",          text: "Función definida",    bubble: "def area" },
      { id: "b2", type: "return", label: "    return base * altura",             sub: "Calcula el área",         text: "Retorna base*altura", bubble: "b × h" },
      { id: "b3", type: "var",    label: "resultado = area(5, 3)",               sub: "Llama con dos argumentos",text: "resultado = 15",       bubble: "5 × 3 = 15" },
      { id: "b4", type: "print",  label: 'print("Área:", resultado)',            sub: "Muestra el área",         text: "Área: 15",             bubble: "15" },
      { id: "d1", type: "func",   label: "def area(base altura):",               sub: "Falta coma", text: "SyntaxError", bubble: "Falta ','", distractor: true, distractorReason: "Los parámetros deben separarse con coma: (base, altura)." },
      { id: "d2", type: "return", label: "    return base + altura",             sub: "Suma en vez de producto", text: "Retorna 8", bubble: "¡No es el área!", distractor: true, distractorReason: "El área es base por altura, no la suma de ambos." },
      { id: "d3", type: "var",    label: "resultado = area(5)",                  sub: "Falta un argumento", text: "TypeError", bubble: "Falta altura", distractor: true, distractorReason: "area() necesita dos argumentos; pasar solo uno lanza TypeError." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 5 · STAGE 3 — Problemas tipo Parsons              ║
  // ╚══════════════════════════════════════════════════════════╝

  sec5_stg3_lvl1: {
    id: "sec5_stg3_lvl1", sectionId: "sec5", stageId: "sec5-stage3",
    order: 1, nextLevelId: "sec5_stg3_lvl2",
    title: "Suma de dos números", objective: "Ordena los bloques para definir y llamar sumar(a, b)",
    difficulty: "fácil", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Suma correcta! Función definida y llamada en el orden justo.",
    info: {
      topic: "Orden: definición → llamada",
      concepts: ["def con parámetros", "return", "Llamada y print"],
      introduction: "En un problema Parsons con funciones los bloques están mezclados. Tu tarea es reconocer qué bloque es la cabecera, cuál es el cuerpo y cuál es la llamada.",
      tip: "El `def` siempre va primero, el `return` indentado va segundo, la llamada va al final.",
    },
    blocks: [
      { id: "b1", type: "func",   label: "def sumar(a, b):",          sub: "Cabecera de la función", text: "Función definida",  bubble: "def sumar" },
      { id: "b2", type: "return", label: "    return a + b",          sub: "Cuerpo: retorna suma",   text: "Retorna a + b",     bubble: "a + b" },
      { id: "b3", type: "var",    label: "total = sumar(4, 6)",       sub: "Llamada",                text: "total = 10",        bubble: "4 + 6 = 10" },
      { id: "b4", type: "print",  label: 'print("Total:", total)',    sub: "Imprime resultado",      text: "Total: 10",         bubble: "10" },
      { id: "d1", type: "var",    label: "total = sumar(4, 6)",       sub: "Llamada antes de def", text: "NameError", bubble: "No existe aún", distractor: true, distractorReason: "No puedes llamar a sumar() antes de haberla definido." },
      { id: "d2", type: "return", label: "return a + b",              sub: "Sin indentar", text: "SyntaxError", bubble: "Falta sangría", distractor: true, distractorReason: "El return debe estar indentado dentro de la función." },
      { id: "d3", type: "func",   label: "def sumar(a, b, c):",      sub: "Parámetro extra", text: "TypeError al llamar", bubble: "¿c para qué?", distractor: true, distractorReason: "sumar() solo necesita dos parámetros; agregar c hace que la llamada falle." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec5_stg3_lvl2: {
    id: "sec5_stg3_lvl2", sectionId: "sec5", stageId: "sec5-stage3",
    order: 2, nextLevelId: "sec5_stg3_lvl3",
    title: "Mayor de dos números", objective: "Ordena los bloques de mayor(x, y) que devuelve el número más grande",
    difficulty: "medio", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡Correcto! La condición dentro de la función devuelve el mayor.",
    info: {
      topic: "Condición dentro de función",
      concepts: ["if / else dentro de def", "return múltiple", "Llamada con argumentos"],
      introduction: "Una función puede contener estructuras condicionales. Cada rama del `if/else` puede tener su propio `return`, devolviendo un valor diferente según la condición.",
      tip: "El `if` y `else` van indentados dentro de la función. Ambos `return` también van indentados bajo su rama.",
    },
    blocks: [
      { id: "b1", type: "func",      label: "def mayor(x, y):",          sub: "Cabecera",                 text: "Función definida",   bubble: "def mayor" },
      { id: "b2", type: "condition", label: "    if x > y:",             sub: "Condición",               text: "Comparando x, y",    bubble: "¿x > y?" },
      { id: "b3", type: "return",    label: "        return x",          sub: "Retorna x si es mayor",   text: "Retorna x",          bubble: "x es mayor" },
      { id: "b4", type: "condition", label: "    else:",                 sub: "Rama alternativa",        text: "No, y es mayor",     bubble: "else" },
      { id: "b5", type: "return",    label: "        return y",          sub: "Retorna y si es mayor",   text: "Retorna y",          bubble: "y es mayor" },
      { id: "b6", type: "print",     label: 'print(mayor(8, 3))',        sub: "Llamada y print",         text: "8",                  bubble: "8" },
      { id: "d1", type: "condition", label: "    if x < y:",             sub: "Condición invertida", text: "Resultado incorrecto", bubble: "Lógica al revés", distractor: true, distractorReason: "x < y devolverá el menor, no el mayor." },
      { id: "d2", type: "return",    label: "    return x",              sub: "Sin doble indentación bajo if", text: "IndentationError", bubble: "Sangría incorrecta", distractor: true, distractorReason: "El return dentro de if necesita 8 espacios, no 4." },
      { id: "d3", type: "func",      label: "def mayor(x):",            sub: "Solo un parámetro", text: "TypeError", bubble: "Falta y", distractor: true, distractorReason: "mayor() necesita dos parámetros para comparar." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  sec5_stg3_lvl3: {
    id: "sec5_stg3_lvl3", sectionId: "sec5", stageId: "sec5-stage3",
    order: 3, nextLevelId: "sec5_stg4_lvl1",
    title: "Factorial recursivo", objective: "Ordena los bloques de factorial(n) con caso base y llamada recursiva",
    difficulty: "difícil", gameType: "parsons", points: 280, maxLives: 3,
    successMessage: "¡Increíble! Resolviste un problema de recursión.",
    info: {
      topic: "Recursión básica",
      concepts: ["Caso base", "Llamada recursiva", "Pila de llamadas"],
      introduction: "Una función recursiva se llama a sí misma. Siempre necesita un caso base (que detiene la recursión) y un caso recursivo. factorial(0) = 1 es el caso base; factorial(n) = n × factorial(n-1) es el recursivo.",
      tip: "El caso base `if n == 0` va primero para evitar recursión infinita. La llamada recursiva viene después.",
    },
    blocks: [
      { id: "b1", type: "func",      label: "def factorial(n):",                   sub: "Cabecera",                  text: "Función definida",    bubble: "def factorial" },
      { id: "b2", type: "condition", label: "    if n == 0:",                      sub: "Caso base",                 text: "¿n es cero?",          bubble: "n == 0?" },
      { id: "b3", type: "return",    label: "        return 1",                    sub: "Retorno del caso base",     text: "Retorna 1",            bubble: "0! = 1" },
      { id: "b4", type: "condition", label: "    else:",                           sub: "Caso recursivo",            text: "n > 0",                bubble: "else" },
      { id: "b5", type: "return",    label: "        return n * factorial(n - 1)", sub: "Llamada recursiva",        text: "n × factorial(n-1)",   bubble: "n×(n-1)!" },
      { id: "b6", type: "print",     label: "print(factorial(5))",                 sub: "Llamada y resultado",       text: "120",                  bubble: "5! = 120" },
      { id: "d1", type: "condition", label: "    if n == 1:",                      sub: "Caso base incorrecto", text: "factorial(0) falla", bubble: "¿Y 0?", distractor: true, distractorReason: "El caso base debe ser n == 0; con n == 1 la función no termina para factorial(0)." },
      { id: "d2", type: "return",    label: "        return n * factorial(n + 1)", sub: "Incrementa en vez de decrementar", text: "Recursión infinita", bubble: "¡Nunca termina!", distractor: true, distractorReason: "n + 1 incrementa n en lugar de reducirlo, generando recursión infinita." },
      { id: "d3", type: "return",    label: "        return factorial(n - 1)",    sub: "Falta multiplicar por n", text: "Resultado incorrecto", bubble: "¿Y el n?", distractor: true, distractorReason: "Sin multiplicar por n la función devuelve siempre 1, no el factorial correcto." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 5 · STAGE 4 — Completar funciones                 ║
  // ╚══════════════════════════════════════════════════════════╝

  sec5_stg4_lvl1: {
    id: "sec5_stg4_lvl1", sectionId: "sec5", stageId: "sec5-stage4",
    order: 1, nextLevelId: "sec5_stg4_lvl2",
    title: "Completar el parámetro", objective: "Elige el bloque correcto que completa el parámetro faltante de cuadrado()",
    difficulty: "fácil", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Correcto! El parámetro n es el que completa la función.",
    info: {
      topic: "Parámetros formales",
      concepts: ["Parámetro formal", "Argumento", "TypeError"],
      introduction: "El parámetro formal es el nombre que usas dentro del cuerpo de la función. Debe coincidir con la variable que el cuerpo referencia.",
      tip: "Mira qué variable se usa en el `return` y elige el parámetro que coincida con ese nombre.",
    },
    blocks: [
      { id: "b1", type: "func",   label: "def cuadrado(n):",      sub: "Cabecera correcta",             text: "Función definida",   bubble: "def cuadrado(n)" },
      { id: "b2", type: "return", label: "    return n ** 2",      sub: "Cuerpo dado",                   text: "Retorna n²",         bubble: "n al cuadrado" },
      { id: "b3", type: "print",  label: "print(cuadrado(4))",    sub: "Llamada dada",                  text: "16",                 bubble: "4² = 16" },
      { id: "d1", type: "func",   label: "def cuadrado(x):",      sub: "Parámetro equivocado", text: "NameError: n no definida", bubble: "¿Dónde está n?", distractor: true, distractorReason: "El cuerpo usa n pero si el parámetro es x, Python lanzará NameError." },
      { id: "d2", type: "func",   label: "def cuadrado():",       sub: "Sin parámetro", text: "TypeError", bubble: "¡Falta el param!", distractor: true, distractorReason: "Sin parámetro la función no puede recibir el número a elevar." },
      { id: "d3", type: "func",   label: "def cuadrado(n, m):",   sub: "Parámetro extra", text: "TypeError al llamar", bubble: "¿m para qué?", distractor: true, distractorReason: "Un parámetro extra hace que la llamada cuadrado(4) falle por argumentos insuficientes." },
    ],
    solution: ["b1", "b2", "b3"],
  },

  sec5_stg4_lvl2: {
    id: "sec5_stg4_lvl2", sectionId: "sec5", stageId: "sec5-stage4",
    order: 2, nextLevelId: "sec5_stg4_lvl3",
    title: "Completar el return", objective: "Elige la expresión de retorno correcta para porcentaje(valor, pct)",
    difficulty: "medio", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡Bien! La fórmula del porcentaje es valor * pct / 100.",
    info: {
      topic: "Expresión de retorno",
      concepts: ["return con expresión", "Fórmula aritmética", "Precedencia"],
      introduction: "El `return` puede devolver cualquier expresión Python. Es importante elegir la fórmula correcta; una expresión incorrecta produce un resultado numérico erróneo aunque no dé error.",
      tip: "El porcentaje de un valor es: valor multiplicado por pct dividido entre 100.",
    },
    blocks: [
      { id: "b1", type: "func",   label: "def porcentaje(valor, pct):",        sub: "Cabecera dada",           text: "Función definida",    bubble: "def porcentaje" },
      { id: "b2", type: "return", label: "    return valor * pct / 100",       sub: "Fórmula correcta",        text: "Retorna el %",         bubble: "v × p / 100" },
      { id: "b3", type: "var",    label: "descuento = porcentaje(200, 15)",    sub: "Llamada dada",            text: "descuento = 30.0",     bubble: "30.0" },
      { id: "b4", type: "print",  label: 'print("Descuento:", descuento)',     sub: "Imprime resultado",       text: "Descuento: 30.0",      bubble: "30.0" },
      { id: "d1", type: "return", label: "    return valor + pct / 100",       sub: "Suma en vez de producto", text: "Retorna 201.15", bubble: "Valor incorrecto", distractor: true, distractorReason: "La suma da el valor original más una fracción minúscula; la fórmula correcta usa multiplicación." },
      { id: "d2", type: "return", label: "    return valor / pct * 100",       sub: "División y multiplicación invertidas", text: "Retorna 1333.3", bubble: "¡Demasiado!", distractor: true, distractorReason: "Dividir el valor entre pct y multiplicar por 100 invierte la operación." },
      { id: "d3", type: "return", label: "    return pct / 100",               sub: "Ignora el valor", text: "Retorna 0.15", bubble: "¿Sin el valor?", distractor: true, distractorReason: "Esta expresión devuelve solo la fracción del porcentaje, ignorando el valor base." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec5_stg4_lvl3: {
    id: "sec5_stg4_lvl3", sectionId: "sec5", stageId: "sec5-stage4",
    order: 3, nextLevelId: "sec5_stg5_lvl1",
    title: "Completar el argumento", objective: "Elige el argumento correcto para la llamada a convertir_km(distancia)",
    difficulty: "difícil", gameType: "parsons", points: 280, maxLives: 3,
    successMessage: "¡Excelente! Pasaste el argumento correcto a la función.",
    info: {
      topic: "Argumentos en la llamada",
      concepts: ["Argumento posicional", "Tipo de dato correcto", "Semántica de llamada"],
      introduction: "Un argumento es el valor real que pasas cuando llamas a la función. Debe ser del tipo correcto y tener sentido semántico para el problema.",
      tip: "La función convierte km a metros multiplicando por 1000. Pasa la distancia en km como argumento numérico.",
    },
    blocks: [
      { id: "b1", type: "func",   label: "def convertir_km(distancia):",         sub: "Cabecera dada",          text: "Función definida",     bubble: "def convertir_km" },
      { id: "b2", type: "return", label: "    return distancia * 1000",           sub: "Cuerpo dado",            text: "Retorna metros",        bubble: "km × 1000" },
      { id: "b3", type: "var",    label: "metros = convertir_km(5)",              sub: "Argumento correcto (5 km)", text: "metros = 5000",      bubble: "5 km → 5000 m" },
      { id: "b4", type: "print",  label: 'print("Metros:", metros)',              sub: "Imprime resultado",       text: "Metros: 5000",          bubble: "5000" },
      { id: "d1", type: "var",    label: 'metros = convertir_km("5")',            sub: "Argumento como string", text: "TypeError", bubble: "¡Tipo incorrecto!", distractor: true, distractorReason: "Pasar \"5\" como string falla al multiplicar; el argumento debe ser un número." },
      { id: "d2", type: "var",    label: "metros = convertir_km(5000)",           sub: "Pasa metros en vez de km", text: "metros = 5000000", bubble: "¡5 millones!", distractor: true, distractorReason: "Si el valor ya es 5000 metros se volverá a multiplicar por 1000, dando un resultado incorrecto." },
      { id: "d3", type: "var",    label: "metros = convertir_km()",               sub: "Sin argumento", text: "TypeError", bubble: "Falta distancia", distractor: true, distractorReason: "La función exige un argumento; llamarla vacía lanza TypeError." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 5 · STAGE 5 — Resolución de problemas con funciones║
  // ╚══════════════════════════════════════════════════════════╝

  sec5_stg5_lvl1: {
    id: "sec5_stg5_lvl1", sectionId: "sec5", stageId: "sec5-stage5",
    order: 1, nextLevelId: "sec5_stg5_lvl2",
    title: "Convertir minutos a segundos", objective: "Construye minutos_a_segundos(min) y úsala para convertir 3 minutos",
    difficulty: "fácil", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Genial! 3 minutos = 180 segundos. Función de conversión lista.",
    info: {
      topic: "Función de conversión de unidades",
      concepts: ["def", "return", "Argumento numérico", "Llamada"],
      introduction: "Las funciones de conversión de unidades son un ejemplo clásico de reutilización: las defines una vez y puedes convertir cualquier cantidad sin reescribir la fórmula.",
      tip: "Un minuto tiene 60 segundos: `return min * 60`. Llama a la función con 3 y muestra el resultado.",
    },
    blocks: [
      { id: "b1", type: "func",   label: "def minutos_a_segundos(min):",        sub: "Define la función",         text: "Función definida",    bubble: "def..." },
      { id: "b2", type: "return", label: "    return min * 60",                 sub: "1 minuto = 60 segundos",    text: "Retorna min × 60",    bubble: "× 60" },
      { id: "b3", type: "var",    label: "segundos = minutos_a_segundos(3)",    sub: "Convierte 3 minutos",        text: "segundos = 180",      bubble: "3 min → 180 s" },
      { id: "b4", type: "print",  label: 'print("Segundos:", segundos)',         sub: "Muestra el resultado",       text: "Segundos: 180",        bubble: "180" },
      { id: "d1", type: "return", label: "    return min * 100",                sub: "Factor incorrecto", text: "Retorna 300", bubble: "¿100 seg/min?", distractor: true, distractorReason: "Un minuto tiene 60 segundos, no 100." },
      { id: "d2", type: "return", label: "    return min / 60",                 sub: "Divide en vez de multiplicar", text: "Retorna 0.05", bubble: "Al revés", distractor: true, distractorReason: "Dividir convierte segundos a minutos; aquí necesitamos lo contrario." },
      { id: "d3", type: "var",    label: "segundos = minutos_a_segundos(180)",  sub: "Pasa segundos como minutos", text: "segundos = 10800", bubble: "¡Demasiado!", distractor: true, distractorReason: "El argumento debe ser 3 (minutos), no 180 (que ya son segundos)." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec5_stg5_lvl2: {
    id: "sec5_stg5_lvl2", sectionId: "sec5", stageId: "sec5-stage5",
    order: 2, nextLevelId: "sec5_stg5_lvl3",
    title: "Saludo personalizado", objective: "Crea saludar_por_nombre(nombre) que imprime un saludo y llámala dos veces",
    difficulty: "medio", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡Hola Ana! ¡Hola Luis! La función reutilizable funciona perfectamente.",
    info: {
      topic: "Reutilización de funciones",
      concepts: ["Parámetro string", "f-string", "Múltiples llamadas"],
      introduction: "Una función que usa f-strings puede personalizar su salida según el argumento. Puedes llamarla tantas veces como quieras con diferentes nombres.",
      tip: "Usa f\"¡Hola, {nombre}!\" para insertar el parámetro en el mensaje. Llama la función dos veces con nombres distintos.",
    },
    blocks: [
      { id: "b1", type: "func",   label: "def saludar_por_nombre(nombre):",         sub: "Define con parámetro string", text: "Función definida",   bubble: "def saludar" },
      { id: "b2", type: "print",  label: '    print(f"¡Hola, {nombre}!")',          sub: "Imprime saludo personalizado", text: "¡Hola, {nombre}!",  bubble: "f-string" },
      { id: "b3", type: "action", label: 'saludar_por_nombre("Ana")',               sub: "Primera llamada",             text: "¡Hola, Ana!",        bubble: "Ana" },
      { id: "b4", type: "action", label: 'saludar_por_nombre("Luis")',              sub: "Segunda llamada",             text: "¡Hola, Luis!",       bubble: "Luis" },
      { id: "d1", type: "print",  label: 'print("¡Hola, nombre!")',                sub: "Sin f-string", text: "¡Hola, nombre!", bubble: "Texto literal", distractor: true, distractorReason: "Sin el prefijo f y las llaves, Python imprime la palabra 'nombre' en lugar del valor del parámetro." },
      { id: "d2", type: "action", label: 'saludar_por_nombre(Ana)',                 sub: "Sin comillas", text: "NameError", bubble: "¡Faltan comillas!", distractor: true, distractorReason: "Ana sin comillas es una variable no definida; debe pasarse como string \"Ana\"." },
      { id: "d3", type: "func",   label: "def saludar_por_nombre():",               sub: "Sin parámetro", text: "TypeError al llamar", bubble: "¿Sin nombre?", distractor: true, distractorReason: "Sin el parámetro la función no puede recibir el nombre y la llamada falla." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec5_stg5_lvl3: {
    id: "sec5_stg5_lvl3", sectionId: "sec5", stageId: "sec5-stage5",
    order: 3, nextLevelId: null,
    title: "¿Par o impar?", objective: "Crea es_par(numero) que retorna True si es par o False si es impar, y pruébala",
    difficulty: "difícil", gameType: "parsons", points: 280, maxLives: 3,
    successMessage: "¡Perfecto! Dominas funciones con condicionales y valores booleanos de retorno.",
    info: {
      topic: "Función con retorno booleano",
      concepts: ["Operador módulo %", "return True/False", "Condición en función"],
      introduction: "El operador `%` (módulo) devuelve el residuo de la división. Si `numero % 2 == 0` el número es par. Una función puede retornar un valor booleano directamente desde una condición.",
      tip: "Usa `numero % 2 == 0` como condición. El if retorna True, el else retorna False. Prueba con 4 y con 7.",
    },
    blocks: [
      { id: "b1", type: "func",      label: "def es_par(numero):",          sub: "Define la función",           text: "Función definida",    bubble: "def es_par" },
      { id: "b2", type: "condition", label: "    if numero % 2 == 0:",      sub: "Verifica si es par",          text: "¿Residuo == 0?",      bubble: "% 2 == 0?" },
      { id: "b3", type: "return",    label: "        return True",          sub: "Es par",                      text: "Retorna True",         bubble: "¡Es par!" },
      { id: "b4", type: "condition", label: "    else:",                    sub: "Rama impar",                  text: "No es par",            bubble: "else" },
      { id: "b5", type: "return",    label: "        return False",         sub: "Es impar",                    text: "Retorna False",        bubble: "Es impar" },
      { id: "b6", type: "print",     label: 'print(es_par(4))',             sub: "Prueba con 4 (par)",          text: "True",                 bubble: "True" },
      { id: "b7", type: "print",     label: 'print(es_par(7))',             sub: "Prueba con 7 (impar)",        text: "False",                bubble: "False" },
      { id: "d1", type: "condition", label: "    if numero % 2 == 1:",      sub: "Detecta impar en vez de par", text: "Lógica invertida", bubble: "Resultado al revés", distractor: true, distractorReason: "Esta condición es verdadera para números impares, así que True y False quedarían intercambiados." },
      { id: "d2", type: "return",    label: "        return 'True'",        sub: "String en vez de bool", text: "Retorna 'True' (string)", bubble: "No es booleano", distractor: true, distractorReason: "Retornar 'True' entre comillas es un string, no un booleano; la función perdería su utilidad lógica." },
      { id: "d3", type: "condition", label: "    if numero / 2 == 0:",      sub: "División en vez de módulo", text: "Siempre False", bubble: "¿División?", distractor: true, distractorReason: "La división entera de cualquier número mayor que 0 entre 2 nunca da 0; el módulo % es el operador correcto." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
  },
