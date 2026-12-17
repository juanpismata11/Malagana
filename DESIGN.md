# Malagana — Sistema de diseño

**El alma:** Malagana es el lugar donde llegas con malagana y te vas sonriendo: un bar en Lomas del Campestre que convierte la cara larga en carita feliz a punta de vaso rojo, bola disco y reglas de la casa que solo piden una cosa — *have fun*.

> El nombre es el chiste y la promesa. En sus propios posts el neón rojo de MALAGANA aparece entre una carita triste ☹ y una feliz ☺. Todo el sitio cuenta ese viaje.

---

## Pilar 1 — De malagana a sonrisa
El concepto rector: cada interacción importante pasa de ☹ a ☺.

- **Firma del sitio:** componente `Mood` (SVG propio). La boca se interpola de puchero a sonrisa con un resorte (framer-motion `d` morph).
  - Hero: "Llegas con MALA GANA" y la carita se voltea a sonrisa 1.3 s después de cargar; se puede tocar para repetir.
  - Botón "Aparta tu mesa" del header: sonríe al pasar el cursor/foco.
  - Éxito de reserva: la carita cae, rebota y sonríe ("Ya tienes dónde aterrizar.").
  - 404: "Esta página trae malagana."
- **Logo:** redibujo vectorial del suyo (carita que guiña con ojo en "x" y boca-copa de martini con aceituna).
- **Copy:** siempre de lo malo a lo bueno: "¿Traes malagana? Aquí se te quita."

## Pilar 2 — Rojo vasito, noche negra
Paleta muestreada de sus fotos: vasos rojos, pared roja de la barra, neón, smiley amarillo, piso de ajedrez, papel arrugado del póster *Wanted*.

| Token | Hex | Uso |
|---|---|---|
| `--noche` | `#0d0b0b` | Fondo base (el club con luces apagadas) |
| `--noche-2` | `#171313` | Superficies, formulario |
| `--vasito` | `#d92a1f` | Rojo vaso: bloques, botones, sello. Texto crema encima (AA 4.9:1). Nunca texto chico sobre negro. |
| `--vasito-hondo` | `#a8170f` | Hover, texto rojo sobre papel |
| `--neon` | `#ff6a55` | Rojo legible sobre negro para texto chico / activo (≈6:1) |
| `--smiley` | `#f7cd1f` | Acentos, etiquetas, precios, estados activos |
| `--crema` | `#fff1e3` | Texto principal (blanco cálido de neón) |
| `--papel` | `#efebe5` | Sección *Wanted*, boletos |
| `--humo` | `#b9ada8` | Texto secundario (AA sobre negro) |

- **Imágenes:** fotos reales de su Instagram, recortadas sin la interfaz de IG. Tratamiento "polaroid de la noche": marco crema, cinta amarilla, leve rotación. En Noches, la foto del hero va en escala de grises multiplicada por rojo (como sus teasers rojos de Halloween).
- **Grano** de película fijo sobre todo el sitio (7%), como sus fotos de noche.
- **Piso de ajedrez** (`.ajedrez`, conic-gradient) como separador: es literalmente su piso.

## Pilar 3 — Reglas de la casa
Tipografía y marco tomados de su sistema de posts: cartel condensado, textos verticales en los bordes, sellos circulares.

- **Big Shoulders Display** 800/900 — titulares en mayúsculas, apretados (line-height 0.8–0.92), como "MALAGANA!" y los carteles de *Ghostlyween*.
- **Archivo** 400–700 — texto corrido y etiquetas en versalitas espaciadas (0.18em), como "HOUSE RULES: HAVE FUN".
- **Gochi Hand** — notas a mano, como el póster *Wanted for Birthday* ("sábado, 1:14 am", "regla 03, en evidencia").
- **Marco vertical** fijo en desktop (≥1200px): izquierda "House rules: have fun", derecha "No bad vibes allowed." — igual que sus carruseles.
- **Sello giratorio** "Malagana · a place to land" con smiley al centro (su firma en cada post).
- **Retícula:** 12 columnas en desktop, ritmo de 8px (losetas). Layouts asimétricos 5/7 y 4/8; titular fijo (sticky) a la izquierda, contenido a la derecha. Listas numeradas tipo reglamento (01–05) en vez de tarjetas.

## Pilar 4 — Un lugar para aterrizar
"A place to land" define el movimiento y la voz.

- **Movimiento:** todo *aterriza*: cae desde arriba (y: −24/−28) y se asienta con un resorte con rebote (`stiffness 220, damping 16`). Transición entre páginas igual. Hover: inclinaciones pequeñas (−1° / −8°) como algo que se tambalea en la pista. Marquesinas tipo cartel corriendo. El neón de "GANA" parpadea cada 6 s. `prefers-reduced-motion` desactiva todo (MotionConfig `reducedMotion="user"` + CSS).
- **Voz:** el amigo que ya te apartó lugar. Español de León, informal, con su Spanglish natural ("No bad vibes allowed", "The Club") y su humor ("Borracha… pero buena muchacha", el oso que "tiene que aprender a controlar el alcohol"). Responsable sin sermonear: "Toma agua, pide tu taxi y regresa el miércoles."

---

## Páginas y por qué

1. **Inicio** — la promesa (de malagana a sonrisa), reglas de la casa, las tres noches, el lugar (galería asimétrica con pies de foto con humor), promo *Wanted* de cumpleaños, cierre.
2. **La carta** — categorías con chips pegajosos que siguen el scroll, precios grandes en amarillo, líneas punteadas de menú clásico. Legible en teléfono, en la oscuridad del bar. *(Contenido de ejemplo.)*
3. **Noches** — Mié/Vie/Sáb como boletos, guion de una noche (10:00 pm → aterrizaje), archivo de eventos reales (Ghostlyween) y sus teasers rojos.
4. **Aparta tu mesa** — la conversión. Un bar de noche vive de mesas apartadas y cumpleaños; el formulario valida que la fecha sea miércoles, viernes o sábado, activa la promo *Wanted* si el motivo es cumpleaños y termina con un "boleto de aterrizaje" + confirmación por WhatsApp.
5. **Cómo llegar** — mapa (oscurecido para ir con la marca), horario de la semana completo (los días cerrados dicen "Descansamos"), WhatsApp, Instagram y tips.
