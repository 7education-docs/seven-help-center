# Educamos Argentina · Centro de ayuda

Centro de ayuda en español (Argentina) para la plataforma Educamos (Seven Education).

Publicado en: `https://7education-docs.github.io/seven-help-center/educamos-ar/`

## Contenido de la carpeta

```
index.html      Página principal (cabecera, búsqueda, perfiles, temas, preguntas y glosario)
app.css         Estilos
app.js          Comportamiento: navegación, búsqueda, lecciones, cuestionarios
data.js         Contenido: perfiles, temas, lecciones, pasos, preguntas frecuentes y glosario
img/            Logo y capturas de pantalla de las lecciones (i01 … i13)
```

## Estado

- 30 lecciones en 9 temas activos: Comience, Datos, Evaluación, Gestión económica, Comunicaciones, Extracurriculares, Excelencia, Biblioteca y Mi espacio y mensajería.
- Perfiles documentados: Directivos, Secretaría, Preceptores y Docentes (Directivos tiene lecciones de todos los temas; el resto, solo los temas que corresponden a su función).
- Pendiente: los perfiles Estudiantes y Familias (aparecen como "Próximamente"). Su vista no se pudo observar con la cuenta de la demo, que es de personal.
- Sin vídeos por ahora. Las lecciones se basan en la demo de Argentina y los manuales se usaron como referencia secundaria.
- Algunas acciones de la demo (Pagar en línea, Activar notificaciones, Validar, Crear, Eliminar) se describen pero no se ejecutan; el centro lo advierte en cada caso.

## Origen

El contenido se redactó a partir de la observación de la demo de Argentina. Para cambiarlo, edita los archivos de esta carpeta y haz commit; GitHub Pages lo publica en la URL de arriba.

## Añadir o cambiar lecciones

Las lecciones viven en `data.js`. Cada paso puede tener una captura (`img`) con marcadores numerados (`pts` en `shots`) y una leyenda (`m`). Al añadir una captura, comprueba que los marcadores no se solapen y que el orden de la leyenda coincida con el de los puntos.
