// ── Local "database" — mirrors Firestore document structure ──
// Key = document ID, Value = document fields

export const levelsDB = {

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 1 · STAGE 1 — Ordenamiento de pasos               ║
  // ╚══════════════════════════════════════════════════════════╝

  sec1_stg1_lvl1: {
    id: "sec1_stg1_lvl1", sectionId: "sec1", stageId: "sec1-stage1",
    order: 1, nextLevelId: "sec1_stg1_lvl2",
    title: "Preparar un cereal", objective: "Ordena los pasos para preparar un cereal",
    difficulty: "fácil", gameType: "parsons", points: 100, maxLives: 3,
    successMessage: "¡Algoritmo perfecto! Ya puedes desayunar.",
    info: {
      topic: "Secuencia lógica",
      concepts: ["Algoritmo", "Orden secuencial", "Pasos finitos"],
      introduction: "Un algoritmo es una secuencia ordenada de pasos sin ambigüedad para resolver una tarea. Si cambias el orden, el resultado cambia.",
      tip: "Piensa qué objeto necesitas tener primero antes de servir cualquier ingrediente y descarta los pasos opcionales innecesarios.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Tomar un tazón", sub: "Paso inicial", text: "Tazón listo", bubble: "Primero el tazón" },
      { id: "b2", type: "action", label: "Servir el cereal", sub: "Verter cereal en el tazón", text: "Cereal servido", bubble: "Cereal listo" },
      { id: "b3", type: "action", label: "Agregar la leche", sub: "Verter leche sobre el cereal", text: "Leche agregada", bubble: "Con leche" },
      { id: "b4", type: "result", label: "Comer el cereal", sub: "Resultado final", text: "¡A comer!", bubble: "¡Buen provecho!" },
      { id: "d1", type: "action", label: "Calentar la leche", sub: "Paso opcional", text: "Leche caliente", bubble: "Hmm...", distractor: true, distractorReason: "Calentar la leche es un paso extra que no forma parte del algoritmo básico." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec1_stg1_lvl2: {
    id: "sec1_stg1_lvl2", sectionId: "sec1", stageId: "sec1-stage1",
    order: 2, nextLevelId: "sec1_stg1_lvl3",
    title: "Enviar un mensaje", objective: "Ordena los pasos para enviar un mensaje de texto",
    difficulty: "fácil", gameType: "parsons", points: 100, maxLives: 3,
    successMessage: "¡Mensaje enviado correctamente!",
    info: {
      topic: "Secuencia lógica",
      concepts: ["Precondiciones", "Flujo secuencial", "Distractores"],
      introduction: "En programación cada acción depende de que la anterior se haya cumplido (por ejemplo, abrir la app antes de elegir un contacto).",
      tip: "Sigue el flujo natural en el celular: desbloquear → abrir app → elegir destinatario → redactar → enviar.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Desbloquear el teléfono", sub: "Paso inicial", text: "Teléfono desbloqueado", bubble: "Listo" },
      { id: "b2", type: "action", label: "Abrir la app de mensajes", sub: "Buscar la aplicación", text: "App abierta", bubble: "Abriendo..." },
      { id: "b3", type: "action", label: "Seleccionar un contacto", sub: "Elegir destinatario", text: "Contacto seleccionado", bubble: "¿A quién?" },
      { id: "b4", type: "action", label: "Escribir el mensaje", sub: "Redactar texto", text: "Mensaje escrito", bubble: "Escribiendo..." },
      { id: "b5", type: "result", label: "Presionar Enviar", sub: "Resultado final", text: "Mensaje enviado", bubble: "¡Enviado!" },
      { id: "d1", type: "action", label: "Tomar una foto", sub: "Usar la cámara", text: "Foto tomada", bubble: "¿Una foto?", distractor: true, distractorReason: "Tomar una foto no es necesario para enviar un mensaje de texto." },
      { id: "d2", type: "action", label: "Hacer una llamada", sub: "Llamar al contacto", text: "Llamando...", bubble: "Ring ring", distractor: true, distractorReason: "Hacer una llamada ejecuta otra acción distinta a enviar un mensaje." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  sec1_stg1_lvl3: {
    id: "sec1_stg1_lvl3", sectionId: "sec1", stageId: "sec1-stage1",
    order: 3, nextLevelId: "sec1_stg2_lvl1",
    title: "Preparar la mochila", objective: "Ordena los pasos para alistar tu mochila para clase",
    difficulty: "medio", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Mochila lista para un gran día!",
    info: {
      topic: "Planificación y verificación",
      concepts: ["Entrada de datos", "Validación", "Resultado"],
      introduction: "Antes de ejecutar una tarea conviene consultar la información necesaria (el horario) y al final verificar que todo esté completo.",
      tip: "Empieza revisando el horario para saber qué sacar, luego empaca, verifica al final y cierra la mochila.",
    },
    blocks: [
      { id: "b1", type: "check", label: "Revisar el horario de clases", sub: "Verificación", text: "Horario revisado", bubble: "¿Qué toca hoy?" },
      { id: "b2", type: "action", label: "Sacar los cuadernos necesarios", sub: "Seleccionar materiales", text: "Cuadernos listos", bubble: "Estos necesito" },
      { id: "b3", type: "action", label: "Guardar los cuadernos en la mochila", sub: "Empacar", text: "Cuadernos guardados", bubble: "Empacando" },
      { id: "b4", type: "action", label: "Agregar estuche y lápices", sub: "Material de escritura", text: "Estuche listo", bubble: "¡Lápices!" },
      { id: "b5", type: "check", label: "Verificar que no falte nada", sub: "Verificación final", text: "Todo completo", bubble: "Revisando..." },
      { id: "b6", type: "result", label: "Cerrar la mochila", sub: "Resultado final", text: "¡Lista!", bubble: "¡Vámonos!" },
      { id: "d1", type: "action", label: "Guardar juguetes", sub: "Entretenimiento", text: "Juguetes guardados", bubble: "¿Juguetes?", distractor: true, distractorReason: "No corresponde a los materiales necesarios para clase." },
      { id: "d2", type: "action", label: "Empacar la almohada", sub: "Para dormir", text: "Almohada lista", bubble: "Zzz...", distractor: true, distractorReason: "Una almohada no es un material de clase." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 1 · STAGE 2 — Completar algoritmos simples         ║
  // ╚══════════════════════════════════════════════════════════╝

  sec1_stg2_lvl1: {
    id: "sec1_stg2_lvl1", sectionId: "sec1", stageId: "sec1-stage2",
    order: 1, nextLevelId: "sec1_stg2_lvl2",
    title: "Cruzar la calle", objective: "Completa el algoritmo para cruzar la calle de forma segura",
    difficulty: "fácil", gameType: "parsons", points: 120, maxLives: 3,
    successMessage: "¡Cruzaste de forma segura!",
    info: {
      topic: "Validación previa",
      concepts: ["Comprobación", "Seguridad lógica", "Flujo"],
      introduction: "Antes de realizar una acción crítica, un buen algoritmo verifica las condiciones del entorno.",
      tip: "Primero ubícate en el cruce, haz las comprobaciones (izquierda, derecha, semáforo) y solo al final cruza caminando.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Llegar al cruce peatonal", sub: "Ubicarse", text: "En el cruce", bubble: "Aquí es" },
      { id: "b2", type: "check", label: "Mirar a la izquierda", sub: "Verificar tráfico", text: "Izquierda despejada", bubble: "Mirando..." },
      { id: "b3", type: "check", label: "Mirar a la derecha", sub: "Verificar tráfico", text: "Derecha despejada", bubble: "¿Viene algo?" },
      { id: "b4", type: "check", label: "Esperar luz verde del semáforo", sub: "Señal de paso", text: "Luz verde", bubble: "¡Verde!" },
      { id: "b5", type: "result", label: "Cruzar caminando", sub: "Resultado final", text: "Calle cruzada", bubble: "¡Listo!" },
      { id: "d1", type: "action", label: "Correr rápidamente", sub: "Cruzar corriendo", text: "Corriendo", bubble: "¡Peligro!", distractor: true, distractorReason: "Correr sin control aumenta el riesgo de accidente." },
      { id: "d2", type: "action", label: "Cruzar con los ojos cerrados", sub: "Sin mirar", text: "...", bubble: "Mala idea", distractor: true, distractorReason: "Cruzar sin verificar el entorno rompe la condición de seguridad." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  sec1_stg2_lvl2: {
    id: "sec1_stg2_lvl2", sectionId: "sec1", stageId: "sec1-stage2",
    order: 2, nextLevelId: "sec1_stg2_lvl3",
    title: "Preparar un sándwich", objective: "Completa los pasos para hacer un sándwich",
    difficulty: "medio", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Un sándwich delicioso!",
    info: {
      topic: "Construcción incremental",
      concepts: ["Secuencia", "Descarte de distractores", "Estado final"],
      introduction: "Cuando construyes una solución paso a paso, los elementos internos van antes de cerrar y entregar el resultado.",
      tip: "Coloca primero el pan y la mantequilla, luego los ingredientes del relleno (jamón/queso y vegetales), cierra y corta.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Sacar dos rebanadas de pan", sub: "Ingrediente base", text: "Pan listo", bubble: "Pan" },
      { id: "b2", type: "action", label: "Untar mantequilla en el pan", sub: "Preparar base", text: "Pan untado", bubble: "Untando" },
      { id: "b3", type: "action", label: "Colocar jamón y queso", sub: "Agregar relleno", text: "Relleno puesto", bubble: "¡Jamón!" },
      { id: "b4", type: "action", label: "Poner lechuga y tomate", sub: "Vegetales frescos", text: "Vegetales puestos", bubble: "Fresquito" },
      { id: "b5", type: "action", label: "Cerrar con la otra rebanada", sub: "Tapar el sándwich", text: "Sándwich cerrado", bubble: "Casi listo" },
      { id: "b6", type: "result", label: "Cortar a la mitad y servir", sub: "Resultado final", text: "¡Listo para comer!", bubble: "¡Provecho!" },
      { id: "d1", type: "action", label: "Poner helado dentro", sub: "¿Helado?", text: "Helado puesto", bubble: "¿Seguro?", distractor: true, distractorReason: "El helado no corresponde a un sándwich tradicional." },
      { id: "d2", type: "action", label: "Meter al horno 2 horas", sub: "Cocción larga", text: "Horneando...", bubble: "No hace falta", distractor: true, distractorReason: "2 horas en el horno quemaría el sándwich." },
      { id: "d3", type: "action", label: "Agregar salsa de chocolate", sub: "Dulce", text: "Chocolate puesto", bubble: "Mmm no", distractor: true, distractorReason: "La salsa de chocolate es un distractor fuera de contexto." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  sec1_stg2_lvl3: {
    id: "sec1_stg2_lvl3", sectionId: "sec1", stageId: "sec1-stage2",
    order: 3, nextLevelId: "sec1_stg3_lvl1",
    title: "Buscar un libro en la biblioteca", objective: "Ordena el algoritmo para encontrar un libro",
    difficulty: "medio", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Libro encontrado! A leer se ha dicho.",
    info: {
      topic: "Búsqueda y registro",
      concepts: ["Consulta", "Localización", "Registro"],
      introduction: "Así como un programa busca un dato antes de usarlo, en una biblioteca primero consultas el catálogo para obtener la ubicación exacta.",
      tip: "Llega a la biblioteca, consulta el catálogo antes de ir al estante, toma el libro y regístralo en el mostrador.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Ir a la biblioteca", sub: "Desplazarse", text: "En la biblioteca", bubble: "Llegué" },
      { id: "b2", type: "check", label: "Buscar en el catálogo digital", sub: "Consultar sistema", text: "Libro localizado", bubble: "¡Lo encontré!" },
      { id: "b3", type: "action", label: "Ir al estante indicado", sub: "Ubicar sección", text: "En el estante", bubble: "Sección correcta" },
      { id: "b4", type: "action", label: "Tomar el libro", sub: "Seleccionar", text: "Libro en mano", bubble: "¡Este es!" },
      { id: "b5", type: "action", label: "Llevar al mostrador de préstamo", sub: "Registrar", text: "En el mostrador", bubble: "Para llevarlo" },
      { id: "b6", type: "result", label: "Registrar el préstamo y salir", sub: "Resultado final", text: "Libro prestado", bubble: "¡A leer!" },
      { id: "d1", type: "action", label: "Arrancar una página", sub: "Dañar el libro", text: "Página rota", bubble: "¡No hagas eso!", distractor: true, distractorReason: "Dañar el recurso no resuelve el proceso de préstamo." },
      { id: "d2", type: "action", label: "Esconder el libro", sub: "Ocultar", text: "Libro escondido", bubble: "Eso no está bien", distractor: true, distractorReason: "Ocultar el libro impide completar el registro del préstamo." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 1 · STAGE 3 — Identificar errores lógicos         ║
  // ╚══════════════════════════════════════════════════════════╝

  sec1_stg3_lvl1: {
    id: "sec1_stg3_lvl1", sectionId: "sec1", stageId: "sec1-stage3",
    order: 1, nextLevelId: "sec1_stg3_lvl2",
    title: "La receta equivocada", objective: "Hay pasos incorrectos. Selecciona solo los correctos y ordénalos",
    difficulty: "medio", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Detectaste los errores como un verdadero explorador!",
    info: {
      topic: "Errores lógicos",
      concepts: ["Depuración lógica", "Dependencia de pasos"],
      introduction: "Un error lógico ocurre cuando una instrucción está fuera de lugar o parte de un estado incorrecto, aunque parezca válida por sí sola.",
      tip: "Descarta los pasos que colan antes de cocinar, usan agua fría o congelan la pasta. El agua debe hervir antes de echar la pasta.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Hervir agua en una olla", sub: "Calentar agua", text: "Agua hirviendo", bubble: "Calentando" },
      { id: "b2", type: "action", label: "Agregar la pasta al agua", sub: "Cocinar pasta", text: "Pasta en el agua", bubble: "Al agua" },
      { id: "b3", type: "check", label: "Esperar 10 minutos", sub: "Tiempo de cocción", text: "Pasta lista", bubble: "Paciencia" },
      { id: "b4", type: "action", label: "Colar la pasta", sub: "Escurrir agua", text: "Pasta colada", bubble: "Sin agua" },
      { id: "b5", type: "result", label: "Servir con salsa", sub: "Resultado final", text: "¡A comer!", bubble: "¡Rico!" },
      { id: "d1", type: "action", label: "Agregar la pasta sin hervir el agua", sub: "Agua fría", text: "No se cocina", bubble: "Error lógico", distractor: true, distractorReason: "Error lógico: la pasta necesita agua hirviendo para cocinarse." },
      { id: "d2", type: "action", label: "Colar la pasta antes de cocinarla", sub: "Sin sentido", text: "Nada que colar", bubble: "¿Antes?", distractor: true, distractorReason: "Error lógico: no puedes colar la pasta antes de hervirla." },
      { id: "d3", type: "action", label: "Congelar la pasta caliente", sub: "Cambio brusco", text: "Pasta congelada", bubble: "No tiene sentido", distractor: true, distractorReason: "Congelar la pasta contradice el objetivo de servirla." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  sec1_stg3_lvl2: {
    id: "sec1_stg3_lvl2", sectionId: "sec1", stageId: "sec1-stage3",
    order: 2, nextLevelId: "sec1_stg3_lvl3",
    title: "Rutina matutina confusa", objective: "Encuentra los pasos correctos de la rutina matutina",
    difficulty: "medio", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Rutina perfecta! Listo para el día.",
    info: {
      topic: "Precondiciones de estado",
      concepts: ["Estado inicial", "Coherencia secuencial"],
      introduction: "Todo algoritmo parte de un estado inicial (estar dormido) y lo transforma paso a paso hasta el estado final (salir de casa).",
      tip: "Revisa que cada paso sea físicamente posible respecto al anterior: despertar → higiene → vestirse → desayunar → salir.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Sonar la alarma y despertar", sub: "Inicio del día", text: "Despierto", bubble: "Buenos días" },
      { id: "b2", type: "action", label: "Lavarse la cara y los dientes", sub: "Higiene", text: "Cara limpia", bubble: "Fresquito" },
      { id: "b3", type: "action", label: "Vestirse con ropa limpia", sub: "Prepararse", text: "Vestido", bubble: "Listo" },
      { id: "b4", type: "action", label: "Desayunar", sub: "Alimentarse", text: "Desayuno hecho", bubble: "Energía" },
      { id: "b5", type: "result", label: "Salir de casa", sub: "Resultado final", text: "¡En camino!", bubble: "¡Vámonos!" },
      { id: "d1", type: "action", label: "Vestirse antes de despertar", sub: "Imposible", text: "¿Dormido?", bubble: "Error lógico", distractor: true, distractorReason: "Error lógico: no es posible vestirse antes de haber despertado." },
      { id: "d2", type: "action", label: "Salir sin vestirse", sub: "Inadecuado", text: "Sin ropa", bubble: "¡No!", distractor: true, distractorReason: "Falta el paso previo obligatorio de vestirse." },
      { id: "d3", type: "action", label: "Desayunar acostado", sub: "Aún no despierto", text: "En la cama", bubble: "Hmm...", distractor: true, distractorReason: "No sigue la secuencia lógica de higiene y preparación." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  sec1_stg3_lvl3: {
    id: "sec1_stg3_lvl3", sectionId: "sec1", stageId: "sec1-stage3",
    order: 3, nextLevelId: "sec1_stg4_lvl1",
    title: "El proceso de compra", objective: "Identifica los pasos correctos para comprar en una tienda",
    difficulty: "difícil", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡Compra exitosa! Gran pensamiento lógico.",
    info: {
      topic: "Flujo transaccional",
      concepts: ["Proceso de compra", "Validación de pago", "Errores de orden"],
      introduction: "En sistemas reales (como un e-commerce) el orden de la transacción es estricto: seleccionar productos → ir a caja → pagar → finalizar.",
      tip: "Descarta cualquier acción que intente pagar antes de elegir o salir sin completar el pago.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Entrar a la tienda", sub: "Ir de compras", text: "En la tienda", bubble: "Hola tienda" },
      { id: "b2", type: "action", label: "Tomar un carrito o canasta", sub: "Para cargar productos", text: "Carrito listo", bubble: "A comprar" },
      { id: "b3", type: "action", label: "Buscar los productos que necesitas", sub: "Recorrer pasillos", text: "Productos encontrados", bubble: "Estos son" },
      { id: "b4", type: "action", label: "Ir a la caja a pagar", sub: "Hacer la fila", text: "En la caja", bubble: "Mi turno" },
      { id: "b5", type: "action", label: "Pagar los productos", sub: "Entregar dinero", text: "Pago realizado", bubble: "Aquí tiene" },
      { id: "b6", type: "result", label: "Recoger bolsas y salir", sub: "Resultado final", text: "Compra hecha", bubble: "¡Listo!" },
      { id: "d1", type: "action", label: "Pagar antes de elegir productos", sub: "Sin sentido", text: "¿Pagar qué?", bubble: "Error", distractor: true, distractorReason: "No se conoce el total antes de elegir los productos." },
      { id: "d2", type: "action", label: "Salir sin pagar", sub: "Incorrecto", text: "Alarma", bubble: "¡No!", distractor: true, distractorReason: "Salir sin pagar rompe la regla de transacción válida." },
      { id: "d3", type: "action", label: "Comer productos en la tienda", sub: "Sin pagar", text: "Comiendo", bubble: "No se debe", distractor: true, distractorReason: "Consumir antes de pagar no pertenece al flujo correcto." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 1 · STAGE 4 — Resolver problemas básicos          ║
  // ╚══════════════════════════════════════════════════════════╝

  sec1_stg4_lvl1: {
    id: "sec1_stg4_lvl1", sectionId: "sec1", stageId: "sec1-stage4",
    order: 1, nextLevelId: "sec1_stg4_lvl2",
    title: "Organizar una fiesta", objective: "Crea el algoritmo completo para organizar una fiesta de cumpleaños",
    difficulty: "medio", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡La fiesta será un éxito!",
    info: {
      topic: "Descomposición de problemas",
      concepts: ["Planeación", "Dependencias", "Ejecución"],
      introduction: "Dividir un problema grande en subtareas pequeñas (planear, invitar, comprar, preparar, ejecutar) es la base del diseño de software.",
      tip: "No puedes enviar invitaciones sin elegir fecha y lugar, ni decorar antes de comprar las decoraciones.",
    },
    blocks: [
      { id: "b1", type: "check", label: "Elegir la fecha y lugar", sub: "Planificación", text: "Fecha elegida", bubble: "¿Cuándo?" },
      { id: "b2", type: "action", label: "Hacer la lista de invitados", sub: "Organización", text: "Lista hecha", bubble: "¿A quién?" },
      { id: "b3", type: "action", label: "Enviar las invitaciones", sub: "Comunicar", text: "Invitaciones enviadas", bubble: "¡Están invitados!" },
      { id: "b4", type: "action", label: "Comprar decoraciones y comida", sub: "Preparativos", text: "Todo comprado", bubble: "De compras" },
      { id: "b5", type: "action", label: "Decorar el lugar", sub: "Ambientación", text: "Lugar decorado", bubble: "¡Bonito!" },
      { id: "b6", type: "action", label: "Preparar la comida", sub: "Cocinar", text: "Comida lista", bubble: "¡Huele rico!" },
      { id: "b7", type: "result", label: "Recibir a los invitados y disfrutar", sub: "Resultado final", text: "¡Fiesta!", bubble: "¡A celebrar!" },
      { id: "d1", type: "action", label: "Decorar sin comprar decoraciones", sub: "Imposible", text: "Sin materiales", bubble: "¿Con qué?", distractor: true, distractorReason: "Falta el paso previo de adquirir los materiales." },
      { id: "d2", type: "action", label: "Recibir invitados sin invitar", sub: "Nadie sabe", text: "Nadie vino", bubble: "Solos...", distractor: true, distractorReason: "Si no se envían invitaciones, los invitados no llegarán." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
  },

  sec1_stg4_lvl2: {
    id: "sec1_stg4_lvl2", sectionId: "sec1", stageId: "sec1-stage4",
    order: 2, nextLevelId: "sec1_stg4_lvl3",
    title: "Primeros auxilios", objective: "Ordena los pasos de primeros auxilios ante una cortada leve",
    difficulty: "difícil", gameType: "parsons", points: 250, maxLives: 3,
    successMessage: "¡Herida tratada correctamente! Podrías ser médico.",
    info: {
      topic: "Protocolos secuenciales",
      concepts: ["Diagnóstico inicial", "Protocolo estricto", "Prevención de errores"],
      introduction: "En un protocolo crítico, saltarse una verificación o alterar el orden produce un fallo grave (contaminación o error de proceso).",
      tip: "Orden estricto: evaluar → lavarse las manos → limpiar herida → desinfectar → vendar → vigilar.",
    },
    blocks: [
      { id: "b1", type: "check", label: "Evaluar la gravedad de la herida", sub: "Diagnóstico", text: "Herida leve", bubble: "Veamos..." },
      { id: "b2", type: "action", label: "Lavarse las manos", sub: "Higiene", text: "Manos limpias", bubble: "Primero higiene" },
      { id: "b3", type: "action", label: "Limpiar la herida con agua", sub: "Limpiar", text: "Herida limpia", bubble: "Con cuidado" },
      { id: "b4", type: "action", label: "Aplicar antiséptico", sub: "Desinfectar", text: "Desinfectada", bubble: "No infectar" },
      { id: "b5", type: "action", label: "Colocar una bandita o vendaje", sub: "Proteger", text: "Vendaje puesto", bubble: "Protegida" },
      { id: "b6", type: "result", label: "Vigilar la recuperación", sub: "Resultado final", text: "En recuperación", bubble: "¡Cuidado!" },
      { id: "d1", type: "action", label: "Poner vendaje sin limpiar", sub: "Riesgo de infección", text: "Infectada", bubble: "¡Error!", distractor: true, distractorReason: "Cubrir una herida sucia atrapa bacterias." },
      { id: "d2", type: "action", label: "Tocar la herida sin lavarse las manos", sub: "Antihigiénico", text: "Contaminada", bubble: "¡No!", distractor: true, distractorReason: "Las manos deben lavarse antes de manipular la herida." },
      { id: "d3", type: "action", label: "Ignorar la herida", sub: "Descuido", text: "Sin atender", bubble: "Mala idea", distractor: true, distractorReason: "Ignorar el problema no resuelve la tarea." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  sec1_stg4_lvl3: {
    id: "sec1_stg4_lvl3", sectionId: "sec1", stageId: "sec1-stage4",
    order: 3, nextLevelId: null,
    title: "El algoritmo del detective", objective: "Resuelve un caso: ordena los pasos de investigación",
    difficulty: "difícil", gameType: "parsons", points: 300, maxLives: 3,
    successMessage: "¡Caso resuelto! Eres un verdadero Code-Explorer.",
    info: {
      topic: "Método científico y depuración",
      concepts: ["Recolección de datos", "Hipótesis", "Validación"],
      introduction: "Depurar un programa se parece a investigar un caso: observas el fallo, recoges evidencias, planteas una hipótesis y la verificas antes de concluir.",
      tip: "Recibe el reporte → ve a la escena → recoge pistas → entrevista testigos → analiza → formula hipótesis → valida → presenta solución.",
    },
    blocks: [
      { id: "b1", type: "check", label: "Recibir el reporte del caso", sub: "Información inicial", text: "Caso recibido", bubble: "Veamos..." },
      { id: "b2", type: "action", label: "Ir a la escena de los hechos", sub: "Investigar", text: "En la escena", bubble: "Buscando pistas" },
      { id: "b3", type: "action", label: "Recoger evidencia y pistas", sub: "Recolectar", text: "Evidencia recolectada", bubble: "Interesante" },
      { id: "b4", type: "action", label: "Entrevistar a los testigos", sub: "Testimonios", text: "Testigos entrevistados", bubble: "¿Qué vieron?" },
      { id: "b5", type: "check", label: "Analizar las pistas recolectadas", sub: "Razonamiento", text: "Pistas analizadas", bubble: "Conectando puntos" },
      { id: "b6", type: "action", label: "Formular una hipótesis", sub: "Deducción", text: "Hipótesis lista", bubble: "¡Ajá!" },
      { id: "b7", type: "check", label: "Verificar la hipótesis con evidencia", sub: "Validación", text: "Hipótesis confirmada", bubble: "¡Correcto!" },
      { id: "b8", type: "result", label: "Presentar la solución del caso", sub: "Resultado final", text: "¡Caso cerrado!", bubble: "¡Resuelto!" },
      { id: "d1", type: "action", label: "Acusar sin evidencia", sub: "Sin pruebas", text: "Acusación falsa", bubble: "¡Sin pruebas!", distractor: true, distractorReason: "Una conclusión sin evidencia ni validación es un error lógico." },
      { id: "d2", type: "action", label: "Ignorar a los testigos", sub: "Descuido", text: "Sin testimonios", bubble: "Error grave", distractor: true, distractorReason: "Omitir fuentes de información compromete la investigación." },
      { id: "d3", type: "action", label: "Resolver sin ir a la escena", sub: "Desde casa", text: "Sin investigar", bubble: "Imposible", distractor: true, distractorReason: "No se puede analizar evidencia que nunca se recolectó." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 2 · STAGE 1 — Identificación de variables         ║
  // ╚══════════════════════════════════════════════════════════╝

  sec2_stg1_lvl1: {
    id: "sec2_stg1_lvl1", sectionId: "sec2", stageId: "sec2-stage1",
    order: 1, nextLevelId: "sec2_stg1_lvl2",
    title: "Mi primera variable", objective: "Declara una variable y muestra su valor en pantalla",
    difficulty: "fácil", gameType: "parsons", points: 100, maxLives: 3,
    successMessage: "¡Creaste tu primera variable! Ya eres programador.",
    info: {
      topic: "Variables y cadenas (str)",
      concepts: ["Asignación (=)", "String con comillas", "print()"],
      introduction: "En Python, una variable guarda un dato en memoria usando `nombre = valor`. Los textos (str) siempre van entre comillas simples o dobles.",
      tip: "Primero declara `nombre = \"Carlos\"` con comillas, y luego usa `print(nombre)` sin comillas alrededor de la variable.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'nombre = "Carlos"', sub: "Declarar variable texto", text: 'nombre = "Carlos"', bubble: "Variable guardada" },
      { id: "b2", type: "print", label: "print(nombre)", sub: "Mostrar el valor", text: "Carlos", bubble: "Carlos" },
      { id: "d1", type: "var", label: "nombre = Carlos", sub: "Sin comillas", text: "NameError: 'Carlos' no definido", bubble: "¿Sin comillas?", distractor: true, distractorReason: "En Python un texto sin comillas se interpreta como el nombre de otra variable." },
      { id: "d2", type: "print", label: 'print("nombre")', sub: "Imprime texto literal", text: "nombre", bubble: "Imprime la palabra", distractor: true, distractorReason: "Poner comillas imprime literalmente la palabra \"nombre\" en lugar del contenido de la variable." },
    ],
    solution: ["b1", "b2"],
  },

  sec2_stg1_lvl2: {
    id: "sec2_stg1_lvl2", sectionId: "sec2", stageId: "sec2-stage1",
    order: 2, nextLevelId: "sec2_stg1_lvl3",
    title: "Tipos de datos", objective: "Declara variables de tipo entero, decimal y texto, luego imprímelas",
    difficulty: "fácil", gameType: "parsons", points: 100, maxLives: 3,
    successMessage: "¡Conoces los tipos de datos básicos!",
    info: {
      topic: "Tipos primitivos en Python",
      concepts: ["int (entero)", "float (decimal)", "str (texto)"],
      introduction: "Python distingue entre números enteros (`int`), decimales con punto (`float`) y cadenas de texto entre comillas (`str`).",
      tip: "Los números (`12`, `1.50`) NO llevan comillas. Puedes declarar las tres variables en cualquier orden antes de imprimirlas.",
    },
    blocks: [
      { id: "b1", type: "var", label: "edad = 12", sub: "Entero (int)", text: "edad = 12", bubble: "Número entero" },
      { id: "b2", type: "var", label: "altura = 1.50", sub: "Decimal (float)", text: "altura = 1.50", bubble: "Número decimal" },
      { id: "b3", type: "var", label: 'nombre = "Lucía"', sub: "Texto (string)", text: 'nombre = "Lucía"', bubble: "Cadena de texto" },
      { id: "b4", type: "print", label: "print(nombre, edad, altura)", sub: "Mostrar todo", text: "Lucía 12 1.50", bubble: "Lucía 12 1.50" },
      { id: "d1", type: "var", label: 'edad = "doce"', sub: "Texto en vez de número", text: 'edad = "doce"', bubble: "Tipo incorrecto", distractor: true, distractorReason: "\"doce\" es un texto (str), no un número entero (int)." },
      { id: "d2", type: "var", label: 'altura = "1.50"', sub: "Texto en vez de decimal", text: 'altura = "1.50"', bubble: "Es un string", distractor: true, distractorReason: "Al llevar comillas, \"1.50\" es texto y no permite hacer operaciones matemáticas." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
    flexibleRanges: [{ start: 0, end: 2 }],
  },

  sec2_stg1_lvl3: {
    id: "sec2_stg1_lvl3", sectionId: "sec2", stageId: "sec2-stage1",
    order: 3, nextLevelId: "sec2_stg2_lvl1",
    title: "Verdadero o falso", objective: "Declara variables booleanas y muestra sus valores",
    difficulty: "medio", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Dominas los booleanos! True o False, sin secretos.",
    info: {
      topic: "Tipo booleano (bool)",
      concepts: ["True / False", "Mayúscula inicial", "Sin comillas"],
      introduction: "En Python los valores lógicos booleanos se escriben exactamente `True` o `False` (con mayúscula inicial y sin comillas).",
      tip: "Declara primero `es_de_dia = True` y `llueve = False` (sin comillas ni números), y luego imprímelos en pantalla.",
    },
    blocks: [
      { id: "b1", type: "var", label: "es_de_dia = True", sub: "Booleano verdadero", text: "es_de_dia = True", bubble: "¡Es de día!" },
      { id: "b2", type: "var", label: "llueve = False", sub: "Booleano falso", text: "llueve = False", bubble: "No llueve" },
      { id: "b3", type: "print", label: "print(es_de_dia)", sub: "Mostrar booleano", text: "True", bubble: "True" },
      { id: "b4", type: "print", label: "print(llueve)", sub: "Mostrar booleano", text: "False", bubble: "False" },
      { id: "d1", type: "var", label: 'es_de_dia = "True"', sub: "Texto, no booleano", text: 'es_de_dia = "True"', bubble: "Es un string", distractor: true, distractorReason: "\"True\" entre comillas es un str, no un booleano (bool)." },
      { id: "d2", type: "var", label: "llueve = 0", sub: "Número, no booleano", text: "llueve = 0", bubble: "Es un entero", distractor: true, distractorReason: "0 es un número entero (int); para booleanos claros usa False." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
    flexibleRanges: [{ start: 0, end: 1 }],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 2 · STAGE 2 — Asignación de valores               ║
  // ╚══════════════════════════════════════════════════════════╝

  sec2_stg2_lvl1: {
    id: "sec2_stg2_lvl1", sectionId: "sec2", stageId: "sec2-stage2",
    order: 1, nextLevelId: "sec2_stg2_lvl2",
    title: "Cambiar el valor", objective: "Reasigna el valor de una variable y muestra el cambio",
    difficulty: "fácil", gameType: "parsons", points: 120, maxLives: 3,
    successMessage: "¡Las variables pueden cambiar de valor!",
    info: {
      topic: "Reasignación de variables",
      concepts: ["Mutabilidad de referencia", "Ejecución de arriba hacia abajo"],
      introduction: "Una variable puede cambiar de valor en cualquier momento: la nueva asignación sobrescribe el valor anterior.",
      tip: "Asigna \"rojo\", imprime `color`, reasigna \"azul\" y vuelve a imprimir `color`.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'color = "rojo"', sub: "Asignación inicial", text: 'color = "rojo"', bubble: "Color: rojo" },
      { id: "b2", type: "print", label: "print(color)", sub: "Mostrar valor actual", text: "rojo", bubble: "rojo" },
      { id: "b3", type: "var", label: 'color = "azul"', sub: "Reasignación", text: 'color = "azul"', bubble: "Ahora es azul" },
      { id: "b4", type: "print", label: "print(color)", sub: "Mostrar nuevo valor", text: "azul", bubble: "azul" },
      { id: "d1", type: "var", label: "color = rojo", sub: "Sin comillas", text: "NameError: 'rojo' no definido", bubble: "Falta comillas", distractor: true, distractorReason: "Faltan las comillas en el texto \"rojo\"." },
      { id: "d2", type: "print", label: 'print("color")', sub: "Imprime literal", text: "color", bubble: "No es la variable", distractor: true, distractorReason: "Con comillas imprime la palabra \"color\" en vez de su valor." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec2_stg2_lvl2: {
    id: "sec2_stg2_lvl2", sectionId: "sec2", stageId: "sec2-stage2",
    order: 2, nextLevelId: "sec2_stg2_lvl3",
    title: "Intercambio de valores", objective: "Usa una variable temporal para intercambiar dos valores",
    difficulty: "medio", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Intercambio perfecto! El truco de la variable temporal.",
    info: {
      topic: "Algoritmo de intercambio (Swap)",
      concepts: ["Variable temporal", "Sobrescritura en memoria"],
      introduction: "Si haces `a = b` directamente, pierdes el valor original de `a`. Por eso primero respaldamos `a` en `temp`.",
      tip: "Declara `a` y `b`, guarda `temp = a`, luego `a = b`, después `b = temp` y finalmente imprime ambos.",
    },
    blocks: [
      { id: "b1", type: "var", label: "a = 5", sub: "Primera variable", text: "a = 5", bubble: "a vale 5" },
      { id: "b2", type: "var", label: "b = 10", sub: "Segunda variable", text: "b = 10", bubble: "b vale 10" },
      { id: "b3", type: "var", label: "temp = a", sub: "Guardar a en temporal", text: "temp = 5", bubble: "Respaldo" },
      { id: "b4", type: "var", label: "a = b", sub: "a toma el valor de b", text: "a = 10", bubble: "a ahora es 10" },
      { id: "b5", type: "var", label: "b = temp", sub: "b toma el valor guardado", text: "b = 5", bubble: "b ahora es 5" },
      { id: "b6", type: "print", label: "print(a, b)", sub: "Mostrar resultado", text: "10 5", bubble: "¡Intercambiados!" },
      { id: "d1", type: "var", label: "a = b", sub: "Sin respaldo", text: "a = 10 (se pierde)", bubble: "¡Perdiste a!", distractor: true, distractorReason: "Hay dos bloques `a = b`; recuerda respaldar en `temp` antes de reasignar `a`." },
      { id: "d2", type: "var", label: "b = a", sub: "Sin respaldo", text: "b = 10 (no cambia)", bubble: "Ambos iguales", distractor: true, distractorReason: "Si haces `b = a` después de `a = b`, ambos quedan con 10." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
    flexibleRanges: [{ start: 0, end: 1 }],
  },

  sec2_stg2_lvl3: {
    id: "sec2_stg2_lvl3", sectionId: "sec2", stageId: "sec2-stage2",
    order: 3, nextLevelId: "sec2_stg3_lvl1",
    title: "Operaciones con variables", objective: "Calcula un descuento usando operaciones aritméticas",
    difficulty: "medio", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Cálculo correcto! Las variables sirven para operar datos.",
    info: {
      topic: "Operadores aritméticos",
      concepts: ["Resta (-)", "Expresiones", "Variables derivadas"],
      introduction: "Puedes usar variables dentro de operaciones matemáticas (`total = precio - descuento`) para guardar el resultado en una nueva variable.",
      tip: "Declara `precio` y `descuento`, resta el descuento al precio (`precio - descuento`) y muestra `total`.",
    },
    blocks: [
      { id: "b1", type: "var", label: "precio = 100", sub: "Precio original", text: "precio = 100", bubble: "Precio base" },
      { id: "b2", type: "var", label: "descuento = 20", sub: "Valor de descuento", text: "descuento = 20", bubble: "20 de descuento" },
      { id: "b3", type: "var", label: "total = precio - descuento", sub: "Calcular total", text: "total = 80", bubble: "100 - 20 = 80" },
      { id: "b4", type: "print", label: 'print("Total:", total)', sub: "Mostrar resultado", text: "Total: 80", bubble: "Total: 80" },
      { id: "d1", type: "var", label: "total = descuento - precio", sub: "Resta invertida", text: "total = -80", bubble: "Resultado negativo", distractor: true, distractorReason: "Restar precio a descuento da un número negativo (-80)." },
      { id: "d2", type: "var", label: "total = precio + descuento", sub: "Suma en vez de resta", text: "total = 120", bubble: "¿Sumar descuento?", distractor: true, distractorReason: "Un descuento se resta al precio, no se suma." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
    flexibleRanges: [{ start: 0, end: 1 }],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 2 · STAGE 3 — Completar código                    ║
  // ╚══════════════════════════════════════════════════════════╝

  sec2_stg3_lvl1: {
    id: "sec2_stg3_lvl1", sectionId: "sec2", stageId: "sec2-stage3",
    order: 1, nextLevelId: "sec2_stg3_lvl2",
    title: "Mensaje personalizado", objective: "Concatena texto para formar un saludo completo",
    difficulty: "fácil", gameType: "parsons", points: 120, maxLives: 3,
    successMessage: "¡Saludo perfecto! Concatenar texto es muy útil.",
    info: {
      topic: "Concatenación de cadenas",
      concepts: ["Operador + en str", "Variables en expresiones"],
      introduction: "En Python, el operador `+` entre dos cadenas (`str`) las une una después de la otra. Esto se llama concatenación.",
      tip: "Declara `nombre`, únelo con `\"Hola, \" + nombre` (sin comillas en `nombre`) y luego imprime `saludo`.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'nombre = "María"', sub: "Declarar nombre", text: 'nombre = "María"', bubble: "Variable lista" },
      { id: "b2", type: "var", label: 'saludo = "Hola, " + nombre', sub: "Concatenar textos", text: 'saludo = "Hola, María"', bubble: "Uniendo textos" },
      { id: "b3", type: "print", label: "print(saludo)", sub: "Mostrar saludo", text: "Hola, María", bubble: "Hola, María" },
      { id: "d1", type: "var", label: 'saludo = "Hola, " + "nombre"', sub: "Concatena literal", text: 'saludo = "Hola, nombre"', bubble: "No usa la variable", distractor: true, distractorReason: "Poner \"nombre\" entre comillas ignora el valor \"María\"." },
      { id: "d2", type: "print", label: "print(nombre + saludo)", sub: "Orden incorrecto", text: "MaríaHola, María", bubble: "Desordenado", distractor: true, distractorReason: "Imprime el nombre repetido y antes del saludo." },
    ],
    solution: ["b1", "b2", "b3"],
  },

  sec2_stg3_lvl2: {
    id: "sec2_stg3_lvl2", sectionId: "sec2", stageId: "sec2-stage3",
    order: 2, nextLevelId: "sec2_stg3_lvl3",
    title: "Calculando la edad", objective: "Calcula la edad restando el año de nacimiento al año actual",
    difficulty: "medio", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Cálculo de edad correcto! Las restas son fundamentales.",
    info: {
      topic: "Cálculo con variables numéricas",
      concepts: ["snake_case", "Diferencia aritmética", "Salida formateada"],
      introduction: "En Python los nombres de variables de varias palabras suelen escribirse con guion bajo (`anio_actual`), estilo llamado `snake_case`.",
      tip: "Define ambos años primero, resta `anio_actual - anio_nacimiento` y luego muestra `edad`.",
    },
    blocks: [
      { id: "b1", type: "var", label: "anio_actual = 2025", sub: "Año en curso", text: "anio_actual = 2025", bubble: "Año actual" },
      { id: "b2", type: "var", label: "anio_nacimiento = 2010", sub: "Año de nacimiento", text: "anio_nacimiento = 2010", bubble: "Nació en 2010" },
      { id: "b3", type: "var", label: "edad = anio_actual - anio_nacimiento", sub: "Calcular diferencia", text: "edad = 15", bubble: "2025 - 2010" },
      { id: "b4", type: "print", label: 'print("Tu edad es:", edad)', sub: "Mostrar resultado", text: "Tu edad es: 15", bubble: "Tu edad es: 15" },
      { id: "d1", type: "var", label: "edad = anio_nacimiento - anio_actual", sub: "Resta al revés", text: "edad = -15", bubble: "¡Negativo!", distractor: true, distractorReason: "Restar el año actual al de nacimiento da un valor negativo." },
      { id: "d2", type: "print", label: "print(anio_actual)", sub: "Solo muestra el año", text: "2025", bubble: "No es la edad", distractor: true, distractorReason: "Imprime el año en curso en lugar de la edad calculada." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
    flexibleRanges: [{ start: 0, end: 1 }],
  },

  sec2_stg3_lvl3: {
    id: "sec2_stg3_lvl3", sectionId: "sec2", stageId: "sec2-stage3",
    order: 3, nextLevelId: "sec2_stg4_lvl1",
    title: "Área del rectángulo", objective: "Calcula el área de un rectángulo usando base y altura",
    difficulty: "medio", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Área calculada! Programar matemáticas es genial.",
    info: {
      topic: "Fórmulas matemáticas en Python",
      concepts: ["Multiplicación (*)", "Variables geométricas"],
      introduction: "El símbolo `*` representa la multiplicación en Python. Siempre declara las variables de entrada antes de usarlas en una fórmula.",
      tip: "Declara `base` y `altura`, calcula `area = base * altura` e imprime `area`.",
    },
    blocks: [
      { id: "b1", type: "var", label: "base = 8", sub: "Medida de la base", text: "base = 8", bubble: "Base: 8" },
      { id: "b2", type: "var", label: "altura = 5", sub: "Medida de la altura", text: "altura = 5", bubble: "Altura: 5" },
      { id: "b3", type: "var", label: "area = base * altura", sub: "Fórmula del área", text: "area = 40", bubble: "8 × 5 = 40" },
      { id: "b4", type: "print", label: 'print("Área:", area)', sub: "Mostrar resultado", text: "Área: 40", bubble: "Área: 40" },
      { id: "d1", type: "var", label: "area = base + altura", sub: "Suma en vez de producto", text: "area = 13", bubble: "No es multiplicar", distractor: true, distractorReason: "Sumar base + altura no calcula el área." },
      { id: "d2", type: "var", label: "area = base / altura", sub: "División en vez de producto", text: "area = 1.6", bubble: "Operación incorrecta", distractor: true, distractorReason: "El área es base por altura, no división." },
      { id: "d3", type: "print", label: "print(base)", sub: "Solo muestra la base", text: "8", bubble: "Falta el área", distractor: true, distractorReason: "Solo muestra la base, no el área calculada." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
    flexibleRanges: [{ start: 0, end: 1 }],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 2 · STAGE 4 — Predicción de salida                ║
  // ╚══════════════════════════════════════════════════════════╝

  sec2_stg4_lvl1: {
    id: "sec2_stg4_lvl1", sectionId: "sec2", stageId: "sec2-stage4",
    order: 1, nextLevelId: "sec2_stg4_lvl2",
    title: "¿Qué imprime?", objective: "Ordena las líneas y predice el resultado de la suma de variables",
    difficulty: "fácil", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Predicción correcta! Puedes rastrear valores como un experto.",
    info: {
      topic: "Rastreo de estado (Trace)",
      concepts: ["Actualización de variable", "x = x + y"],
      introduction: "En `x = x + y`, Python primero evalúa el lado derecho (`10 + 3`) y luego guarda el nuevo resultado (`13`) dentro de `x`.",
      tip: "Inicializa `x` y `y`, actualiza `x = x + y` y finalmente imprime `x`.",
    },
    blocks: [
      { id: "b1", type: "var", label: "x = 10", sub: "Valor inicial de x", text: "x = 10", bubble: "x vale 10" },
      { id: "b2", type: "var", label: "y = 3", sub: "Valor inicial de y", text: "y = 3", bubble: "y vale 3" },
      { id: "b3", type: "var", label: "x = x + y", sub: "Sumar y a x", text: "x = 13", bubble: "10 + 3 = 13" },
      { id: "b4", type: "print", label: "print(x)", sub: "Mostrar resultado", text: "13", bubble: "13" },
      { id: "d1", type: "var", label: "x = x - y", sub: "Resta en vez de suma", text: "x = 7", bubble: "Operación incorrecta", distractor: true, distractorReason: "El objetivo pide sumar `y` a `x`, no restarlo." },
      { id: "d2", type: "print", label: "print(y)", sub: "Imprime variable equivocada", text: "3", bubble: "No es x", distractor: true, distractorReason: "Imprime `y` (3) en lugar del nuevo valor de `x`." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
    flexibleRanges: [{ start: 0, end: 1 }],
  },

  sec2_stg4_lvl2: {
    id: "sec2_stg4_lvl2", sectionId: "sec2", stageId: "sec2-stage4",
    order: 2, nextLevelId: "sec2_stg4_lvl3",
    title: "Siguiendo el rastro", objective: "Concatena dos cadenas con un espacio y predice la salida",
    difficulty: "medio", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Rastreo perfecto! Sabes cómo se unen los textos.",
    info: {
      topic: "Concatenación con espacios",
      concepts: ["Cadena espacio \" \"", "Unión de múltiples str"],
      introduction: "Al unir textos con `+`, Python no agrega espacios automáticamente: debes incluir `\" \"` de forma explícita si quieres separar palabras.",
      tip: "Declara `a` y `b`, únelos mediante `a + \" \" + b` en `c` e imprime `c`.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'a = "Hola"', sub: "Primera cadena", text: 'a = "Hola"', bubble: "Cadena a" },
      { id: "b2", type: "var", label: 'b = "Mundo"', sub: "Segunda cadena", text: 'b = "Mundo"', bubble: "Cadena b" },
      { id: "b3", type: "var", label: 'c = a + " " + b', sub: "Concatenar con espacio", text: 'c = "Hola Mundo"', bubble: "Uniendo con espacio" },
      { id: "b4", type: "print", label: "print(c)", sub: "Mostrar resultado", text: "Hola Mundo", bubble: "Hola Mundo" },
      { id: "d1", type: "var", label: "c = a + b", sub: "Sin espacio", text: 'c = "HolaMundo"', bubble: "Falta el espacio", distractor: true, distractorReason: "Falta el espacio \" \" entre ambas palabras: daría \"HolaMundo\"." },
      { id: "d2", type: "print", label: "print(a)", sub: "Solo imprime a", text: "Hola", bubble: "Falta Mundo", distractor: true, distractorReason: "Imprime solo `a` en lugar de la cadena completa `c`." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
    flexibleRanges: [{ start: 0, end: 1 }],
  },

  sec2_stg4_lvl3: {
    id: "sec2_stg4_lvl3", sectionId: "sec2", stageId: "sec2-stage4",
    order: 3, nextLevelId: "sec2_stg5_lvl1",
    title: "Múltiples cambios", objective: "Rastrea cómo cambia una variable tras varias operaciones",
    difficulty: "difícil", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡Rastreo avanzado! Seguiste cada paso sin perderte.",
    info: {
      topic: "Rastreo secuencial de mutaciones",
      concepts: ["Multiplicación (*)", "División (/)", "Orden de evaluación"],
      introduction: "Cuando una misma variable se modifica varias veces seguidas, el orden de las líneas cambia por completo el valor final.",
      tip: "Sigue la secuencia numérica: `n = 2` → multiplicar por 5 (10) → sumar 4 (14) → dividir entre 2 (7) → imprimir `n`.",
    },
    blocks: [
      { id: "b1", type: "var", label: "n = 2", sub: "Valor inicial", text: "n = 2", bubble: "n vale 2" },
      { id: "b2", type: "var", label: "n = n * 5", sub: "Multiplicar por 5", text: "n = 10", bubble: "2 × 5 = 10" },
      { id: "b3", type: "var", label: "n = n + 4", sub: "Sumar 4", text: "n = 14", bubble: "10 + 4 = 14" },
      { id: "b4", type: "var", label: "n = n / 2", sub: "Dividir entre 2", text: "n = 7", bubble: "14 ÷ 2 = 7" },
      { id: "b5", type: "print", label: "print(n)", sub: "Mostrar resultado final", text: "7", bubble: "7" },
      { id: "d1", type: "var", label: "n = n - 4", sub: "Resta en vez de suma", text: "n = 6", bubble: "Operación incorrecta", distractor: true, distractorReason: "En la secuencia correcta se suma 4, no se resta." },
      { id: "d2", type: "var", label: "n = n * 2", sub: "Multiplica en vez de dividir", text: "n = 28", bubble: "No es dividir", distractor: true, distractorReason: "El último cálculo divide entre 2, no multiplica." },
      { id: "d3", type: "print", label: "print(n + 1)", sub: "Suma extra al imprimir", text: "8", bubble: "Valor alterado", distractor: true, distractorReason: "Altera el valor al imprimir sumando 1 innecesariamente." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 2 · STAGE 5 — Retos básicos                       ║
  // ╚══════════════════════════════════════════════════════════╝

  sec2_stg5_lvl1: {
    id: "sec2_stg5_lvl1", sectionId: "sec2", stageId: "sec2-stage5",
    order: 1, nextLevelId: "sec2_stg5_lvl2",
    title: "Convertir temperatura", objective: "Convierte grados Celsius a Fahrenheit usando la fórmula",
    difficulty: "medio", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡Conversión exitosa! Las fórmulas son poderosas.",
    info: {
      topic: "Precedencia de operadores",
      concepts: ["Fórmula C a F", "Multiplicación y división antes que suma"],
      introduction: "En Python, `*` y `/` tienen mayor prioridad que `+`, igual que en álgebra: `celsius * 9 / 5 + 32` evalúa primero la multiplicación y división.",
      tip: "Define `celsius = 30`, aplica la fórmula completa `celsius * 9 / 5 + 32` e imprime `fahrenheit`.",
    },
    blocks: [
      { id: "b1", type: "var", label: "celsius = 30", sub: "Temperatura en Celsius", text: "celsius = 30", bubble: "30 °C" },
      { id: "b2", type: "var", label: "fahrenheit = celsius * 9 / 5 + 32", sub: "Fórmula de conversión", text: "fahrenheit = 86", bubble: "30×9÷5+32 = 86" },
      { id: "b3", type: "print", label: 'print("Temperatura:", fahrenheit)', sub: "Mostrar resultado", text: "Temperatura: 86", bubble: "86 °F" },
      { id: "d1", type: "var", label: "fahrenheit = celsius + 32", sub: "Fórmula incompleta", text: "fahrenheit = 62", bubble: "Falta el factor", distractor: true, distractorReason: "Falta multiplicar por 9/5 antes de sumar 32." },
      { id: "d2", type: "var", label: "fahrenheit = celsius * 5 / 9", sub: "Fórmula invertida", text: "fahrenheit = 16.67", bubble: "Es al revés", distractor: true, distractorReason: "El factor 5/9 se usa para pasar de Fahrenheit a Celsius, y además falta + 32." },
    ],
    solution: ["b1", "b2", "b3"],
  },

  sec2_stg5_lvl2: {
    id: "sec2_stg5_lvl2", sectionId: "sec2", stageId: "sec2-stage5",
    order: 2, nextLevelId: "sec2_stg5_lvl3",
    title: "Datos de un estudiante", objective: "Crea un perfil de estudiante usando los cuatro tipos de datos",
    difficulty: "difícil", gameType: "parsons", points: 250, maxLives: 3,
    successMessage: "¡Perfil completo! Dominas int, float, string y boolean.",
    info: {
      topic: "Integración de tipos de datos",
      concepts: ["str", "int", "float", "bool"],
      introduction: "Un programa real combina varios tipos de datos: texto para nombres, enteros para cantidades, flotantes para promedios y booleanos para estados.",
      tip: "Cuida el tipo de cada campo (`edad` sin comillas, `promedio` con punto decimal, `aprobado = True` sin comillas) e imprime todo al final.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'nombre = "Pedro"', sub: "Texto (string)", text: 'nombre = "Pedro"', bubble: "Nombre guardado" },
      { id: "b2", type: "var", label: "edad = 14", sub: "Entero (int)", text: "edad = 14", bubble: "Edad guardada" },
      { id: "b3", type: "var", label: "promedio = 8.5", sub: "Decimal (float)", text: "promedio = 8.5", bubble: "Promedio guardado" },
      { id: "b4", type: "var", label: "aprobado = True", sub: "Booleano (bool)", text: "aprobado = True", bubble: "¡Aprobado!" },
      { id: "b5", type: "print", label: "print(nombre, edad, promedio, aprobado)", sub: "Mostrar todo", text: "Pedro 14 8.5 True", bubble: "Perfil completo" },
      { id: "d1", type: "var", label: 'edad = "14"', sub: "String en vez de int", text: 'edad = "14"', bubble: "Tipo incorrecto", distractor: true, distractorReason: "\"14\" es string por las comillas; la edad debe ser int." },
      { id: "d2", type: "var", label: 'aprobado = "True"', sub: "String en vez de bool", text: 'aprobado = "True"', bubble: "No es booleano", distractor: true, distractorReason: "Un booleano en Python no lleva comillas." },
      { id: "d3", type: "var", label: "promedio = 8", sub: "Int en vez de float", text: "promedio = 8", bubble: "Pierde el decimal", distractor: true, distractorReason: "El promedio requiere tipo decimal (float), como 8.5." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
    flexibleRanges: [{ start: 0, end: 3 }],
  },

  sec2_stg5_lvl3: {
    id: "sec2_stg5_lvl3", sectionId: "sec2", stageId: "sec2-stage5",
    order: 3, nextLevelId: null,
    title: "El cajero automático", objective: "Simula un retiro y un depósito, calculando el saldo final",
    difficulty: "difícil", gameType: "parsons", points: 300, maxLives: 3,
    successMessage: "¡Saldo correcto! Eres un maestro de las variables.",
    info: {
      topic: "Acumuladores y flujo de saldo",
      concepts: ["Estado acumulado", "Orden de transacciones", "Salida"],
      introduction: "En un cajero automático, cada operación actualiza el saldo actual (`saldo = saldo - retiro`, luego `saldo = saldo + deposito`).",
      tip: "Define el saldo inicial, define y descuenta el retiro, luego define y suma el depósito, y al final imprime el saldo.",
    },
    blocks: [
      { id: "b1", type: "var", label: "saldo = 1000", sub: "Saldo inicial", text: "saldo = 1000", bubble: "Saldo: $1000" },
      { id: "b2", type: "var", label: "retiro = 250", sub: "Monto a retirar", text: "retiro = 250", bubble: "Retiro: $250" },
      { id: "b3", type: "var", label: "saldo = saldo - retiro", sub: "Descontar retiro", text: "saldo = 750", bubble: "1000 - 250 = 750" },
      { id: "b4", type: "var", label: "deposito = 500", sub: "Monto a depositar", text: "deposito = 500", bubble: "Depósito: $500" },
      { id: "b5", type: "var", label: "saldo = saldo + deposito", sub: "Agregar depósito", text: "saldo = 1250", bubble: "750 + 500 = 1250" },
      { id: "b6", type: "print", label: 'print("Saldo final:", saldo)', sub: "Mostrar saldo", text: "Saldo final: 1250", bubble: "Saldo: $1250" },
      { id: "d1", type: "var", label: "saldo = retiro - saldo", sub: "Resta invertida", text: "saldo = -750", bubble: "¡Negativo!", distractor: true, distractorReason: "Restar el saldo al retiro da un saldo negativo erróneo." },
      { id: "d2", type: "var", label: "saldo = saldo - deposito", sub: "Resta en vez de suma", text: "saldo = 250", bubble: "¿Restar depósito?", distractor: true, distractorReason: "Un depósito aumenta el saldo, por lo que debe sumarse." },
      { id: "d3", type: "print", label: "print(retiro)", sub: "Muestra el retiro", text: "250", bubble: "No es el saldo", distractor: true, distractorReason: "El reto pide mostrar el saldo final, no el monto del retiro." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 6 · STAGE 1 — Introducción al concepto            ║
  // ╚══════════════════════════════════════════════════════════╝

  sec6_stg1_lvl1: {
    id: "sec6_stg1_lvl1", sectionId: "sec6", stageId: "sec6-stage1",
    order: 1, nextLevelId: "sec6_stg1_lvl2",
    title: "La lista del súper", objective: "Ordena los pasos para entender qué es una lista usando la analogía de un supermercado",
    difficulty: "fácil", gameType: "parsons", points: 120, maxLives: 3,
    successMessage: "¡Excelente! Ya entiendes qué es una lista.",
    info: {
      topic: "¿Qué es una lista?",
      concepts: ["Colección de elementos", "Orden", "Acceso por posición"],
      introduction: "Una lista es una colección ordenada de elementos. En la vida diaria, una lista de compras guarda ítems en un orden determinado, uno tras otro.",
      tip: "Piensa: primero existe la lista vacía, luego se agregan elementos uno a uno, y al final puedes leerla en orden.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Tomar un papel en blanco", sub: "La lista está vacía", text: "Lista vacía lista", bubble: "Sin elementos aún" },
      { id: "b2", type: "action", label: "Escribir 'leche' en la posición 0", sub: "Primer elemento", text: "[0] leche", bubble: "¡El primero!" },
      { id: "b3", type: "action", label: "Escribir 'pan' en la posición 1", sub: "Segundo elemento", text: "[1] pan", bubble: "El segundo" },
      { id: "b4", type: "action", label: "Escribir 'huevos' en la posición 2", sub: "Tercer elemento", text: "[2] huevos", bubble: "El tercero" },
      { id: "b5", type: "check", label: "Verificar que 'leche' está en índice 0", sub: "Indexación base cero", text: "lista[0] = leche ✓", bubble: "0 es el primero" },
      { id: "b6", type: "result", label: "Leer la lista completa en orden", sub: "Recorrido", text: "leche, pan, huevos", bubble: "¡Lista completa!" },
      { id: "d1", type: "action", label: "Buscar 'leche' en la posición 1", sub: "Índice incorrecto", text: "lista[1] = pan ≠ leche", bubble: "¡Índice errado!", distractor: true, distractorReason: "El primer elemento siempre está en el índice 0, no en el 1." },
      { id: "d2", type: "action", label: "Escribir los elementos sin orden", sub: "Lista desordenada", text: "orden indefinido", bubble: "¿En qué posición?", distractor: true, distractorReason: "Las listas guardan el orden en que se agregan los elementos; no son aleatorias." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  sec6_stg1_lvl2: {
    id: "sec6_stg1_lvl2", sectionId: "sec6", stageId: "sec6-stage1",
    order: 2, nextLevelId: "sec6_stg1_lvl3",
    title: "Mi playlist favorita", objective: "Comprende cómo funcionan los índices en una playlist de canciones",
    difficulty: "medio", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Genial! Los índices base cero ya no tienen secretos para ti.",
    info: {
      topic: "Índices base cero",
      concepts: ["Índice 0", "Índice negativo", "Longitud vs último índice"],
      introduction: "En Python (y casi todos los lenguajes) la primera posición es el índice 0. Una lista con 4 canciones tiene índices 0, 1, 2 y 3. El índice 4 no existe.",
      tip: "Primero coloca la canción en posición 0, luego las siguientes. Recuerda que el último índice siempre es longitud − 1.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Canción 'Neon' en índice 0", sub: "Primera canción", text: "playlist[0] = 'Neon'", bubble: "Comienza en 0" },
      { id: "b2", type: "action", label: "Canción 'Blinding Lights' en índice 1", sub: "Segunda canción", text: "playlist[1] = 'Blinding Lights'", bubble: "Índice 1" },
      { id: "b3", type: "action", label: "Canción 'Levitating' en índice 2", sub: "Tercera canción", text: "playlist[2] = 'Levitating'", bubble: "Índice 2" },
      { id: "b4", type: "check", label: "La lista tiene 3 canciones (len = 3)", sub: "Longitud de la lista", text: "len(playlist) = 3", bubble: "3 elementos" },
      { id: "b5", type: "check", label: "El último índice válido es 2", sub: "len − 1", text: "playlist[2] es el último", bubble: "No existe índice 3" },
      { id: "b6", type: "result", label: "Reproducir playlist desde el inicio", sub: "Índice 0 primero", text: "Neon → Blinding Lights → Levitating", bubble: "¡A escuchar!" },
      { id: "d1", type: "check", label: "El último índice válido es 3", sub: "Confunde len con índice", text: "IndexError: list index out of range", bubble: "¡Error!", distractor: true, distractorReason: "Con 3 elementos los índices van de 0 a 2. El índice 3 causa IndexError." },
      { id: "d2", type: "action", label: "Canción 'Neon' en índice 1", sub: "Comienza en 1 (incorrecto)", text: "playlist[0] vacío", bubble: "¿Y el índice 0?", distractor: true, distractorReason: "Las listas Python comienzan siempre en el índice 0." },
      { id: "d3", type: "action", label: "La longitud es igual al último índice", sub: "Confusión len vs índice", text: "len = 3, último índice = 3?", bubble: "No, es 2", distractor: true, distractorReason: "La longitud es 3, pero el último índice es 2 (longitud − 1)." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  sec6_stg1_lvl3: {
    id: "sec6_stg1_lvl3", sectionId: "sec6", stageId: "sec6-stage1",
    order: 3, nextLevelId: "sec6_stg2_lvl1",
    title: "Fila en la tienda", objective: "Modela una fila de personas como lista y entiende inserción y eliminación",
    difficulty: "difícil", gameType: "parsons", points: 240, maxLives: 3,
    successMessage: "¡Perfecto! Entiendes cómo las listas pueden crecer y reducirse.",
    info: {
      topic: "Listas dinámicas",
      concepts: ["Agregar al final", "Eliminar elemento", "Reindexación automática"],
      introduction: "Cuando agregas o eliminas un elemento de una lista, Python reajusta los índices automáticamente. El primer lugar siempre es el índice 0.",
      tip: "Primero forma la fila inicial, luego llega alguien nuevo al final, después el primero es atendido y sale, y los demás corren un lugar.",
    },
    blocks: [
      { id: "b1", type: "action", label: "Ana está en posición 0 (primera)", sub: "Estado inicial", text: "fila[0] = 'Ana'", bubble: "Ana es la primera" },
      { id: "b2", type: "action", label: "Luis está en posición 1", sub: "Segundo en fila", text: "fila[1] = 'Luis'", bubble: "Luis detrás de Ana" },
      { id: "b3", type: "action", label: "Sara llega y queda en posición 2", sub: "Agregar al final", text: "fila[2] = 'Sara'", bubble: "Sara al final" },
      { id: "b4", type: "action", label: "Ana es atendida y sale de la fila", sub: "Eliminar índice 0", text: "Ana salió", bubble: "Siguiente, por favor" },
      { id: "b5", type: "check", label: "Luis pasa a ser posición 0", sub: "Reindexación", text: "fila[0] = 'Luis' ahora", bubble: "¡Reindexado!" },
      { id: "b6", type: "check", label: "Sara pasa a ser posición 1", sub: "Reindexación", text: "fila[1] = 'Sara' ahora", bubble: "Sara sube un lugar" },
      { id: "b7", type: "result", label: "Fila resultante: Luis, Sara", sub: "Estado final", text: "['Luis', 'Sara']", bubble: "2 personas en fila" },
      { id: "d1", type: "check", label: "Luis sigue siendo posición 1 tras salir Ana", sub: "Sin reindexación", text: "fila[1] = 'Luis'?", bubble: "¡No! Reindexó", distractor: true, distractorReason: "Al eliminar el elemento de índice 0, Python reindexó: Luis pasa al índice 0." },
      { id: "d2", type: "action", label: "Sara queda en posición 3 al llegar", sub: "Índice incorrecto", text: "fila[3] = 'Sara'", bubble: "Solo hay 2 antes", distractor: true, distractorReason: "La fila tenía solo 2 personas (índices 0 y 1), así que Sara queda en el índice 2." },
      { id: "d3", type: "action", label: "Al salir Ana, la lista queda vacía", sub: "Elimina todo", text: "fila = []", bubble: "Luis y Sara siguen", distractor: true, distractorReason: "Solo Ana salió; Luis y Sara permanecen en la fila." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 6 · STAGE 2 — Manipulación con bloques            ║
  // ╚══════════════════════════════════════════════════════════╝

  sec6_stg2_lvl1: {
    id: "sec6_stg2_lvl1", sectionId: "sec6", stageId: "sec6-stage2",
    order: 1, nextLevelId: "sec6_stg2_lvl2",
    title: "Mi primera lista en Python", objective: "Declara una lista y accede a sus elementos por índice",
    difficulty: "fácil", gameType: "parsons", points: 120, maxLives: 3,
    successMessage: "¡Creaste tu primera lista en Python!",
    info: {
      topic: "Declaración de listas y acceso por índice",
      concepts: ["lista = [...]", "lista[0]", "lista[-1]"],
      introduction: "En Python una lista se declara con corchetes y los elementos separados por comas. Para acceder a un elemento usas `lista[índice]`.",
      tip: "Declara la lista primero y luego accede a los elementos que necesitas. Recuerda que el primero es índice 0.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'frutas = ["manzana", "pera", "uva"]', sub: "Declarar lista", text: 'frutas = ["manzana", "pera", "uva"]', bubble: "Lista creada" },
      { id: "b2", type: "print", label: "print(frutas[0])", sub: "Primer elemento", text: "manzana", bubble: "manzana" },
      { id: "b3", type: "print", label: "print(frutas[2])", sub: "Tercer elemento", text: "uva", bubble: "uva" },
      { id: "d1", type: "print", label: "print(frutas[3])", sub: "Índice fuera de rango", text: "IndexError: list index out of range", bubble: "¡Error!", distractor: true, distractorReason: "La lista tiene 3 elementos (índices 0, 1, 2). El índice 3 no existe." },
      { id: "d2", type: "var", label: 'frutas = ("manzana", "pera", "uva")', sub: "Tupla, no lista", text: "Es una tupla ()", bubble: "¿Paréntesis?", distractor: true, distractorReason: "Las tuplas usan paréntesis (), las listas usan corchetes []." },
      { id: "d3", type: "print", label: 'print("frutas[0]")', sub: "Imprime literal", text: "frutas[0]", bubble: "Texto, no valor", distractor: true, distractorReason: "Con comillas se imprime la cadena literal \"frutas[0]\", no el contenido de la lista." },
    ],
    solution: ["b1", "b2", "b3"],
  },

  sec6_stg2_lvl2: {
    id: "sec6_stg2_lvl2", sectionId: "sec6", stageId: "sec6-stage2",
    order: 2, nextLevelId: "sec6_stg2_lvl3",
    title: "Agregar y contar", objective: "Agrega elementos a una lista y muestra su longitud",
    difficulty: "medio", gameType: "parsons", points: 180, maxLives: 3,
    successMessage: "¡Excelente! append() y len() son tus nuevas herramientas.",
    info: {
      topic: "append() y len()",
      concepts: ["lista.append(x)", "len(lista)", "Mutabilidad"],
      introduction: "`append(x)` agrega `x` al final de la lista. `len(lista)` devuelve el número de elementos actuales.",
      tip: "Declara la lista, llama append para agregar, luego usa len() para contar. El orden importa: append antes de len.",
    },
    blocks: [
      { id: "b1", type: "var", label: "colores = []", sub: "Lista vacía", text: "colores = []", bubble: "Lista vacía" },
      { id: "b2", type: "action", label: 'colores.append("rojo")', sub: "Agregar rojo", text: "colores = ['rojo']", bubble: "Agregado" },
      { id: "b3", type: "action", label: 'colores.append("verde")', sub: "Agregar verde", text: "colores = ['rojo', 'verde']", bubble: "Dos colores" },
      { id: "b4", type: "action", label: 'colores.append("azul")', sub: "Agregar azul", text: "colores = ['rojo', 'verde', 'azul']", bubble: "Tres colores" },
      { id: "b5", type: "print", label: "print(len(colores))", sub: "Mostrar longitud", text: "3", bubble: "3" },
      { id: "d1", type: "action", label: 'colores.add("rojo")', sub: "Método incorrecto", text: "AttributeError: 'list' has no attribute 'add'", bubble: "¡No existe add!", distractor: true, distractorReason: "Las listas usan append(), no add(). El método add() es de los conjuntos (set)." },
      { id: "d2", type: "print", label: "print(len(colores))", sub: "Antes de agregar", text: "0", bubble: "Lista aún vacía", distractor: true, distractorReason: "Si llamas len() antes de los append(), la lista todavía está vacía y devuelve 0." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  sec6_stg2_lvl3: {
    id: "sec6_stg2_lvl3", sectionId: "sec6", stageId: "sec6-stage2",
    order: 3, nextLevelId: "sec6_stg3_lvl1",
    title: "Modificar y eliminar", objective: "Modifica un elemento por índice y elimina otro con pop()",
    difficulty: "difícil", gameType: "parsons", points: 240, maxLives: 3,
    successMessage: "¡Dominas la modificación y eliminación de elementos!",
    info: {
      topic: "Modificación por índice y pop()",
      concepts: ["lista[i] = nuevo_valor", "lista.pop(i)", "lista.remove(x)"],
      introduction: "Puedes cambiar el valor de cualquier posición con `lista[i] = nuevo_valor`. Para eliminar por posición usa `pop(i)`; para eliminar por valor usa `remove(x)`.",
      tip: "Declara la lista, cambia el índice 1 con =, elimina con pop() y finalmente muestra el resultado.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'animales = ["perro", "gato", "pez"]', sub: "Lista inicial", text: 'animales = ["perro", "gato", "pez"]', bubble: "3 animales" },
      { id: "b2", type: "var", label: 'animales[1] = "conejo"', sub: "Modificar índice 1", text: 'animales = ["perro", "conejo", "pez"]', bubble: "Gato → conejo" },
      { id: "b3", type: "action", label: "animales.pop(2)", sub: "Eliminar índice 2", text: 'animales = ["perro", "conejo"]', bubble: "Pez eliminado" },
      { id: "b4", type: "print", label: "print(animales)", sub: "Mostrar resultado", text: "['perro', 'conejo']", bubble: "['perro', 'conejo']" },
      { id: "b5", type: "print", label: "print(len(animales))", sub: "Verificar longitud", text: "2", bubble: "2 elementos" },
      { id: "d1", type: "action", label: 'animales.remove(1)', sub: "Elimina por valor 1", text: "ValueError: 1 is not in list", bubble: "1 no está ahí", distractor: true, distractorReason: "remove() elimina por valor, no por índice. No hay ningún elemento igual a 1 en la lista." },
      { id: "d2", type: "var", label: 'animales[3] = "conejo"', sub: "Índice fuera de rango", text: "IndexError: list assignment index out of range", bubble: "¡Índice 3 no existe!", distractor: true, distractorReason: "La lista tiene 3 elementos (índices 0, 1, 2). El índice 3 no existe para reasignar." },
      { id: "d3", type: "action", label: "animales.pop()", sub: "Elimina el último", text: 'animales = ["perro", "conejo", "pez"] sin "pez"... espera', bubble: "¿Cuál sale?", distractor: true, distractorReason: "pop() sin argumento elimina el último elemento; aquí necesitamos pop(2) para eliminar exactamente índice 2." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 6 · STAGE 3 — Problemas tipo Parsons              ║
  // ╚══════════════════════════════════════════════════════════╝

  sec6_stg3_lvl1: {
    id: "sec6_stg3_lvl1", sectionId: "sec6", stageId: "sec6-stage3",
    order: 1, nextLevelId: "sec6_stg3_lvl2",
    title: "Acceso por índice", objective: "Ordena el código para acceder a elementos específicos de una lista",
    difficulty: "fácil", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Código ordenado correctamente!",
    info: {
      topic: "Acceso por índice positivo y negativo",
      concepts: ["lista[0]", "lista[-1]", "lista[1]"],
      introduction: "Python permite índices negativos: `lista[-1]` es el último elemento, `lista[-2]` el penúltimo, etc.",
      tip: "Declara la lista, luego imprime por índice positivo y al final usa el índice negativo -1 para el último.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'notas = [85, 90, 78, 95, 60]', sub: "Declarar lista de notas", text: 'notas = [85, 90, 78, 95, 60]', bubble: "5 notas" },
      { id: "b2", type: "print", label: "print(notas[0])", sub: "Primera nota", text: "85", bubble: "85" },
      { id: "b3", type: "print", label: "print(notas[2])", sub: "Tercera nota", text: "78", bubble: "78" },
      { id: "b4", type: "print", label: "print(notas[-1])", sub: "Última nota", text: "60", bubble: "60" },
      { id: "d1", type: "print", label: "print(notas[5])", sub: "Índice fuera de rango", text: "IndexError", bubble: "¡Solo hay 5!", distractor: true, distractorReason: "Con 5 elementos los índices válidos son 0 a 4. El índice 5 produce IndexError." },
      { id: "d2", type: "print", label: "print(notas[-6])", sub: "Índice negativo inválido", text: "IndexError", bubble: "Solo hasta -5", distractor: true, distractorReason: "El índice negativo mínimo para 5 elementos es -5. El -6 produce IndexError." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec6_stg3_lvl2: {
    id: "sec6_stg3_lvl2", sectionId: "sec6", stageId: "sec6-stage3",
    order: 2, nextLevelId: "sec6_stg3_lvl3",
    title: "Rebanado de listas (slicing)", objective: "Ordena el código para extraer sublistas usando slicing",
    difficulty: "medio", gameType: "parsons", points: 220, maxLives: 3,
    successMessage: "¡El slicing ya es parte de tu arsenal!",
    info: {
      topic: "Slicing: lista[inicio:fin]",
      concepts: ["lista[1:3]", "lista[:2]", "lista[2:]"],
      introduction: "`lista[inicio:fin]` extrae desde `inicio` (incluido) hasta `fin` (excluido). `lista[:n]` toma los primeros n elementos; `lista[n:]` toma desde n hasta el final.",
      tip: "Declara la lista, imprime un slice del medio, luego los primeros dos y al final desde el índice 3 en adelante.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'letras = ["a", "b", "c", "d", "e"]', sub: "Lista de letras", text: 'letras = ["a", "b", "c", "d", "e"]', bubble: "5 letras" },
      { id: "b2", type: "print", label: "print(letras[1:3])", sub: "Desde índice 1 hasta 2", text: "['b', 'c']", bubble: "['b', 'c']" },
      { id: "b3", type: "print", label: "print(letras[:2])", sub: "Primeros 2 elementos", text: "['a', 'b']", bubble: "['a', 'b']" },
      { id: "b4", type: "print", label: "print(letras[3:])", sub: "Desde índice 3 al final", text: "['d', 'e']", bubble: "['d', 'e']" },
      { id: "d1", type: "print", label: "print(letras[1:3])", sub: "Incluye índice 3", text: "['b', 'c', 'd']?", bubble: "El fin es excluido", distractor: true, distractorReason: "En slicing el índice final es excluido: letras[1:3] da 'b' y 'c', no 'd'." },
      { id: "d2", type: "print", label: "print(letras[3:1])", sub: "Inicio mayor que fin", text: "[]", bubble: "Lista vacía", distractor: true, distractorReason: "Cuando el inicio es mayor que el fin el slice devuelve una lista vacía." },
      { id: "d3", type: "var", label: 'letras = ["a", "b", "c", "d", "e"]', sub: "Declaración duplicada", text: "Reinicia la lista", bubble: "¿Dos veces?", distractor: true, distractorReason: "Solo se declara la lista una vez al inicio; declararla de nuevo la reinicia innecesariamente." },
    ],
    solution: ["b1", "b2", "b3", "b4"],
  },

  sec6_stg3_lvl3: {
    id: "sec6_stg3_lvl3", sectionId: "sec6", stageId: "sec6-stage3",
    order: 3, nextLevelId: "sec6_stg4_lvl1",
    title: "Búsqueda en lista", objective: "Ordena el código para verificar si un elemento está en la lista y encontrar su índice",
    difficulty: "difícil", gameType: "parsons", points: 280, maxLives: 3,
    successMessage: "¡Búsqueda completada con éxito!",
    info: {
      topic: "in y list.index()",
      concepts: ["x in lista", "lista.index(x)", "Condicional con in"],
      introduction: "El operador `in` devuelve True si el elemento existe. `lista.index(x)` devuelve la posición del primer elemento igual a `x`.",
      tip: "Declara la lista, verifica con `in` dentro de un if, y si está presente muestra su índice con .index().",
    },
    blocks: [
      { id: "b1", type: "var", label: 'ciudades = ["Lima", "Bogotá", "Quito", "Caracas"]', sub: "Lista de ciudades", text: 'ciudades = ["Lima", "Bogotá", "Quito", "Caracas"]', bubble: "4 ciudades" },
      { id: "b2", type: "var", label: 'buscar = "Quito"', sub: "Ciudad a buscar", text: 'buscar = "Quito"', bubble: "Buscando Quito" },
      { id: "b3", type: "condition", label: "if buscar in ciudades:", sub: "Verificar existencia", text: "True → entra al if", bubble: "¿Está Quito?" },
      { id: "b4", type: "print", label: 'print("Encontrada en índice:", ciudades.index(buscar))', sub: "Mostrar posición", text: "Encontrada en índice: 2", bubble: "Índice 2" },
      { id: "b5", type: "condition", label: "else:", sub: "No encontrada", text: "→ rama else", bubble: "Si no está" },
      { id: "b6", type: "print", label: 'print("No encontrada")', sub: "Mensaje alternativo", text: "No encontrada", bubble: "No está" },
      { id: "d1", type: "print", label: 'print(ciudades.index("Madrid"))', sub: "Ciudad no presente", text: "ValueError: 'Madrid' is not in list", bubble: "¡Error!", distractor: true, distractorReason: "Llamar .index() con un valor que no existe lanza ValueError. Por eso se usa `in` primero." },
      { id: "d2", type: "condition", label: "if buscar == ciudades:", sub: "Compara string con lista", text: "Siempre False", bubble: "Tipos diferentes", distractor: true, distractorReason: "No puedes comparar una cadena con una lista usando ==. Usa el operador `in`." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 6 · STAGE 4 — Recorridos con ciclos               ║
  // ╚══════════════════════════════════════════════════════════╝

  sec6_stg4_lvl1: {
    id: "sec6_stg4_lvl1", sectionId: "sec6", stageId: "sec6-stage4",
    order: 1, nextLevelId: "sec6_stg4_lvl2",
    title: "Imprimir cada elemento", objective: "Recorre una lista con for e imprime cada elemento",
    difficulty: "fácil", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Tu primer recorrido con for fue perfecto!",
    info: {
      topic: "for item in lista",
      concepts: ["Iteración", "Variable de ciclo", "Recorrido completo"],
      introduction: "El bucle `for item in lista:` itera sobre cada elemento de la lista, asignándolo uno por uno a la variable de ciclo.",
      tip: "Primero declara la lista, luego el for con la variable de ciclo y dentro del bloque indentado el print.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'mascotas = ["Luna", "Rocky", "Michi"]', sub: "Lista de mascotas", text: 'mascotas = ["Luna", "Rocky", "Michi"]', bubble: "3 mascotas" },
      { id: "b2", type: "loop", label: "for mascota in mascotas:", sub: "Recorrer lista", text: "Itera 3 veces", bubble: "Iterando..." },
      { id: "b3", type: "print", label: "    print(mascota)", sub: "Mostrar cada una (indentado)", text: "Luna\nRocky\nMichi", bubble: "Una por línea" },
      { id: "d1", type: "print", label: "print(mascota)", sub: "Sin indentación", text: "IndentationError", bubble: "¡Indentar!", distractor: true, distractorReason: "El cuerpo del for debe estar indentado con 4 espacios; sin indentación Python lanza IndentationError." },
      { id: "d2", type: "loop", label: "for mascotas in mascota:", sub: "Variables invertidas", text: "NameError: 'mascota' no definido", bubble: "¿Al revés?", distractor: true, distractorReason: "El formato correcto es `for elemento in lista`, no `for lista in elemento`." },
      { id: "d3", type: "print", label: "    print(mascotas)", sub: "Imprime la lista completa", text: "['Luna', 'Rocky', 'Michi'] × 3", bubble: "Lista entera", distractor: true, distractorReason: "print(mascotas) imprime la lista completa en cada iteración; debes usar la variable de ciclo `mascota`." },
    ],
    solution: ["b1", "b2", "b3"],
  },

  sec6_stg4_lvl2: {
    id: "sec6_stg4_lvl2", sectionId: "sec6", stageId: "sec6-stage4",
    order: 2, nextLevelId: "sec6_stg4_lvl3",
    title: "Suma acumulada", objective: "Recorre una lista de números y acumula su suma total",
    difficulty: "medio", gameType: "parsons", points: 220, maxLives: 3,
    successMessage: "¡Suma perfecta! El acumulador es una técnica fundamental.",
    info: {
      topic: "Acumulador con for",
      concepts: ["Variable acumuladora", "total += numero", "Inicializar en 0"],
      introduction: "Para sumar todos los elementos de una lista se usa un acumulador: una variable inicializada en 0 que se incrementa en cada iteración con `total += numero`.",
      tip: "Inicializa total = 0 antes del for, suma dentro del ciclo y muestra el resultado después del ciclo.",
    },
    blocks: [
      { id: "b1", type: "var", label: "precios = [15, 30, 20, 45, 10]", sub: "Lista de precios", text: "precios = [15, 30, 20, 45, 10]", bubble: "5 precios" },
      { id: "b2", type: "var", label: "total = 0", sub: "Acumulador inicial", text: "total = 0", bubble: "Empieza en 0" },
      { id: "b3", type: "loop", label: "for precio in precios:", sub: "Recorrer precios", text: "Itera 5 veces", bubble: "Iterando..." },
      { id: "b4", type: "var", label: "    total = total + precio", sub: "Acumular (indentado)", text: "15→45→65→110→120", bubble: "Sumando..." },
      { id: "b5", type: "print", label: 'print("Total:", total)', sub: "Mostrar suma (fuera del for)", text: "Total: 120", bubble: "Total: 120" },
      { id: "d1", type: "var", label: "    total = precio", sub: "Sobrescribe en vez de acumular", text: "total = 10 (solo el último)", bubble: "¡No acumula!", distractor: true, distractorReason: "Sin el `+ total` anterior se pierde la suma y solo queda el último valor." },
      { id: "d2", type: "print", label: '    print("Total:", total)', sub: "Imprime en cada iteración (indentado)", text: "Total: 15\nTotal: 45\n...", bubble: "5 veces", distractor: true, distractorReason: "El print debe estar fuera del for (sin indentación extra) para mostrar solo el total final." },
      { id: "d3", type: "var", label: "total = 0", sub: "Reinicia dentro del for", text: "total siempre 0 al inicio", bubble: "¡Reinicia!", distractor: true, distractorReason: "Si pones `total = 0` dentro del for, se reinicia en cada iteración y nunca acumula." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  sec6_stg4_lvl3: {
    id: "sec6_stg4_lvl3", sectionId: "sec6", stageId: "sec6-stage4",
    order: 3, nextLevelId: "sec6_stg5_lvl1",
    title: "for con enumerate()", objective: "Recorre la lista mostrando el índice y el valor de cada elemento",
    difficulty: "difícil", gameType: "parsons", points: 280, maxLives: 3,
    successMessage: "¡enumerate() ya es parte de tu caja de herramientas!",
    info: {
      topic: "enumerate(lista)",
      concepts: ["enumerate(lista)", "índice, valor", "Formato de salida"],
      introduction: "`enumerate(lista)` devuelve pares (índice, elemento) en cada iteración, lo que permite acceder al índice sin usar `range(len(lista))`.",
      tip: "Declara la lista, usa `for i, elemento in enumerate(lista):` y formatea la salida con el índice y el valor.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'planetas = ["Mercurio", "Venus", "Tierra", "Marte"]', sub: "Lista de planetas", text: 'planetas = ["Mercurio", "Venus", "Tierra", "Marte"]', bubble: "4 planetas" },
      { id: "b2", type: "loop", label: "for i, planeta in enumerate(planetas):", sub: "Índice + valor", text: "Pares (0, 'Mercurio')...", bubble: "Con índice" },
      { id: "b3", type: "print", label: '    print(i, "-", planeta)', sub: "Mostrar índice y planeta", text: "0 - Mercurio\n1 - Venus\n2 - Tierra\n3 - Marte", bubble: "Formato limpio" },
      { id: "d1", type: "loop", label: "for planeta in enumerate(planetas):", sub: "Un solo var para tupla", text: "(0, 'Mercurio')\n(1, 'Venus')...", bubble: "Imprime tuplas", distractor: true, distractorReason: "Sin desempaquetar en dos variables, `planeta` recibirá la tupla completa (i, 'nombre'), no el nombre solo." },
      { id: "d2", type: "loop", label: "for i, planeta in planetas:", sub: "Sin enumerate", text: "TypeError: cannot unpack non-sequence str", bubble: "¡Falta enumerate!", distractor: true, distractorReason: "Sin enumerate() Python intenta desempaquetar cada string de la lista como una tupla y lanza TypeError." },
      { id: "d3", type: "print", label: '    print(planeta, "-", i)', sub: "Valor antes que índice", text: "Mercurio - 0\nVenus - 1...", bubble: "Orden invertido", distractor: true, distractorReason: "El enunciado pide mostrar primero el índice y luego el valor, no al revés." },
    ],
    solution: ["b1", "b2", "b3"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 6 · STAGE 5 — Retos combinados                    ║
  // ╚══════════════════════════════════════════════════════════╝

  sec6_stg5_lvl1: {
    id: "sec6_stg5_lvl1", sectionId: "sec6", stageId: "sec6-stage5",
    order: 1, nextLevelId: "sec6_stg5_lvl2",
    title: "Encontrar el máximo", objective: "Encuentra el valor máximo de una lista sin usar max()",
    difficulty: "fácil", gameType: "parsons", points: 150, maxLives: 3,
    successMessage: "¡Encontraste el máximo manualmente. Así es como funciona por dentro!",
    info: {
      topic: "Búsqueda del máximo con for",
      concepts: ["Variable mayor", "Comparación en ciclo", "Inicializar con primer elemento"],
      introduction: "El algoritmo clásico para encontrar el máximo inicia una variable con el primer elemento y la actualiza cada vez que encuentra un número mayor.",
      tip: "Inicializa mayor con el primer elemento de la lista (índice 0), recorre con for, compara y actualiza si encuentras uno mayor.",
    },
    blocks: [
      { id: "b1", type: "var", label: "nums = [4, 17, 3, 25, 9, 11]", sub: "Lista de números", text: "nums = [4, 17, 3, 25, 9, 11]", bubble: "6 números" },
      { id: "b2", type: "var", label: "mayor = nums[0]", sub: "Inicializar con primer elemento", text: "mayor = 4", bubble: "Inicio: 4" },
      { id: "b3", type: "loop", label: "for n in nums:", sub: "Recorrer lista", text: "Itera 6 veces", bubble: "Comparando..." },
      { id: "b4", type: "condition", label: "    if n > mayor:", sub: "¿Es mayor? (indentado)", text: "25 > 4 → True", bubble: "Actualizar" },
      { id: "b5", type: "var", label: "        mayor = n", sub: "Actualizar mayor (doble indentado)", text: "mayor = 25", bubble: "Nuevo máximo" },
      { id: "b6", type: "print", label: 'print("Máximo:", mayor)', sub: "Resultado fuera del ciclo", text: "Máximo: 25", bubble: "Máximo: 25" },
      { id: "d1", type: "var", label: "mayor = 0", sub: "Inicializar en 0", text: "Funciona solo con positivos", bubble: "¿Y negativos?", distractor: true, distractorReason: "Inicializar en 0 falla si todos los números son negativos. Mejor usar el primer elemento." },
      { id: "d2", type: "condition", label: "    if n < mayor:", sub: "Busca el mínimo", text: "mayor = 3 (el mínimo)", bubble: "Busca el mínimo", distractor: true, distractorReason: "Con `<` encontrarías el mínimo, no el máximo. Usa `>` para el máximo." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  sec6_stg5_lvl2: {
    id: "sec6_stg5_lvl2", sectionId: "sec6", stageId: "sec6-stage5",
    order: 2, nextLevelId: "sec6_stg5_lvl3",
    title: "Filtrar elementos", objective: "Crea una nueva lista con solo los números pares de otra lista",
    difficulty: "medio", gameType: "parsons", points: 220, maxLives: 3,
    successMessage: "¡Lista filtrada perfectamente! El patrón acumulador-filtro es muy poderoso.",
    info: {
      topic: "Filtrado con for y condicional",
      concepts: ["Lista resultado vacía", "% (módulo)", "append condicional"],
      introduction: "Para filtrar una lista: crea una lista vacía para los resultados, recorre la original y usa `append` solo cuando el elemento cumple la condición.",
      tip: "Declara la lista origen y la lista resultado vacía, recorre con for, usa % 2 == 0 para detectar pares y agrega con append.",
    },
    blocks: [
      { id: "b1", type: "var", label: "numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]", sub: "Lista origen", text: "numeros = [1..10]", bubble: "Del 1 al 10" },
      { id: "b2", type: "var", label: "pares = []", sub: "Lista resultado vacía", text: "pares = []", bubble: "Vacía al inicio" },
      { id: "b3", type: "loop", label: "for n in numeros:", sub: "Recorrer números", text: "Itera 10 veces", bubble: "Revisando..." },
      { id: "b4", type: "condition", label: "    if n % 2 == 0:", sub: "¿Es par? (indentado)", text: "2, 4, 6, 8, 10 → True", bubble: "Par detectado" },
      { id: "b5", type: "action", label: "        pares.append(n)", sub: "Agregar par (doble indentado)", text: "pares crece", bubble: "Guardando par" },
      { id: "b6", type: "print", label: "print(pares)", sub: "Mostrar pares", text: "[2, 4, 6, 8, 10]", bubble: "[2, 4, 6, 8, 10]" },
      { id: "d1", type: "condition", label: "    if n % 2 == 1:", sub: "Filtra impares", text: "[1, 3, 5, 7, 9]", bubble: "Son impares", distractor: true, distractorReason: "Con `% 2 == 1` filtras los impares, no los pares. Usa `% 2 == 0` para pares." },
      { id: "d2", type: "action", label: "        numeros.append(n)", sub: "Agrega a la lista incorrecta", text: "numeros crece infinito", bubble: "¡Lista equivocada!", distractor: true, distractorReason: "Debes agregar los pares a la lista `pares`, no de nuevo a `numeros`." },
      { id: "d3", type: "var", label: "pares = []", sub: "Reinicia dentro del for", text: "pares siempre vacía", bubble: "¡Reinicia cada vez!", distractor: true, distractorReason: "Si pones `pares = []` dentro del for, la lista resultado se borra en cada iteración." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  sec6_stg5_lvl3: {
    id: "sec6_stg5_lvl3", sectionId: "sec6", stageId: "sec6-stage5",
    order: 3, nextLevelId: "sec7_stg1_lvl1",
    title: "Contar ocurrencias", objective: "Cuenta cuántas veces aparece un valor en la lista sin usar .count()",
    difficulty: "difícil", gameType: "parsons", points: 280, maxLives: 3,
    successMessage: "¡Excelente! Implementaste tu propio contador manual.",
    info: {
      topic: "Contador manual con for",
      concepts: ["contador = 0", "contador += 1", "Comparación en ciclo"],
      introduction: "Para contar ocurrencias manualmente: inicializa un contador en 0 y auméntalo en 1 cada vez que el elemento sea igual al buscado.",
      tip: "Declara la lista y el valor buscado, inicializa el contador en 0, recorre con for y compara con == para incrementar.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'votos = ["A", "B", "A", "C", "A", "B", "A"]', sub: "Lista de votos", text: 'votos = ["A","B","A","C","A","B","A"]', bubble: "7 votos" },
      { id: "b2", type: "var", label: 'buscar = "A"', sub: "Valor a contar", text: 'buscar = "A"', bubble: "Contando A" },
      { id: "b3", type: "var", label: "contador = 0", sub: "Inicializar contador", text: "contador = 0", bubble: "Empieza en 0" },
      { id: "b4", type: "loop", label: "for voto in votos:", sub: "Recorrer votos", text: "Itera 7 veces", bubble: "Revisando..." },
      { id: "b5", type: "condition", label: "    if voto == buscar:", sub: "¿Es el valor buscado?", text: "A == A → True (4 veces)", bubble: "Coincide" },
      { id: "b6", type: "var", label: "        contador += 1", sub: "Incrementar contador", text: "contador: 1→2→3→4", bubble: "Sumando" },
      { id: "b7", type: "print", label: 'print("Conteo de", buscar, ":", contador)', sub: "Mostrar resultado", text: "Conteo de A : 4", bubble: "4 votos para A" },
      { id: "d1", type: "var", label: "        contador = 1", sub: "Reinicia a 1", text: "contador siempre 1", bubble: "¡No acumula!", distractor: true, distractorReason: "Asignar 1 en vez de sumar 1 reinicia el contador; usa `+= 1`." },
      { id: "d2", type: "condition", label: "    if voto != buscar:", sub: "Cuenta los que NO son A", text: "contador = 3", bubble: "Cuenta los otros", distractor: true, distractorReason: "Con `!=` cuentas los votos que NO son \"A\". Usa `==` para contar los que sí son \"A\"." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 7 · STAGE 1 — Problemas guiados                   ║
  // ╚══════════════════════════════════════════════════════════╝

  sec7_stg1_lvl1: {
    id: "sec7_stg1_lvl1", sectionId: "sec7", stageId: "sec7-stage1",
    order: 1, nextLevelId: "sec7_stg1_lvl2",
    title: "Calculadora de propina", objective: "Calcula la propina y el total de una cena según el porcentaje elegido",
    difficulty: "fácil", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡Calculadora lista! Variables, operaciones y print dominados.",
    info: {
      topic: "Variables + operaciones aritméticas",
      concepts: ["Multiplicación de float", "División", "Formato de salida"],
      introduction: "Combinamos variables, operaciones aritméticas y print para resolver un problema del mundo real: calcular propina.",
      tip: "Declara precio y porcentaje, calcula propina con multiplicación, suma al total y muestra ambos resultados.",
    },
    blocks: [
      { id: "b1", type: "var", label: "precio_cena = 350", sub: "Precio de la cena", text: "precio_cena = 350", bubble: "$350" },
      { id: "b2", type: "var", label: "porcentaje_propina = 0.15", sub: "15% de propina", text: "porcentaje_propina = 0.15", bubble: "15%" },
      { id: "b3", type: "var", label: "propina = precio_cena * porcentaje_propina", sub: "Calcular propina", text: "propina = 52.5", bubble: "$52.5" },
      { id: "b4", type: "var", label: "total = precio_cena + propina", sub: "Total a pagar", text: "total = 402.5", bubble: "$402.5" },
      { id: "b5", type: "print", label: 'print("Propina:", propina)', sub: "Mostrar propina", text: "Propina: 52.5", bubble: "Propina: 52.5" },
      { id: "b6", type: "print", label: 'print("Total a pagar:", total)', sub: "Mostrar total", text: "Total a pagar: 402.5", bubble: "Total: 402.5" },
      { id: "d1", type: "var", label: "propina = precio_cena / porcentaje_propina", sub: "División en vez de multiplicación", text: "propina = 2333.33", bubble: "¡No es así!", distractor: true, distractorReason: "El porcentaje se multiplica, no divide. precio × 0.15 = propina." },
      { id: "d2", type: "var", label: "total = propina + porcentaje_propina", sub: "Suma porcentaje al total", text: "total = 52.65", bubble: "Fórmula incorrecta", distractor: true, distractorReason: "El total es precio_cena + propina, no propina + porcentaje." },
      { id: "d3", type: "print", label: 'print("Total a pagar:", precio_cena)', sub: "Muestra el precio sin propina", text: "Total a pagar: 350", bubble: "Sin propina", distractor: true, distractorReason: "Debes mostrar `total` (que ya incluye la propina), no el precio original." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6"],
  },

  sec7_stg1_lvl2: {
    id: "sec7_stg1_lvl2", sectionId: "sec7", stageId: "sec7-stage1",
    order: 2, nextLevelId: "sec7_stg1_lvl3",
    title: "Clasificador de edades", objective: "Clasifica a una persona en niño, adolescente, adulto o adulto mayor",
    difficulty: "medio", gameType: "parsons", points: 260, maxLives: 3,
    successMessage: "¡Clasificación perfecta! if / elif / else bajo control.",
    info: {
      topic: "Variables + if / elif / else encadenado",
      concepts: ["elif múltiple", "Rangos numéricos", "Cobertura total de casos"],
      introduction: "Cuando hay más de dos casos se usa `elif`. El orden importa: Python evalúa de arriba hacia abajo y ejecuta el primer bloque cuya condición sea True.",
      tip: "Declara edad, luego encadena if (< 13) → elif (< 18) → elif (< 65) → else para adulto mayor.",
    },
    blocks: [
      { id: "b1", type: "var", label: "edad = 45", sub: "Edad a clasificar", text: "edad = 45", bubble: "45 años" },
      { id: "b2", type: "condition", label: "if edad < 13:", sub: "Niño", text: "45 < 13 → False", bubble: "¿Niño?" },
      { id: "b3", type: "print", label: '    print("Niño")', sub: "Resultado niño", text: "Niño", bubble: "Niño" },
      { id: "b4", type: "condition", label: "elif edad < 18:", sub: "Adolescente", text: "45 < 18 → False", bubble: "¿Adolescente?" },
      { id: "b5", type: "print", label: '    print("Adolescente")', sub: "Resultado adolescente", text: "Adolescente", bubble: "Adolescente" },
      { id: "b6", type: "condition", label: "elif edad < 65:", sub: "Adulto", text: "45 < 65 → True ✓", bubble: "¡Adulto!" },
      { id: "b7", type: "print", label: '    print("Adulto")', sub: "Resultado adulto", text: "Adulto", bubble: "Adulto" },
      { id: "b8", type: "condition", label: "else:", sub: "Adulto mayor (≥ 65)", text: "→ si ninguno anterior", bubble: "Adulto mayor" },
      { id: "b9", type: "print", label: '    print("Adulto mayor")', sub: "Resultado adulto mayor", text: "Adulto mayor", bubble: "Adulto mayor" },
      { id: "d1", type: "condition", label: "if edad < 18:", sub: "Salta la condición niño", text: "Rango niño absorbido por adolescente", bubble: "Niño ≡ adolescente?", distractor: true, distractorReason: "Si pones `< 18` primero sin el caso `< 13`, los niños también imprimirían 'Adolescente'." },
      { id: "d2", type: "condition", label: "if edad < 65:", sub: "if en vez de elif", text: "Puede entrar en múltiples ramas", bubble: "¿Dos categorías?", distractor: true, distractorReason: "Usar `if` en vez de `elif` hace que Python evalúe ese bloque independientemente, pudiendo ejecutar varias ramas." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9"],
  },

  sec7_stg1_lvl3: {
    id: "sec7_stg1_lvl3", sectionId: "sec7", stageId: "sec7-stage1",
    order: 3, nextLevelId: "sec7_stg2_lvl1",
    title: "Tabla de multiplicar", objective: "Genera e imprime la tabla de multiplicar de un número del 1 al 10",
    difficulty: "difícil", gameType: "parsons", points: 320, maxLives: 3,
    successMessage: "¡Tabla generada! range(), for y formato de texto perfectamente combinados.",
    info: {
      topic: "Variables + for + range() + formato",
      concepts: ["range(1, 11)", "Multiplicación en ciclo", "f-string o concatenación"],
      introduction: "Combinamos una variable para el número base, `range(1, 11)` para los multiplicadores del 1 al 10, y una f-string para mostrar cada línea con formato.",
      tip: "Declara el número, itera con range(1, 11), calcula el resultado dentro del ciclo y muestra con f-string.",
    },
    blocks: [
      { id: "b1", type: "var", label: "numero = 7", sub: "Número base", text: "numero = 7", bubble: "Tabla del 7" },
      { id: "b2", type: "print", label: 'print("--- Tabla del", numero, "---")', sub: "Encabezado", text: "--- Tabla del 7 ---", bubble: "Encabezado" },
      { id: "b3", type: "loop", label: "for i in range(1, 11):", sub: "Del 1 al 10", text: "i = 1, 2, ..., 10", bubble: "10 iteraciones" },
      { id: "b4", type: "var", label: "    resultado = numero * i", sub: "Calcular producto (indentado)", text: "7, 14, 21, ... 70", bubble: "Calculando" },
      { id: "b5", type: "print", label: '    print(numero, "x", i, "=", resultado)', sub: "Mostrar línea (indentado)", text: "7 x 1 = 7\n7 x 2 = 14\n...\n7 x 10 = 70", bubble: "Línea formateada" },
      { id: "d1", type: "loop", label: "for i in range(10):", sub: "range(10) empieza en 0", text: "i = 0, 1, ..., 9 (tabla del 0 al 9)", bubble: "¡Incluye el 0!", distractor: true, distractorReason: "range(10) va del 0 al 9. Para la tabla del 1 al 10 se necesita range(1, 11)." },
      { id: "d2", type: "loop", label: "for i in range(1, 10):", sub: "Llega solo al 9", text: "Falta 7 × 10", bubble: "Sin el 10", distractor: true, distractorReason: "range(1, 10) excluye el 10. Usa range(1, 11) para incluirlo." },
      { id: "d3", type: "var", label: "    resultado = i * i", sub: "Cuadrado de i", text: "1, 4, 9, 16... (cuadrados)", bubble: "No es la tabla", distractor: true, distractorReason: "i * i calcula el cuadrado de i, no el producto de numero × i." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 7 · STAGE 2 — Problemas semi-guiados              ║
  // ╚══════════════════════════════════════════════════════════╝

  sec7_stg2_lvl1: {
    id: "sec7_stg2_lvl1", sectionId: "sec7", stageId: "sec7-stage2",
    order: 1, nextLevelId: "sec7_stg2_lvl2",
    title: "Adivina el número", objective: "Simula un juego en el que se compara un número secreto con intentos de una lista",
    difficulty: "fácil", gameType: "parsons", points: 200, maxLives: 3,
    successMessage: "¡Número adivinado! Variables, listas, for y condicionales integrados.",
    info: {
      topic: "Listas + for + condicionales",
      concepts: ["Comparación en ciclo", "break (conceptual)", "Mensaje de resultado"],
      introduction: "Recorremos una lista de intentos. Si alguno iguala al número secreto mostramos '¡Correcto!'; de lo contrario mostramos que falló.",
      tip: "Declara el número secreto y la lista de intentos. Recorre con for, compara con ==, imprime el resultado según corresponda.",
    },
    blocks: [
      { id: "b1", type: "var", label: "secreto = 42", sub: "Número secreto", text: "secreto = 42", bubble: "Es el 42" },
      { id: "b2", type: "var", label: "intentos = [15, 30, 42, 50]", sub: "Lista de intentos", text: "intentos = [15, 30, 42, 50]", bubble: "4 intentos" },
      { id: "b3", type: "loop", label: "for intento in intentos:", sub: "Recorrer intentos", text: "Itera 4 veces", bubble: "Comparando..." },
      { id: "b4", type: "condition", label: "    if intento == secreto:", sub: "¿Acierto?", text: "42 == 42 → True", bubble: "¡Acertó!" },
      { id: "b5", type: "print", label: '        print(intento, "→ ¡Correcto!")', sub: "Mensaje de acierto", text: "42 → ¡Correcto!", bubble: "¡Correcto!" },
      { id: "b6", type: "condition", label: "    else:", sub: "Fallo", text: "15, 30, 50 → else", bubble: "Falló" },
      { id: "b7", type: "print", label: '        print(intento, "→ Incorrecto")', sub: "Mensaje de fallo", text: "15 → Incorrecto\n30 → Incorrecto\n50 → Incorrecto", bubble: "Incorrecto" },
      { id: "d1", type: "condition", label: "    if intento = secreto:", sub: "Asignación en vez de comparación", text: "SyntaxError", bubble: "= no es ==", distractor: true, distractorReason: "Un solo `=` es asignación. Para comparar debes usar `==`." },
      { id: "d2", type: "var", label: "intentos = [15, 30, 42, 50]", sub: "Lista declarada dentro del for", text: "Se reinicia en cada iteración", bubble: "¡Bucle infinito!", distractor: true, distractorReason: "Declarar la lista dentro del for la reinicia en cada iteración, generando un bucle potencialmente infinito." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"],
  },

  sec7_stg2_lvl2: {
    id: "sec7_stg2_lvl2", sectionId: "sec7", stageId: "sec7-stage2",
    order: 2, nextLevelId: "sec7_stg2_lvl3",
    title: "Promedio de calificaciones", objective: "Calcula el promedio de una lista de notas y muestra si el estudiante aprobó",
    difficulty: "medio", gameType: "parsons", points: 260, maxLives: 3,
    successMessage: "¡Promedio calculado y evaluado! Listas, ciclos y condicionales integrados.",
    info: {
      topic: "Suma + len + condicional",
      concepts: ["Acumulador", "División total/len", "if/else de aprobación"],
      introduction: "Para calcular el promedio: suma todos los elementos con un acumulador, divide entre la cantidad de elementos y compara con el umbral de aprobación.",
      tip: "Declara notas y suma=0, recorre acumulando, calcula promedio dividiendo entre len(notas), luego evalúa con if/else.",
    },
    blocks: [
      { id: "b1", type: "var", label: "notas = [72, 85, 60, 90, 78]", sub: "Lista de notas", text: "notas = [72, 85, 60, 90, 78]", bubble: "5 notas" },
      { id: "b2", type: "var", label: "suma = 0", sub: "Acumulador inicial", text: "suma = 0", bubble: "Empieza en 0" },
      { id: "b3", type: "loop", label: "for nota in notas:", sub: "Recorrer notas", text: "Itera 5 veces", bubble: "Sumando..." },
      { id: "b4", type: "var", label: "    suma = suma + nota", sub: "Acumular (indentado)", text: "72→157→217→307→385", bubble: "Suma parcial" },
      { id: "b5", type: "var", label: "promedio = suma / len(notas)", sub: "Calcular promedio", text: "promedio = 77.0", bubble: "Promedio: 77" },
      { id: "b6", type: "condition", label: "if promedio >= 70:", sub: "¿Aprobó?", text: "77 >= 70 → True", bubble: "¡Aprobó!" },
      { id: "b7", type: "print", label: 'print("Promedio:", promedio, "→ Aprobado")', sub: "Mensaje aprobado", text: "Promedio: 77.0 → Aprobado", bubble: "Aprobado" },
      { id: "b8", type: "condition", label: "else:", sub: "Reprobó", text: "→ si promedio < 70", bubble: "Reprobó" },
      { id: "b9", type: "print", label: 'print("Promedio:", promedio, "→ Reprobado")', sub: "Mensaje reprobado", text: "Promedio: ... → Reprobado", bubble: "Reprobado" },
      { id: "d1", type: "var", label: "promedio = suma / 5", sub: "Hardcodea la cantidad", text: "Solo funciona con 5 notas", bubble: "¿Y si cambia?", distractor: true, distractorReason: "Dividir entre el literal 5 rompe el código si la lista tiene diferente cantidad de notas. Usa len(notas)." },
      { id: "d2", type: "var", label: "    suma = nota", sub: "No acumula", text: "suma = 78 (solo la última)", bubble: "¡Sobrescribe!", distractor: true, distractorReason: "Sin el `suma +` anterior, solo guarda la última nota y no acumula la suma total." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9"],
  },

  sec7_stg2_lvl3: {
    id: "sec7_stg2_lvl3", sectionId: "sec7", stageId: "sec7-stage2",
    order: 3, nextLevelId: "sec7_stg3_lvl1",
    title: "Mini inventario", objective: "Gestiona un inventario: agrega productos, verifica existencia y muestra el total",
    difficulty: "difícil", gameType: "parsons", points: 320, maxLives: 3,
    successMessage: "¡Inventario gestionado! Listas, funciones básicas y condicionales combinados.",
    info: {
      topic: "Listas como estructuras de datos",
      concepts: ["append()", "in", "len()", "Flujo condicional"],
      introduction: "Las listas pueden representar estructuras del mundo real, como un inventario. Se pueden agregar elementos, verificar si existen y contarlos.",
      tip: "Declara inventario vacío, agrega con append, verifica con in dentro de if, y muestra la cantidad con len al final.",
    },
    blocks: [
      { id: "b1", type: "var", label: "inventario = []", sub: "Inventario vacío", text: "inventario = []", bubble: "Sin productos" },
      { id: "b2", type: "action", label: 'inventario.append("Lápiz")', sub: "Agregar lápiz", text: "inventario = ['Lápiz']", bubble: "Lápiz agregado" },
      { id: "b3", type: "action", label: 'inventario.append("Cuaderno")', sub: "Agregar cuaderno", text: "inventario = ['Lápiz', 'Cuaderno']", bubble: "Cuaderno agregado" },
      { id: "b4", type: "action", label: 'inventario.append("Borrador")', sub: "Agregar borrador", text: "inventario = ['Lápiz', 'Cuaderno', 'Borrador']", bubble: "Borrador agregado" },
      { id: "b5", type: "var", label: 'buscar = "Cuaderno"', sub: "Producto a buscar", text: 'buscar = "Cuaderno"', bubble: "¿Hay Cuaderno?" },
      { id: "b6", type: "condition", label: "if buscar in inventario:", sub: "¿Existe en inventario?", text: "True → entra al if", bubble: "Sí existe" },
      { id: "b7", type: "print", label: 'print(buscar, "está en el inventario")', sub: "Producto encontrado", text: "Cuaderno está en el inventario", bubble: "¡Encontrado!" },
      { id: "b8", type: "condition", label: "else:", sub: "No existe", text: "→ rama else", bubble: "No está" },
      { id: "b9", type: "print", label: 'print(buscar, "NO está en el inventario")', sub: "Producto no encontrado", text: "Cuaderno NO está en el inventario", bubble: "No está" },
      { id: "b10", type: "print", label: 'print("Total de productos:", len(inventario))', sub: "Mostrar total", text: "Total de productos: 3", bubble: "3 productos" },
      { id: "d1", type: "condition", label: "if buscar == inventario:", sub: "Compara string con lista", text: "Siempre False", bubble: "Tipos distintos", distractor: true, distractorReason: "No puedes comparar una cadena con una lista usando ==. Usa el operador `in`." },
      { id: "d2", type: "print", label: 'print("Total:", len)', sub: "len sin paréntesis ni arg", text: "<built-in function len>", bubble: "¡Falta llamar len!", distractor: true, distractorReason: "`len` sin paréntesis ni argumento imprime la referencia a la función, no la longitud." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 7 · STAGE 3 — Depuración avanzada                 ║
  // ╚══════════════════════════════════════════════════════════╝

  sec7_stg3_lvl1: {
    id: "sec7_stg3_lvl1", sectionId: "sec7", stageId: "sec7-stage3",
    order: 1, nextLevelId: "sec7_stg3_lvl2",
    title: "El acumulador roto", objective: "Detecta y corrige el bug en un programa que calcula el total de ventas",
    difficulty: "fácil", gameType: "parsons", points: 250, maxLives: 3,
    successMessage: "¡Bug detectado y corregido! La depuración es una habilidad clave.",
    info: {
      topic: "Bug: acumulador fuera del ciclo",
      concepts: ["Alcance de variables", "Indentación lógica", "Acumulador dentro del for"],
      introduction: "Un error sutil: si la suma acumuladora se imprime dentro del bucle en lugar de fuera, o si la inicialización está en el lugar incorrecto, el resultado es incorrecto.",
      tip: "El acumulador debe inicializarse ANTES del for y mostrarse DESPUÉS del for. Dentro del for solo va la suma parcial.",
    },
    blocks: [
      { id: "b1", type: "var", label: "ventas = [100, 250, 180, 320, 90]", sub: "Lista de ventas diarias", text: "ventas = [100, 250, 180, 320, 90]", bubble: "5 días" },
      { id: "b2", type: "var", label: "total_ventas = 0", sub: "Acumulador ANTES del for", text: "total_ventas = 0", bubble: "Iniciar antes" },
      { id: "b3", type: "loop", label: "for venta in ventas:", sub: "Recorrer ventas", text: "Itera 5 veces", bubble: "Sumando..." },
      { id: "b4", type: "var", label: "    total_ventas += venta", sub: "Sumar dentro del for (indentado)", text: "100→350→530→850→940", bubble: "Acumulando" },
      { id: "b5", type: "condition", label: "if total_ventas > 500:", sub: "¿Meta superada? (fuera del for)", text: "940 > 500 → True", bubble: "¡Meta superada!" },
      { id: "b6", type: "print", label: '    print("Meta superada. Total:", total_ventas)', sub: "Resultado positivo", text: "Meta superada. Total: 940", bubble: "940" },
      { id: "b7", type: "condition", label: "else:", sub: "Meta no alcanzada", text: "→ si total <= 500", bubble: "Sin meta" },
      { id: "b8", type: "print", label: '    print("Meta no alcanzada. Total:", total_ventas)', sub: "Resultado negativo", text: "Meta no alcanzada. Total: ...", bubble: "Meta no alcanzada" },
      { id: "d1", type: "var", label: "    total_ventas = 0", sub: "Reinicia DENTRO del for", text: "total_ventas siempre 0 al inicio", bubble: "¡Bug clásico!", distractor: true, distractorReason: "Inicializar el acumulador dentro del for lo reinicia en cada iteración; nunca acumula el total real." },
      { id: "d2", type: "print", label: '    print("Meta superada. Total:", total_ventas)', sub: "print dentro del for", text: "Se imprime en cada iteración", bubble: "5 veces!", distractor: true, distractorReason: "El print del resultado final debe estar fuera del for para ejecutarse solo una vez con el total acumulado." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"],
  },

  sec7_stg3_lvl2: {
    id: "sec7_stg3_lvl2", sectionId: "sec7", stageId: "sec7-stage3",
    order: 2, nextLevelId: "sec7_stg3_lvl3",
    title: "La función defectuosa", objective: "Encuentra y corrige el error lógico en una función que clasifica temperaturas",
    difficulty: "medio", gameType: "parsons", points: 300, maxLives: 3,
    successMessage: "¡Función depurada! El orden de las condiciones en elif es crucial.",
    info: {
      topic: "Bug: condiciones elif en orden incorrecto",
      concepts: ["elif en cascada", "Corte anticipado", "Rangos solapados"],
      introduction: "Si los elif están en el orden incorrecto, una condición más amplia puede absorber todos los casos antes de que se evalúen los específicos.",
      tip: "Las condiciones deben ir de más restrictiva a más general: frío (< 10) → fresco (< 20) → cálido (< 30) → caluroso.",
    },
    blocks: [
      { id: "b1", type: "func", label: "def clasificar_temp(t):", sub: "Definir función", text: "def clasificar_temp(t):", bubble: "Definiendo" },
      { id: "b2", type: "condition", label: "    if t < 10:", sub: "Frío: menos de 10°", text: "t < 10 → 'Frío'", bubble: "Frío" },
      { id: "b3", type: "return", label: '        return "Frío"', sub: "Retornar Frío", text: "Frío", bubble: "→ Frío" },
      { id: "b4", type: "condition", label: "    elif t < 20:", sub: "Fresco: 10 a 19°", text: "t < 20 → 'Fresco'", bubble: "Fresco" },
      { id: "b5", type: "return", label: '        return "Fresco"', sub: "Retornar Fresco", text: "Fresco", bubble: "→ Fresco" },
      { id: "b6", type: "condition", label: "    elif t < 30:", sub: "Cálido: 20 a 29°", text: "t < 30 → 'Cálido'", bubble: "Cálido" },
      { id: "b7", type: "return", label: '        return "Cálido"', sub: "Retornar Cálido", text: "Cálido", bubble: "→ Cálido" },
      { id: "b8", type: "condition", label: "    else:", sub: "Caluroso: 30° o más", text: "→ 'Caluroso'", bubble: "Caluroso" },
      { id: "b9", type: "return", label: '        return "Caluroso"', sub: "Retornar Caluroso", text: "Caluroso", bubble: "→ Caluroso" },
      { id: "b10", type: "print", label: 'print(clasificar_temp(25))', sub: "Probar función con 25°", text: "Cálido", bubble: "25° → Cálido" },
      { id: "d1", type: "condition", label: "    if t < 30:", sub: "Condición amplia primero", text: "5°, 15°, 25° todos → 'Cálido'", bubble: "Absorbe todo", distractor: true, distractorReason: "Si pones < 30 antes que < 10 y < 20, todos los valores menores a 30 retornarán 'Cálido'." },
      { id: "d2", type: "condition", label: "    elif t < 10:", sub: "Frío como elif (no if)", text: "Nunca se evalúa si < 30 ya salió", bubble: "Condición inalcanzable", distractor: true, distractorReason: "La primera condición debe ser `if`, no `elif`. Si la condición más amplia va primero con `if`, los casos específicos nunca se evalúan." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10"],
  },

  sec7_stg3_lvl3: {
    id: "sec7_stg3_lvl3", sectionId: "sec7", stageId: "sec7-stage3",
    order: 3, nextLevelId: "sec7_stg4_lvl1",
    title: "El buscador silencioso", objective: "Depura un programa que busca el primer número negativo en una lista pero nunca imprime nada",
    difficulty: "difícil", gameType: "parsons", points: 400, maxLives: 3,
    successMessage: "¡Bug silencioso atrapado! Los errores de lógica son los más difíciles de encontrar.",
    info: {
      topic: "Bug: variable bandera y flujo lógico",
      concepts: ["Variable bandera (flag)", "Inicialización correcta", "Condicional post-ciclo"],
      introduction: "Un 'bug silencioso' no produce error pero tampoco el resultado correcto. Aquí: la variable bandera se inicializa dentro del ciclo, resetéandose en cada iteración.",
      tip: "La variable bandera `encontrado` y `primer_negativo` deben declararse ANTES del for. El print final va fuera del ciclo.",
    },
    blocks: [
      { id: "b1", type: "var", label: "nums = [4, 7, -3, 9, -1, 5]", sub: "Lista con negativos", text: "nums = [4, 7, -3, 9, -1, 5]", bubble: "6 números" },
      { id: "b2", type: "var", label: "encontrado = False", sub: "Bandera inicial (antes del for)", text: "encontrado = False", bubble: "No encontrado aún" },
      { id: "b3", type: "var", label: "primer_negativo = None", sub: "Almacén inicial (antes del for)", text: "primer_negativo = None", bubble: "None por ahora" },
      { id: "b4", type: "loop", label: "for n in nums:", sub: "Recorrer lista", text: "Itera 6 veces", bubble: "Buscando..." },
      { id: "b5", type: "condition", label: "    if n < 0 and not encontrado:", sub: "¿Negativo y no hallado aún?", text: "-3 < 0 y no encontrado → True", bubble: "¡Negativo!" },
      { id: "b6", type: "var", label: "        primer_negativo = n", sub: "Guardar primer negativo", text: "primer_negativo = -3", bubble: "Es -3" },
      { id: "b7", type: "var", label: "        encontrado = True", sub: "Marcar bandera", text: "encontrado = True", bubble: "Bandera alzada" },
      { id: "b8", type: "condition", label: "if encontrado:", sub: "¿Se encontró? (fuera del for)", text: "True → imprime", bubble: "Sí se encontró" },
      { id: "b9", type: "print", label: 'print("Primer negativo:", primer_negativo)', sub: "Mostrar resultado", text: "Primer negativo: -3", bubble: "-3" },
      { id: "b10", type: "condition", label: "else:", sub: "Ningún negativo", text: "→ si encontrado = False", bubble: "Sin negativos" },
      { id: "b11", type: "print", label: 'print("No hay números negativos")', sub: "Sin negativo encontrado", text: "No hay números negativos", bubble: "Lista positiva" },
      { id: "d1", type: "var", label: "    encontrado = False", sub: "Bandera DENTRO del for", text: "Se reinicia en cada iteración (bug silencioso)", bubble: "¡Bug silencioso!", distractor: true, distractorReason: "Si la bandera se reinicia a False en cada iteración, nunca puede quedar en True al salir del ciclo." },
      { id: "d2", type: "condition", label: "    if encontrado:", sub: "Verificación DENTRO del for", text: "Puede ejecutarse antes de terminar de buscar", bubble: "Demasiado pronto", distractor: true, distractorReason: "El if final debe ir fuera del for para evaluar el resultado completo después de recorrer toda la lista." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10", "b11"],
  },

  // ╔══════════════════════════════════════════════════════════╗
  // ║  SEC 7 · STAGE 4 — Reto final                          ║
  // ╚══════════════════════════════════════════════════════════╝

  sec7_stg4_lvl1: {
    id: "sec7_stg4_lvl1", sectionId: "sec7", stageId: "sec7-stage4",
    order: 1, nextLevelId: "sec7_stg4_lvl2",
    title: "Sistema de calificaciones", objective: "Procesa una lista de estudiantes con sus notas, calcula promedios y asigna letra",
    difficulty: "fácil", gameType: "parsons", points: 250, maxLives: 3,
    successMessage: "¡Sistema de calificaciones implementado! Todo el conocimiento acumulado en un solo programa.",
    info: {
      topic: "Listas de listas + for + condicionales",
      concepts: ["Lista de pares [nombre, nota]", "Acceso por índice dentro del for", "Clasificación por rangos"],
      introduction: "Un programa real combina múltiples conceptos: recorrer una lista de listas, acceder a subelementos por índice y clasificar con if/elif/else.",
      tip: "Cada elemento de estudiantes es una sublista [nombre, nota]. Accede con [0] y [1]. Clasifica la nota con elif encadenado.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'estudiantes = [["Ana", 92], ["Luis", 74], ["Mia", 55], ["Carlos", 88]]', sub: "Lista de estudiantes y notas", text: "4 estudiantes", bubble: "Lista de listas" },
      { id: "b2", type: "loop", label: "for alumno in estudiantes:", sub: "Recorrer estudiantes", text: "Itera 4 veces", bubble: "Procesando..." },
      { id: "b3", type: "var", label: "    nombre = alumno[0]", sub: "Extraer nombre (indentado)", text: "Ana, Luis, Mia, Carlos", bubble: "Nombre" },
      { id: "b4", type: "var", label: "    nota = alumno[1]", sub: "Extraer nota (indentado)", text: "92, 74, 55, 88", bubble: "Nota" },
      { id: "b5", type: "condition", label: "    if nota >= 90:", sub: "¿A?", text: "92 → A", bubble: "A" },
      { id: "b6", type: "var", label: '        letra = "A"', sub: "Asignar A", text: "letra = A", bubble: "Excelente" },
      { id: "b7", type: "condition", label: "    elif nota >= 70:", sub: "¿B?", text: "74, 88 → B", bubble: "B" },
      { id: "b8", type: "var", label: '        letra = "B"', sub: "Asignar B", text: "letra = B", bubble: "Bien" },
      { id: "b9", type: "condition", label: "    else:", sub: "F (< 70)", text: "55 → F", bubble: "F" },
      { id: "b10", type: "var", label: '        letra = "F"', sub: "Asignar F", text: "letra = F", bubble: "Reprobado" },
      { id: "b11", type: "print", label: 'print(nombre, "-", nota, "→", letra)', sub: "Mostrar resultado de cada alumno", text: "Ana - 92 → A\nLuis - 74 → B\nMia - 55 → F\nCarlos - 88 → B", bubble: "Resultado" },
      { id: "d1", type: "var", label: "    nombre = alumno[1]", sub: "Índices invertidos", text: "nombre = 92, nota = 'Ana'", bubble: "¡Al revés!", distractor: true, distractorReason: "El nombre está en el índice 0 y la nota en el índice 1. Invertirlos causa confusión de tipos." },
      { id: "d2", type: "condition", label: "    if nota >= 70:", sub: "Condición amplia primero", text: "92 también es >= 70, entra aquí antes que A", bubble: "Absorbe la A", distractor: true, distractorReason: "Si pones >= 70 antes que >= 90, los estudiantes con A también recibirán B porque el primer if es más amplio." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10", "b11"],
  },

  sec7_stg4_lvl2: {
    id: "sec7_stg4_lvl2", sectionId: "sec7", stageId: "sec7-stage4",
    order: 2, nextLevelId: "sec7_stg4_lvl3",
    title: "Análisis de ventas mensual", objective: "Analiza ventas mensuales: total, promedio, mejor y peor mes",
    difficulty: "medio", gameType: "parsons", points: 300, maxLives: 3,
    successMessage: "¡Análisis completo! Variables, listas, ciclos y funciones integrados en un solo programa.",
    info: {
      topic: "Análisis completo con listas de pares",
      concepts: ["Acumulador total", "max/min manual", "Índice del máximo"],
      introduction: "Un análisis de ventas real calcula el total, el promedio, identifica el mejor y el peor mes usando los algoritmos que ya dominas.",
      tip: "Declara meses y ventas, inicializa acumuladores con los valores del índice 0, recorre con enumerate para rastrear el índice del máximo y mínimo.",
    },
    blocks: [
      { id: "b1", type: "var", label: 'meses = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"]', sub: "Nombres de meses", text: "6 meses", bubble: "Meses" },
      { id: "b2", type: "var", label: "ventas = [1200, 850, 1600, 940, 2100, 1350]", sub: "Ventas por mes", text: "6 valores", bubble: "Ventas" },
      { id: "b3", type: "var", label: "total = 0", sub: "Acumulador total", text: "total = 0", bubble: "Empieza en 0" },
      { id: "b4", type: "var", label: "i_max = 0", sub: "Índice del mes máximo", text: "i_max = 0", bubble: "Comienza en 0" },
      { id: "b5", type: "var", label: "i_min = 0", sub: "Índice del mes mínimo", text: "i_min = 0", bubble: "Comienza en 0" },
      { id: "b6", type: "loop", label: "for i, v in enumerate(ventas):", sub: "Recorrer con índice", text: "Pares (0, 1200), ...", bubble: "Iterando..." },
      { id: "b7", type: "var", label: "    total += v", sub: "Acumular venta (indentado)", text: "1200→2050→3650→4590→6690→8040", bubble: "Acumulando" },
      { id: "b8", type: "condition", label: "    if v > ventas[i_max]:", sub: "¿Nuevo máximo?", text: "2100 > 1200 → True en i=4", bubble: "Nuevo máximo" },
      { id: "b9", type: "var", label: "        i_max = i", sub: "Actualizar índice máximo", text: "i_max = 4", bubble: "i_max = 4" },
      { id: "b10", type: "condition", label: "    if v < ventas[i_min]:", sub: "¿Nuevo mínimo?", text: "850 < 1200 → True en i=1", bubble: "Nuevo mínimo" },
      { id: "b11", type: "var", label: "        i_min = i", sub: "Actualizar índice mínimo", text: "i_min = 1", bubble: "i_min = 1" },
      { id: "b12", type: "var", label: "promedio = total / len(ventas)", sub: "Calcular promedio", text: "promedio = 1340.0", bubble: "Promedio: 1340" },
      { id: "b13", type: "print", label: 'print("Total:", total, "| Promedio:", promedio)', sub: "Resumen general", text: "Total: 8040 | Promedio: 1340.0", bubble: "Resumen" },
      { id: "b14", type: "print", label: 'print("Mejor mes:", meses[i_max], ventas[i_max])', sub: "Mejor mes", text: "Mejor mes: May 2100", bubble: "May: 2100" },
      { id: "b15", type: "print", label: 'print("Peor mes:", meses[i_min], ventas[i_min])', sub: "Peor mes", text: "Peor mes: Feb 850", bubble: "Feb: 850" },
      { id: "d1", type: "var", label: "i_max = -1", sub: "Inicializar en -1", text: "ventas[-1] = 1350 (último, no primero)", bubble: "Referencia incorrecta", distractor: true, distractorReason: "Inicializar i_max en -1 compara contra el último elemento (índice -1 = 1350), no contra el primero." },
      { id: "d2", type: "condition", label: "    elif v < ventas[i_min]:", sub: "elif para mínimo", text: "No evalúa mínimo si ya hubo máximo", bubble: "Se omite", distractor: true, distractorReason: "Si usas `elif` para el mínimo, Python no lo evaluará en las iteraciones donde se actualizó el máximo. Ambos deben ser `if` independientes." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10", "b11", "b12", "b13", "b14", "b15"],
  },

  sec7_stg4_lvl3: {
    id: "sec7_stg4_lvl3", sectionId: "sec7", stageId: "sec7-stage4",
    order: 3, nextLevelId: null,
    title: "El reto definitivo: Gestión de estudiantes", objective: "Implementa un sistema completo: registra estudiantes, calcula promedios, clasifica y genera un reporte final",
    difficulty: "difícil", gameType: "parsons", points: 400, maxLives: 3,
    successMessage: "¡FELICIDADES, CODE EXPLORER! Completaste el juego. Eres un verdadero maestro del código.",
    info: {
      topic: "Integración total de conceptos",
      concepts: ["Listas de listas", "Funciones", "for + condicionales", "Acumuladores múltiples", "Reporte formateado"],
      introduction: "El reto final combina todo lo aprendido: funciones, listas multidimensionales, ciclos, condicionales, acumuladores y formato de salida. Este es el programa más complejo del juego.",
      tip: "Define la función clasificar primero. Luego declara los datos, procesa con for, acumula el total y genera el reporte. Cada bloque tiene su lugar exacto.",
    },
    blocks: [
      { id: "b1", type: "func", label: "def clasificar(promedio):", sub: "Función clasificadora", text: "def clasificar(promedio):", bubble: "Definiendo función" },
      { id: "b2", type: "condition", label: "    if promedio >= 90:", sub: "Excelente", text: "→ Excelente", bubble: "Excelente" },
      { id: "b3", type: "return", label: '        return "Excelente"', sub: "Retornar Excelente", text: "Excelente", bubble: "→ Excelente" },
      { id: "b4", type: "condition", label: "    elif promedio >= 70:", sub: "Aprobado", text: "→ Aprobado", bubble: "Aprobado" },
      { id: "b5", type: "return", label: '        return "Aprobado"', sub: "Retornar Aprobado", text: "Aprobado", bubble: "→ Aprobado" },
      { id: "b6", type: "condition", label: "    else:", sub: "Reprobado", text: "→ Reprobado", bubble: "Reprobado" },
      { id: "b7", type: "return", label: '        return "Reprobado"', sub: "Retornar Reprobado", text: "Reprobado", bubble: "→ Reprobado" },
      { id: "b8", type: "var", label: 'estudiantes = [["Sofía", [95, 88, 92]], ["Diego", [60, 72, 55]], ["Valeria", [80, 85, 78]], ["Tomás", [45, 50, 60]]]', sub: "Datos de estudiantes", text: "4 estudiantes con 3 notas cada uno", bubble: "Datos listos" },
      { id: "b9", type: "var", label: "suma_general = 0", sub: "Acumulador de promedios", text: "suma_general = 0", bubble: "Para el global" },
      { id: "b10", type: "print", label: 'print("=== REPORTE DE ESTUDIANTES ===")', sub: "Encabezado del reporte", text: "=== REPORTE DE ESTUDIANTES ===", bubble: "Encabezado" },
      { id: "b11", type: "loop", label: "for estudiante in estudiantes:", sub: "Recorrer cada estudiante", text: "Itera 4 veces", bubble: "Procesando..." },
      { id: "b12", type: "var", label: "    nombre = estudiante[0]", sub: "Extraer nombre", text: "Sofía, Diego, Valeria, Tomás", bubble: "Nombre" },
      { id: "b13", type: "var", label: "    notas = estudiante[1]", sub: "Extraer lista de notas", text: "[95,88,92], [60,72,55]...", bubble: "Notas" },
      { id: "b14", type: "var", label: "    promedio = sum(notas) / len(notas)", sub: "Calcular promedio del estudiante", text: "91.67, 62.33, 81.0, 51.67", bubble: "Promedio" },
      { id: "b15", type: "var", label: "    categoria = clasificar(promedio)", sub: "Llamar función clasificar", text: "Excelente, Reprobado, Aprobado, Reprobado", bubble: "Categoría" },
      { id: "b16", type: "var", label: "    suma_general += promedio", sub: "Acumular para promedio global", text: "suma crece", bubble: "Global" },
      { id: "b17", type: "print", label: 'print(nombre, "| Promedio:", round(promedio, 2), "| Estado:", categoria)', sub: "Línea del reporte por alumno", text: "Sofía | Promedio: 91.67 | Estado: Excelente\nDiego | ...", bubble: "Fila del reporte" },
      { id: "b18", type: "var", label: "promedio_grupo = suma_general / len(estudiantes)", sub: "Promedio general del grupo", text: "promedio_grupo = 71.67", bubble: "Global: 71.67" },
      { id: "b19", type: "print", label: 'print("--- Promedio del grupo:", round(promedio_grupo, 2), "---")', sub: "Línea de resumen final", text: "--- Promedio del grupo: 71.67 ---", bubble: "Resumen" },
      { id: "d1", type: "var", label: "    notas = estudiante[0]", sub: "Índices invertidos", text: "notas = 'Sofía' → TypeError", bubble: "¡Al revés!", distractor: true, distractorReason: "El nombre está en índice 0 y las notas en índice 1. Invertirlos causa TypeError al intentar sumar una cadena." },
      { id: "d2", type: "var", label: "    categoria = clasificar(notas)", sub: "Pasa lista en vez de promedio", text: "TypeError: '>=' not supported between list and int", bubble: "Lista ≠ número", distractor: true, distractorReason: "La función clasificar() espera un número (el promedio), no la lista de notas directamente." },
      { id: "d3", type: "var", label: "promedio_grupo = suma_general / 3", sub: "Hardcodea 3 estudiantes", text: "Incorrecto si hay 4 estudiantes", bubble: "¿Y el cuarto?", distractor: true, distractorReason: "Usar el literal 3 en vez de len(estudiantes) produce un promedio incorrecto cuando hay 4 (o cualquier otro número de) estudiantes." },
    ],
    solution: ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "b10", "b11", "b12", "b13", "b14", "b15", "b16", "b17", "b18", "b19"],
  },

};
