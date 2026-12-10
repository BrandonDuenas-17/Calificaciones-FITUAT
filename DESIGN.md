---
name: Sistema de Calificaciones y Asistencias FIUAT
description: Sistema académico institucional de alta densidad, evaluación continua y control de asistencias para la Facultad de Ingeniería Tampico (UAT).
colors:
  primary: "#e07e33"
  primary-dark: "#c1672a"
  primary-light: "#fff2e6"
  brand-night: "#0f2744"
  brand-navy: "#1b2a4a"
  brand-red: "#b91c1c"
  brand-wine: "#772030"
  neutral-bg: "#ffffff"
  neutral-bg-secondary: "#fbfbfa"
  neutral-bg-hover: "#f4f4f2"
  neutral-text: "#0f2744"
  neutral-text-muted: "#555555"
  neutral-border: "#e4e4e2"
  status-success: "#0f7b6c"
  status-warning: "#e07e33"
  status-danger: "#b91c1c"
  status-info: "#1e3a8a"
typography:
  display:
    fontFamily: "'Visby CF', 'Poppins', -apple-system, sans-serif"
    fontSize: "clamp(1.5rem, 2.5vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.2
  headline:
    fontFamily: "'Visby CF', 'Poppins', -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "'Visby CF', 'Poppins', -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "'Visby CF', 'Poppins', -apple-system, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Visby CF', 'Poppins', -apple-system, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    letterSpacing: "0.03em"
rounded:
  sm: "5px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  button-default:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-text}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  pill-selector:
    backgroundColor: "{colors.neutral-bg-secondary}"
    textColor: "{colors.neutral-text}"
    rounded: "{rounded.md}"
    padding: "2px 8px"
    height: "34px"
  table-cell:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-text}"
    padding: "6px 8px"
---

# Design System: Sistema de Calificaciones y Asistencias FIUAT

## Overview

**Creative North Star: "El Cuaderno de Ingeniería Digital"**

El sistema de calificaciones y asistencias de la Facultad de Ingeniería Tampico (FIUAT - UAT) fusiona la inmediatez, robustez y densidad de datos de una hoja de cálculo ejecutiva (estilo Excel / Notion con paneles inmovilizados) con la elegancia sobria y moderna de una suite académica institucional.

**Directriz de Diseño:** Este sistema NO es un panel analítico genérico de marketing ni un dashboard con menús laterales. Es una **herramienta de trabajo intensivo en pantalla completa horizontal**. El objetivo visual es preservar el formato y la distribución de pantalla ya consolidados, elevando la calidad de los acabados, la tipografía, el contraste y la sutileza de los componentes existentes.

**Key Characteristics:**
- **Zero Window Scroll en Escritorio:** El viewport se fija a 100vh. Todo el desplazamiento vertical y horizontal ocurre dentro de la sábana de datos (tabla con freeze panes).
- **Layout Horizontal Sin Barra Lateral:** Toda la navegación ocurre en el encabezado superior mediante pestañas horizontales.
- **Identidad Institucional Fuerte:** Uso armónico del Azul Noche UAT (`#0f2744`), Azul Marino FI (`#1b2a4a`) y Naranja UAT (`#e07e33`), equilibrados sobre fondos neutros limpios.
- **Doble Esquema de Color Completo:** Modo Claro y Modo Oscuro nativos y contrastados gobernados por `color-scheme` y variables CSS.
- **Tipografía Geométrica Humanista:** *Visby CF* como fuente rectora oficial, aportando seriedad técnica y legibilidad en números y textos densos.

---

## Layout & Screen Wireframe (Arquitectura Estricta)

Para cualquier iteración visual en Stitch o herramientas de diseño, **se debe respetar estrictamente el siguiente esquema de pantalla sin agregar barras laterales ni reestructurar las secciones**:

