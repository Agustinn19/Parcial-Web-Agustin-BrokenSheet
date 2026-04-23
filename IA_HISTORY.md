# IA_HISTORY.md — Registro de Uso de IA

**Alumno/a:** Agustin Quintana  
**Fecha:** 23/04/2026

---

## Prompt 1

### Momento del proceso

Cuando estaba corrigiendo el archivo HTML inicial del examen. La estructura tenía muchos `<div>` usados como contenedores principales y necesitaba transformarlos en HTML semántico. También quería asegurarme de cumplir los requisitos de accesibilidad pedidos en la consigna.

### Lo que le pedí a la IA

"Revisá mi index.html y decime línea por línea qué etiquetas cambiar por header, nav, main, section, article y footer. Indicame también qué imágenes necesitan alt y qué campos del formulario necesitan label."

### Análisis del resultado obtenido

La IA respondió proponiendo una reorganización completa del HTML en fases, separando estructura principal, secciones, títulos, imágenes y formulario. Ese enfoque fue útil porque me permitió avanzar ordenadamente sin modificar todo el archivo al mismo tiempo. El resultado coincidía bastante con lo que pedía la consigna, especialmente en la parte semántica y de accesibilidad.

### Qué debí corregir manualmente y por qué

Más allá de los cambios sugeridos, tuve que auditar la jerarquía del DOM para asegurar que etiquetas como `<article>` quedaran correctamente contenidas dentro de sus respectivas `<section>`, manteniendo una estructura lógica del documento. También revisé manualmente los cierres de etiquetas como `</nav>`, `</header>` y `</main>` para evitar errores de anidación que afectan renderizado y accesibilidad. Además validé la relación `for/id` en el formulario para garantizar una mejor experiencia de usuario y compatibilidad con tecnologías asistivas, cumpliendo con el estándar WCAG AA solicitado.

---

## Prompt 2

### Momento del proceso

Cuando terminé el HTML y necesitaba resolver la parte técnica de CSS y JavaScript. En ese momento me faltaba crear `style.css` con Grid y Flexbox, y `script.js` con las funciones pedidas en la consigna.

### Lo que le pedí a la IA

"Generame un style.css que use grid-template-areas, flexbox en navegación y diseño responsive. Después pasame un script.js con variables, funciones declaradas, arrow functions y console.log según la consigna."

### Análisis del resultado obtenido

La IA generó un CSS ordenado con layout general usando Grid y navegación con Flexbox. También entregó un JavaScript con nombres descriptivos, uso de `const` y `let`, funciones separadas y llamadas por consola. Me resultó útil como base porque resolvió rápido la estructura general y me permitió enfocarme en revisar detalles técnicos.

### Qué debí corregir manualmente y por qué

Verifiqué que los archivos estuvieran correctamente vinculados desde el HTML y que no quedaran estilos inline anteriores que contradijeran la nueva hoja de estilos. En la función `calculateDamage()`, revisé especialmente el caso de borde donde la defensa supera al ataque, asegurando que el retorno fuera `0` y no un valor negativo que rompiera la lógica de negocio del juego. Finalmente probé el script en la consola del navegador para confirmar que no hubiera errores de sintaxis y que todos los `console.log` devolvieran resultados consistentes.

---

## Reflexión final

La IA tendió a resolver correctamente la estructura macro del trabajo, pero igualmente fue necesario revisar detalles finos como semántica, accesibilidad y condiciones específicas de JavaScript. Lo que mejor resolvió a la primera fue el scaffolding inicial del CSS con Grid y Flexbox, además de una base funcional para las funciones pedidas. Concluyo que la IA acelera mucho el desarrollo inicial, pero requiere supervisión humana constante para el fine-tuning técnico y la validación final de requisitos.