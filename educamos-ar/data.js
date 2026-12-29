window.DATA = {
 "perfis": [
  {
   "id": "direccion",
   "nome": "Directivos",
   "icone": "🏫",
   "desc": "Panel del colegio, datos institucionales, evaluación, comunicaciones y gestión económica."
  },
  {
   "id": "secretaria",
   "nome": "Secretaría",
   "icone": "🗂️",
   "desc": "Alumnos, justificaciones, facturación, cobranza y atención a familias."
  },
  {
   "id": "preceptores",
   "nome": "Preceptores",
   "icone": "🧭",
   "desc": "Inasistencias, justificaciones, incidencias y seguimiento diario de los alumnos."
  },
  {
   "id": "docentes",
   "nome": "Docentes",
   "icone": "🧑‍🏫",
   "desc": "Carga de notas, pase de lista y valoraciones de actividades extracurriculares."
  },
  {
   "id": "estudiantes",
   "nome": "Estudiantes",
   "icone": "🎒",
   "desc": "Próximamente: esta versión todavía no incluye lecciones para alumnos."
  },
  {
   "id": "familias",
   "nome": "Familias",
   "icone": "👨‍👩‍👧",
   "desc": "Próximamente: esta versión todavía no incluye lecciones para familias."
  }
 ],
 "blocos": [
  {
   "id": "comience",
   "nome": "Comience aquí",
   "cor": "#1e6fd9",
   "icone": "🚀",
   "desc": "Primeros pasos: la pantalla principal y cómo moverse por el Educamos.",
   "ativo": true
  },
  {
   "id": "datos",
   "nome": "Datos del centro",
   "cor": "#7b4fd6",
   "icone": "🗂️",
   "desc": "Alumnos, filtros, feriados y calendario escolar.",
   "ativo": true
  },
  {
   "id": "evaluacion",
   "nome": "Evaluación y notas",
   "cor": "#1e6fd9",
   "icone": "📝",
   "desc": "Notas por división, pase de lista, justificaciones, escalas, incidencias y clima emocional.",
   "ativo": true
  },
  {
   "id": "gestion",
   "nome": "Gestión económica",
   "cor": "#14a37f",
   "icone": "💳",
   "desc": "Estado de cuenta, asignaciones, imputación, facturación, consumos y cobranza.",
   "ativo": true
  },
  {
   "id": "comunicacion",
   "nome": "Comunicaciones",
   "cor": "#f0532b",
   "icone": "💬",
   "desc": "Noticias, circulares, autorizaciones y felicitaciones.",
   "ativo": true
  },
  {
   "id": "extracurriculares",
   "nome": "Extracurriculares",
   "cor": "#e8a317",
   "icone": "⚽",
   "desc": "Actividades, inscripciones, listados de asistencia y evaluación periódica.",
   "ativo": true
  },
  {
   "id": "excelencia",
   "nome": "Excelencia",
   "cor": "#475569",
   "icone": "⭐",
   "desc": "Encuestas del centro: crear, buscar y leer respuestas.",
   "ativo": true
  },
  {
   "id": "biblioteca",
   "nome": "Biblioteca",
   "cor": "#7b4fd6",
   "icone": "📚",
   "desc": "Catálogo, ejemplares y préstamos.",
   "ativo": true
  },
  {
   "id": "mi-espacio",
   "nome": "Mi espacio y mensajería",
   "cor": "#64748b",
   "icone": "✉️",
   "desc": "Circulares, entrevistas, reuniones, estado de cuenta y grupos de mensajería.",
   "ativo": true
  }
 ],
 "licoes": [
  {
   "id": "c1",
   "bloco": "comience",
   "titulo": "Conozca la pantalla principal",
   "min": 3,
   "nivel": "Principiante",
   "perfis": [
    "direccion",
    "secretaria",
    "preceptores",
    "docentes"
   ],
   "objetivo": "Ubicar los módulos, la barra lateral y la agenda para encontrar cualquier función en pocos clics.",
   "tags": [
    "pantalla",
    "menú",
    "módulos",
    "barra lateral",
    "agenda",
    "ciclo lectivo",
    "navegación",
    "inicio"
   ],
   "passos": [
    {
     "h": "Los módulos en el menú superior",
     "img": "c1-pantalla",
     "m": [
      "Datos del centro",
      "Comunicaciones",
      "Extracurriculares",
      "Mi agenda",
      "Barra lateral: Mis datos",
      "Barra lateral: Mis materias"
     ],
     "t": "En la parte superior está el **menú de módulos**: Datos, Evaluación, Gestión económica, Comunicaciones, Extracurriculares, Excelencia y Biblioteca. Al hacer clic en cada uno se despliegan sus opciones."
    },
    {
     "h": "La barra lateral izquierda",
     "t": "A la izquierda están **Mis datos** (tu ficha personal), **Correo electrónico**, **Mi espacio**, **Mis materias** y **Mensajería**. Si un ícono aparece atenuado, esa sección no tiene contenido para tu usuario."
    },
    {
     "h": "Mi agenda y el horario semanal",
     "t": "A la derecha, **Mi agenda** muestra el día con las flechas **<** y **>** para cambiar de fecha, y debajo el **Horario semanal**. Es el lugar para ver lo que tenés hoy sin abrir ningún módulo."
    },
    {
     "h": "Verifique el ciclo lectivo",
     "t": "Arriba, debajo del nombre del colegio, aparece el **ciclo lectivo** activo. Las pantallas filtran por ese año: antes de cargar datos, confirmá que sea el correcto."
    }
   ],
   "atencao": "Si no ves un módulo en el menú, el perfil de tu usuario define qué módulos aparecen. Consultá con quien administra los perfiles de tu colegio.",
   "dica": "Los íconos de la barra lateral funcionan como atajos. Si siempre usás Mis materias, dejalo a mano.",
   "quiz": [
    {
     "q": "¿Dónde están los módulos como Evaluación o Gestión económica?",
     "o": [
      "En el menú superior",
      "En la barra lateral",
      "En Mi agenda"
     ],
     "c": 0
    },
    {
     "q": "¿Qué hacer si te falta un módulo que necesitás?",
     "o": [
      "Borrar la caché del navegador",
      "Consultar con quien administra los perfiles",
      "Cambiar de contraseña"
     ],
     "c": 1
    },
    {
     "q": "¿Para qué sirve Mi agenda?",
     "o": [
      "Ver los compromisos del día y el horario semanal",
      "Cargar notas",
      "Enviar circulares"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "d1",
   "bloco": "datos",
   "titulo": "Buscar alumnos, filtrar listas y revisar feriados",
   "min": 4,
   "nivel": "Principiante",
   "perfis": [
    "secretaria",
    "direccion"
   ],
   "objetivo": "Encontrar a un alumno con los filtros correctos y revisar el calendario de feriados y de promoción.",
   "tags": [
    "alumnos",
    "usuarios",
    "filtros",
    "repetidores",
    "hermanos",
    "baja",
    "histórico",
    "feriados",
    "calendario",
    "promoción",
    "ciclo"
   ],
   "passos": [
    {
     "h": "Busque en Datos › Usuarios",
     "img": "alumnos-resultados",
     "m": [
      "Ciclo lectivo: el año que se consulta",
      "Nivel educativo: sin nivel, la búsqueda no devuelve alumnos",
      "Buscar: muestra los alumnos que cumplen los criterios"
     ],
     "t": "En **Datos › Usuarios** hay cuatro pestañas: **Alumnos**, **Empleados**, **Familiares** y **Externos**. En Alumnos, la búsqueda combina el **ciclo lectivo**, el **nivel educativo**, el **filtro**, la **macro** y el **nombre**. Sin nivel educativo la búsqueda no devuelve alumnos: elegí uno y pulsá **Buscar**. En la demo, con Secundaria BA aparecen tres alumnos de 1TM con su división y sus tutores."
    },
    {
     "h": "Use filtros para armar listas",
     "img": "alumnos-filtros",
     "m": [
      "Seleccione filtro: abre las listas guardadas por el colegio",
      "Alumnos celíacos: un filtro de ejemplo de la demo"
     ],
     "t": "El campo **Seleccione filtro** muestra las listas guardadas por el colegio. En la demo aparecen, entre otras, **Alumnos celíacos**, **Alumnos con AT**, **Campamento septiembre 2022**, **Coro de Alumnos** y **Viaje a Córdoba 2021**. Si necesitás una lista que no aparece, pedíle a la administración que la cree."
    },
    {
     "h": "Mostrar usuarios dados de baja",
     "t": "Marcá **Mostrar usuarios dados de baja** solo cuando necesites consultar a un alumno que ya no está activo. Sin esa opción, las listas muestran únicamente los activos."
    },
    {
     "h": "Feriados",
     "img": "feriados",
     "m": [
      "Crear: agrega un día no hábil",
      "Fecha de inicio y Fecha de fin: el rango del feriado",
      "Importar: botón de importación"
     ],
     "t": "En **Datos › Feriados** se cargan los días no hábiles con su descripción, la fecha de inicio y la fecha de fin. Los botones son **Crear**, **Eliminar** e **Importar**. En la demo hay 11 registros, por ejemplo **Día de la Bandera** (20/6/2026) y **Vacaciones de Invierno** (del 15/7/2026 al 26/7/2026)."
    }
   ],
   "atencao": "Antes de cargar o eliminar un feriado, confirmá el ciclo lectivo y las fechas: son los días no hábiles de todo el año.",
   "dica": "Para alumnos de ciclos anteriores, revisá Datos › Histórico en lugar de cambiar el ciclo de las pantallas actuales.",
   "quiz": [
    {
     "q": "¿De dónde salen los filtros de la lista de alumnos?",
     "o": [
      "Los carga el colegio como listas guardadas",
      "Se generan solos cada día",
      "Son fijos y no se pueden cambiar"
     ],
     "c": 0
    },
    {
     "q": "¿Dónde se cargan los feriados?",
     "o": [
      "Datos › Feriados",
      "Evaluación › Justificar",
      "Gestión económica › Informes"
     ],
     "c": 0
    },
    {
     "q": "¿Cuándo conviene marcar «Mostrar usuarios dados de baja»?",
     "o": [
      "Siempre, para ver todo",
      "Solo para consultar un alumno que ya no está activo",
      "Para imprimir boletines"
     ],
     "c": 1
    }
   ]
  },
  {
   "id": "tr1",
   "bloco": "datos",
   "titulo": "Transporte: rutas, asignación y control de presencia",
   "min": 4,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "secretaria"
   ],
   "objetivo": "Ubicar el módulo de Transporte, revisar los prestadores cargados y entender qué pestañas existen antes de asignar alumnos.",
   "tags": [
    "transporte",
    "rutas",
    "asignación",
    "control de presencia",
    "prestador"
   ],
   "passos": [
    {
     "h": "Abra Transporte",
     "t": "En **Datos**, elegí **Transporte**. La pantalla es **Gestión de transporte** y tiene cinco pestañas: **Transporte**, **Asignación**, **Vista por usuario**, **Control de presencia** y **Listados**.",
     "img": "tr1-transporte",
     "m": [
      "Pestaña Asignación",
      "Vista por usuario",
      "Control de presencia",
      "Crear"
     ]
    },
    {
     "h": "Revise los prestadores cargados",
     "t": "La pestaña **Transporte** lista los prestadores con **Nombre**, **Abreviado** y **Asientos**. Con **Crear** se agrega uno nuevo y con **Eliminar** se quitan los seleccionados. En la demo hay un solo prestador cargado, con 15 asientos."
    },
    {
     "h": "Conozca las demás pestañas",
     "t": "Las pestañas **Asignación**, **Vista por usuario**, **Control de presencia** y **Listados** no se abrieron en esta guía, para no modificar datos de la demo. Antes de cargar alumnos, revisá cada una con la administración del colegio."
    }
   ],
   "atencao": "En la demo el módulo está activo y tiene un prestador cargado. Antes de usarlo en tu colegio, confirmá con la administración que el servicio esté habilitado.",
   "dica": "Cargá primero los prestadores y sus asientos, y recién después asigná alumnos. Así la pestaña Asignación tiene datos para trabajar.",
   "quiz": [
    {
     "q": "¿En qué menú está Transporte?",
     "o": [
      "En Datos",
      "En Biblioteca",
      "En Excelencia"
     ],
     "c": 0
    },
    {
     "q": "La tabla de prestadores de transporte muestra...",
     "o": [
      "Nombre, Abreviado y Asientos",
      "Materia, Profesor y División",
      "Título, Autor y ISBN"
     ],
     "c": 0
    },
    {
     "q": "¿Qué pestaña se usa para vincular alumnos con un servicio?",
     "o": [
      "Asignación",
      "Listados",
      "Control de presencia"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "e1",
   "bloco": "evaluacion",
   "titulo": "Cargar notas por división",
   "min": 4,
   "nivel": "Principiante",
   "perfis": [
    "docentes",
    "direccion"
   ],
   "objetivo": "Cargar las notas de una división, elegir hacia dónde se mueve el cursor y guardar los cambios a tiempo.",
   "tags": [
    "notas",
    "carga de notas",
    "división",
    "navegación",
    "cursor",
    "individual",
    "tutor",
    "resumen del curso",
    "metas"
   ],
   "passos": [
    {
     "h": "Elija la división en Carga de notas",
     "img": "puesta-notas",
     "m": [
      "Divisiones: elige el curso",
      "Materias: aparece al elegir la división",
      "Navegación: hacia dónde baja el cursor al cargar",
      "Guardar: guarda los cambios de la planilla"
     ],
     "t": "En **Evaluación › Carga de notas** (la pantalla se titula «Evaluación por división**) elegí la **división**. Al elegirla aparecen los campos **Materias**, **Evaluaciones** y **Navegación**, y debajo la planilla con los alumnos. Las pestañas son **Individual**, **Tutor**, **Resumen del curso**, **Evaluación de metas profesor** y **Evaluación de metas tutor**."
    },
    {
     "h": "Defina hacia dónde se mueve el cursor",
     "t": "En **Navegación** elegís si, después de cargar una nota, el cursor baja a la fila siguiente (**Hacia abajo**) o avanza a la celda de la derecha (**Hacia la derecha**). Las columnas de la planilla son los períodos de la evaluación (en la demo, FIN, DIC y FEB). En **Opciones de visualización** podés mostrar la calificación numérica o literal, los comentarios del profesor, ordenar por sexo o ver solo los desaprobados."
    },
    {
     "h": "Qué ver con el perfil de Directivos",
     "t": "En la demo, con el perfil de Directivos, las celdas de la planilla aparecen en gris y no se pueden editar: la pantalla se consulta, no se carga. No pudimos comprobar desde aquí la carga con el perfil docente, así que confirmalo con tu colegio antes de explicarlo a los docentes."
    },
    {
     "h": "Guarde antes de cambiar de división",
     "t": "Guardá los cambios antes de elegir otra división o de salir de la pantalla. En la demo no vimos un aviso de cambios pendientes que lo recuerde, así que conviene no depender de él."
    }
   ],
   "atencao": "No hay aviso de cambios pendientes al cambiar de división: guardá antes de moverte.",
   "dica": "Para revisar todo el curso de una vez, mirá la pestaña Resumen del curso antes de cerrar la carga.",
   "quiz": [
    {
     "q": "¿Qué pestaña muestra el resumen de todo el curso?",
     "o": [
      "Individual",
      "Resumen del curso",
      "Tutor"
     ],
     "c": 1
    },
    {
     "q": "¿Qué define la opción Navegación?",
     "o": [
      "El orden de las materias",
      "La dirección en la que se mueve el cursor al cargar",
      "El color de las notas"
     ],
     "c": 1
    },
    {
     "q": "¿Qué conviene hacer antes de cambiar de división?",
     "o": [
      "Guardar los cambios",
      "Cerrar el navegador",
      "Borrar la grilla"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "e2",
   "bloco": "evaluacion",
   "titulo": "Pasar lista, inasistencias y justificaciones",
   "min": 5,
   "nivel": "Principiante",
   "perfis": [
    "preceptores",
    "docentes",
    "secretaria"
   ],
   "objetivo": "Registrar las inasistencias del día, usar el código correcto de cada ausencia y justificarlas con el certificado.",
   "tags": [
    "pasar lista",
    "inasistencias",
    "chamada",
    "AUS",
    "AM",
    "AT",
    "JC",
    "TA",
    "TT",
    "justificar",
    "certificado",
    "carga diaria",
    "carga mensual"
   ],
   "passos": [
    {
     "h": "Elija el tipo de pase de lista",
     "t": "En **Evaluación › Inasistencias diarias** la asistencia del día se carga en las pestañas **Carga diaria**, **Carga por alumno**, **Carga mensual** y **Justificaciones**. Este tutorial sigue la **Carga diaria**, que registra la falta del día completo para una división, y la pestaña **Justificaciones**."
    },
    {
     "h": "Defina fecha, división y turno",
     "img": "inasistencias-carga",
     "m": [
      "Fecha: por defecto aparece el día de hoy",
      "División: elegí el curso",
      "Turno: mañana o tarde"
     ],
     "t": "Antes de cargar definí la **Fecha** (por defecto aparece el día de hoy), la **División** y el **Turno**. Mientras no elijas una división, el listado aparece vacío con «No hay resultados para el listado**. Con **Ordenar por sexo** la lista se ordena por sexo, para contar más rápido."
    },
    {
     "h": "Use el código que corresponde",
     "img": "inasistencias-codigos",
     "m": [
      "AM: ausente mañana, vale 0,5",
      "AUS: ausente todo el día, vale 1",
      "TA: tardanza mañana, vale 0,25"
     ],
     "t": "| Código | Significado | Valor en la demo |\n|---|---|---|\n| **JC** | Jornada completa (presente) | — |\n| **AM** | Ausente mañana | 0,5 |\n| **AT** | Ausente tarde | 0,5 |\n| **AUS** | Ausente todo el día | 1 |\n| **TA** / **TT** | Tardanza mañana / tarde | 0,25 |\n\nLos valores son los de la configuración de la demo, en Evaluación › Incidencias. Verificá los de tu colegio antes de cargar."
    },
    {
     "h": "Justifique con el certificado",
     "t": "En la pestaña **Justificaciones** (o en **Evaluación › Justificar**) buscá al alumno, marcá las ocurrencias que cubre el certificado y registrá el motivo."
    }
   ],
   "atencao": "AM y AT valen 0,5 cada una: juntas suman una falta completa. Elegí el código según la franja real de la ausencia.",
   "dica": "Corregí las faltas el mismo día en Carga diaria. Carga mensual sirve para revisar el mes completo antes de cerrar el boletín.",
   "quiz": [
    {
     "q": "¿Qué código usar si el alumno faltó toda la jornada?",
     "o": [
      "AUS",
      "AM",
      "TA"
     ],
     "c": 0
    },
    {
     "q": "¿Cuánto vale AM en la configuración de la demo?",
     "o": [
      "0,25",
      "0,5",
      "1"
     ],
     "c": 1
    },
    {
     "q": "¿En qué pestaña se justifican las ausencias del día?",
     "o": [
      "Carga diaria",
      "Justificaciones",
      "Carga mensual"
     ],
     "c": 1
    }
   ]
  },
  {
   "id": "e3",
   "bloco": "evaluacion",
   "titulo": "Escala de calificación en Secundaria BA",
   "min": 3,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "docentes"
   ],
   "objetivo": "Entender la escala numérica y los literales del sistema, y saber dónde se configuran.",
   "tags": [
    "calificaciones",
    "escala",
    "literal",
    "AP",
    "EPA",
    "EC",
    "LI",
    "aprobado",
    "condiciones de aprobación",
    "decimales",
    "recalcular"
   ],
   "passos": [
    {
     "h": "Abra Evaluación › Calificaciones",
     "img": "calificaciones-sistema",
     "m": [
      "Ciclo lectivo: el año del sistema",
      "Sist. calif.: Oficial en la demo",
      "Pestañas: materias, objetivos, condiciones y más",
      "KIN, PRIM, SPR y SEC: cambian de nivel"
     ],
     "t": "Esta pantalla (**Calificaciones**) muestra la configuración del **sistema de calificación de Secundaria BA**. Arriba elegís el **ciclo lectivo** y el **sistema de calificación** (en la demo, **Oficial**). Con los botones **KIN**, **PRIM**, **SPR** y **SEC** cambiás de nivel. Las pestañas son **Materias / Submaterias / Cuaderno prof.**, **Objetivos**, **Calif. compl.**, **Actitudinal**, **Decimales** y **Condiciones aprobación**."
    },
    {
     "h": "Lea una fila de la escala",
     "img": "calificaciones-tabla",
     "m": [
      "Inicio y Fin: el rango de notas que cubre la fila",
      "Negativa: marca los valores que no aprueban"
     ],
     "t": "En la pestaña **Materias / Submaterias / Cuaderno prof.** cada fila es un valor de la escala, con **Literal**, **Abrev.**, **Color**, **Inicio** y **Fin** (el rango de notas que representa). La columna **Negativa** marca los valores que no aprueban. En la demo, la fila 1 va de 1,00 a 1,99, la 2 de 2,00 a 2,99, y las tres primeras tienen ✓ en Negativa."
    },
    {
     "h": "Antes de cambiar la escala",
     "t": "Cambiar la escala o las condiciones de aprobación afecta las calificaciones ya cargadas. Los botones **Crear**, **Eliminar** y **Validar** cambian la configuración del sistema: consultá con la dirección antes de usarlos."
    }
   ],
   "atencao": "Crear, Eliminar y Validar cambian la configuración de todo el año. No los uses para hacer pruebas.",
   "dica": "Antes de usar un literal en un boletín, revisá en Condiciones de aprobación cómo se trata en el cálculo.",
   "quiz": [
    {
     "q": "¿Cuál es el rango de la escala numérica de la demo?",
     "o": [
      "0 a 5",
      "1 a 10",
      "1 a 100"
     ],
     "c": 1
    },
    {
     "q": "¿Qué significa EPA?",
     "o": [
      "Exceptuado",
      "En proceso de aprendizaje",
      "Ausente"
     ],
     "c": 1
    },
    {
     "q": "¿Qué botón cambia la configuración que afecta a todo el año?",
     "o": [
      "Eliminar",
      "Buscar",
      "Imprimir"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "e4",
   "bloco": "evaluacion",
   "titulo": "Incidencias de sesión y cómo pesan",
   "min": 3,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "preceptores"
   ],
   "objetivo": "Definir qué incidencias se justifican, cuáles piden documento, cuáles avisan a la familia y cuánto pesan en el cómputo.",
   "tags": [
    "incidencias",
    "ausencia",
    "retraso",
    "peso",
    "notificable",
    "banco de frases",
    "computar",
    "justificación"
   ],
   "passos": [
    {
     "h": "Abra Evaluación › Incidencias",
     "img": "incidencias-pestanas",
     "m": [
      "Inasistencias: códigos de falta y su valor",
      "Disciplina: amonestaciones y observaciones",
      "Alertas: otra pestaña de la configuración"
     ],
     "t": "En **Evaluación › Incidencias** se definen los tipos de incidencia. Tiene tres pestañas: **Inasistencias**, **Disciplina** y **Alertas**. En **Inasistencias** aparecen los códigos de falta con su valor: Ausente mañana (AM, 0,5), Ausente (AUS, 1) y Tardanza mañana (TA, 0,25), entre otros."
    },
    {
     "h": "Pestaña Disciplina",
     "img": "incidencias-disciplina",
     "m": [
      "Amonestaciones (AMO): tipo de incidencia de conducta",
      "Correo electrónico: marcada, avisa a la familia por correo",
      "Observaciones (OBS): otro tipo de incidencia"
     ],
     "t": "En **Disciplina** están las incidencias de conducta. En la demo hay dos tipos: **Amonestaciones** (AMO) y **Observaciones** (OBS). Las dos tienen marcada la columna **Correo electrónico**, que indica que avisan a la familia por ese medio."
    },
    {
     "h": "Columnas que se ven",
     "t": "En **Inasistencias** las columnas son **Nombre**, **Abreviado**, **Valor**, **Correo electrónico**, **Mensajería**, **Justificación**, **Registro** y **Color**. En **Disciplina** son **Nombre**, **Abreviado**, **Correo electrónico**, **Mensajería** y **Condición**. Si una incidencia debe avisar a la familia, revisá que la columna correspondiente esté marcada."
    },
    {
     "h": "Valor de cada falta",
     "t": "En la demo, Ausente mañana (AM) vale 0,5; Ausente (AUS) vale 1, y Tardanza mañana (TA) y tarde (TT) valen 0,25. Ese valor es el que se suma a los totales. Si tu colegio lo cambia, coordinalo con la dirección, porque afecta a todos los alumnos."
    }
   ],
   "atencao": "Cambiar un valor afecta los totales de todos los alumnos. Coordiná con la dirección antes de hacerlo.",
   "dica": "Si una incidencia debe avisar a la familia, revisá que la columna Correo electrónico esté marcada para ese tipo.",
   "quiz": [
    {
     "q": "¿Cuánto vale una Tardanza mañana (TA) en la demo?",
     "o": [
      "0,25",
      "0,5",
      "1"
     ],
     "c": 0
    },
    {
     "q": "¿Qué columna indica que la familia recibe un aviso por correo?",
     "o": [
      "Correo electrónico",
      "Abreviado",
      "Color"
     ],
     "c": 0
    },
    {
     "q": "¿Qué pestaña lista las amonestaciones y observaciones?",
     "o": [
      "Disciplina",
      "Inasistencias",
      "Alertas"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "e5",
   "bloco": "evaluacion",
   "titulo": "Clima emocional: revisar antes de activar",
   "min": 3,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "preceptores"
   ],
   "objetivo": "Configurar el cuestionario de clima emocional y no enviar mensajes a los alumnos por error.",
   "tags": [
    "clima emocional",
    "bienestar",
    "feedback",
    "destinatarios",
    "periodicidad",
    "estados negativos",
    "activar"
   ],
   "passos": [
    {
     "h": "Abra Evaluación › Clima emocional",
     "img": "clima-configuracion",
     "m": [
      "Destinatarios: los cursos que reciben la pregunta",
      "Mensaje: el texto de la pregunta, con @nombredeusuario",
      "Periodicidad: diaria o semanal",
      "Respuesta obligatoria: el alumno debe contestar"
     ],
     "t": "La pantalla se titula **Clima Emocional** (subtítulo Feedback) y tiene dos pestañas: **Configuración** y **Resultados**. En Configuración, a la izquierda, está el árbol de **Destinatarios**: marcá al menos un curso para continuar. Es el cuestionario breve que responden los alumnos sobre cómo se sienten."
    },
    {
     "h": "Mensaje, frecuencia y respuesta",
     "t": "El mensaje de la demo es «Hola @nombredeusuario, ¿qué tal estás?». Con **Periodicidad** elegís **Diaria** o **Semanal**; si es diaria, marcá los días (en la demo, de lunes a viernes). **Respuesta obligatoria** define si el alumno debe contestar, y **Justificar respuesta** le permite explicar su respuesta."
    },
    {
     "h": "Qué respuestas mostrar",
     "t": "Con **Justificar respuesta** el alumno puede explicar su respuesta. **Todos los estados** muestra todas; **Solo estados negativos** filtra las que requieren atención."
    },
    {
     "h": "Antes de activar",
     "t": "El botón **ACTIVAR** envía el mensaje a los alumnos. Revisá **Destinatarios**, el mensaje y la periodicidad antes de pulsarlo. En la cuenta de demostración no lo activamos."
    }
   ],
   "atencao": "Activar el clima emocional envía mensajes reales a los alumnos. Revisá destinatarios, mensaje y frecuencia antes.",
   "dica": "Para seguimiento, mirá Resultados con el filtro de solo estados negativos y derivá según el protocolo del colegio, no solo por el informe.",
   "quiz": [
    {
     "q": "¿Qué botón envía el clima emocional a los alumnos?",
     "o": [
      "Guardar",
      "ACTIVAR",
      "Imprimir"
     ],
     "c": 1
    },
    {
     "q": "¿Qué muestra la opción Solo estados negativos?",
     "o": [
      "Las respuestas que requieren atención",
      "Los alumnos dados de baja",
      "Los mensajes sin leer"
     ],
     "c": 0
    },
    {
     "q": "¿Dónde se configura la periodicidad?",
     "o": [
      "En Configuración",
      "En Resultados",
      "En Destinatarios"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "g1",
   "bloco": "gestion",
   "titulo": "Estado de cuenta de un responsable económico",
   "min": 4,
   "nivel": "Principiante",
   "perfis": [
    "secretaria",
    "direccion"
   ],
   "objetivo": "Consultar los comprobantes, la deuda y los pagos de un responsable económico antes de atender a una familia.",
   "tags": [
    "estado de cuenta",
    "recibos",
    "responsable económico",
    "padre o tutor",
    "deuda",
    "pagos",
    "cuenta"
   ],
   "passos": [
    {
     "h": "Abra Gestión económica › Est. cuenta",
     "img": "c1a",
     "m": [
      "Pestaña Responsable económico",
      "Pestaña Alumno",
      "Apellido y nombre del responsable"
     ],
     "t": "La pantalla se titula **Estado de cuenta - Búsquedas**. Tiene dos pestañas: **Responsable económico**, para buscar por la persona que paga, y **Alumno**, para buscar por el alumno."
    },
    {
     "h": "Busque al responsable",
     "img": "c1b",
     "m": [
      "Apellido y nombre: escriba el apellido",
      "Buscar",
      "Responsable en el listado"
     ],
     "t": "En **Apellido y nombre del responsable** escriba el apellido, por ejemplo **Bonda**, y pulse **Buscar**. El contador **Total de responsables económicos** indica cuántos coinciden. Pulse el nombre para abrir su estado de cuenta."
    },
    {
     "h": "Ajuste el período y los filtros",
     "img": "c1c",
     "m": [
      "Fecha desde y Fecha hasta: período consultado",
      "Razón social y tipo de comprobante: filtros opcionales",
      "Buscar"
     ],
     "t": "El estado de cuenta se abre con el período por defecto (en la demo, del **1/2/2026** al **31/1/2027**). Puede cambiar las fechas, filtrar por **razón social**, **tipo de comprobante** o **estado**, y después pulsar **Buscar**."
    },
    {
     "h": "Lea la tabla de comprobantes",
     "img": "c1d",
     "m": [
      "Columnas: emisión, tipo, número, período, vencimiento, débitos, créditos y saldo",
      "Sin comprobantes: la tabla queda vacía"
     ],
     "t": "La tabla **Comprobantes** muestra cada factura o recibo con sus **débitos**, **créditos** y **saldo**. En la demo, Camilo Bonda no tiene todavía comprobantes en el período: la tabla dice **No hay resultados para el listado**. Esto ocurre porque aún no hay cargos imputados; con cargos, verá las filas."
    },
    {
     "h": "Busque por alumno",
     "img": "estado-cuenta-busqueda",
     "m": [
      "Nombre y apellido: escriba el apellido o el nombre",
      "Buscar: consulta el estado de cuenta",
      "Icono de dependientes: abre la lista de alumnos a cargo"
     ],
     "t": "En la pestaña **Alumno** escriba el apellido o el nombre del alumno y pulse **Buscar**. Aparece el alumno con un ícono que abre sus dependientes económicos."
    },
    {
     "h": "Revise los dependientes económicos",
     "img": "estado-cuenta-dependientes",
     "m": [
      "Dependientes económicos: alumnos que dependen de este responsable",
      "Cerrar: cierra la ventana sin cambios"
     ],
     "t": "El diálogo **Dependientes económicos** muestra los alumnos que dependen de ese responsable, con su división entre paréntesis. Cierre la ventana con **Cerrar** cuando termine."
    }
   ],
   "atencao": "Antes de informar un monto, confirme que el responsable es el correcto: un mismo alumno puede tener más de un responsable económico.",
   "dica": "Si la familia no reconoce un cargo, revise primero la asignación del concepto (lección Asignar conceptos a alumnos) o la imputación, y después el estado de cuenta.",
   "quiz": [
    {
     "q": "¿Dónde se busca un responsable económico para ver su cuenta?",
     "o": [
      "En la pestaña Responsable económico, por apellido y nombre",
      "En Biblioteca",
      "En Mi agenda"
     ],
     "c": 0
    },
    {
     "q": "¿Qué conviene verificar antes de informar un monto?",
     "o": [
      "Que el responsable sea el correcto",
      "Que se haya enviado un correo",
      "Que la factura esté impresa"
     ],
     "c": 0
    },
    {
     "q": "¿Qué significa que la tabla Comprobantes esté vacía en el período?",
     "o": [
      "Que todavía no hay comprobantes en ese período",
      "Que el sistema está roto",
      "Que el alumno está dado de baja"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "g2",
   "bloco": "gestion",
   "titulo": "Asignar conceptos a alumnos",
   "min": 4,
   "nivel": "Intermedio",
   "perfis": [
    "secretaria",
    "direccion"
   ],
   "objetivo": "Asignar un concepto de una agrupación a un grupo de alumnos, guardarlo y comprobarlo después en la pestaña Individual.",
   "tags": [
    "asignaciones",
    "conceptos",
    "agrupación",
    "Aranceles",
    "Cuota Secundaria",
    "guardar",
    "Individual"
   ],
   "passos": [
    {
     "h": "Elija los criterios en General",
     "img": "i45",
     "m": [
      "Agrupación: Aranceles",
      "Concepto: Cuota Secundaria",
      "Tipo de usuario: Alumno",
      "Año/grado: el grado a asignar",
      "Buscar: lista los usuarios disponibles"
     ],
     "t": "Vaya a **Gestión económica › Asignaciones** y abra la pestaña **General**. Elija la **agrupación**, el **concepto**, el **tipo de usuario** y el **año/grado**, y pulse **Buscar**. En la demo, con Aranceles, Cuota Secundaria, Alumno y 1ero TURNO MAÑANA aparecen tres alumnos disponibles."
    },
    {
     "h": "Pase los alumnos a asignados",
     "img": "i46",
     "m": [
      "Flecha →: pasa a los alumnos marcados a la lista de asignados",
      "Alumno ya en asignados: Bonda, Camilo",
      "Usuarios totales asignados: el contador se actualiza al mover"
     ],
     "t": "Marque uno o varios alumnos de la izquierda y pulse la **flecha** para pasarlos a la derecha. Los que están a la derecha son los **asignados**; el contador **Usuarios totales asignados** cambia al momento. Todavía no está guardado."
    },
    {
     "h": "Guarde los cambios",
     "img": "i47",
     "m": [
      "Guardar: registra la asignación",
      "Aviso de confirmación: «Registros actualizados correctamente»"
     ],
     "t": "Pulse **Guardar**, abajo a la derecha. Aparece el aviso **Registros actualizados correctamente**. Si sale de la pantalla antes de guardar, el navegador pregunta si desea continuar porque hay cambios sin guardar."
    },
    {
     "h": "Compruebe la asignación en Individual",
     "img": "i48",
     "m": [
      "Agrupación: al elegir Aranceles se muestran sus conceptos",
      "Conceptos asignados: 1 en el contador",
      "Marca verde: Cuota Secundaria asignada a Bonda, Camilo"
     ],
     "t": "Para comprobar un alumno, abra la pestaña **Individual**, busque su nombre con **Tipo de usuario: Alumno** y elija la **agrupación**. En la columna **Asignado**, la marca verde indica que el concepto está asignado. En la demo, Bonda, Camilo (1TM) tiene Cuota Secundaria asignada y el contador marca **Conceptos asignados: 1**."
    }
   ],
   "atencao": "Asignar un concepto genera cargos en la cuenta del alumno. Revise la agrupación, el concepto y el grado antes de guardar.",
   "dica": "Guarde después de cada grupo de cambios. Comprobar la asignación en Individual le confirma que el concepto quedó en la cuenta del alumno.",
   "quiz": [
    {
     "q": "¿Qué botón registra la asignación de los alumnos pasados a la derecha?",
     "o": [
      "Guardar",
      "Buscar",
      "Importar"
     ],
     "c": 0
    },
    {
     "q": "¿Qué aviso aparece tras guardar correctamente?",
     "o": [
      "Registros actualizados correctamente",
      "No hay resultados para el listado",
      "Atención: sin conceptos imputados"
     ],
     "c": 0
    },
    {
     "q": "¿Dónde se comprueba la asignación de un alumno concreto?",
     "o": [
      "En la pestaña Individual, con la marca verde en Asignado",
      "En Facturación, en el paso 1",
      "En Consumos, con el día de la semana"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "g3",
   "bloco": "gestion",
   "titulo": "Facturar en lotes",
   "min": 3,
   "nivel": "Intermedio",
   "perfis": [
    "secretaria",
    "direccion"
   ],
   "objetivo": "Crear un lote de facturas por razón social y período, sin mezclar entidades y sin facturar conceptos que todavía no están imputados.",
   "tags": [
    "facturación",
    "lotes",
    "razón social",
    "CEDUC",
    "CUENTA PRINCIPAL",
    "imprimir",
    "eliminar lote"
   ],
   "passos": [
    {
     "h": "Buscar lotes existentes",
     "img": "facturacion",
     "m": [
      "Período: el mes o período que se factura",
      "Razón social: cada lote pertenece a una sola entidad",
      "Buscar: lista los lotes del criterio",
      "Crear: abre el asistente para un lote nuevo"
     ],
     "t": "Facturación consulta los lotes por **período** y **razón social**. El filtro **Tipo de facturación** aparece cuando el período y la razón social ya están elegidos. En la demo, para Periodo Demo 2 y Colegio Educamos aparece el tipo **Cuota mensual Educamos**; con ese criterio no hay lotes creados."
    },
    {
     "h": "Crear lote: paso 1, razón social y tipo",
     "t": "Al pulsar **Crear** se abre el asistente **Crear lote** con cinco pasos. En el paso 1 se elige la **razón social** (en la demo, Colegio Educamos) y el **tipo de facturación**, que aparece en una tabla con su abreviatura (MEN para Cuota mensual Educamos). Solo se avanza con **Siguiente**."
    },
    {
     "h": "Crear lote: paso 2, datos de facturación",
     "img": "i44",
     "m": [
      "Abreviado: código corto del lote (máximo 4 caracteres en la demo)",
      "Período: el mismo que se buscó",
      "Comprobante: FACT o FPR según el tipo",
      "Fecha de emisión y de vencimiento del comprobante",
      "Fecha de cálculo de saldo: obligatoria; el saldo se calcula hasta esa fecha"
     ],
     "t": "Estos campos son obligatorios: **Descripción**, **Abreviado**, **Período**, **Comprobante**, **Fecha de emisión**, **Fecha de vencimiento** y **Fecha de cálculo de saldo**. Si falta alguno, el asistente lo marca en rojo y no avanza. La captura muestra el paso con los datos de prueba ya rellenados."
    },
    {
     "h": "Antes del paso 3: conceptos imputados",
     "t": "Al pulsar **Siguiente** en el paso 2, el asistente comprueba que el período tenga **conceptos imputados**. En la demo, para Periodo Demo 2 aparece el aviso «No hay conceptos imputados en el período seleccionado» y no se puede avanzar. Por eso primero se imputa (ver la lección de imputación) y después se factura. Los pasos 3 a 5 no se han completado: al finalizar se emiten los comprobantes, y eso no se hace en la demo."
    }
   ],
   "atencao": "Crear el lote emite comprobantes. No cree lotes de prueba en una entidad real, y no elimine lotes ya emitidos: si hace falta corregirlos, consulte primero con quien lleva la facturación.",
   "dica": "Facture después de imputar. Si el aviso de conceptos no imputados aparece, vuelva a imputación antes de volver a intentarlo.",
   "quiz": [
    {
     "q": "¿Qué dos datos se eligen antes de buscar lotes?",
     "o": [
      "Período y razón social",
      "Color y título",
      "Tipo de usuario y macro"
     ],
     "c": 0
    },
    {
     "q": "¿Qué aviso aparece si el período no tiene conceptos imputados?",
     "o": [
      "«No hay conceptos imputados en el período seleccionado»",
      "«Lote creado correctamente»",
      "«Razón social duplicada»"
     ],
     "c": 0
    },
    {
     "q": "¿Qué campo obligatorio del paso 2 define hasta qué fecha se calcula el saldo?",
     "o": [
      "Fecha de cálculo de saldo",
      "Descripción",
      "Abreviado"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "g4",
   "bloco": "gestion",
   "titulo": "Consumos: asignar el comedor por día de la semana",
   "min": 4,
   "nivel": "Principiante",
   "perfis": [
    "secretaria",
    "preceptores",
    "direccion"
   ],
   "objetivo": "Asignar un consumo (por ejemplo, el comedor) a los alumnos de un año o grado para un día de la semana, y guardar la asignación.",
   "tags": [
    "consumos",
    "comedor",
    "taller",
    "grilla semanal",
    "asignación",
    "guardar"
   ],
   "passos": [
    {
     "h": "Abra Gestión económica › Consumos",
     "img": "c4a",
     "m": [
      "Pestaña del día de la semana (acá, Martes)",
      "Pestaña Lectura"
     ],
     "t": "La pantalla se titula **Gestión de consumos**. Hay una pestaña por día de la semana, de **Lunes** a **Domingo**, y una pestaña **Lectura**. Cada día tiene sus propios criterios de búsqueda y su propia asignación."
    },
    {
     "h": "Elija el concepto, el tipo de usuario y el año o grado",
     "img": "c4b",
     "m": [
      "Concepto de consumo (acá, Comedor)",
      "Tipo de usuario (acá, Alumno)",
      "Año o grado (acá, 1ero TURNO MAÑANA)",
      "Buscar"
     ],
     "t": "En **Concepto de consumo** elija **Comedor**. En **Tipo de usuario** elija **Alumno** y en **Seleccione año/grado** el curso. Después pulse **Buscar**. Si cambia el tipo de usuario, el año o grado se borra y tiene que volver a elegirlo."
    },
    {
     "h": "Marque los alumnos",
     "img": "c4c",
     "m": [
      "Casilla del alumno (acá, Bonda, Camilo)"
     ],
     "t": "La lista de la izquierda muestra los alumnos del curso que todavía **no** tienen el consumo ese día. Marque la casilla de cada alumno que deba tenerlo. Los nombres muestran su división, por ejemplo **1TM**."
    },
    {
     "h": "Páselos a la derecha",
     "img": "c4d",
     "m": [
      "Flecha para pasar a asignados",
      "Alumno ya asignado",
      "Contador de usuarios totales asignados"
     ],
     "t": "Con la flecha de la derecha, el alumno pasa a la lista de la derecha. El contador **Usuarios totales asignados** se actualiza: en este ejemplo, **1**. Con la flecha de la izquierda, se quita un alumno de la asignación."
    },
    {
     "h": "Guarde la asignación",
     "img": "c4e",
     "m": [
      "Botón Guardar",
      "Aviso de confirmación"
     ],
     "t": "Pulse **Guardar**, al pie de la pantalla. Aparece el aviso **Registros actualizados correctamente**. Recién entonces la asignación queda registrada para ese día; si sale de la pantalla sin guardar, el sistema le pide confirmación."
    }
   ],
   "atencao": "Guardar registra la asignación del consumo para ese día de la semana. Revise antes de pulsar Guardar que están solo los alumnos correctos en la lista de la derecha.",
   "dica": "Si un alumno no aparece en la lista, revise el tipo de usuario, el año o grado y si el alumno está dado de baja (casilla Mostrar usuarios dados de baja).",
   "quiz": [
    {
     "q": "¿Cómo se elige el día en el que se asigna el consumo?",
     "o": [
      "Con la pestaña del día de la semana",
      "Con la pestaña Lectura",
      "El sistema lo elige solo"
     ],
     "c": 0
    },
    {
     "q": "¿Qué pasa con el año o grado si se cambia el tipo de usuario?",
     "o": [
      "Se borra y hay que volver a elegirlo",
      "Se mantiene igual",
      "Se guarda automáticamente"
     ],
     "c": 0
    },
    {
     "q": "¿Qué confirma que la asignación quedó guardada?",
     "o": [
      "El aviso Registros actualizados correctamente",
      "Un correo a las familias",
      "Una factura generada"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "g5",
   "bloco": "gestion",
   "titulo": "Informe de deudores por responsable económico",
   "min": 4,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "secretaria"
   ],
   "objetivo": "Generar el informe de deudores de una razón social a una fecha y localizar el archivo en el buzón de informes.",
   "tags": [
    "informes",
    "deudores",
    "saldo deudor",
    "buzón",
    "xlsx",
    "razón social"
   ],
   "passos": [
    {
     "h": "Elija el tipo de informe",
     "t": "Vaya a **Gestión económica › Informes**, pestaña **General**. En **Tipo** elija **Deudores** y en **Informe**, **Deudores por responsable económico**. La **Descripción** indica que el listado muestra deudores con saldo y datos de contacto."
    },
    {
     "h": "Ajuste los criterios",
     "img": "i49",
     "m": [
      "Ciclo lectivo: el año escolar del informe",
      "Razón social: la entidad que se informa",
      "Tipo de usuario: Alumno, u otro según corresponda",
      "Año/grado: opcional, para filtrar un curso",
      "Saldo deudor al: la fecha de corte del saldo",
      "Imprimir: pide el informe"
     ],
     "t": "Complete los criterios y pulse **Imprimir**. La fecha **Saldo deudor al** define hasta cuándo se calcula la deuda; en la demo aparece la fecha de hoy por defecto."
    },
    {
     "h": "Localice el informe en el buzón",
     "img": "i50",
     "m": [
      "Aviso: «Petición de informe enviada correctamente»",
      "Archivo Excel en el buzón"
     ],
     "t": "Al pulsar **Imprimir**, el sistema confirma que la petición está enviada. El informe no se descarga en la misma pantalla: aparece en su **buzón** como archivo Excel, con el nombre del informe y la fecha y hora de la petición. Descárguelo desde el aviso o desde el buzón."
    }
   ],
   "atencao": "El informe refleja el saldo a la fecha indicada. Si cambia la fecha o la razón social, pida un informe nuevo: no reutilice archivos de otro corte.",
   "dica": "Pida el informe con la fecha de corte del día en que se va a usar, para que los datos de contacto y saldos estén al día.",
   "quiz": [
    {
     "q": "¿Qué tipo y qué informe se eligen para listar deudores por responsable económico?",
     "o": [
      "Tipo Deudores e informe Deudores por responsable económico",
      "Tipo Facturación e informe Facturas impagas",
      "Tipo Cobranza e informe Pagos en línea"
     ],
     "c": 0
    },
    {
     "q": "¿Qué define el campo Saldo deudor al?",
     "o": [
      "La fecha de corte del saldo",
      "El año escolar",
      "La razón social"
     ],
     "c": 0
    },
    {
     "q": "¿Dónde aparece el informe tras pulsar Imprimir?",
     "o": [
      "En el buzón, como archivo Excel",
      "Se imprime directamente en la impresora",
      "En la agenda del colegio"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "m1",
   "bloco": "comunicacion",
   "titulo": "Noticias y circulares: qué publicar y dónde",
   "min": 3,
   "nivel": "Principiante",
   "perfis": [
    "direccion",
    "secretaria",
    "preceptores"
   ],
   "objetivo": "Elegir entre una noticia y una circular, y configurar destinatarios, fechas y visibilidad.",
   "tags": [
    "noticias",
    "circulares",
    "comunicados",
    "avisos",
    "página principal",
    "destinatarios",
    "solo empleados",
    "fecha de publicación"
   ],
   "passos": [
    {
     "h": "Abra el menú Comunicaciones",
     "img": "m1-menu",
     "m": [
      "Noticias: avisos de la página principal",
      "Felicitaciones: reconocimientos",
      "Circulares: comunicados con adjunto",
      "Autorizaciones: permiso para actividades",
      "Configuración › Permisos"
     ],
     "t": "En **Comunicaciones** están **Noticias**, **Felicitaciones**, **Circulares**, **Autorizaciones**, **Auditoría Publicaciones**, **Correo externo**, **Sitios**, **Grupos de Teams y O365**, **Classroom**, **Políticas SMA** y **Grupos de Mensajería**. En **Configuración** está **Permisos**."
    },
    {
     "h": "Noticias: visibles en la página principal",
     "t": "Una **noticia** se muestra en la página principal. En el listado, las columnas **Activa**, **F. inicio** y **F. fin** controlan cuánto tiempo se ve. Filtrá por **nivel educativo** para no mostrar avisos de otros cursos. La opción **Solo empl.** limita la noticia al personal."
    },
    {
     "h": "Circulares: comunicados formales",
     "t": "Una **circular** tiene **Asunto**, **Adjunto**, **Destinatarios**, **Activa** y **Fecha publicación**. Es el canal para comunicados oficiales con documento. En la demo no hay circulares cargadas."
    },
    {
     "h": "Cuál usar en cada caso",
     "t": "| Necesito… | Usá |\n|---|---|\n| Un aviso breve y visible en la página principal | Noticia |\n| Un comunicado formal con documento | Circular |\n| Pedir permiso para una salida | Autorización |\n| Reconocer a un alumno | Felicitación |"
    }
   ],
   "atencao": "Revisá las fechas de inicio y fin antes de publicar, para que la noticia se muestre solo el tiempo previsto.",
   "dica": "Si un aviso es solo para el personal, marcá «Solo empl.» en la noticia en lugar de publicarlo para todos.",
   "quiz": [
    {
     "q": "¿Qué se publica en la página principal?",
     "o": [
      "Noticias",
      "Autorizaciones",
      "Felicitaciones"
     ],
     "c": 0
    },
    {
     "q": "¿Cuál usar para un comunicado formal con documento adjunto?",
     "o": [
      "Circular",
      "Noticia",
      "Felicitación"
     ],
     "c": 0
    },
    {
     "q": "¿Qué opción limita un aviso al personal?",
     "o": [
      "Solo empl.",
      "Activa",
      "Todas"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "m2",
   "bloco": "comunicacion",
   "titulo": "Autorizaciones y felicitaciones",
   "min": 2,
   "nivel": "Principiante",
   "perfis": [
    "secretaria",
    "preceptores",
    "direccion"
   ],
   "objetivo": "Crear una autorización para una actividad escolar, revisar su estado por clase y usar felicitaciones con vigencia.",
   "tags": [
    "autorizaciones",
    "salidas",
    "actividad",
    "informe agrupado por clase",
    "felicitaciones",
    "vigencia"
   ],
   "passos": [
    {
     "h": "Abra Comunicaciones › Autorizaciones",
     "img": "autorizaciones",
     "m": [
      "Nivel educativo: filtra las autorizaciones",
      "Fecha inicio y Fecha fin: el período de búsqueda",
      "Activas: Activas, Todas o No activas"
     ],
     "t": "La pantalla se titula «Autorizaciones», para actividades escolares. Filtrá por **Nivel educativo**, **Fecha inicio** y **Fecha fin**, y elegí **Activas**, **Todas** o **No activas**. Las fechas vienen cargadas por defecto. En la demo no hay autorizaciones para ese período: la lista aparece vacía."
    },
    {
     "h": "Lea las columnas y el informe",
     "t": "Cada autorización tiene **Actividad**, **Adjunto**, **Destinatarios**, **Activa**, **F. inicio** y **F. fin**. Usá **Informes** y **Mostrar informe agrupado por clase** para revisar la autorización curso por curso."
    },
    {
     "h": "Felicitaciones",
     "t": "En **Felicitaciones** se gestionan reconocimientos con **Tipo**, **Título**, **Destinatarios** e **inicio y fin de vigencia**. Sirven para destacar logros de alumnos o del personal durante un período determinado."
    }
   ],
   "atencao": "Revisá destinatarios y fechas antes de publicar una autorización.",
   "dica": "Publicá la autorización con tiempo suficiente antes de la actividad, para que la familia tenga margen para responder.",
   "quiz": [
    {
     "q": "¿Qué filtro muestra solo las autorizaciones vigentes?",
     "o": [
      "Activas",
      "Todas",
      "Felicitaciones"
     ],
     "c": 0
    },
    {
     "q": "¿Dónde se ve la autorización agrupada por clase?",
     "o": [
      "Mostrar informe agrupado por clase",
      "Permisos",
      "Catálogo"
     ],
     "c": 0
    },
    {
     "q": "¿Qué datos tiene una felicitación?",
     "o": [
      "Tipo, título y vigencia",
      "Monto y cuotas",
      "Stock de libros"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "cm1",
   "bloco": "comunicacion",
   "titulo": "Classroom, Teams y O365: qué se sincroniza y cuánto tarda",
   "min": 4,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "secretaria"
   ],
   "objetivo": "Entender cómo se gestionan las aulas de Google Classroom y los grupos de Teams y Office 365, y por qué los cambios no son inmediatos.",
   "tags": [
    "classroom",
    "teams",
    "o365",
    "sincronización",
    "google"
   ],
   "passos": [
    {
     "h": "Abra Classroom",
     "t": "En **Comunicaciones**, elegí **Classroom**. La pantalla se llama **Gestión de Classroom** y tiene la pestaña **Mis Classroom**. Antes de buscar, podés filtrar por **Seleccione estado** (Activo, En progreso, Fallido, Activo con errores, Eliminado, Archivado) y por **nivel educativo**.",
     "img": "cm1-classroom",
     "m": [
      "Filtro por estado",
      "Filtro por nivel",
      "Crear",
      "Sincronización"
     ]
    },
    {
     "h": "Revise el listado",
     "t": "La tabla muestra **Materia**, **Abreviado**, **Profesor**, **División**, **Estado**, **Sincronización** y **Tareas**. Si no hay aulas que coincidan con el filtro, aparece el mensaje \"No hay resultados para el listado\"."
    },
    {
     "h": "Teams y O365 y los sitios de trabajo",
     "t": "Las pantallas **Grupos de Teams y O365** y **Sitios de trabajo** funcionan igual. En **Grupos de Teams y O365** hay dos pestañas, **Teams por asignatura** y **Grupos O365**, y un contador de registros con paginación. En la demo hay 157 registros, entre materias como Filosofía o Historia y actividades como AJEDREZ. Las acciones son Crear, Sincronización, Usuarios, Eliminar, Vincular, Recuperar y Archivar/Desarchivar."
    }
   ],
   "atencao": "La propia pantalla avisa que los cambios de configuración requieren sincronización entre Educamos y O365, que no son inmediatos y pueden demorarse unos minutos. Esperá antes de reclamar que no se ven los cambios.",
   "dica": "El aviso \"Alguno de los usuarios no tiene su cuenta de Workspace vinculada\" indica que falta vincular la cuenta de una persona. Revisá su perfil antes de volver a sincronizar.",
   "quiz": [
    {
     "q": "¿Por qué un cambio en Teams o Classroom puede tardar en verse?",
     "o": [
      "Porque requiere sincronización entre Educamos y los servicios de Google o Microsoft",
      "Porque la demo está apagada",
      "Porque el filtro está vacío"
     ],
     "c": 0
    },
    {
     "q": "¿Qué significa el aviso de cuenta no vinculada?",
     "o": [
      "Que falta vincular la cuenta de un usuario",
      "Que el aula fue eliminada",
      "Que se cerró la sesión"
     ],
     "c": 0
    },
    {
     "q": "¿Qué pestañas tiene Grupos de Teams y O365?",
     "o": [
      "Teams por asignatura y Grupos O365",
      "Noticias y Circulares",
      "Préstamos y Catálogo"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "cm2",
   "bloco": "comunicacion",
   "titulo": "Configuración de comunicaciones: avisos a familias",
   "min": 4,
   "nivel": "Avanzado",
   "perfis": [
    "direccion"
   ],
   "objetivo": "Revisar la configuración de avisos a familias antes de activar cualquier envío automático por correo.",
   "tags": [
    "configuración",
    "avisos",
    "familias",
    "correo",
    "frecuencia"
   ],
   "passos": [
    {
     "h": "Abra la configuración",
     "t": "En el menú **Comunicaciones**, en la columna **Configuración**, elegí **Permisos**. Se abre la pantalla **Configuración**, que tiene ocho pestañas: **Avisos a familias**, **Comunicaciones internas**, **Cambios de datos**, **Gestionar credenciales**, **Listas de distribución**, **Configuración Workspace**, **Mensajería** y **Ajustes Entrevistas**.",
     "img": "cm2-configuracion",
     "m": [
      "Pestaña Avisos a familias",
      "Activar notificaciones",
      "Frecuencia diaria",
      "Hora de envío"
     ]
    },
    {
     "h": "Lea la sección de notificaciones",
     "t": "En **Avisos a familias** aparece **Notificaciones por correo electrónico**. Tiene el enlace a la **Configuración de firma y textos legales**, una casilla para **activar el servicio de novedades diarias por correo electrónico** y el botón **Activar notificaciones**."
    },
    {
     "h": "Defina la frecuencia",
     "t": "Elegí **Diaria** o **Semanal** y, si corresponde, la **Hora de envío de notificaciones** (hh y mm). Estos valores definen cuándo salen los avisos, así que revisalos antes de habilitar el servicio."
    }
   ],
   "atencao": "Activar el servicio de novedades y el botón Activar notificaciones envía correos a las familias. No los actives en pruebas ni sin validar la firma, los textos legales, la frecuencia y la hora.",
   "dica": "Antes de activar, completá la configuración de firma y textos legales y cargá una frecuencia y una hora de envío que el equipo haya acordado.",
   "quiz": [
    {
     "q": "Antes de activar notificaciones, ¿qué conviene revisar?",
     "o": [
      "Firma, textos legales, frecuencia y hora",
      "El color de la pantalla",
      "La lista de alumnos del aula"
     ],
     "c": 0
    },
    {
     "q": "¿Qué frecuencias de envío ofrece la configuración?",
     "o": [
      "Diaria o Semanal",
      "Cada hora o cada minuto",
      "Solo mensual"
     ],
     "c": 0
    },
    {
     "q": "¿Qué hace la casilla de novedades diarias por correo?",
     "o": [
      "Activa el servicio de novedades por correo electrónico",
      "Borra los correos anteriores",
      "Cambia el idioma de la pantalla"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "cm3",
   "bloco": "comunicacion",
   "titulo": "Aceptación de políticas SMA y auditoría de boletines",
   "min": 4,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "secretaria",
    "preceptores"
   ],
   "objetivo": "Consultar qué alumnos aceptaron las políticas SMA y controlar qué boletines fueron generados o descargados.",
   "tags": [
    "políticas",
    "SMA",
    "aceptación",
    "boletín",
    "auditoría"
   ],
   "passos": [
    {
     "h": "Consulte la aceptación de políticas SMA",
     "t": "En **Comunicaciones**, elegí **Políticas SMA**. La pantalla es **Aceptación de políticas SMA**. Elegí el **nivel educativo** (Secundaria BA o Secundaria, con sus cursos y turnos o divisiones) y, si hace falta, escribí el **nombre y apellido**. Después tocá **Buscar**.",
     "img": "cm3-politicas",
     "m": [
      "Nivel educativo",
      "Mostrar alumnos sin aceptación",
      "Mostrar dados de baja",
      "Buscar"
     ]
    },
    {
     "h": "Revise a quién le falta aceptar",
     "t": "Marcá **Mostrar alumnos sin aceptación** para ver solo a quienes todavía no aceptaron. Si necesitás incluir a quienes ya no están en el colegio, marcá **Mostrar usuarios dados de baja**."
    },
    {
     "h": "Controle los boletines en Auditoría Publicaciones",
     "t": "En **Comunicaciones**, **Auditoría Publicaciones** abre **Auditoria**, con la pestaña **Boletines**. Tiene dos grupos de botones (SPR y SEC) y criterios de **Nivel Educativo** y **Evaluación**. La opción **Sólo alumnos sin boletín descargado** muestra a quienes todavía no bajaron su boletín. La tabla indica Alumno, Clase, Generado, Ver boletín, Descargado y Descargado por."
    }
   ],
   "atencao": "La aceptación de políticas la hace cada alumno o familia desde su acceso. Desde esta pantalla solo se consulta; no se acepta nada por otra persona.",
   "dica": "Para una lista de pendientes para preceptoría, combiná el nivel educativo con **Mostrar alumnos sin aceptación**.",
   "quiz": [
    {
     "q": "¿Qué casilla muestra solo a los alumnos que todavía no aceptaron las políticas SMA?",
     "o": [
      "Mostrar alumnos sin aceptación",
      "Mostrar usuarios dados de baja",
      "Sólo alumnos sin boletín descargado"
     ],
     "c": 0
    },
    {
     "q": "En Auditoría Publicaciones, ¿qué pestaña es la que se muestra por defecto?",
     "o": [
      "Boletines",
      "Circulares",
      "Permisos"
     ],
     "c": 0
    },
    {
     "q": "¿Qué columna indica quién descargó el boletín?",
     "o": [
      "Descargado por",
      "Asunto",
      "Fecha de inicio"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "x1",
   "bloco": "extracurriculares",
   "titulo": "Crear una actividad extracurricular",
   "min": 5,
   "nivel": "Principiante",
   "perfis": [
    "direccion",
    "secretaria",
    "docentes"
   ],
   "objetivo": "Crear una actividad y configurar sus datos generales antes de abrir las inscripciones.",
   "tags": [
    "actividad",
    "extracurricular",
    "agrupación",
    "coordinador",
    "reducido",
    "evaluable",
    "monitores",
    "crear actividad",
    "torneos"
   ],
   "passos": [
    {
     "h": "Abra Extracurriculares › Configuración › Actividades",
     "img": "x1a",
     "m": [
      "Crear",
      "Reducido",
      "Coordinador"
     ],
     "t": "Desde el menú **Extracurriculares**, en la sección **Configuración**, entre en **Actividades**. El listado muestra el **Nombre**, el **Reducido** y el **Coordinador** de cada actividad. Para crear una nueva, toque **Crear**, el botón azul de la derecha. En la demo ya existen Ajedrez (AJE) y Robótica (ROB), y la actividad de prueba que cargamos para esta guía."
    },
    {
     "h": "Confirme la agrupación",
     "img": "x1b",
     "m": [
      "TORNEOS, nombre de la agrupación",
      "VOL, sigla de la agrupación",
      "Crear agrupación"
     ],
     "t": "Antes de crear la actividad, revise en **Configuración › Agrupaciones** que exista la agrupación correcta. Cada una tiene **Nombre**, **Reducido** y **Responsable**. En la demo hay una sola, **TORNEOS** (VOL), a cargo de Lucía Turco. Si la actividad no encaja en ninguna, cree la agrupación con **Crear** antes de seguir."
    },
    {
     "h": "Complete los datos generales",
     "img": "x1c",
     "m": [
      "Nombre de la actividad",
      "Reducido (sigla de los listados)",
      "Agrupación",
      "Coordinador",
      "Admite inscripción online",
      "Evaluable"
     ],
     "t": "En **Detalle de la configuración**, escriba el **Nombre** y el **Reducido**, elija la **Agrupación** y el **Coordinador**. En la prueba usamos «Taller de Teatro PRUEBA», sigla «TEA», agrupación TORNEOS y coordinadora Turco, Lucía. Marque **Admite inscripción online** si las familias o los alumnos se anotan solos. Deje **Evaluable** sin marcar si la actividad no lleva evaluación periódica."
    },
    {
     "h": "Indique los días y el horario",
     "img": "x1d",
     "m": [
      "Marque al menos un día",
      "Hora de inicio",
      "Hora de fin",
      "Guardar"
     ],
     "t": "En **Horario**, marque los días en que se dicta (Lunes a Domingo) y complete la **Hora de inicio** y la **Hora de fin** de cada uno. En la prueba marcamos Lunes de 14:00 a 15:00. Si no marca ningún día, el sistema no guarda y muestra el aviso «Debe seleccionar al menos un día de la semana». Luego toque **Guardar**."
    },
    {
     "h": "Facturación y monitores",
     "img": "x1e",
     "m": [
      "Agrupación económica",
      "Concepto de matrícula o de facturación",
      "Agregar monitor"
     ],
     "t": "En **Facturación** se vincula la actividad con **Gestión económica**: elija la **Agrupación económica** y el **Concepto de matrícula** o de **facturación**. En la demo estos desplegables aparecen vacíos porque el centro no tiene conceptos cargados, así que el vínculo se define cuando existan. En **Monitores**, **Agregar monitor** asigna a los docentes que dictan la actividad."
    }
   ],
   "atencao": "Guarde los datos generales antes de pasar a Inscripción online: son pantallas separadas. Si no marca ningún día en Horario, el guardado no se completa.",
   "dica": "El Reducido es la sigla que ven los listados. Use una sigla corta y reconocible, como AJE o ROB.",
   "quiz": [
    {
     "q": "¿Qué debe marcar antes de guardar el horario?",
     "o": [
      "Al menos un día de la semana",
      "Un monitor",
      "Un concepto de facturación"
     ],
     "c": 0
    },
    {
     "q": "¿Qué campo es la sigla que se ve en los listados?",
     "o": [
      "Reducido",
      "Evaluable",
      "Coordinador"
     ],
     "c": 0
    },
    {
     "q": "¿Dónde se revisa la agrupación antes de crear la actividad?",
     "o": [
      "En Configuración › Agrupaciones",
      "En Biblioteca › Catálogo",
      "En Gestión económica › Consumos"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "x2",
   "bloco": "extracurriculares",
   "titulo": "Inscripción online: a quién, cuándo y con cuánto cupo",
   "min": 3,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "secretaria"
   ],
   "objetivo": "Habilitar la inscripción online para el público correcto, con fechas y cupo definidos.",
   "tags": [
    "inscripción online",
    "público",
    "periodo de inscripción",
    "cupo",
    "nº máximo de registrados",
    "registro activo",
    "tipo de pago",
    "notificar"
   ],
   "passos": [
    {
     "h": "Elija el público",
     "img": "x2a",
     "m": [
      "Nivel de Alumno (aquí, Secundaria)",
      "Empleado y Padre o Tutor son otros públicos",
      "Descripción"
     ],
     "t": "En la pestaña **Inscripción online** aparece el árbol de público: **Alumno**, con sus niveles (en la demo, Secundaria BA y Secundaria), **Empleado** y **Padre o Tutor**. Puede marcar un nivel completo o solo algunos cursos. En la prueba marcamos **Secundaria**, y la actividad se ofrece a los alumnos de ese nivel."
    },
    {
     "h": "Descripción, lugar y horario",
     "img": "x2b",
     "m": [
      "Lugar: texto libre",
      "Horario: aparece en gris",
      "Tipo de pago"
     ],
     "t": "La **Descripción** es lo que lee la familia: escriba algo concreto sobre qué se hace y para quién. El **Lugar** es texto libre; en la prueba escribimos «Salón de actos». El **Horario** aparece en gris porque se toma de **Datos generales** (en la prueba, «Lunes: 14:00 a 15:00»), así que si cambia el horario, cámbielo allí. En **Tipo de pago** cargamos «Cuota mensual»; el botón de su derecha no abrió opciones en la demo."
    },
    {
     "h": "Periodo, cupo y estado",
     "img": "x2c",
     "m": [
      "Inicio del periodo de inscripción",
      "Fin del periodo de inscripción",
      "Permite selección de días",
      "Registro activo",
      "Nº máximo de registrados",
      "Notificar registros a"
     ],
     "t": "Defina el **Periodo de inscripción** (**Inicio** y **Fin**) y el **Nº máximo de registrados**: en la prueba, 20 lugares entre el 29/12/2026 y el 29/01/2027. Marque **Registro activo** para abrir la inscripción. Si alguien debe recibir un aviso de cada anotado, elíjalo en **Notificar registros a**. Guarde con **Guardar**: el sistema confirma con «Registro guardado correctamente»."
    }
   ],
   "atencao": "Si el registro no está activo, la actividad no recibe inscripciones online, aunque figure en el listado. Revise también el cupo antes de dar el enlace a las familias.",
   "dica": "Marque «Permite selección de días» solo si las familias pueden elegir días sueltos. Si la actividad es semanal y fija, déjelo sin marcar.",
   "quiz": [
    {
     "q": "¿Qué campo limita cuántos pueden anotarse?",
     "o": [
      "Nº máximo de registrados",
      "Lugar",
      "Descripción"
     ],
     "c": 0
    },
    {
     "q": "¿Dónde se elige a quién se ofrece la actividad?",
     "o": [
      "En el árbol de Alumno, Empleado o Padre o Tutor",
      "En Biblioteca",
      "En Control de la sesión"
     ],
     "c": 0
    },
    {
     "q": "¿Dónde se edita el horario que aparece en gris en Inscripción online?",
     "o": [
      "En Datos generales",
      "En Usuarios inscritos",
      "En Biblioteca"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "x3",
   "bloco": "extracurriculares",
   "titulo": "Inscribir alumnos a mano desde Inscripciones",
   "min": 3,
   "nivel": "Intermedio",
   "perfis": [
    "secretaria",
    "preceptores",
    "direccion"
   ],
   "objetivo": "Anotar a un alumno en una actividad cuando la familia no lo hizo online.",
   "tags": [
    "inscripciones",
    "inscribir",
    "usuarios disponibles",
    "guardar",
    "agrupación",
    "actividad",
    "tipo de usuario"
   ],
   "passos": [
    {
     "h": "Abra Extracurriculares › Inscripciones",
     "img": "x3a",
     "m": [
      "Agrupación",
      "Actividad",
      "Tipo de usuario"
     ],
     "t": "En el menú **Extracurriculares**, abra **Inscripciones**. La pantalla empieza con el **Criterio de búsqueda**: elija primero la **Agrupación** y la **Actividad**, y después el **Tipo de usuario** (Alumno, Empleado, Externo o Padre o Tutor)."
    },
    {
     "h": "Filtre a los alumnos y busque",
     "img": "x3b",
     "m": [
      "Agrupación: TORNEOS",
      "Actividad: Taller de Teatro PRUEBA",
      "Nivel educativo: Secundaria",
      "Buscar"
     ],
     "t": "Con **Nivel educativo** acota la búsqueda (en la prueba, Secundaria). Los desplegables **Seleccione filtro** y **Seleccione macro** también sirven para armar la lista, por ejemplo por alumnos nuevos. Toque **Buscar**: recién entonces aparecen los **Usuarios disponibles** y el panel de la **Actividad**."
    },
    {
     "h": "Pase los alumnos y guarde",
     "img": "x3c",
     "m": [
      "Flecha: pasa los marcados",
      "Alumno ya inscrito",
      "Columna L: día asignado"
     ],
     "t": "Marque a los alumnos de la izquierda y toque la **flecha** para pasarlos a la actividad. En el panel de la derecha aparece el **Tipo usuario/Clase** y las columnas de los días (L, M, X, J, V, S, D). La columna **L** se marca sola porque la actividad se dicta los lunes. Cuando termine, toque **Guardar** al pie de la página: el sistema confirma con «Registro guardado correctamente»."
    }
   ],
   "atencao": "Sin **Buscar** no aparecen los usuarios disponibles. Y si olvida tocar **Guardar** al pie, la inscripción no queda grabada aunque la vea en pantalla.",
   "dica": "Antes de pasar alumnos, mire el contador **Límite inscripciones**: indica el cupo de la actividad: en la prueba, 20 lugares.",
   "quiz": [
    {
     "q": "¿Qué hace la flecha de la pantalla de inscripciones?",
     "o": [
      "Pasa a los alumnos marcados a la actividad",
      "Guarda la página",
      "Busca alumnos"
     ],
     "c": 0
    },
    {
     "q": "¿Qué muestra el contador Límite inscripciones?",
     "o": [
      "El cupo de la actividad",
      "Los monitores asignados",
      "Las faltas del período"
     ],
     "c": 0
    },
    {
     "q": "¿Qué hay que hacer para que la inscripción quede grabada?",
     "o": [
      "Tocar Guardar al pie de la página",
      "Cerrar la ventana",
      "Imprimir el listado"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "x4",
   "bloco": "extracurriculares",
   "titulo": "Usuarios inscritos y listados por día",
   "min": 3,
   "nivel": "Principiante",
   "perfis": [
    "docentes",
    "preceptores",
    "direccion"
   ],
   "objetivo": "Encontrar a los inscritos de una actividad y saber en qué días participan para armar la lista de cada sesión.",
   "tags": [
    "usuarios",
    "inscritos",
    "listado",
    "días",
    "imprimir",
    "asistencia",
    "monitor",
    "lunes",
    "jueves"
   ],
   "passos": [
    {
     "h": "Busque a los inscritos en Usuarios",
     "img": "x4a",
     "m": [
      "Inscritos (por defecto)",
      "Agrupación: TORNEOS",
      "Actividad: Taller de Teatro PRUEBA",
      "Buscar"
     ],
     "t": "En **Extracurriculares › Usuarios** la búsqueda arranca en **Inscritos**. Las otras opciones son **Empleados**, **Responsables**, **Coordinadores** y **Monitores**. Elija la **Agrupación** y la **Actividad**, y toque **Buscar**. En la prueba aparecen Antelo, Felix y Cipado, Eman, los dos alumnos que pasamos a la actividad en la guía de inscripciones."
    },
    {
     "h": "Lea la lista de inscritos",
     "img": "x4c",
     "m": [
      "Alumno inscrito",
      "Tipo de usuario y clase",
      "Teléfono y correo (vacíos en la demo)",
      "Imprimir"
     ],
     "t": "La tabla muestra el **Usuario inscrito**, su **Tipo usuario/Clase** (por ejemplo, Alumno/S1A) y las columnas **Teléfono** y **Correo electrónico**. En la demo esas dos columnas están vacías porque los alumnos de prueba no tienen esos datos cargados. Los días de cada inscripción no aparecen aquí: se ven en **Extracurriculares › Inscripciones**, en las columnas L, M, X, J, V, S y D."
    },
    {
     "h": "Imprima el listado",
     "img": "x4b",
     "m": [
      "PDF (por defecto)",
      "Excel",
      "Aceptar genera el informe",
      "Cancelar"
     ],
     "t": "Marque a los alumnos (o la casilla del encabezado para todos) y toque **Imprimir**. El botón está apagado hasta que marca al menos uno. Se abre la ventana **Informes**: elija **PDF** o **Excel** y toque **Aceptar**. En la demo abrimos la ventana y la cancelamos para no generar un informe de prueba."
    }
   ],
   "atencao": "El listado muestra a los inscritos, no a quienes asistieron. Para la asistencia de una sesión, use Control de la sesión.",
   "dica": "Si necesita editar el listado (por ejemplo, para agregar una columna de notas), elija Excel en la ventana Informes. Para llevarlo al aula, PDF.",
   "quiz": [
    {
     "q": "¿Qué botón abre la ventana Informes para imprimir el listado?",
     "o": [
      "Imprimir",
      "Cerrar",
      "Eliminar"
     ],
     "c": 0
    },
    {
     "q": "¿Dónde se ven los días de cada inscripción?",
     "o": [
      "En Extracurriculares › Inscripciones",
      "En Biblioteca › Catálogo",
      "En Datos › Usuarios"
     ],
     "c": 0
    },
    {
     "q": "¿Qué formatos ofrece la ventana Informes?",
     "o": [
      "PDF y Excel",
      "Word y PDF",
      "Solo PDF"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "x5",
   "bloco": "extracurriculares",
   "titulo": "Control de sesiones y evaluación periódica",
   "min": 3,
   "nivel": "Intermedio",
   "perfis": [
    "docentes",
    "direccion"
   ],
   "objetivo": "Registrar la asistencia de una sesión y cargar las valoraciones del monitor y del coordinador por período.",
   "tags": [
    "control de sesiones",
    "sesión",
    "evaluación periódica",
    "valoración",
    "monitor",
    "coordinador",
    "período",
    "guardar"
   ],
   "passos": [
    {
     "h": "Registre la asistencia de la sesión",
     "img": "x5a",
     "m": [
      "Fecha de la sesión",
      "Actividad",
      "Asistencia",
      "Ausencia",
      "Retraso"
     ],
     "t": "En **Extracurriculares › Control de la sesión**, elija la **Fecha** y la **Actividad**. Aparece la lista de **Usuarios inscritos**, con las columnas **Asistencia**, **Ausencia** y **Retraso** para cada uno. Elija una fecha en que la actividad se dicte: en la prueba, con el martes 29/12 no apareció nadie, y con el lunes 28/12 aparecieron Antelo, Felix y Cipado, Eman."
    },
    {
     "h": "Marque y valore la sesión",
     "img": "x5b",
     "m": [
      "Valoración de Antelo, Felix",
      "Cipado, Eman: retraso marcado y nota"
     ],
     "t": "Marque cada alumno y escriba, si quiere, una **Valoración de la sesión**. En la prueba, Antelo quedó con Asistencia y Cipado con Retraso y una nota. Un aviso en rojo recuerda que los datos no quedan registrados hasta tocar **Guardar**; al hacerlo aparece «Registro guardado correctamente»."
    },
    {
     "h": "Evaluación periódica",
     "img": "x5c",
     "m": [
      "Actividad (solo evaluables)",
      "Periodo: Periodo 1 a 6 o Evaluación final",
      "Valoración del monitor",
      "Valoración del coordinador",
      "Guardar"
     ],
     "t": "En **Extracurriculares › Evaluación periódica**, elija la **Actividad** y el **Periodo** (Periodo 1 a 6 o Evaluación final). Para cada inscrito hay una **Valoración del monitor** y una **Valoración del coordinador**; al terminar, toque **Guardar**. Solo aparecen las actividades evaluables: en la lista de la demo aparecen Ajedrez y Robótica, pero no el Taller de Teatro PRUEBA, que dejamos sin marcar **Evaluable**. En Ajedrez, con el Periodo 1, aparece González, Felipe."
    }
   ],
   "atencao": "Las valoraciones de la evaluación periódica se cargan por periodo: revise el periodo elegido antes de guardar.",
   "dica": "Cargue la asistencia de cada sesión en Control de la sesión. Así la evaluación periódica se apoya en un registro de lo que pasó en cada encuentro.",
   "quiz": [
    {
     "q": "¿Qué indica el aviso en rojo en Control de sesiones?",
     "o": [
      "Que hay que tocar Guardar para registrar la asistencia",
      "Que el alumno debe pagar",
      "Que la actividad fue eliminada"
     ],
     "c": 0
    },
    {
     "q": "¿Por qué el Taller de Teatro PRUEBA no aparece en Evaluación periódica?",
     "o": [
      "Porque no está marcado como Evaluable",
      "Porque no tiene alumnos inscritos",
      "Porque la fecha es incorrecta"
     ],
     "c": 0
    },
    {
     "q": "¿Qué opciones ofrece el campo Periodo?",
     "o": [
      "Periodo 1 a 6 y Evaluación final",
      "Solo primer y segundo trimestre",
      "De lunes a viernes"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "ex1",
   "bloco": "excelencia",
   "titulo": "Encuestas: buscar y revisar la definición",
   "min": 3,
   "nivel": "Principiante",
   "perfis": [
    "direccion",
    "secretaria"
   ],
   "objetivo": "Encontrar una encuesta por ciclo lectivo o nombre, y revisar su definición sin modificarla.",
   "tags": [
    "encuestas",
    "excelencia",
    "respuestas",
    "comparar encuestas",
    "activa",
    "ciclo lectivo",
    "satisfacción"
   ],
   "passos": [
    {
     "h": "Abra Excelencia › Encuestas",
     "img": "ex1a",
     "m": [
      "Ciclo lectivo",
      "Nombre de la encuesta",
      "Buscar"
     ],
     "t": "La pantalla se titula **Encuestas** y tiene tres pestañas: **Encuestas**, **Comparar encuestas** y **Respuestas**. Elija el **ciclo lectivo** y, si lo sabe, escriba parte del **nombre de la encuesta**. Después pulse **Buscar**."
    },
    {
     "h": "Encuentre la encuesta en el listado",
     "img": "ex1b",
     "m": [
      "Nombre de la encuesta",
      "Activa: la encuesta está habilitada"
     ],
     "t": "El listado muestra **Nombre**, **Abreviado**, **Fecha de inicio** y la columna **Activa**. En la demo, el ciclo 2026 tiene una encuesta: **Confirmación de salida**, abreviado **Salida**, con inicio el 22/6/2026 y activa."
    },
    {
     "h": "Revise la definición sin guardar",
     "img": "ex1c",
     "m": [
      "Nombre y Abreviado",
      "Casilla Activa",
      "Encabezado: texto que se lee antes de las preguntas"
     ],
     "t": "Al abrir la encuesta se ven las pestañas **Definición**, **Destinatarios** y **Publicación**. En **Opciones** están, por ejemplo, **Descartar cero en promedios**, **Descartar NS/NC** y **Respuesta única por familia**. Si solo consulta, salga sin guardar."
    }
   ],
   "atencao": "No guarde cambios en una encuesta activa sin revisar Destinatarios y Publicación.",
   "dica": "Busque por ciclo lectivo para ver solo las encuestas del año. El nombre ayuda cuando hay muchas.",
   "quiz": [
    {
     "q": "¿Qué filtros permiten buscar una encuesta?",
     "o": [
      "Ciclo lectivo y nombre de la encuesta",
      "Ciclo y color",
      "Fecha de nacimiento"
     ],
     "c": 0
    },
    {
     "q": "¿Qué pestañas tiene una encuesta al abrirla?",
     "o": [
      "Definición, Destinatarios y Publicación",
      "Alumnos y Familias",
      "Notas y Asistencia"
     ],
     "c": 0
    },
    {
     "q": "¿Qué indica la casilla Activa?",
     "o": [
      "Que la encuesta está habilitada",
      "Que la encuesta fue respondida",
      "Que la encuesta fue eliminada"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "ex2",
   "bloco": "excelencia",
   "titulo": "Comparar encuestas y tipos de respuesta",
   "min": 4,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "secretaria"
   ],
   "objetivo": "Usar Comparar encuestas con dos encuestas y entender qué muestra la pestaña Respuestas.",
   "tags": [
    "encuestas",
    "comparar",
    "respuestas",
    "excelencia",
    "imprimir"
   ],
   "passos": [
    {
     "h": "Abra Comparar encuestas",
     "img": "ex2a",
     "m": [
      "Lista de encuestas disponibles",
      "Flecha: pasa la encuesta a la comparación"
     ],
     "t": "Elija el **ciclo lectivo** y pase las encuestas con la flecha, de la lista de la izquierda a la de la derecha. Para comparar, necesita **dos** encuestas: con una sola, la lista de la derecha queda vacía."
    },
    {
     "h": "Entienda la pestaña Respuestas",
     "img": "ex2b",
     "m": [
      "Nombre del tipo de respuesta: Booleano",
      "Abreviado: Bool"
     ],
     "t": "La pestaña **Respuestas** no muestra las respuestas de las familias: lista los **tipos de respuesta** que usan las preguntas. En la demo aparece **Booleano**, abreviado **Bool**. Con **Crear** agrega uno nuevo, con **Copiar** hace una variante y con **Eliminar** borra el seleccionado."
    }
   ],
   "atencao": "Eliminar un tipo de respuesta puede dejar sin respaldo las preguntas que lo usan. Copiarlo es más seguro cuando quiere una variante.",
   "dica": "Para comparar dos ciclos de la misma encuesta, use nombres abreviados distintos y así las reconoce en la lista.",
   "quiz": [
    {
     "q": "¿Cuántas encuestas hacen falta para comparar?",
     "o": [
      "Dos",
      "Una",
      "Diez"
     ],
     "c": 0
    },
    {
     "q": "¿Qué muestra la pestaña Respuestas?",
     "o": [
      "Los tipos de respuesta que usan las preguntas",
      "Las respuestas de las familias",
      "Los avisos del colegio"
     ],
     "c": 0
    },
    {
     "q": "¿Qué conviene hacer si quiere una variante de un tipo de respuesta?",
     "o": [
      "Copiarlo",
      "Eliminarlo",
      "Editarlo sin copiar"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "b1",
   "bloco": "biblioteca",
   "titulo": "Préstamos de libros a usuarios",
   "min": 3,
   "nivel": "Principiante",
   "perfis": [
    "secretaria",
    "docentes",
    "direccion"
   ],
   "objetivo": "Registrar el préstamo de un libro a un alumno o a otro usuario, revisando antes sus retrasos.",
   "tags": [
    "préstamos",
    "biblioteca",
    "usuario",
    "ejemplares",
    "retrasos",
    "siguiente",
    "libro"
   ],
   "passos": [
    {
     "h": "Abra Biblioteca › Préstamos",
     "img": "b1a",
     "m": [
      "Tipo de usuario: por ejemplo, Alumno",
      "Nombre y apellido",
      "Buscar"
     ],
     "t": "La pantalla se titula **Préstamos**. Elija el **tipo de usuario**, escriba el **nombre y apellido** y pulse **Buscar**. En la demo, la búsqueda de Bonda devuelve a Camilo Bonda, de la división 1TM."
    },
    {
     "h": "Seleccione el usuario y revise sus préstamos",
     "img": "b1b",
     "m": [
      "Círculo: marca al usuario elegido",
      "Préstamos: libros que ya tiene",
      "Retrasos: devoluciones vencidas"
     ],
     "t": "Marque el **círculo** de la fila del usuario. Antes de prestar, mire **Préstamos** y **Retrasos**: en la demo, Camilo Bonda figura con 0 préstamos y 0 retrasos. Si tiene retrasos, resuelva primero la devolución pendiente."
    },
    {
     "h": "Busque el ejemplar",
     "img": "b1c",
     "m": [
      "Número de control",
      "Título",
      "Buscar"
     ],
     "t": "Pulse **Siguiente** para ir a **Selección de ejemplares**. Escriba el **número de control**, el **código** o el **título**, o pulse **Buscar** sin criterios para ver el catálogo. En la demo aparece el título **PRUEBA** (código 12) con dos ejemplares; el símbolo **+** de cada ejemplar lo agrega a la selección."
    },
    {
     "h": "Confirme el préstamo",
     "img": "b1d",
     "m": [
      "Ejemplar seleccionado",
      "Fecha de devolución",
      "Realizar préstamo"
     ],
     "t": "En **Ejemplares seleccionados** verifique el código y la **Fecha devolución**. El ejemplar debe estar en verde (**Disponible**). Después pulse **Realizar préstamo**."
    },
    {
     "h": "Lea el aviso del informe",
     "img": "b1e",
     "m": [
      "Aviso: el informe de préstamo está disponible en el buzón"
     ],
     "t": "El sistema muestra un aviso: el **Informe de préstamo** en PDF queda disponible en su **buzón**. Descárguelo desde ahí para entregarlo o archivarlo."
    }
   ],
   "atencao": "Realizar préstamo registra el movimiento. Revise el usuario y el ejemplar antes de confirmar, porque después hay que devolverlo desde Devoluciones.",
   "dica": "Para consultar préstamos ya realizados, use Biblioteca › Consulta de préstamos en lugar de buscar dentro de los préstamos nuevos.",
   "quiz": [
    {
     "q": "¿Qué columna muestra los retrasos del usuario?",
     "o": [
      "Retrasos",
      "División",
      "Préstamos"
     ],
     "c": 0
    },
    {
     "q": "¿Qué botón lleva al paso de selección de ejemplares?",
     "o": [
      "Siguiente",
      "Buscar",
      "Eliminar"
     ],
     "c": 0
    },
    {
     "q": "¿Qué se genera al realizar un préstamo?",
     "o": [
      "Un informe de préstamo en PDF disponible en el buzón",
      "Una factura",
      "Un correo a la familia"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "b2",
   "bloco": "biblioteca",
   "titulo": "Catálogo, datos de la biblioteca y ejemplares",
   "min": 3,
   "nivel": "Intermedio",
   "perfis": [
    "secretaria",
    "direccion"
   ],
   "objetivo": "Conocer los datos básicos de la biblioteca y dónde se cargan los títulos y ejemplares que luego se prestan.",
   "tags": [
    "catálogo",
    "ejemplares",
    "localización",
    "datos básicos",
    "biblioteca",
    "título"
   ],
   "passos": [
    {
     "h": "Abra Biblioteca › Catálogo",
     "t": "La pantalla se titula **Catálogo** y tiene tres pestañas: **Datos básicos**, **Catálogo** y **Ejemplares**. Las pestañas tardan unos segundos en cargar en la demo; espere antes de actuar."
    },
    {
     "h": "Revise los datos básicos",
     "img": "b2a",
     "m": [
      "Nombre de la biblioteca",
      "Abreviado, código corto",
      "Localización: el lugar físico"
     ],
     "t": "En **Datos básicos** están el **Nombre** y el **Abreviado** de la biblioteca, la **Localización** y, si hace falta, el **Teléfono** y el **Correo electrónico**. También puede cargar la **imagen** de la biblioteca con **Seleccionar**, o quitarla con el botón de papelera. En la demo, la biblioteca se llama **Biblioteca SM** y su abreviado es **BIBLIO**."
    },
    {
     "h": "Cargue los títulos y ejemplares",
     "t": "En **Catálogo** se cargan los títulos, con su código y clasificación. En **Ejemplares** se registra cada copia física, con su **número de control**, código, volumen, tomo y localización. Solo los ejemplares cargados aparecen después en Préstamos. En la demo, el título **PRUEBA** (código 12) tiene dos ejemplares."
    }
   ],
   "atencao": "Antes de cargar títulos, revise que los datos básicos de la biblioteca estén completos y correctos.",
   "dica": "Si un ejemplar no aparece al prestar, revise en Ejemplares que esté cargado. En Préstamos, solo los ejemplares en verde (Disponible) se pueden elegir.",
   "quiz": [
    {
     "q": "¿Qué pestañas tiene la pantalla Catálogo?",
     "o": [
      "Datos básicos, Catálogo y Ejemplares",
      "Préstamos y Devoluciones",
      "Alumnos y Familias"
     ],
     "c": 0
    },
    {
     "q": "¿Qué es el campo Abreviado?",
     "o": [
      "Un nombre corto de la biblioteca, como BIBLIO",
      "La fecha de devolución",
      "El número de socio"
     ],
     "c": 0
    },
    {
     "q": "¿Dónde se registra cada copia física de un libro?",
     "o": [
      "En Ejemplares",
      "En Datos básicos",
      "En Consulta de préstamos"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "b3",
   "bloco": "biblioteca",
   "titulo": "Devoluciones de préstamos",
   "min": 4,
   "nivel": "Principiante",
   "perfis": [
    "direccion",
    "secretaria"
   ],
   "objetivo": "Registrar la devolución de un libro prestado, buscando el préstamo por usuario o por código.",
   "tags": [
    "devolución",
    "préstamo",
    "biblioteca",
    "código",
    "usuario"
   ],
   "passos": [
    {
     "h": "Abra Biblioteca › Devoluciones",
     "img": "b3a",
     "m": [
      "Código de préstamo, con el botón Validar",
      "Tipo de usuario, para buscar por persona"
     ],
     "t": "La pantalla se titula **Devoluciones** y tiene dos pasos: **Selección por préstamo/usuario** y **Finalización**. Si el alumno trae el ejemplar con su código de préstamo, escríbalo y pulse **Validar**."
    },
    {
     "h": "Busque al usuario",
     "img": "b3b",
     "m": [
      "Círculo: marca al usuario elegido",
      "Préstamos: libros que tiene prestados",
      "Retrasos: devoluciones vencidas"
     ],
     "t": "Si no tiene el código, elija **Alumno** en **Búsqueda por usuario**, escriba el nombre y pulse **Buscar**. En la demo, Camilo Bonda aparece con 1 préstamo y 0 retrasos. Marque su círculo."
    },
    {
     "h": "Pase a Finalización",
     "img": "b3c",
     "m": [
      "Fecha de devolución",
      "Días de retraso",
      "Seleccione el préstamo"
     ],
     "t": "Pulse **Siguiente** para ver sus préstamos en **Finalización**. Marque el préstamo que se devuelve. Revise la **Fecha devolución** y los **Días de retraso**: si hay retraso, se muestra en la columna correspondiente."
    },
    {
     "h": "Realice la devolución",
     "img": "b3d",
     "m": [
      "Préstamo marcado",
      "Realizar devolución"
     ],
     "t": "Con el préstamo marcado, pulse **Realizar devolución**."
    },
    {
     "h": "Confirme en el diálogo",
     "img": "b3e",
     "m": [
      "Observaciones: texto libre sobre el estado del ejemplar",
      "Aceptar confirma la devolución"
     ],
     "t": "Se abre el diálogo **Devolución**, con el **Nº control ejemplar** y el **Código ejemplar**. Anote en **Observaciones** si corresponde y pulse **Aceptar**. Cerrar no registra nada."
    },
    {
     "h": "Lea el aviso del informe",
     "img": "b3f",
     "m": [
      "Aviso: informe de devolución disponible en el buzón",
      "Archivo PDF para descargar"
     ],
     "t": "Al terminar, el sistema muestra el **informe de devolución** en PDF, disponible en su buzón. Puede descargarlo desde el aviso."
    }
   ],
   "atencao": "Aceptar la devolución cambia el estado del préstamo. Confirme con el ejemplar en la mano antes de aceptar.",
   "dica": "Buscar por código es más rápido cuando el alumno trae el ejemplar con la etiqueta. Por usuario sirve cuando no la tiene.",
   "quiz": [
    {
     "q": "¿Qué pasos tiene la pantalla de devoluciones?",
     "o": [
      "Selección por préstamo/usuario y Finalización",
      "Catálogo y Ejemplares",
      "Alta y baja de usuarios"
     ],
     "c": 0
    },
    {
     "q": "Si el alumno tiene el código del préstamo, ¿qué conviene usar?",
     "o": [
      "Validar con el código de préstamo",
      "Buscar por fecha de nacimiento",
      "Crear una nueva actividad"
     ],
     "c": 0
    },
    {
     "q": "¿Qué pasa al pulsar Aceptar en el diálogo Devolución?",
     "o": [
      "Se registra la devolución y se genera el informe en el buzón",
      "Se borra el usuario",
      "No pasa nada hasta cerrar la pantalla"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "b4",
   "bloco": "biblioteca",
   "titulo": "Consulta de préstamos por usuario",
   "min": 3,
   "nivel": "Principiante",
   "perfis": [
    "direccion",
    "secretaria"
   ],
   "objetivo": "Consultar los préstamos de un período, filtrando por fechas y por usuario, y ver los retrasos.",
   "tags": [
    "consulta",
    "préstamos",
    "retrasos",
    "biblioteca",
    "fecha"
   ],
   "passos": [
    {
     "h": "Abra Biblioteca › Consulta de préstamos",
     "img": "b4a",
     "m": [
      "Tipo de usuario",
      "Fecha préstamo desde",
      "Buscar"
     ],
     "t": "La pantalla se titula **Consulta de préstamos** y tiene la pestaña **Consulta por usuario**. Elija el **tipo de usuario**. Por defecto, la fecha de préstamo va desde el 14/12/2026 hasta hoy (29/12/2026), en la demo."
    },
    {
     "h": "Defina el período",
     "img": "b4b",
     "m": [
      "Fecha préstamo: desde y hasta",
      "Fecha devolución desde",
      "Buscar"
     ],
     "t": "Acote el período con **Fecha préstamo desde / hasta** y, si quiere ver lo devuelto, con **Fecha devolución desde / hasta**. Después pulse **Buscar**. Si deja **Nombre y apellido** vacío, la consulta trae a todos los usuarios del tipo elegido."
    },
    {
     "h": "Lea el listado",
     "img": "b4c",
     "m": [
      "Columna Usuario",
      "Columna Días de retraso"
     ],
     "t": "El listado muestra usuario, división, código y título del catálogo, número de control y código del ejemplar, fechas de préstamo y devolución, y **Días de retraso**. Los retrasos se marcan en color rosado y **Mostrar solo los retrasos** filtra solo esos casos."
    }
   ],
   "atencao": "En la demo, la consulta del 29/12/2026 no mostró el préstamo que se hizo y devolvió ese mismo día, ni con el usuario ni sin nombre. Si un préstamo no aparece, revise el rango de fechas y el tipo de usuario, y consulte con el área de soporte antes de suponer que no existe.",
   "dica": "Para una lista de retrasos, deje el rango de préstamo amplio, marque Mostrar solo los retrasos y revise la fecha de devolución de cada uno.",
   "quiz": [
    {
     "q": "¿Qué casilla muestra solo los préstamos con retraso?",
     "o": [
      "Mostrar solo los retrasos",
      "Mostrar usuarios dados de baja",
      "Pestaña Consulta por usuario"
     ],
     "c": 0
    },
    {
     "q": "¿Qué campos permiten acotar el período?",
     "o": [
      "Fecha préstamo y Fecha devolución",
      "Nombre y CUIT",
      "Color y tamaño"
     ],
     "c": 0
    },
    {
     "q": "Si un usuario ya no está activo, ¿qué conviene marcar?",
     "o": [
      "Mostrar usuarios dados de baja",
      "Mostrar solo los retrasos",
      "Consulta por usuario"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "me1",
   "bloco": "mi-espacio",
   "titulo": "Mi espacio: circulares, entrevistas, reuniones y estado de cuenta",
   "min": 5,
   "nivel": "Principiante",
   "perfis": [
    "direccion",
    "secretaria",
    "preceptores",
    "docentes"
   ],
   "objetivo": "Encontrar desde la pantalla principal las circulares, entrevistas, reuniones y el estado de cuenta propios.",
   "tags": [
    "mi espacio",
    "circulares",
    "entrevistas",
    "reuniones",
    "estado de cuenta",
    "mosaico"
   ],
   "passos": [
    {
     "h": "Encuentre el mosaico Mi espacio",
     "img": "me1-espacio",
     "m": [
      "Circulares (con contador)",
      "Entrevistas",
      "Reuniones",
      "Est. cuenta"
     ],
     "t": "En la pantalla principal, debajo de las noticias, está el mosaico **Mi espacio**. Cada tarjeta lleva a una sección personal: **Circulares**, **Entrevistas**, **Reuniones** y **Est. cuenta**. También aparecen **Actividades y servicios**, **Encuestas** y **Secretaría virtual**. **Encuestas** abre **Mis encuestas activas**, con Nombre, Abreviado y Fin validez. Sobre **Circulares** puede verse un contador naranja: indica cuántas circulares hay pendientes de revisar."
    },
    {
     "h": "Revise sus circulares",
     "t": "Tocá **Circulares**. Se abre **Mis circulares** con dos bloques: los **filtros** (Fecha inicio, Fecha fin y Fecha publicación) y la **lista** con fecha y asunto de cada comunicado. En la demo, la lista mostró comunicados de la familia, actos escolares y notificaciones. Usá los filtros para buscar un comunicado por fechas y el botón **Volver** para regresar al inicio."
    },
    {
     "h": "Revise entrevistas y reuniones",
     "t": "En **Entrevistas** se abre **Mis entrevistas**, un listado vacío en la demo. En **Reuniones** se abre **Mis reuniones**, con el filtro **Próximos eventos** y las columnas Fecha, Hora inicio, Hora fin, Asunto, Lugar, Enlace, Convoca, Asistentes y Estado. Si alguien te convoca, la reunión aparece ahí. Es el lugar para confirmar que no te perdiste una citación."
    },
    {
     "h": "Consulte su estado de cuenta",
     "t": "En **Est. cuenta** se abre **Estado de cuenta**. Primero elegís el **Responsable económico** y, si hace falta, la **razón social** (por ejemplo, CUENTA PRINCIPAL), el rango de **fechas**, el **tipo de comprobante** (Factura, Nota de crédito, Nota de débito o Recibo) y el **estado** (Impago o Pago). El listado de **Comprobantes** y el **Saldo a la fecha** se actualizan con la búsqueda. Desde ahí también se puede **Imprimir**."
    }
   ],
   "atencao": "El botón **Pagar en línea** de Estado de cuenta inicia un pago real. Usalo solo cuando la familia o el responsable lo pidan expresamente, y verificá el comprobante antes de confirmar.",
   "dica": "Si una circular no aparece en la lista, probá ampliar el rango de fechas en los filtros antes de pensar que no fue publicada.",
   "quiz": [
    {
     "q": "¿Dónde se encuentra el acceso a las circulares desde la pantalla principal?",
     "o": [
      "En el mosaico Mi espacio",
      "En el menú Datos",
      "En Mis materias"
     ],
     "c": 0
    },
    {
     "q": "Si una circular no aparece en la lista, ¿qué conviene revisar primero?",
     "o": [
      "Los filtros de fecha",
      "La clave del usuario",
      "La agenda del día"
     ],
     "c": 0
    },
    {
     "q": "¿Qué muestra el listado de Estado de cuenta?",
     "o": [
      "Comprobantes y saldo a la fecha",
      "Las notas de los alumnos",
      "Los horarios de clase"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "me2",
   "bloco": "mi-espacio",
   "titulo": "Mensajería: grupos por asignatura y personalizados",
   "min": 4,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "secretaria",
    "docentes"
   ],
   "objetivo": "Buscar grupos de mensajería, filtrarlos por situación y entender su estado antes de crear o sincronizar.",
   "tags": [
    "mensajería",
    "grupos",
    "asignatura",
    "personalizados",
    "sincronizar"
   ],
   "passos": [
    {
     "h": "Abra Mensajería",
     "t": "Desde el menú lateral, abrí **Mensajería**. Se abre **Gestión de grupos** con tres pestañas: **Grupos por asignatura**, **Grupos personalizados** y **Promoción de grupos**.",
     "img": "me2-grupos",
     "m": [
      "Grupos por asignatura",
      "Búsqueda por profesor",
      "Buscar",
      "Crear"
     ]
    },
    {
     "h": "Filtre los grupos",
     "t": "Los filtros son **Seleccione estado** (Creado, En progreso, Fallido), **Búsqueda por profesor**, **Situación del grupo** (Activos o No activos), **nivel educativo** y la casilla **Sólo grupos pendientes de crear**. Después tocá **Buscar**. La tabla muestra Nombre, Profesor, Clase, Tipo, Estado, Situación y Participantes."
    },
    {
     "h": "Conozca las acciones",
     "t": "En el margen derecho están **Crear**, **Configurar**, **Usuarios** y **Sincronizar usuarios**. Además, **Reintentar** vuelve a intentar un grupo que falló. Para entender qué hace cada una, mirá primero el estado del grupo en la tabla."
    }
   ],
   "atencao": "Crear, sincronizar o reintentar un grupo genera cambios en el sistema y puede tardar. Antes de usar esas acciones, confirmá con el responsable de la asignatura qué grupo corresponde.",
   "dica": "Un grupo en estado Fallido suele necesitar **Reintentar** después de revisar a qué usuarios no se pudo vincular.",
   "quiz": [
    {
     "q": "¿Qué estados se pueden filtrar en Mensajería?",
     "o": [
      "Creado, En progreso y Fallido",
      "Activo y Eliminado",
      "Pendiente y Aprobado"
     ],
     "c": 0
    },
    {
     "q": "Si un grupo figura como Fallido, ¿qué acción se usa para volver a intentarlo?",
     "o": [
      "Reintentar",
      "Eliminar",
      "Archivar"
     ],
     "c": 0
    },
    {
     "q": "¿Cuál es la primera pestaña de Gestión de grupos?",
     "o": [
      "Grupos por asignatura",
      "Grupos personalizados",
      "Promoción de grupos"
     ],
     "c": 0
    }
   ]
  },
  {
   "id": "sv1",
   "bloco": "mi-espacio",
   "titulo": "Secretaría virtual: documentos y trámites",
   "min": 4,
   "nivel": "Intermedio",
   "perfis": [
    "direccion",
    "secretaria",
    "preceptores"
   ],
   "objetivo": "Filtrar los trámites de la secretaría virtual por estado, categoría y fechas para encontrar lo que sigue pendiente.",
   "tags": [
    "secretaría virtual",
    "trámites",
    "documentos",
    "pendiente",
    "solicitud"
   ],
   "passos": [
    {
     "h": "Abra Secretaría virtual",
     "t": "Desde el mosaico **Mi espacio** tocá **Secretaría virtual**, o bien ingresá por **Datos › Secretaría virtual**. Se abre **Documentos y trámites**, con el bloque **Filtrar trámites** arriba y la lista de trámites debajo."
    },
    {
     "h": "Filtre los trámites",
     "t": "Los filtros son **Curso** (por ciclo lectivo, de 2027 a 2016), **Estado**, **Categoría**, **Destinatario**, **Solicitante**, **Asunto**, **Envío** (desde y hasta) y **Vencimiento** (desde y hasta). Los estados posibles son Pendiente, En validación, Cerrado, Vencido, Fallido y Borrador. Las categorías son Informativo y Solicitud de documentación. Después tocá **Buscar**.",
     "img": "sv1-filtros",
     "m": [
      "Curso",
      "Estado",
      "Buscar",
      "Crear"
     ]
    },
    {
     "h": "Revise la lista",
     "t": "La tabla muestra **Fecha**, **Estado**, **Categoría**, **Asunto**, **Destinatario**, **Solicitante**, **Fecha cierre** y **Vencimiento**. En la demo, con el filtro Pendiente, aparecen dos trámites informativos de un mismo alumno. Con **Crear** se inicia un trámite nuevo, **Eliminar** borra los seleccionados e **Imprimir** genera el listado."
    }
   ],
   "atencao": "Crear o eliminar un trámite cambia los registros de la secretaría. Para practicar, usá la demo solo con el listado y no con botones de creación o eliminación.",
   "dica": "Para ver lo que espera respuesta, filtrá por **Estado: Pendiente** y revisá también los trámites con **Vencimiento** cercano.",
   "quiz": [
    {
     "q": "¿Qué estados puede tener un trámite en Secretaría virtual?",
     "o": [
      "Pendiente, En validación, Cerrado, Vencido, Fallido y Borrador",
      "Activo y Eliminado",
      "Aprobado y Rechazado"
     ],
     "c": 0
    },
    {
     "q": "Para ver solo los trámites que siguen esperando respuesta, ¿qué filtro conviene usar?",
     "o": [
      "Estado: Pendiente",
      "Categoría: Informativo",
      "Curso: 2016"
     ],
     "c": 0
    },
    {
     "q": "¿Qué botón imprime el listado de trámites?",
     "o": [
      "Imprimir",
      "Validar",
      "Sincronizar"
     ],
     "c": 0
    }
   ]
  }
 ],
 "shots": {
  "c1-pantalla": {
   "w": 1536,
   "h": 695,
   "f": "i01",
   "pts": [
    [
     21.6,
     15.8
    ],
    [
     49.2,
     15.8
    ],
    [
     59.6,
     15.8
    ],
    [
     85.3,
     23
    ],
    [
     2.9,
     23.7
    ],
    [
     2.9,
     57.6
    ]
   ]
  },
  "m1-menu": {
   "w": 1536,
   "h": 695,
   "f": "i02",
   "pts": [
    [
     42.6,
     23.2
    ],
    [
     54.5,
     27.8
    ],
    [
     42.6,
     32.4
    ],
    [
     54.5,
     37
    ],
    [
     63.2,
     28.9
    ]
   ]
  },
  "me1-espacio": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     14.3,
     78.1
    ],
    [
     29.4,
     78.1
    ],
    [
     44.5,
     78.1
    ],
    [
     59.6,
     78.1
    ]
   ],
   "f": "i14"
  },
  "me2-grupos": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     12.3,
     36.5
    ],
    [
     43.3,
     56.4
    ],
    [
     74.5,
     66.5
    ],
    [
     76.2,
     85.6
    ]
   ],
   "f": "i15"
  },
  "cm1-classroom": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     21.9,
     46.2
    ],
    [
     52.3,
     46.2
    ],
    [
     76.2,
     61.4
    ],
    [
     76.2,
     90.6
    ]
   ],
   "f": "i17"
  },
  "cm2-configuracion": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     11.1,
     36.5
    ],
    [
     40.7,
     67.9
    ],
    [
     9.8,
     84.9
    ],
    [
     34.5,
     85.2
    ]
   ],
   "f": "i22"
  },
  "cm3-politicas": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     25.8,
     48.8
    ],
    [
     44.3,
     48.5
    ],
    [
     44.3,
     58.6
    ],
    [
     74.5,
     58.7
    ]
   ],
   "f": "i16"
  },
  "sv1-filtros": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     14.3,
     51.1
    ],
    [
     25.9,
     51.1
    ],
    [
     74.9,
     63.5
    ],
    [
     76.2,
     81.3
    ]
   ],
   "f": "i23"
  },
  "tr1-transporte": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     16,
     36.5
    ],
    [
     23.2,
     36.5
    ],
    [
     32.7,
     36.5
    ],
    [
     76.2,
     50.1
    ]
   ],
   "f": "i24"
  },
  "alumnos-resultados": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     17.1,
     56.4
    ],
    [
     34.5,
     56.4
    ],
    [
     74.5,
     73.8
    ]
   ],
   "f": "i25"
  },
  "alumnos-filtros": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     49.5,
     56.4
    ],
    [
     49.2,
     62.2
    ]
   ],
   "f": "i26"
  },
  "feriados": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     76.2,
     42.2
    ],
    [
     51.4,
     41.2
    ],
    [
     76.2,
     72.7
    ]
   ],
   "f": "i27"
  },
  "puesta-notas": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     17.6,
     31.8
    ],
    [
     34.7,
     31.8
    ],
    [
     68.9,
     31.8
    ],
    [
     76.2,
     47.2
    ]
   ],
   "f": "i28"
  },
  "inasistencias-carga": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     13.7,
     58.7
    ],
    [
     31.6,
     58.7
    ],
    [
     51.9,
     58.7
    ]
   ],
   "f": "i29"
  },
  "inasistencias-codigos": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     40.8,
     70.1
    ],
    [
     40.8,
     84.5
    ],
    [
     40.8,
     91.7
    ]
   ],
   "f": "i30"
  },
  "calificaciones-sistema": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     17.1,
     52.5
    ],
    [
     34.3,
     52.5
    ],
    [
     16.1,
     65.5
    ],
    [
     73.2,
     24.9
    ]
   ],
   "f": "i31"
  },
  "calificaciones-tabla": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     51.4,
     80.9
    ],
    [
     67.4,
     80.9
    ]
   ],
   "f": "i42"
  },
  "incidencias-disciplina": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     33.9,
     61.4
    ],
    [
     51.8,
     61.4
    ],
    [
     45.6,
     68.6
    ]
   ],
   "f": "i32"
  },
  "incidencias-pestanas": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     10.3,
     35
    ],
    [
     16.5,
     35
    ],
    [
     21.4,
     35
    ]
   ],
   "f": "i43"
  },
  "clima-configuracion": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     10.4,
     43.6
    ],
    [
     35.7,
     43.6
    ],
    [
     28.9,
     58.7
    ],
    [
     28.9,
     94
    ]
   ],
   "f": "i33"
  },
  "estado-cuenta-busqueda": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     25.8,
     66.5
    ],
    [
     74.5,
     66.5
    ],
    [
     34.7,
     92.5
    ]
   ],
   "f": "i34"
  },
  "estado-cuenta-dependientes": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     43,
     49.1
    ],
    [
     56.9,
     57.3
    ]
   ],
   "f": "i35"
  },
  "facturacion": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     20,
     48.8
    ],
    [
     40.4,
     48.8
    ],
    [
     70.6,
     48.8
    ],
    [
     74.8,
     76.3
    ]
   ],
   "f": "i37"
  },
  "autorizaciones": {
   "w": 1536,
   "h": 695,
   "pts": [
    [
     20.1,
     51.1
    ],
    [
     36.5,
     51.1
    ],
    [
     48.2,
     51.1
    ],
    [
     60.7,
     51.1
    ]
   ],
   "f": "i40"
  },
  "i44": {
   "w": 1536,
   "h": 695,
   "f": "i44",
   "pts": [
    [
     62.6,
     45.3
    ],
    [
     38.1,
     57.8
    ],
    [
     49,
     57.8
    ],
    [
     59.9,
     57.8
    ],
    [
     59.9,
     70.1
    ]
   ]
  },
  "i45": {
   "w": 1536,
   "h": 695,
   "f": "i45",
   "pts": [
    [
     17.1,
     56.4
    ],
    [
     34.5,
     56.4
    ],
    [
     17.1,
     66.3
    ],
    [
     34.5,
     66.3
    ],
    [
     74.5,
     86.5
    ]
   ]
  },
  "i46": {
   "w": 1536,
   "h": 695,
   "f": "i46",
   "pts": [
    [
     43.2,
     44.9
    ],
    [
     55.3,
     47.5
    ],
    [
     60.9,
     34.2
    ]
   ]
  },
  "i47": {
   "w": 1536,
   "h": 695,
   "f": "i47",
   "pts": [
    [
     75.8,
     49.9
    ],
    [
     84,
     23
    ]
   ]
  },
  "i48": {
   "w": 1536,
   "h": 639,
   "f": "i48",
   "pts": [
    [
     70.6,
     52.4
    ],
    [
     47.3,
     90.6
    ],
    [
     60.5,
     61.3
    ]
   ]
  },
  "i49": {
   "w": 1536,
   "h": 639,
   "f": "i49",
   "pts": [
    [
     17.1,
     41
    ],
    [
     34.5,
     41
    ],
    [
     52,
     41
    ],
    [
     69.4,
     41
    ],
    [
     17.1,
     54.5
    ],
    [
     74.8,
     54.5
    ]
   ]
  },
  "i50": {
   "w": 1536,
   "h": 639,
   "f": "i50",
   "pts": [
    [
     87.7,
     28.2
    ],
    [
     86.6,
     40.4
    ]
   ]
  },
  "c4a": {
   "w": 1536,
   "h": 639,
   "f": "i54",
   "pts": [
    [
     13,
     39.7
    ],
    [
     42.1,
     39.7
    ]
   ]
  },
  "c4b": {
   "w": 1536,
   "h": 639,
   "f": "i54",
   "pts": [
    [
     17.1,
     61.4
    ],
    [
     17.1,
     72.3
    ],
    [
     34.5,
     72.3
    ],
    [
     74.5,
     94.1
    ]
   ]
  },
  "c4c": {
   "w": 1536,
   "h": 639,
   "f": "i51",
   "pts": [
    [
     8.4,
     75.4
    ]
   ]
  },
  "c4d": {
   "w": 1536,
   "h": 639,
   "f": "i52",
   "pts": [
    [
     43.2,
     72.6
    ],
    [
     52.3,
     75.6
    ],
    [
     61.8,
     60.6
    ]
   ]
  },
  "c4e": {
   "w": 1536,
   "h": 639,
   "f": "i53",
   "pts": [
    [
     76.2,
     63.8
    ],
    [
     84.6,
     25
    ]
   ]
  },
  "c1a": {
   "w": 1536,
   "h": 639,
   "f": "i55",
   "pts": [
    [
     12.8,
     39.7
    ],
    [
     21.1,
     39.7
    ],
    [
     17.1,
     61.4
    ]
   ]
  },
  "c1b": {
   "w": 1536,
   "h": 639,
   "f": "i56",
   "pts": [
    [
     17.1,
     61.4
    ],
    [
     74.5,
     61.4
    ],
    [
     10.4,
     89.7
    ]
   ]
  },
  "c1c": {
   "w": 1536,
   "h": 639,
   "f": "i58",
   "pts": [
    [
     14.3,
     60.4
    ],
    [
     25.9,
     60.4
    ],
    [
     40.4,
     60.4
    ],
    [
     74.5,
     71.4
    ]
   ]
  },
  "c1d": {
   "w": 1536,
   "h": 639,
   "f": "i57",
   "pts": [
    [
     15,
     48.9
    ],
    [
     65.1,
     48.9
    ],
    [
     39.4,
     55.1
    ]
   ]
  },
  "b1a": {
   "w": 1536,
   "h": 639,
   "f": "i59",
   "pts": [
    [
     20.1,
     57.1
    ],
    [
     54.8,
     68.1
    ],
    [
     74.2,
     79
    ]
   ]
  },
  "b1b": {
   "w": 1536,
   "h": 639,
   "f": "i60",
   "pts": [
    [
     8.1,
     53.7
    ],
    [
     53,
     53.7
    ],
    [
     70.6,
     53.7
    ]
   ]
  },
  "b1c": {
   "w": 1536,
   "h": 639,
   "f": "i63",
   "pts": [
    [
     19.5,
     70
    ],
    [
     55,
     70
    ],
    [
     75.3,
     70
    ]
   ]
  },
  "b1d": {
   "w": 1536,
   "h": 639,
   "f": "i61",
   "pts": [
    [
     9.8,
     47.7
    ],
    [
     71.3,
     47.7
    ],
    [
     67.3,
     86.1
    ]
   ]
  },
  "b1e": {
   "w": 426,
   "h": 150,
   "f": "i62",
   "pts": [
    [
     15,
     23
    ]
   ]
  },
  "b3a": {
   "w": 1536,
   "h": 639,
   "f": "i64",
   "pts": [
    [
     20.1,
     55.7
    ],
    [
     37.8,
     55.7
    ],
    [
     20.5,
     92.3
    ]
   ]
  },
  "b3b": {
   "w": 1536,
   "h": 639,
   "f": "i65",
   "pts": [
    [
     10.1,
     49.5
    ],
    [
     52.4,
     49.6
    ],
    [
     69,
     49.6
    ]
   ]
  },
  "b3c": {
   "w": 1536,
   "h": 639,
   "f": "i66",
   "pts": [
    [
     9.4,
     80.8
    ],
    [
     63.8,
     73.1
    ],
    [
     68.9,
     80.9
    ]
   ]
  },
  "b3d": {
   "w": 1536,
   "h": 639,
   "f": "i67",
   "pts": [
    [
     9.4,
     33.8
    ],
    [
     67,
     62
    ]
   ]
  },
  "b3e": {
   "w": 1536,
   "h": 639,
   "f": "i68",
   "pts": [
    [
     48.8,
     51.2
    ],
    [
     57.1,
     81.8
    ]
   ]
  },
  "b3f": {
   "w": 1536,
   "h": 639,
   "f": "i69",
   "pts": [
    [
     86.6,
     30.5
    ],
    [
     80,
     37.6
    ]
   ]
  },
  "b4a": {
   "w": 1536,
   "h": 639,
   "f": "i70",
   "pts": [
    [
     20.1,
     61.4
    ],
    [
     17.1,
     85.8
    ],
    [
     74.2,
     96.6
    ]
   ]
  },
  "b4b": {
   "w": 1536,
   "h": 639,
   "f": "i71",
   "pts": [
    [
     17.1,
     54.5
    ],
    [
     51.9,
     54.5
    ],
    [
     74.2,
     65.4
    ]
   ]
  },
  "b4c": {
   "w": 1536,
   "h": 639,
   "f": "i71",
   "pts": [
    [
     13,
     79.3
    ],
    [
     75.4,
     79.3
    ]
   ]
  },
  "b2a": {
   "w": 1536,
   "h": 639,
   "f": "i72",
   "pts": [
    [
     24.1,
     63.8
    ],
    [
     53.3,
     63.8
    ],
    [
     37.8,
     77.3
    ]
   ]
  },
  "ex1a": {
   "w": 1536,
   "h": 639,
   "f": "i75",
   "pts": [
    [
     17.1,
     61.4
    ],
    [
     43.3,
     61.4
    ],
    [
     74.5,
     61.4
    ]
   ]
  },
  "ex1b": {
   "w": 1536,
   "h": 639,
   "f": "i73",
   "pts": [
    [
     14.7,
     88
    ],
    [
     69,
     88
    ]
   ]
  },
  "ex1c": {
   "w": 1536,
   "h": 639,
   "f": "i74",
   "pts": [
    [
     22.5,
     63.8
    ],
    [
     10.3,
     72.8
    ],
    [
     26,
     97.8
    ]
   ]
  },
  "ex2a": {
   "w": 1536,
   "h": 639,
   "f": "i77",
   "pts": [
    [
     15.2,
     82.6
    ],
    [
     43.2,
     80.9
    ]
   ]
  },
  "ex2b": {
   "w": 1536,
   "h": 639,
   "f": "i76",
   "pts": [
    [
     9.8,
     60.7
    ],
    [
     59.2,
     60.7
    ]
   ]
  },
  "x1a": {
   "w": 1536,
   "h": 639,
   "f": "x1a",
   "pts": [
    [
     76.1,
     41.9
    ],
    [
     31.9,
     64.6
    ],
    [
     53.5,
     64.6
    ]
   ]
  },
  "x1b": {
   "w": 1536,
   "h": 639,
   "f": "x1b",
   "pts": [
    [
     11.5,
     49.1
    ],
    [
     31.1,
     49.1
    ],
    [
     76.1,
     41.9
    ]
   ]
  },
  "x1c": {
   "w": 1536,
   "h": 639,
   "f": "x1c",
   "pts": [
    [
     21.5,
     63.8
    ],
    [
     44.7,
     63.8
    ],
    [
     66.4,
     63.8
    ],
    [
     23,
     77.3
    ],
    [
     38.5,
     76.8
    ],
    [
     55.9,
     76.8
    ]
   ]
  },
  "x1d": {
   "w": 1536,
   "h": 639,
   "f": "x1d",
   "pts": [
    [
     21.2,
     49.9
    ],
    [
     22.5,
     59.6
    ],
    [
     22.1,
     69
    ],
    [
     69.1,
     86.4
    ]
   ]
  },
  "x1e": {
   "w": 1536,
   "h": 639,
   "f": "x1e",
   "pts": [
    [
     23,
     28.8
    ],
    [
     52,
     28.8
    ],
    [
     74.8,
     69.3
    ]
   ]
  },
  "x2a": {
   "w": 1536,
   "h": 639,
   "f": "x2a",
   "pts": [
    [
     9.8,
     63.6
    ],
    [
     8.8,
     70.7
    ],
    [
     53.8,
     77.3
    ]
   ]
  },
  "x2b": {
   "w": 1536,
   "h": 639,
   "f": "x2b",
   "pts": [
    [
     53.8,
     27.9
    ],
    [
     53.8,
     42
    ],
    [
     53.8,
     56.2
    ]
   ]
  },
  "x2c": {
   "w": 1536,
   "h": 639,
   "f": "x2c",
   "pts": [
    [
     38.9,
     30.1
    ],
    [
     48.8,
     30.1
    ],
    [
     67.7,
     23.9
    ],
    [
     67.7,
     32.4
    ],
    [
     38.1,
     49.9
    ],
    [
     59.4,
     49.9
    ]
   ]
  },
  "x3a": {
   "w": 1536,
   "h": 639,
   "f": "x3a",
   "pts": [
    [
     20.1,
     53.1
    ],
    [
     43.3,
     53.1
    ],
    [
     66.5,
     53.1
    ]
   ]
  },
  "x3b": {
   "w": 1536,
   "h": 639,
   "f": "x3b",
   "pts": [
    [
     20.1,
     53.1
    ],
    [
     43.3,
     53.1
    ],
    [
     20.1,
     63.8
    ],
    [
     74.5,
     82.8
    ]
   ]
  },
  "x3c": {
   "w": 1536,
   "h": 639,
   "f": "x3c",
   "pts": [
    [
     40.2,
     50.8
    ],
    [
     47.1,
     54.3
    ],
    [
     65.8,
     54.3
    ]
   ]
  },
  "x4a": {
   "w": 1536,
   "h": 639,
   "f": "x4a",
   "pts": [
    [
     9.5,
     50.9
    ],
    [
     17.1,
     60.9
    ],
    [
     34.5,
     60.9
    ],
    [
     74.5,
     71.8
    ]
   ]
  },
  "x4b": {
   "w": 1536,
   "h": 639,
   "f": "x4b",
   "pts": [
    [
     46.6,
     53.4
    ],
    [
     50.1,
     53.4
    ],
    [
     53.9,
     62.9
    ],
    [
     61,
     62.9
    ]
   ]
  },
  "x4c": {
   "w": 1536,
   "h": 639,
   "f": "x4c",
   "pts": [
    [
     11.7,
     51.2
    ],
    [
     27.6,
     51.2
    ],
    [
     45.6,
     51.2
    ],
    [
     76.1,
     44.4
    ]
   ]
  },
  "x5a": {
   "w": 1536,
   "h": 639,
   "f": "x5a",
   "pts": [
    [
     16.9,
     55.4
    ],
    [
     37.5,
     55.4
    ],
    [
     34,
     83.4
    ],
    [
     38.7,
     83.4
    ],
    [
     43.4,
     83.4
    ]
   ]
  },
  "x5b": {
   "w": 1536,
   "h": 639,
   "f": "x5b",
   "pts": [
    [
     62.6,
     83.4
    ],
    [
     62.6,
     91.4
    ]
   ]
  },
  "x5c": {
   "w": 1536,
   "h": 639,
   "f": "x5c",
   "pts": [
    [
     20.1,
     53.1
    ],
    [
     43.2,
     53.1
    ],
    [
     43.3,
     80.9
    ],
    [
     67.3,
     80.9
    ],
    [
     76.1,
     95.6
    ]
   ]
  }
 },
 "faq": [
  {
   "b": "comience",
   "q": "¿Por qué no veo un módulo en el menú?",
   "a": "El menú muestra los módulos que tu perfil tiene habilitados. Si falta uno que necesitás para tu tarea, pedile a quien administra los perfiles de tu colegio que revise tu permiso."
  },
  {
   "b": "evaluacion",
   "q": "¿Cuánto suman dos medias faltas (AM y AT)?",
   "a": "En la configuración de la demo, AM y AT valen 0,5 cada una, así que juntas suman 1, igual que una ausencia completa (AUS). Verificá los valores de tu colegio en Evaluación › Incidencias."
  },
  {
   "b": "evaluacion",
   "q": "¿Por qué no se guardó lo que cargué en las notas?",
   "a": "Guardá siempre antes de cambiar de división o de salir de la pantalla. No hay un aviso de cambios pendientes que lo recuerde."
  },
  {
   "b": "gestion",
   "q": "¿Qué diferencia hay entre asignar e imputar un concepto?",
   "a": "Asignar define quién debe pagar un concepto. Imputar carga el cargo en la cuenta. Facturar emite el lote de comprobantes. Consultá la lección Asignar y cargar conceptos."
  },
  {
   "b": "extracurriculares",
   "q": "¿Por qué una familia no puede anotarse online?",
   "a": "Revisá que la actividad admita inscripción online, que el registro esté activo, que el periodo de inscripción esté abierto y que no se haya llegado al nº máximo de registrados."
  },
  {
   "b": "comunicacion",
   "q": "¿Cuál es la diferencia entre una noticia y una circular?",
   "a": "La noticia aparece en la página principal y tiene fechas de inicio y fin. La circular es un comunicado formal con asunto y documento adjunto, dirigido a destinatarios."
  },
  {
   "b": "biblioteca",
   "q": "¿Qué hacer si no puedo prestar un libro a un usuario?",
   "a": "Revisá que el usuario esté activo, que el criterio de búsqueda sea correcto y si tiene retrasos pendientes. Después avanzá con Siguiente para elegir el ejemplar."
  },
  {
   "b": "mi-espacio",
   "q": "¿Dónde veo las circulares que envió el colegio?",
   "a": "En el mosaico Mi espacio de la pantalla principal, tocá Circulares. La lista muestra fecha de publicación y asunto, y los filtros permiten acotar por fechas."
  },
  {
   "b": "comunicacion",
   "q": "¿Por qué un cambio en Teams o Classroom no se ve enseguida?",
   "a": "Porque los cambios se sincronizan entre Educamos y Office 365 o Google. La pantalla avisa que pueden demorar unos minutos. Si aparece el aviso de cuenta no vinculada, revisá el perfil de esa persona."
  }
 ],
 "glosario": [
  [
   "Ciclo lectivo",
   "Año escolar que se muestra en las pantallas. Se elige arriba y filtra casi todas las búsquedas."
  ],
  [
   "División",
   "Curso dentro de un año, por ejemplo 2.º año «A». Las notas y las inasistencias se cargan por división."
  ],
  [
   "Turno",
   "Franja horaria de una división (mañana o tarde) cuando el colegio tiene turnos."
  ],
  [
   "JC, AM, AT, AUS, TA, TT",
   "Códigos de asistencia: jornada completa, ausente mañana, ausente tarde, ausente todo el día, tardanza mañana y tardanza tarde."
  ],
  [
   "Literal",
   "Calificación por letras o siglas, como AP (aprobado), EPA (en proceso de aprendizaje), EC (exceptuado) o LI (libre)."
  ],
  [
   "Incidencia",
   "Hecho que se registra sobre un alumno durante la sesión, como una ausencia o un retraso. Tiene un peso que define cómo cuenta."
  ],
  [
   "Peso",
   "Valor que se asigna a una incidencia para el cómputo. En la demo, la ausencia pesa 1 y el retraso 0."
  ],
  [
   "Responsable económico",
   "Persona que recibe la cuenta: alumno, empleado, padre o tutor, externo o prematriculado."
  ],
  [
   "Asignación",
   "Definición de qué concepto debe pagar cada usuario, según el tipo de usuario, el año o el grado."
  ],
  [
   "Imputar",
   "Cargar un cargo en la cuenta de un usuario."
  ],
  [
   "Lote de facturas",
   "Conjunto de comprobantes que se generan juntos para una razón social."
  ],
  [
   "Consumo",
   "Registro de un servicio de uso diario, como el comedor o un taller."
  ],
  [
   "Agrupación",
   "Conjunto de actividades parecidas, como TORNEOS. Sirve para filtrar y para vincular conceptos."
  ],
  [
   "Monitor",
   "Persona que dicta o acompaña una actividad extracurricular y carga su valoración."
  ],
  [
   "Coordinador",
   "Responsable de una actividad extracurricular."
  ],
  [
   "Inscripción online",
   "Opción para que el público elegido se anote solo, dentro del periodo y del cupo definidos."
  ],
  [
   "Registro activo",
   "Marca que indica si una actividad acepta inscripciones en este momento."
  ],
  [
   "Mi espacio",
   "Mosaico de la pantalla principal con las secciones personales: circulares, entrevistas, reuniones, estado de cuenta, encuestas y otras."
  ],
  [
   "Grupo de mensajería",
   "Grupo que agrupa a docentes y alumnos para enviar mensajes. Puede ser por asignatura o personalizado."
  ],
  [
   "Sincronización",
   "Actualización entre Educamos y servicios como Google Classroom u Office 365. No es inmediata y puede demorar minutos."
  ],
  [
   "Auditoría de boletines",
   "Control de qué boletines fueron generados y descargados por cada alumno, y quién los descargó."
  ],
  [
   "Trámite",
   "Solicitud o aviso que se gestiona en la Secretaría virtual. Tiene estado (Pendiente, En validación, Cerrado, Vencido, Fallido o Borrador) y vencimiento."
  ]
 ],
 "novidades": [
  [
   "29/12/2026",
   "Primera versión del centro de ayuda de Educamos Argentina, con lecciones de Datos, Evaluación, Gestión económica, Comunicaciones, Extracurriculares, Excelencia y Biblioteca."
  ]
 ]
};