```
+-------------------------------------------------------------------------------------------------------+
| 1. NOTION TOPBAR: Logo FI-UAT | Universidad Autónoma de Tamaulipas | Nube Conectada | Docente | Oscuro|
| 2. NAV TABS (5):  [Materia • Grupo] [Asistencias] [Directorio (Base Maestra)] [Teams] [Fórmulas]      |
+-------------------------------------------------------------------------------------------------------+
| 3. HEADER CALIFICADOR:                                                                                |
|    - Fila Sup: Título Materia [Badge Grupo Rojo] ... [SEMESTRE: 2026-3] [LISTA/GRUPO: Grupo F (26)]   |
|    - Fila Inf: Badges (3 Unidades | Ponderación 100%) ... [UNIDADES: - 3 +] [5 Botones de Acción]    |
|                                                                                                       |
| 4. TOOLBAR: [ Buscar matrícula/nombre... ] [Maximizar Calificador] ... [Fila/Alumnos Fijos • 26]      |
+-------------------------------------------------------------------------------------------------------+
| 5. TABLA SÁBANA CON PANELES INMOVILIZADOS (FREEZE-PANES 100vh):                                       |
|    +------------+-------------------+-----------+----------+----------+----------+--------+----+---+  |
|    | Matrícula  | Nombre (Rollup)   | Cal.Final | FirmasU1 | ExamenU1 | AsistU1% | EvalU1 |Proy|Ext|  |
|    +------------+-------------------+-----------+----------+----------+----------+--------+----+---+  |
|    | 2183207005 | CASTILLO LUCAS Y. | 90 [APR]  | 10 (⭕)  | 80 [===] | 100%(⭕) | 90 (⭕)| 95 | 0 |  |
|    | 2183228140 | TORRES PEGO N.    | 75 [APR]  |  8 (⭕)  | 70 [===] | ⚠️0pts4f | SD (0) | 80 | 0 |  |
|    +------------+-------------------+-----------+----------+----------+----------+--------+----+---+  |
|    | FOOTER:    MAX editable (sin parpadeo ni salto de scroll) / AVG en vivo                          |
+-------------------------------------------------------------------------------------------------------+
```

### Reglas Estructurales Obligatorias (v80):
1. **Header Institucional Superior (`.notion-header`):**
   - Fila 1 (`.notion-topbar`): Logos FIT-UAT + título a la izquierda; pill `Nube Conectada` + menú perfil docente + switch Modo Oscuro a la derecha.
   - Fila 2 (`.nav-tabs`): Barra horizontal con 5 pestañas de docente (`Materia • Grupo`, `Asistencias`, `Directorio de Alumnos (Base Maestra)`, `Publicar en Teams`, `Fórmulas & Ajustes`) o 2 de Coordinación (`Panel Maestro`, `Nuevo Docente`), más chip de periodo activo y `+ Nueva Lista`.
2. **Zona de Título, Selectores y 5 Acciones:**
   - Nombre de materia con badge de grupo rojo (`#b91c1c`). Selectores píldora a la derecha (`SEMESTRE` y `LISTA / GRUPO`).
   - Stepper `UNIDADES: - N +` y 5 botones centrados en una fila (`+ Nueva Lista`, `Ajustes`, `Pegar Alumnos`, `Vaciar Grupo`, `Descargar Excel`).
3. **Barra de Herramientas (`.table-toolbar`):**
   - Buscador por matrícula o nombre + botón `Maximizar Calificador` a la izquierda; indicador `Fila y Alumnos Fijos` y conteo a la derecha.
4. **Sábana de Datos (Calificador y Asistencias):**
   - Freeze-panes reales (`thead` y pie fijo + columnas `Matrícula` y `Nombre` fijas a la izquierda), con actualización quirúrgica del `MAX:` sin recargar la tabla ni perder scroll.
   - **Sin scroll numérico accidental:** girar la rueda del ratón sobre un input numérico nunca modifica la calificación; solo se edita al hacer clic/foco directo en el recuadro.
   - **Límites de Faltas y Ponderaciones:** Ponderaciones estrictas al `100%`; `2 Retardos = 1 Falta`; badges `⚠️ 0pts (Nf)` / `⛔ SD (0)` en rojo cuando se supera el límite de faltas (por unidad o semestre), más bloqueo por unidad con candado `🔒`.
5. **Módulo de Asistencias (3 Modos + Importar Excel):**
   - Modo 1 **Sábana Completa** (`P`, `F`, `R`, `J` con flechas tipo Excel, columna `+nR` y `Calendario Oficial UAT 2026`).
   - Modo 2 **Pase Diario** por sesión con pills táctiles y contador de participaciones.
   - Modo 3 **Vaciado Rápido (Papel)** capturando días asistidos, faltas, retardos y justificados.
6. **Adaptación Móvil (`<= 768px`):**
   - Barra de navegación inferior fija de 4 pestañas (`Calificador`, `Asistencias`, `Directorio`, `Fórmulas`), tarjetas compactas por alumno y **Ficha Táctil Modal** al tocar cualquier nombre.

---

## Colors

La paleta cromática está anclada a los manuales de identidad de la Universidad Autónoma de Tamaulipas (UAT) y de la Facultad de Ingeniería Tampico (FIT).

