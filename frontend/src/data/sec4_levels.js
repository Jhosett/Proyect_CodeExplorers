  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 4 · STAGE 1 — Lógica de repetición visual          ║
  // ╚══════════════════════════════════════════════════════════╝

  sec4_stg1_lvl1: {
    id: "sec4_stg1_lvl1", sectionId: "sec4", stageId: "sec4-stage1",
    order: 1, nextLevelId: "sec4_stg1_lvl2",
    title: "Regar las plantas", objective: "Ordena los pasos para regar todas las plantas del jardín una por una",
    difficulty: "fácil", gameType: "parsons", points: 120, maxLives: 3,
    successMessage: "¡Jardín regado! Entendiste la repetición paso a paso.",
    info: {
      topic: "Repetición cotidiana",
      concepts: ["Iteración", "Condición de parada", "Acción repetida"],
      introduction: "Un bucle repite una acción mientras se cumpla una condición. Regar plantas es un ejemplo perfecto: repites 'regar la siguiente planta' hasta que no quede ninguna.",
      tip: "Primero prepárate (toma la manguera), luego repite la acción sobre cada planta y, cuando ya no quede ninguna, guarda la manguera.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Tomar la manguera", sub: "Preparar herramienta", text: "Manguera lista", bubble: "Lista para usar" },
      { id: "b2", type: "check", label: "¿Quedan plantas sin regar?", sub: "Condición del bucle", text: "Sí, quedan plantas", bubble: "Sigo regando" },
      { id: "b3", type: "action", label: "Regar la siguiente planta", sub: "Acción repetida", text: "Planta regada", bubble: "Una más" },
      { id: "b4", type: "action", label: "Pasar a la siguiente planta", sub: "Avanzar en la lista", text: "Avanzando...", bubble: "Siguiente" },
      { id: "b5", type: "result", label: "Guardar la manguera", sub: "Fin del bucle", text: "¡Jardín listo!", bubble: "¡Terminé!" },
      { id: "d1", type: "action", label: "Regar todas a la vez", sub: "Sin control", text: "Inundado", bubble: "Demasiado agua", distractor: true, distractorReason: "Regar todas a la vez no sigue el patrón iterativo una por una." },
      { id: "d2", type: "action", label: "Guardar la manguera al inicio", sub: "Antes de empezar", text: "Manguera guardada", bubble: "¿Todavía no?", distractor: true, distractorReason: "Guardar la manguera antes de regar impide completar la tarea." },
      { id: "d3", type: "action", label: "Comprar más plantas", sub: "Acción ajena", text: "Nuevas plantas", bubble: "No corresponde", distractor: true, distractorReason: "Comprar plantas no forma parte del proceso de riego." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  sec4_stg1_lvl2: {
    id: "sec4_stg1_lvl2", sectionId: "sec4", stageId: "sec4-stage1",
    order: 2, nextLevelId: "sec4_stg1_lvl3",
    title: "Lavar los platos", objective: "Ordena los pasos para lavar la pila de platos uno a uno",
    difficulty: "medio", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Pila de platos vacía! Eso es iterar correctamente.",
    info: {
      topic: "Iteración con condición de parada",
      concepts: ["Condición de parada", "Cuerpo del bucle", "Estado inicial y final"],
      introduction: "Un bucle tiene tres partes clave: estado inicial (pila sucia), condición de continuación (quedan platos), cuerpo (lavar un plato). Cuando la condición falla, el bucle termina.",
      tip: "Prepara el agua, verifica si quedan platos, lava uno, ponlo a escurrir y vuelve a verificar. Cuando no queden, vacía el agua.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Llenar el fregadero con agua y jabón", sub: "Estado inicial", text: "Fregadero listo", bubble: "Preparando" },
      { id: "b2", type: "check", label: "¿Hay platos sucios en la pila?", sub: "Condición del bucle", text: "Sí, hay platos", bubble: "A lavar" },
      { id: "b3", type: "action", label: "Tomar un plato de la pila", sub: "Inicio del ciclo", text: "Plato tomado", bubble: "Este primero" },
      { id: "b4", type: "action", label: "Lavar el plato con esponja", sub: "Acción principal", text: "Plato lavado", bubble: "Frotando" },
      { id: "b5", type: "action", label: "Enjuagar y poner a escurrir", sub: "Terminar el ciclo", text: "Plato escurriendo", bubble: "Listo" },
      { id: "b6", type: "result", label: "Vaciar el fregadero", sub: "Fin del bucle", text: "¡Todos lavados!", bubble: "¡Acabé!" },
      { id: "d1", type: "action", label: "Romper los platos", sub: "Destruir", text: "Platos rotos", bubble: "Eso no", distractor: true, distractorReason: "Romper platos no es una solución válida." },
      { id: "d2", type: "action", label: "Lavar todos los platos a la vez", sub: "Sin iterar", text: "Caos", bubble: "¿Caben?", distractor: true, distractorReason: "No aplica el patrón de iteración uno por uno." },
      { id: "d3", type: "action", label: "Guardar los platos sucios", sub: "Sin lavar", text: "Platos guardados sucios", bubble: "¡Error!", distractor: true, distractorReason: "Guardar sin lavar no satisface el objetivo del algoritmo." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  sec4_stg1_lvl3: {
    id: "sec4_stg1_lvl3", sectionId: "sec4", stageId: "sec4-stage1",
    order: 3, nextLevelId: "sec4_stg2_lvl1",
    title: "Repartir hojas en clase", objective: "Ordena los pasos para repartir una hoja a cada estudiante del salón",
    difficulty: "difícil", gameType: "parsons", points: 240, maxLives: 3,
    successMessage: "¡Todos tienen su hoja! Dominaste la iteración visual.",
    info: {
      topic: "Iteración con contador implícito",
      concepts: ["Contador", "Condición de parada", "Recorrido de lista"],
      introduction: "Cuando repartes una hoja a cada estudiante, tu mente lleva un contador implícito: cuántos quedan. Los bucles for hacen exactamente eso: cuentan iteraciones.",
      tip: "Toma el taco de hojas, verifica si quedan estudiantes sin hoja, entrega una y avanza al siguiente. Al terminar, archiva el taco sobrante.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Tomar el taco de hojas", sub: "Estado inicial", text: "Hojas en mano", bubble: "Listo para repartir" },
      { id: "b2", type: "check", label: "¿Quedan estudiantes sin hoja?", sub: "Condición del bucle", text: "Sí, faltan estudiantes", bubble: "Sigo repartiendo" },
      { id: "b3", type: "action", label: "Entregar una hoja al siguiente estudiante", sub: "Cuerpo del bucle", text: "Hoja entregada", bubble: "Toma tu hoja" },
      { id: "b4", type: "action", label: "Avanzar al siguiente estudiante", sub: "Incremento", text: "Avanzando...", bubble: "Siguiente" },
      { id: "b5", type: "check", label: "¿Recibió la hoja correctamente?", sub: "Verificación interna", text: "Confirmado", bubble: "Perfecto" },
      { id: "b6", type: "result", label: "Guardar las hojas sobrantes", sub: "Fin del bucle", text: "¡Todos tienen hoja!", bubble: "¡Terminé!" },
      { id: "d1", type: "action", label: "Tirar las hojas al aire", sub: "Sin orden", text: "Hojas volando", bubble: "¡No!", distractor: true, distractorReason: "No sigue el proceso iterativo controlado." },
      { id: "d2", type: "action", label: "Entregar todas las hojas a uno solo", sub: "Sin iterar", text: "Un estudiante tiene todo", bubble: "No es justo", distractor: true, distractorReason: "Repartir todo a uno no itera sobre cada estudiante." },
      { id: "d3", type: "action", label: "Comenzar a repartir sin tomar las hojas", sub: "Sin precondición", text: "Manos vacías", bubble: "Error", distractor: true, distractorReason: "Debes tener las hojas antes de poder repartirlas." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 4 · STAGE 2 — Bucles con bloques                   ║
  // ╚══════════════════════════════════════════════════════════╝

  sec4_stg2_lvl1: {
    id: "sec4_stg2_lvl1", sectionId: "sec4", stageId: "sec4-stage2",
    order: 1, nextLevelId: "sec4_stg2_lvl2",
    title: "Contar del 0 al 4", objective: "Arma el bucle for que imprime los números del 0 al 4",
    difficulty: "fácil", gameType: "parsons", points: 120, maxLives: 3,
    successMessage: "¡Bucle perfecto! Python contó del 0 al 4.",
    info: {
      topic: "Bucle for con range()",
      concepts: ["for i in range(n)", "Cuerpo del bucle", "print()"],
      introduction: "En Python, `for i in range(5)` repite el cuerpo 5 veces con i tomando los valores 0, 1, 2, 3, 4. El cuerpo va indentado con 4 espacios.",
      tip: "El bloque `for` va primero, luego el `print` indentado. No hay bloque de cierre explícito en Python.",
    },
    blocks: [
      { id: "b1", type: "loop", label: "for i in range(5):", sub: "Encabezado del bucle", text: "Iniciando bucle...", bubble: "Voy a repetir 5 veces" },
      { id: "b2", type: "print", label: "    print(i)", sub: "Imprimir el contador", text: "0\n1\n2\n3\n4", bubble: "Imprimiendo i" },
      { id: "d1", type: "print", label: "print(i)", sub: "Sin indentación", text: "Error de indentación", bubble: "¡Falta sangría!", distractor: true, distractorReason: "Sin indentación, print(i) queda fuera del bucle y da IndentationError." },
      { id: "d2", type: "loop", label: "for i in range(1, 5):", sub: "Empieza en 1", text: "Iniciando desde 1...", bubble: "Del 1 al 4", distractor: true, distractorReason: "range(1,5) empieza en 1, no en 0 como pide el ejercicio." },
      { id: "d3", type: "loop", label: "while i < 5:", sub: "Bucle while", text: "Bucle while...", bubble: "Otro tipo", distractor: true, distractorReason: "El ejercicio pide un bucle for, no while." },
    ],
    solution: ["b1", "b2"],
  },

  sec4_stg2_lvl2: {
    id: "sec4_stg2_lvl2", sectionId: "sec4", stageId: "sec4-stage2",
    order: 2, nextLevelId: "sec4_stg2_lvl3",
    title: "Tabla del 3", objective: "Arma el bucle for que imprime la tabla de multiplicar del 3 (del 1 al 5)",
    difficulty: "medio", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Tabla del 3 completa! El bucle funcionó perfecto.",
    info: {
      topic: "Bucle for con cálculo interno",
      concepts: ["for i in range(1, 6)", "Expresión en print", "Multiplicación en bucle"],
      introduction: "Puedes combinar el contador del bucle con operaciones matemáticas dentro del print. `print(3 * i)` usa el valor actual de i en cada vuelta.",
      tip: "range(1, 6) genera 1, 2, 3, 4, 5 — exactamente los cinco multiplicadores que necesitas.",
    },
    blocks: [
      { id: "b1", type: "loop", label: "for i in range(1, 6):", sub: "Del 1 al 5", text: "Iniciando tabla...", bubble: "i irá de 1 a 5" },
      { id: "b2", type: "print", label: "    print(3 * i)", sub: "Resultado de la tabla", text: "3\n6\n9\n12\n15", bubble: "3 por i" },
      { id: "d1", type: "loop", label: "for i in range(5):", sub: "Del 0 al 4", text: "Empieza en 0", bubble: "Del 0, no del 1", distractor: true, distractorReason: "range(5) va de 0 a 4; la tabla del 3 debe empezar en 3×1." },
      { id: "d2", type: "print", label: "    print(i * i)", sub: "Cuadrado de i", text: "1\n4\n9\n16\n25", bubble: "i al cuadrado", distractor: true, distractorReason: "i*i calcula cuadrados, no la tabla del 3." },
      { id: "d3", type: "var", label: "    resultado = 3 * i", sub: "Solo asigna", text: "", bubble: "Guarda pero no imprime", distractor: true, distractorReason: "Solo asignar sin imprimir no produce ninguna salida." },
    ],
    solution: ["b1", "b2"],
  },

  sec4_stg2_lvl3: {
    id: "sec4_stg2_lvl3", sectionId: "sec4", stageId: "sec4-stage2",
    order: 3, nextLevelId: "sec4_stg3_lvl1",
    title: "Cuenta regresiva con while", objective: "Arma el bucle while que cuenta de 5 a 1 e imprime '¡Despegue!'",
    difficulty: "difícil", gameType: "parsons", points: 240, maxLives: 3,
    successMessage: "¡Despegue! El bucle while funcionó a la perfección.",
    info: {
      topic: "Bucle while con decremento",
      concepts: ["while condición", "Decremento con -=", "print() fuera del bucle"],
      introduction: "Un bucle while ejecuta su cuerpo mientras la condición sea verdadera. Para evitar un bucle infinito, el cuerpo debe modificar la variable que controla la condición.",
      tip: "Declara contador = 5 antes del while, imprime dentro, decrementa con contador -= 1. El print de '¡Despegue!' va después, sin indentación.",
    },
    blocks: [
      { id: "b1", type: "var", label: "contador = 5", sub: "Inicializar variable", text: "contador = 5", bubble: "Empezamos en 5" },
      { id: "b2", type: "loop", label: "while contador > 0:", sub: "Condición del while", text: "Verificando condición...", bubble: "¿Es mayor que 0?" },
      { id: "b3", type: "print", label: "    print(contador)", sub: "Mostrar cuenta", text: "5\n4\n3\n2\n1", bubble: "Imprimiendo contador" },
      { id: "b4", type: "var", label: "    contador -= 1", sub: "Decrementar", text: "Restando 1...", bubble: "Uno menos" },
      { id: "b5", type: "print", label: "print('¡Despegue!')", sub: "Tras el bucle", text: "¡Despegue!", bubble: "¡A volar!" },
      { id: "d1", type: "var", label: "    contador += 1", sub: "Incrementar", text: "Sumando 1", bubble: "Bucle infinito", distractor: true, distractorReason: "Incrementar contador en lugar de decrementar crea un bucle infinito." },
      { id: "d2", type: "loop", label: "while contador < 0:", sub: "Condición invertida", text: "Nunca entra", bubble: "Condición falsa", distractor: true, distractorReason: "contador empieza en 5, nunca es < 0, así que el bucle no se ejecuta." },
      { id: "d3", type: "print", label: "    print('¡Despegue!')", sub: "Dentro del bucle", text: "¡Despegue! x5", bubble: "Demasiado", distractor: true, distractorReason: "Dentro del bucle se imprimiría '¡Despegue!' 5 veces, no una." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 4 · STAGE 3 — Problemas tipo Parsons               ║
  // ╚══════════════════════════════════════════════════════════╝

  sec4_stg3_lvl1: {
    id: "sec4_stg3_lvl1", sectionId: "sec4", stageId: "sec4-stage3",
    order: 1, nextLevelId: "sec4_stg3_lvl2",
    title: "Suma de los primeros 5 números", objective: "Ordena las líneas para que el programa sume 1+2+3+4+5 e imprima el resultado",
    difficulty: "fácil", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Suma correcta! El resultado es 15.",
    info: {
      topic: "Acumulador en bucle for",
      concepts: ["Variable acumuladora", "for i in range(1, 6)", "print() tras el bucle"],
      introduction: "Un acumulador es una variable que se actualiza en cada vuelta del bucle sumando el valor actual del contador. Se inicializa a 0 antes del bucle.",
      tip: "Orden: inicializar total → encabezado for → sumar i → imprimir total. El print va fuera del bucle.",
    },
    blocks: [
      { id: "b1", type: "var", label: "total = 0", sub: "Inicializar acumulador", text: "total = 0", bubble: "Empiezo en cero" },
      { id: "b2", type: "loop", label: "for i in range(1, 6):", sub: "Del 1 al 5", text: "Iterando 1..5", bubble: "i va de 1 a 5" },
      { id: "b3", type: "var", label: "    total = total + i", sub: "Acumular", text: "Sumando i a total...", bubble: "Voy sumando" },
      { id: "b4", type: "print", label: "print(total)", sub: "Mostrar resultado final", text: "15", bubble: "El total es 15" },
      { id: "d1", type: "print", label: "    print(total)", sub: "Dentro del bucle", text: "0\n1\n3\n6\n10\n15", bubble: "Imprime a mitad", distractor: true, distractorReason: "Imprimir dentro del bucle muestra parciales, no solo el resultado final." },
      { id: "d2", type: "var", label: "    total = i", sub: "Asigna sin acumular", text: "Sobrescribe total", bubble: "Pierdo el acumulado", distractor: true, distractorReason: "Asignar total = i sobreescribe en lugar de acumular." },
      { id: "d3", type: "var", label: "total = 1", sub: "Iniciar en 1", text: "total = 1", bubble: "Empieza en 1", distractor: true, distractorReason: "Iniciar en 1 produce 16 en lugar de 15." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec4_stg3_lvl2: {
    id: "sec4_stg3_lvl2", sectionId: "sec4", stageId: "sec4-stage3",
    order: 2, nextLevelId: "sec4_stg3_lvl3",
    title: "Imprimir pares del 2 al 10", objective: "Ordena las líneas para imprimir sólo los números pares del 2 al 10",
    difficulty: "medio", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡Números pares impresos! 2, 4, 6, 8, 10.",
    info: {
      topic: "Bucle for con range(inicio, fin, paso)",
      concepts: ["range(2, 11, 2)", "Paso en range", "Secuencia de pares"],
      introduction: "range() acepta tres argumentos: range(inicio, fin, paso). Un paso de 2 te da solo los pares. El límite superior es exclusivo, así que para incluir el 10 usas 11.",
      tip: "range(2, 11, 2) genera 2, 4, 6, 8, 10. No necesitas un if dentro del bucle.",
    },
    blocks: [
      { id: "b1", type: "loop", label: "for i in range(2, 11, 2):", sub: "Pares del 2 al 10", text: "Iterando pares...", bubble: "Paso de 2" },
      { id: "b2", type: "print", label: "    print(i)", sub: "Mostrar número par", text: "2\n4\n6\n8\n10", bubble: "Solo pares" },
      { id: "d1", type: "loop", label: "for i in range(2, 10, 2):", sub: "Excluye el 10", text: "Falta el 10", bubble: "Sin el 10", distractor: true, distractorReason: "range(2,10,2) excluye el 10; el límite superior debe ser 11." },
      { id: "d2", type: "loop", label: "for i in range(1, 11, 2):", sub: "Empieza en impar", text: "1\n3\n5\n7\n9", bubble: "Son impares", distractor: true, distractorReason: "Empezar en 1 con paso 2 produce impares, no pares." },
      { id: "d3", type: "condition", label: "    if i % 2 == 0:", sub: "Filtro innecesario", text: "Con filtro", bubble: "No hace falta", distractor: true, distractorReason: "El paso de 2 ya garantiza pares; añadir un if es redundante aquí." },
    ],
    solution: ["b1", "b2"],
  },

  sec4_stg3_lvl3: {
    id: "sec4_stg3_lvl3", sectionId: "sec4", stageId: "sec4-stage3",
    order: 3, nextLevelId: "sec4_stg4_lvl1",
    title: "Búsqueda con while", objective: "Ordena las líneas del programa que busca el primer múltiplo de 7 mayor que 50",
    difficulty: "difícil", gameType: "parsons", points: 260, maxLives: 3,
    successMessage: "¡Encontrado! 56 es el primer múltiplo de 7 mayor que 50.",
    info: {
      topic: "Bucle while con búsqueda",
      concepts: ["while condición compuesta", "Incremento", "Módulo %"],
      introduction: "A veces no sabes cuántas vueltas dará el bucle. Un while permite buscar hasta encontrar algo. El módulo % te dice si un número es divisible.",
      tip: "Empieza en 51, comprueba si n % 7 == 0 en la condición o con un if adentro, incrementa n y rompe o imprime al encontrar.",
    },
    blocks: [
      { id: "b1", type: "var", label: "n = 51", sub: "Mayor que 50", text: "n = 51", bubble: "Empiezo en 51" },
      { id: "b2", type: "loop", label: "while n % 7 != 0:", sub: "Mientras no sea múltiplo", text: "Buscando...", bubble: "¿Es múltiplo de 7?" },
      { id: "b3", type: "var", label: "    n += 1", sub: "Avanzar", text: "n aumenta", bubble: "Siguiente número" },
      { id: "b4", type: "print", label: "print(n)", sub: "Mostrar resultado", text: "56", bubble: "¡56!" },
      { id: "d1", type: "var", label: "n = 50", sub: "No mayor que 50", text: "n = 50", bubble: "50 ya es múltiplo", distractor: true, distractorReason: "50 no es múltiplo de 7 pero no es estrictamente mayor que 50 como pide el enunciado; además 56 sería el resultado correcto empezando en 51." },
      { id: "d2", type: "loop", label: "while n % 7 == 0:", sub: "Condición invertida", text: "Sale al instante", bubble: "Lógica contraria", distractor: true, distractorReason: "Esta condición sale del bucle cuando sí es múltiplo, justo lo contrario de lo necesario." },
      { id: "d3", type: "print", label: "    print(n)", sub: "Dentro del bucle", text: "51\n52\n...", bubble: "Imprime todo", distractor: true, distractorReason: "Imprimir dentro del bucle muestra todos los números probados, no solo el resultado." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 4 · STAGE 4 — Completar código                     ║
  // ╚══════════════════════════════════════════════════════════╝

  sec4_stg4_lvl1: {
    id: "sec4_stg4_lvl1", sectionId: "sec4", stageId: "sec4-stage4",
    order: 1, nextLevelId: "sec4_stg4_lvl2",
    title: "Elegir el range correcto", objective: "Elige el bloque range() que hace que el bucle imprima exactamente 1, 2, 3, 4, 5",
    difficulty: "fácil", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Correcto! range(1, 6) genera exactamente del 1 al 5.",
    info: {
      topic: "Argumento de range()",
      concepts: ["range(inicio, fin)", "Límite exclusivo", "Elegir argumentos correctos"],
      introduction: "El segundo argumento de range(inicio, fin) es exclusivo: range(1, 6) produce 1, 2, 3, 4, 5. Si quieres incluir n, escribe n+1 como límite.",
      tip: "Cuenta los valores que necesitas: 1, 2, 3, 4, 5 — cinco valores empezando en 1. ¿Cuánto necesitas como segundo argumento?",
    },
    blocks: [
      { id: "b1", type: "loop", label: "for i in range(1, 6):", sub: "Del 1 al 5 inclusive", text: "Iterando 1..5", bubble: "Del 1 al 5" },
      { id: "b2", type: "print", label: "    print(i)", sub: "Imprimir i", text: "1\n2\n3\n4\n5", bubble: "Perfecto" },
      { id: "d1", type: "loop", label: "for i in range(1, 5):", sub: "Del 1 al 4", text: "Falta el 5", bubble: "Solo hasta 4", distractor: true, distractorReason: "range(1,5) solo genera 1, 2, 3, 4 — falta el 5." },
      { id: "d2", type: "loop", label: "for i in range(5):", sub: "Del 0 al 4", text: "0\n1\n2\n3\n4", bubble: "Empieza en 0", distractor: true, distractorReason: "range(5) empieza en 0, no en 1 como pide el ejercicio." },
      { id: "d3", type: "loop", label: "for i in range(1, 7):", sub: "Del 1 al 6", text: "Tiene un 6 extra", bubble: "Uno de más", distractor: true, distractorReason: "range(1,7) incluye el 6, que no debe imprimirse." },
    ],
    solution: ["b1", "b2"],
  },

  sec4_stg4_lvl2: {
    id: "sec4_stg4_lvl2", sectionId: "sec4", stageId: "sec4-stage4",
    order: 2, nextLevelId: "sec4_stg4_lvl3",
    title: "Condición del while", objective: "Elige la condición correcta para que el while cuente de 1 a 10 sin pasarse",
    difficulty: "medio", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡Condición exacta! El while se detiene justo en 10.",
    info: {
      topic: "Condición de parada del while",
      concepts: ["while x <= limite", "Diferencia entre < y <=", "Límite inclusivo"],
      introduction: "La condición `while x <= 10` incluye el 10; `while x < 10` lo excluye. Elegir mal la comparación produce off-by-one errors — uno de los errores más comunes.",
      tip: "Pregúntate: ¿quieres imprimir el 10? Si sí, usa <=. Si no, usa <.",
    },
    blocks: [
      { id: "b1", type: "var", label: "x = 1", sub: "Iniciar contador", text: "x = 1", bubble: "Empiezo en 1" },
      { id: "b2", type: "loop", label: "while x <= 10:", sub: "Incluye el 10", text: "Iterando 1..10", bubble: "Hasta el 10 inclusive" },
      { id: "b3", type: "print", label: "    print(x)", sub: "Imprimir x", text: "1\n2\n...\n10", bubble: "Imprimiendo x" },
      { id: "b4", type: "var", label: "    x += 1", sub: "Incrementar", text: "x aumenta", bubble: "+1 cada vez" },
      { id: "d1", type: "loop", label: "while x < 10:", sub: "Excluye el 10", text: "Solo hasta 9", bubble: "Falta el 10", distractor: true, distractorReason: "x < 10 detiene el bucle antes de imprimir el 10." },
      { id: "d2", type: "loop", label: "while x < 11:", sub: "Equivalente a <=10", text: "Correcto igual", bubble: "También funciona", distractor: true, distractorReason: "Aunque da el mismo resultado, x < 11 no es la forma más clara ni la pedida." },
      { id: "d3", type: "loop", label: "while x >= 1:", sub: "Nunca para", text: "Bucle infinito", bubble: "¡Peligro!", distractor: true, distractorReason: "x >= 1 siempre es verdadero cuando x aumenta, generando un bucle infinito." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec4_stg4_lvl3: {
    id: "sec4_stg4_lvl3", sectionId: "sec4", stageId: "sec4-stage4",
    order: 3, nextLevelId: "sec4_stg5_lvl1",
    title: "Incremento correcto", objective: "Elige el incremento correcto para que el while imprima 0, 5, 10, 15, 20",
    difficulty: "difícil", gameType: "parsons", points: 260, maxLives: 3,
    successMessage: "¡Incremento correcto! El paso de 5 produce exactamente esa secuencia.",
    info: {
      topic: "Paso/incremento del while",
      concepts: ["Incremento variable", "x += paso", "Secuencia aritmética"],
      introduction: "El incremento determina cada cuánto avanza el contador. Con x += 5 y while x <= 20 obtienes 0, 5, 10, 15, 20 — una progresión aritmética de razón 5.",
      tip: "Mira la diferencia entre términos consecutivos: 5-0=5. Ese es tu paso. Verifica también cuándo debe detenerse: en 20.",
    },
    blocks: [
      { id: "b1", type: "var", label: "x = 0", sub: "Iniciar en 0", text: "x = 0", bubble: "Arranco en 0" },
      { id: "b2", type: "loop", label: "while x <= 20:", sub: "Hasta el 20", text: "Iterando...", bubble: "Hasta 20" },
      { id: "b3", type: "print", label: "    print(x)", sub: "Mostrar x", text: "0\n5\n10\n15\n20", bubble: "Imprimiendo x" },
      { id: "b4", type: "var", label: "    x += 5", sub: "Paso de 5", text: "x sube 5", bubble: "+5 cada vez" },
      { id: "d1", type: "var", label: "    x += 1", sub: "Paso de 1", text: "0 1 2 ... 20", bubble: "Demasiados", distractor: true, distractorReason: "Un paso de 1 imprime todos los enteros del 0 al 20, no solo los múltiplos de 5." },
      { id: "d2", type: "var", label: "    x += 10", sub: "Paso de 10", text: "0\n10\n20", bubble: "Faltan valores", distractor: true, distractorReason: "Un paso de 10 omite el 5 y el 15." },
      { id: "d3", type: "var", label: "    x -= 5", sub: "Decremento", text: "Bucle infinito", bubble: "Va hacia atrás", distractor: true, distractorReason: "Decrementar cuando la condición es x <= 20 crea un bucle infinito." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 4 · STAGE 5 — Depuración de bucles                 ║
  // ╚══════════════════════════════════════════════════════════╝

  sec4_stg5_lvl1: {
    id: "sec4_stg5_lvl1", sectionId: "sec4", stageId: "sec4-stage5",
    order: 1, nextLevelId: "sec4_stg5_lvl2",
    title: "Off-by-one en range", objective: "El bucle debe imprimir del 1 al 6 pero falla. Reemplaza el bloque incorrecto con el correcto",
    difficulty: "fácil", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Error corregido! range(1, 7) incluye el 6.",
    info: {
      topic: "Off-by-one error en range()",
      concepts: ["Límite exclusivo de range", "Off-by-one", "Depuración"],
      introduction: "El error off-by-one ocurre cuando el límite está un valor por encima o por debajo del correcto. En range(), el segundo argumento siempre queda fuera.",
      tip: "Si quieres llegar hasta N inclusive, escribe range(inicio, N+1). Para incluir el 6, necesitas range(1, 7).",
    },
    blocks: [
      { id: "b1", type: "loop", label: "for i in range(1, 7):", sub: "Incluye el 6 ✓", text: "Iterando 1..6", bubble: "Hasta el 6" },
      { id: "b2", type: "print", label: "    print(i)", sub: "Imprimir i", text: "1\n2\n3\n4\n5\n6", bubble: "¡Correcto!" },
      { id: "d1", type: "loop", label: "for i in range(1, 6):", sub: "Solo hasta 5 ✗", text: "1\n2\n3\n4\n5", bubble: "Falta el 6", distractor: true, distractorReason: "range(1,6) excluye el 6 — es el bug que se debe corregir." },
      { id: "d2", type: "loop", label: "for i in range(1, 8):", sub: "Llega hasta 7 ✗", text: "Tiene un 7 extra", bubble: "Uno de más", distractor: true, distractorReason: "range(1,8) incluye el 7, que no debe imprimirse." },
      { id: "d3", type: "loop", label: "for i in range(6):", sub: "Del 0 al 5 ✗", text: "0\n1\n2\n3\n4\n5", bubble: "Empieza en 0", distractor: true, distractorReason: "range(6) empieza en 0 y llega al 5, dos errores a la vez." },
    ],
    solution: ["b1", "b2"],
  },

  sec4_stg5_lvl2: {
    id: "sec4_stg5_lvl2", sectionId: "sec4", stageId: "sec4-stage5",
    order: 2, nextLevelId: "sec4_stg5_lvl3",
    title: "Condición off-by-one en while", objective: "El while debe contar desde 0 hasta 5 inclusive. Corrige la condición equivocada",
    difficulty: "medio", gameType: "parsons", points: 220, maxLives: 3,
    successMessage: "¡Condición correcta! while x <= 5 incluye el 5.",
    info: {
      topic: "Off-by-one en while",
      concepts: ["while x <= n vs while x < n", "Inclusión del límite", "Comparación de operadores"],
      introduction: "while x < 5 detiene el bucle cuando x llega a 5 sin procesarlo. while x <= 5 procesa también el 5. Un solo carácter (el =) marca la diferencia.",
      tip: "Prueba mentalmente: cuando x = 5, ¿la condición es verdadera? Con <= sí; con < no.",
    },
    blocks: [
      { id: "b1", type: "var", label: "x = 0", sub: "Iniciar contador", text: "x = 0", bubble: "Empiezo en 0" },
      { id: "b2", type: "loop", label: "while x <= 5:", sub: "Incluye el 5 ✓", text: "Iterando 0..5", bubble: "Hasta el 5 inclusive" },
      { id: "b3", type: "print", label: "    print(x)", sub: "Imprimir x", text: "0\n1\n2\n3\n4\n5", bubble: "Con el 5" },
      { id: "b4", type: "var", label: "    x += 1", sub: "Incrementar", text: "x sube 1", bubble: "+1" },
      { id: "d1", type: "loop", label: "while x < 5:", sub: "Excluye el 5 ✗", text: "0\n1\n2\n3\n4", bubble: "Falta el 5", distractor: true, distractorReason: "while x < 5 termina antes de imprimir el 5 — es el bug original." },
      { id: "d2", type: "loop", label: "while x < 6:", sub: "Equivale a <= 5", text: "0..5 también", bubble: "Funciona igual", distractor: true, distractorReason: "Aunque da el mismo resultado numérico, no es la forma canónica pedida." },
      { id: "d3", type: "var", label: "x = 1", sub: "Iniciar en 1", text: "x = 1", bubble: "Falta el 0", distractor: true, distractorReason: "Iniciar en 1 omite el 0 del resultado esperado." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec4_stg5_lvl3: {
    id: "sec4_stg5_lvl3", sectionId: "sec4", stageId: "sec4-stage5",
    order: 3, nextLevelId: "sec4_stg6_lvl1",
    title: "Bucle infinito por incremento faltante", objective: "El while nunca termina. Encuentra y coloca el bloque que falta para corregirlo",
    difficulty: "difícil", gameType: "parsons", points: 280, maxLives: 3,
    successMessage: "¡Bug arreglado! Sin incremento, el bucle no puede terminar.",
    info: {
      topic: "Bucle infinito por incremento faltante",
      concepts: ["Bucle infinito", "Variable de control", "Modificación en el cuerpo"],
      introduction: "Un while se vuelve infinito cuando el cuerpo nunca cambia la variable de la condición. Si `n` siempre es 1 y la condición es `n < 10`, el bucle nunca termina.",
      tip: "Busca el bloque que incrementa n. Sin él, n nunca llega a 10 y el bucle se ejecuta para siempre.",
    },
    blocks: [
      { id: "b1", type: "var", label: "n = 1", sub: "Iniciar variable", text: "n = 1", bubble: "Empiezo en 1" },
      { id: "b2", type: "loop", label: "while n < 10:", sub: "Condición correcta", text: "Verificando...", bubble: "¿n es menor que 10?" },
      { id: "b3", type: "print", label: "    print(n)", sub: "Imprimir n", text: "1\n2\n...\n9", bubble: "Imprimiendo n" },
      { id: "b4", type: "var", label: "    n += 1", sub: "Incrementar — clave ✓", text: "n sube 1", bubble: "Sin esto, bucle infinito" },
      { id: "d1", type: "var", label: "    n = 1", sub: "Reiniciar dentro del bucle", text: "Siempre n=1", bubble: "¡Bucle infinito!", distractor: true, distractorReason: "Reiniciar n a 1 dentro del bucle hace que nunca avance hacia 10." },
      { id: "d2", type: "var", label: "    n -= 1", sub: "Decrementar", text: "n baja siempre", bubble: "Va hacia atrás", distractor: true, distractorReason: "Decrementar n aleja el valor de 10, generando un bucle infinito." },
      { id: "d3", type: "condition", label: "    if n == 10: break", sub: "Break manual", text: "Para en 10", bubble: "Funciona, pero...", distractor: true, distractorReason: "Un break funciona pero es innecesario si se usa el incremento correcto; además no es el patrón enseñado." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 4 · STAGE 6 — Retos avanzados                      ║
  // ╚══════════════════════════════════════════════════════════╝

  sec4_stg6_lvl1: {
    id: "sec4_stg6_lvl1", sectionId: "sec4", stageId: "sec4-stage6",
    order: 1, nextLevelId: "sec4_stg6_lvl2",
    title: "Suma de múltiplos de 3", objective: "Arma el programa que suma todos los múltiplos de 3 entre 1 y 30 e imprime el resultado",
    difficulty: "fácil", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Suma correcta! 3+6+9+...+30 = 165.",
    info: {
      topic: "Acumulador con range de paso",
      concepts: ["range(3, 31, 3)", "Acumulador", "Múltiplos con range"],
      introduction: "Puedes obtener todos los múltiplos de 3 hasta 30 usando range(3, 31, 3). Esto evita la necesidad de un if para filtrar: el paso ya selecciona solo los múltiplos.",
      tip: "Inicializa el acumulador en 0, usa range(3, 31, 3) y suma i en cada vuelta. Imprime el total al finalizar el bucle.",
    },
    blocks: [
      { id: "b1", type: "var", label: "suma = 0", sub: "Inicializar acumulador", text: "suma = 0", bubble: "Acumulador listo" },
      { id: "b2", type: "loop", label: "for i in range(3, 31, 3):", sub: "Múltiplos de 3 hasta 30", text: "Iterando múltiplos de 3...", bubble: "3, 6, 9... 30" },
      { id: "b3", type: "var", label: "    suma += i", sub: "Acumular múltiplo", text: "Sumando i a suma...", bubble: "Voy sumando" },
      { id: "b4", type: "print", label: "print(suma)", sub: "Resultado final", text: "165", bubble: "¡165!" },
      { id: "d1", type: "loop", label: "for i in range(3, 30, 3):", sub: "Excluye el 30", text: "Falta el 30", bubble: "Sin el 30", distractor: true, distractorReason: "range(3,30,3) excluye el 30; se necesita 31 como límite." },
      { id: "d2", type: "var", label: "    suma = i", sub: "Asigna sin acumular", text: "Sobrescribe", bubble: "Pierde el acumulado", distractor: true, distractorReason: "Asignar suma = i sobreescribe el acumulado en cada vuelta." },
      { id: "d3", type: "print", label: "    print(suma)", sub: "Imprime parciales", text: "3\n9\n18\n...", bubble: "Parciales, no total", distractor: true, distractorReason: "Imprimir dentro del bucle muestra sumas parciales, no el total final." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec4_stg6_lvl2: {
    id: "sec4_stg6_lvl2", sectionId: "sec4", stageId: "sec4-stage6",
    order: 2, nextLevelId: "sec4_stg6_lvl3",
    title: "Encontrar el máximo", objective: "Arma el programa que recorre los números 4, 7, 2, 9, 1 y encuentra el mayor usando un bucle",
    difficulty: "medio", gameType: "parsons", points: 220, maxLives: 3,
    successMessage: "¡Máximo encontrado! El valor más alto es 9.",
    info: {
      topic: "Búsqueda del máximo con for",
      concepts: ["Variable máximo", "Comparación en bucle", "if dentro de for"],
      introduction: "Para encontrar el máximo sin usar max(), inicializa una variable con el primer elemento y recorre el resto comparando. Si el elemento actual supera al máximo guardado, actualízalo.",
      tip: "Inicializa maximo con el primer valor de la lista. Luego, en cada vuelta, si num > maximo: maximo = num.",
    },
    blocks: [
      { id: "b1", type: "var", label: "numeros = [4, 7, 2, 9, 1]", sub: "Lista de valores", text: "Lista creada", bubble: "5 números" },
      { id: "b2", type: "var", label: "maximo = numeros[0]", sub: "Iniciar con el primero", text: "maximo = 4", bubble: "Empiezo en 4" },
      { id: "b3", type: "loop", label: "for num in numeros:", sub: "Recorrer la lista", text: "Iterando lista...", bubble: "Revisando cada uno" },
      { id: "b4", type: "condition", label: "    if num > maximo:", sub: "¿Es mayor?", text: "Comparando...", bubble: "¿Nuevo máximo?" },
      { id: "b5", type: "var", label: "        maximo = num", sub: "Actualizar máximo", text: "maximo actualizado", bubble: "¡Nuevo máximo!" },
      { id: "b6", type: "print", label: "print(maximo)", sub: "Resultado", text: "9", bubble: "¡El máximo es 9!" },
      { id: "d1", type: "var", label: "maximo = 0", sub: "Iniciar en 0", text: "maximo = 0", bubble: "No usa el primero", distractor: true, distractorReason: "Iniciar en 0 funciona aquí pero es una práctica incorrecta para listas con negativos." },
      { id: "d2", type: "condition", label: "    if num < maximo:", sub: "Busca el mínimo", text: "Busca menor", bubble: "Eso es el mínimo", distractor: true, distractorReason: "num < maximo busca el mínimo, no el máximo." },
      { id: "d3", type: "print", label: "    print(maximo)", sub: "Imprime en cada vuelta", text: "4\n7\n7\n9\n9", bubble: "Muestra el proceso", distractor: true, distractorReason: "Imprimir dentro del bucle muestra el máximo parcial en cada iteración, no solo el final." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  sec4_stg6_lvl3: {
    id: "sec4_stg6_lvl3", sectionId: "sec4", stageId: "sec4-stage6",
    order: 3, nextLevelId: null,
    title: "Contar vocales", objective: "Arma el programa que recorre la cadena 'murcielago' y cuenta cuántas vocales tiene",
    difficulty: "difícil", gameType: "parsons", points: 280, maxLives: 3,
    successMessage: "¡Genial! 'murcielago' tiene 5 vocales. Dominas los bucles en Python.",
    info: {
      topic: "Bucle for sobre cadena de texto",
      concepts: ["for letra in cadena", "Operador in con string", "Contador de coincidencias"],
      introduction: "En Python puedes iterar sobre una cadena de texto carácter por carácter con `for letra in cadena`. Combinado con un if y el operador `in`, puedes contar cuántas letras pertenecen a un conjunto.",
      tip: "Define la cadena de vocales como 'aeiou'. En cada vuelta, comprueba si la letra actual está en ese string. Si está, suma 1 al contador.",
    },
    blocks: [
      { id: "b1", type: "var", label: "palabra = 'murcielago'", sub: "Cadena a analizar", text: "palabra lista", bubble: "Analizando 'murcielago'" },
      { id: "b2", type: "var", label: "vocales = 'aeiou'", sub: "Referencia de vocales", text: "vocales = 'aeiou'", bubble: "Las 5 vocales" },
      { id: "b3", type: "var", label: "contador = 0", sub: "Iniciar contador", text: "contador = 0", bubble: "Empiezo en 0" },
      { id: "b4", type: "loop", label: "for letra in palabra:", sub: "Recorrer cada letra", text: "Iterando letras...", bubble: "Letra a letra" },
      { id: "b5", type: "condition", label: "    if letra in vocales:", sub: "¿Es vocal?", text: "Comprobando...", bubble: "¿Vocal?" },
      { id: "b6", type: "var", label: "        contador += 1", sub: "Contar vocal", text: "Una vocal más", bubble: "+1" },
      { id: "b7", type: "print", label: "print(contador)", sub: "Mostrar total", text: "5", bubble: "¡5 vocales!" },
      { id: "d1", type: "condition", label: "    if letra not in vocales:", sub: "Cuenta consonantes", text: "Cuenta consonantes", bubble: "Lógica invertida", distractor: true, distractorReason: "not in cuenta consonantes, no vocales." },
      { id: "d2", type: "var", label: "        contador = 1", sub: "Reinicia a 1", text: "Siempre queda en 1", bubble: "No acumula", distractor: true, distractorReason: "Asignar contador = 1 en lugar de += 1 sobreescribe el conteo." },
      { id: "d3", type: "print", label: "    print(contador)", sub: "Imprime en cada vuelta", text: "0\n0\n1\n2\n2\n3\n3\n3\n4\n5", bubble: "Muestra el proceso", distractor: true, distractorReason: "Imprimir dentro del bucle muestra el contador parcial, no el total al final." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
  },
