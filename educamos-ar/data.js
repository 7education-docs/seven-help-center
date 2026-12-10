// Centro de ayuda Educamos Argentina: estructura y contenido.
// Los módulos y submódulos siguen el menú de la demo argentina (verificado en la interfaz actual).
// Estado de cada guía: "lista" = contenido publicado; "preparacion" = pendiente de redactar y comprobar en la demo.
window.DATA = {
  modulos: [
    {
      id: 'datos', nombre: 'Datos', icono: '🗂️',
      desc: 'Usuarios, histórico, configuración del colegio, horarios, niveles, aulas, perfiles y filtros.',
      secciones: [
        'Usuarios', 'Histórico', 'Transporte', 'Import/Export', 'Admisiones', 'Análisis Datos',
        'Secretaría virtual', 'Básicos', 'Feriados', 'Horarios', 'Niveles', 'Aulas', 'Perfiles',
        'Filtros', 'Fotografías', 'Cambio de división', 'Promoción', 'Campos personalizados'
      ]
    },
    {
      id: 'evaluacion', nombre: 'Evaluación', icono: '📝',
      desc: 'Carga de notas, asistencia, justificaciones, disciplina, orientación y tutoría, informes y configuración de evaluaciones.',
      secciones: [
        'Carga de notas', 'Pasar lista', 'Inasistencias diarias', 'Justificar', 'Disciplina',
        'Orientación y tutoría', 'Clima emocional', 'Reemplazos', 'Informes', 'Talentos', 'Evaluaciones',
        'Calificaciones', 'Observaciones', 'Materias', 'Asignación', 'Incidencias de sesión', 'Incidencias',
        'Planificaciones', 'Ev. de metas'
      ]
    },
    {
      id: 'gestion-economica', nombre: 'Gestión económica', icono: '💳',
      desc: 'Imputación, facturación, estado de cuenta, procesos e informes económicos.',
      secciones: ['Imputación', 'Facturación', 'Est. cuenta', 'Procesos', 'Informes', 'Definiciones', 'Asignaciones', 'Consumos']
    },
    {
      id: 'comunicaciones', nombre: 'Comunicaciones', icono: '📣',
      desc: 'Noticias, felicitaciones, circulares, autorizaciones, correo externo, grupos y mensajería.',
      secciones: [
        'Noticias', 'Felicitaciones', 'Circulares', 'Autorizaciones', 'Auditoría publicaciones', 'Correo externo',
        'Sitios', 'Grupos de Teams y O365', 'Classroom', 'Políticas SMA', 'Grupos de mensajería'
      ]
    },
    {
      id: 'extracurriculares', nombre: 'Extracurriculares', icono: '🎨',
      desc: 'Usuarios, control de sesiones, evaluación periódica, comunicaciones e informes de actividades extracurriculares.',
      secciones: ['Usuarios', 'Control de la sesión', 'Evaluación periódica', 'Comunicaciones', 'Informes']
    },
    {
      id: 'excelencia', nombre: 'Excelencia', icono: '⭐',
      desc: 'Encuestas para obtener opiniones y valoraciones de la comunidad educativa.',
      secciones: ['Encuestas']
    },
    {
      id: 'biblioteca', nombre: 'Biblioteca', icono: '📚',
      desc: 'Préstamos, devoluciones, consulta de préstamos y catálogo.',
      secciones: ['Préstamos', 'Devoluciones', 'Consulta de préstamos', 'Catálogo']
    },
    {
      id: 'mi-espacio', nombre: 'Mi espacio', icono: '🏠',
      desc: 'Accesos a circulares, entrevistas, reuniones, estado de cuenta, actividades, encuestas y Secretaría virtual.',
      secciones: ['Circulares', 'Entrevistas', 'Reuniones', 'Est. cuenta', 'Actividades y servicios', 'Encuestas', 'Secretaría virtual']
    }
  ],

  // Perfiles y temas, tomados de la estructura acordada (Manual de uso Educamos ARG).
  perfiles: [
    {
      id: 'directivos', nombre: 'Directivos y supervisores', icono: '🧭',
      temas: ['Datos', 'Evaluación', 'Comunicaciones', 'Extracurriculares', 'Biblioteca', 'Panel lateral', 'Horario semanal', 'Informes']
    },
    {
      id: 'secretaria', nombre: 'Secretaría y administración', icono: '🗃️',
      temas: ['Inscripción y matriculación de estudiantes', 'Alta, modificación y baja de legajos', 'Armado de cursos, divisiones y listados', 'Carga y gestión de documentación de estudiantes', 'Gestión de datos de familias y responsables', 'Importación y exportación de datos', 'Informes']
    },
    {
      id: 'preceptores', nombre: 'Preceptores', icono: '✅',
      temas: ['Acceso y configuración de usuario', 'Toma de asistencia', 'Carga de disciplina', 'Vista de notas', 'Comunicación con familias', 'Informes']
    },
    {
      id: 'docentes', nombre: 'Docentes', icono: '👩‍🏫',
      temas: ['Uso de aulas virtuales (EVA)', 'Tomar asistencia y disciplina en clase', 'Cargar libro de temas', 'Carga y modificación de calificaciones', 'Agenda para carga de tareas y exámenes', 'Registro de observaciones', 'Comunicación con estudiantes y familias', 'Seguimiento de estudiantes (orientación y tutoría)', 'Informes']
    },
    {
      id: 'estudiantes', nombre: 'Estudiantes', icono: '🎓',
      temas: ['Acceso y configuración de usuario', 'Uso general de la aplicación de estudiantes', 'Horarios, calendario y materias', 'Calificaciones', 'Boletines', 'Asistencia', 'Uso del aula virtual', 'Uso de la agenda']
    },
    {
      id: 'familias', nombre: 'Familias', icono: '👨‍👩‍👧',
      temas: ['Acceso y configuración de usuario', 'Uso general de la aplicación de familias', 'Cómo visualizar calificaciones', 'Cómo descargar el boletín', 'Cómo visualizar y justificar inasistencias', 'Cómo usar la mensajería', 'Cómo autorizar personas para el retiro', 'Entrevistas']
    }
  ],

  informes: ['Listados', 'Boletines', 'Secretaría', 'Seguimiento', 'Incidencias'],
  recursos: ['Preguntas frecuentes', 'Glosario de términos del sistema', 'Novedades y actualizaciones del software', 'Políticas de privacidad y uso de datos']
};