### Primary & Accent
- **Naranja UAT Primario** (`#e07e33`): Color de acción principal, botones CTA, bordes activos, pestañas seleccionadas y focus rings.
- **Naranja Oscuro** (`#c1672a`): Gradientes, sombras sutiles y estados `:hover` / `:active`.
- **Naranja Suave** (`#fff2e6`): Fondos de insignias de grupo, etiquetas secundarias y alertas informativas suaves.

### Brand Institucional
- **Azul Noche UAT** (`#0f2744`): Encabezado superior institucional (`.notion-header`), títulos de página principales y texto de alto contraste.
- **Azul Marino FI** (`#1b2a4a`): Bordes de contraste en botones y subsecciones de ingeniería.
- **Guinda Universitario** (`#772030`): Detalles y acentos universitarios de apoyo.

### Neutrals (Light Mode)
- **Fondo Primario** (`#ffffff`): Lienzo principal de tablas, modales y tarjetas.
- **Fondo Secundario** (`#fbfbfa`): Fondo de cabeceras de tabla, barra de herramientas y contenedores secundarios.
- **Fondo Hover** (`#f4f4f2`): Estado hover de filas de tabla y elementos de lista.
- **Fondo Seleccionado** (`#eaeae7`): Celdas y filas activas en selección.
- **Texto Principal** (`#0f2744`): Color de tipografía base para garantizar máxima agudeza visual.
- **Texto Secundario** (`#555555`): Metadatos, descripciones y subtítulos.
- **Bordes** (`#e4e4e2` / `#eeeee9`): Separadores de tabla, divisores y contornos de inputs.

### Dark Mode Tokens (`[data-theme="dark"]`)
- **Fondo Primario:** `#191919`
- **Fondo Secundario:** `#222222`
- **Fondo Hover:** `#2d2d2d`
- **Texto Primario:** `#f5f5f7`
- **Texto Secundario:** `#a5a5a8`
- **Borde Primario:** `#333333`
- **Acento Primario:** `#f28d44` (Naranja optimizado para contraste sobre fondo oscuro)

### Semántica de Asistencias y Calificaciones
- **Asistencia / Aprobado (P):** Verde institucional (`#0f7b6c`, fondo claro `#e6f6f2`, fondo oscuro `#19382d`).
- **Retardo (R) / Pendiente:** Naranja institucional (`#e07e33`, fondo claro `#faebd7`, fondo oscuro `#3d2a13`).
- **Falta (F) / Reprobado / Sin Derecho:** Rojo institucional (`#b91c1c`, fondo claro `#fdebec`, fondo oscuro `#3d1c1c`).
- **Justificación (J):** Azul informativo (`#1e3a8a`, fondo claro `#eff6ff`, fondo oscuro `#1e293b`).

### Named Rules
- **La Regla del Acento Focal:** El color naranja institucional se reserva exclusivamente para acciones interactivas primarias, estados seleccionados y avisos críticos. No se utiliza como fondo de áreas extensas para evitar fatiga visual en sesiones prolongadas de captura.

---

## Typography

**Display & UI Font:** `Visby CF` (fallback: `'Poppins'`, `-apple-system`, `BlinkMacSystemFont`, `sans-serif`)  
**Monospace / Data Font:** `"SFMono-Regular"`, `Menlo`, `Consolas`, `monospace` (para matrículas y cálculos numéricos)

### Hierarchy
- **Display / Topbar Main:** 13.5px - 16px, Weight 700. Título institucional en encabezado.
- **Headline / Page Title:** 19px - 24px, Weight 700. Título de la materia o vista en pantalla.
- **Title / Subheading:** 13px - 14px, Weight 600. Títulos de columnas de tabla y secciones.
- **Body / Table Cell:** 12px - 13px, Weight 400 - 500. Nombres de alumnos, valores de captura y textos descriptivos.
- **Label / Tag:** 11px - 12px, Weight 700, Letter-spacing `0.025em`. Badges de estatus (P, F, R, J), grupos y semestres.

---

## Elevation & Depth

El sistema utiliza **elevación híbrida táctica**: superficies predominantemente planas con bordes nítidos de 1px en reposo, y sombras suaves y controladas para separar niveles de profundidad funcional.

### Shadow Vocabulary
- **Sombra Nivel 1 (`--shadow-sm`):** `0 1px 3px rgba(15, 23, 42, 0.05)` — Botones por defecto e inputs.
- **Sombra Nivel 2 (`--shadow-md`):** `0 4px 10px -1px rgba(15, 23, 42, 0.07)` — Tarjetas modales y paneles flotantes.
- **Sombra Nivel 3 (`--shadow-lg`):** `0 8px 16px -2px rgba(15, 23, 42, 0.1)` — Diálogos de advertencia y menús desplegables.
- **Sombra de Columna Congelada:** `4px 0 8px rgba(15, 23, 42, 0.06)` — Proyectada por la columna fija del nombre del alumno sobre las columnas deslizantes.

---

## Shapes

- **Radio Pequeño (`5px`):** Botones de acción, celdas interactivas, campos de texto y buscador.
- **Radio Mediano (`8px`):** Pastillas de selección de ciclo (`.gradebook-select-pill`), tarjetas y toolbars.
- **Radio Grande (`12px`):** Badges de grupo, pestañas de navegación y ventanas modales de configuración.
- **Pill / Circular (`9999px`):** Indicadores de estado de sincronización con Supabase y chips de conteo rápido.

---

## Components

### Header Institucional
- Fondo azul noche (`#0f2744`) con línea inferior naranja (`2px solid #e07e33`).
- Contenedor de logo UAT/FI con fondo blanco y radio de 7px para contraste absoluto.
- Interruptor de modo oscuro y monitoreo de conectividad en tiempo real.

### Barra de Filtros y Herramientas
- **Píldoras de Selección (`.gradebook-select-pill`):** Contenedores con borde sutil y prefijo en negrita que agrupan selects de periodo y materia.
- **Buscador Rápido:** Input con ícono de lupa integrado y borde reactivo al enfoque.
- **Botón Primario (`.btn-primary`):** Fondo degradado naranja (`#e07e33` a `#c1672a`), texto blanco, texto en negrita y altura estándar de 36px.

### Sábana de Calificaciones y Asistencias
- Celdas con alto confort de clic/toque (mínimo 32px de alto).
- Estados de asistencia con color de texto y fondo unificados:
  - `P` (Presente): Verde
  - `F` (Falta): Rojo
  - `R` (Retardo): Naranja
  - `J` (Justificado): Azul
- Resaltado automático al pasar el cursor (`tr:hover`) que respeta la solidez de fondo en columnas congeladas para evitar superposiciones transparentes.

---

## Do's and Don'ts (Reglas Estrictas Anti-Distorsión)

### Do:
- **Do** mantener el layout 100% fiel a la distribución horizontal actual: Header con tabs arriba, selector de materia a la derecha, toolbar con buscador y botones, y tabla sábana en el área central.
- **Do** respetar siempre la inmovilización de paneles al rediseñar la sábana de notas. La matrícula y el nombre del estudiante nunca deben perderse de vista al hacer scroll horizontal.
- **Do** mantener el ratio de contraste accesible (mínimo 4.5:1 para texto normal y 3:1 para controles UI grandes) tanto en Modo Claro como en Modo Oscuro.
- **Do** preservar los colores oficiales de la Universidad (`#0f2744`, `#1b2a4a`, `#e07e33`) en encabezados e identidades de marca.
- **Do** enfocar las mejoras en: tipografía más nítida, micro-interacciones sutiles en hover/focus, pulido de scrollbars, refinamiento de bordes e inputs, y mayor elegancia en botones y estados activos.

### Don't (Prohibiciones Terminantes de Rediseño):
- **Don't agregar NINGUNA barra lateral izquierda (Sidebar / Menú vertical).** La aplicación NO usa sidebars. La navegación es exclusivamente mediante pestañas horizontales en el encabezado.
- **Don't agregar avatares circulares ni subtítulos de carreras a las filas de los estudiantes.** La tabla debe mantener alta densidad de datos (estilo Excel profesional). Solo muestra Matrícula y Nombre Completo en una sola línea.
- **Don't agregar tarjetas o cajas gigantescas de estadísticas (KPI cards) arriba de la tabla.** La tabla es la protagonista y debe ocupar casi todo el alto de la pantalla.
- **Don't agregar barras de estado inferiores de "Terminal" o consolas inventadas.**
- **Don't permitir que el documento completo (`html`/`body`) haga scroll infinito en escritorios;** el contenedor de la tabla gestiona su propio desplazamiento con freeze-panes.
- **Don't alterar la estructura de pestañas:** En escritorio solo existen las 5 pestañas del docente (`Materia • Grupo`, `Asistencias`, `Directorio de Alumnos`, `Publicar en Teams`, `Fórmulas & Ajustes`) o las 2 de Coordinación (`Panel Maestro`, `Nuevo Docente`); en móvil las 4 pestañas inferiores (`Calificador`, `Asistencias`, `Directorio`, `Fórmulas`).
