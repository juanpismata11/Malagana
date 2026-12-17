// Noches de la semana.
// CONFIRMADO: abren miércoles, viernes y sábado a las 10:00 pm. "Happy hours" y
// "The Club" aparecen en sus posts.
// EJEMPLO — confirmar con el negocio: nombre y concepto de cada noche.
export const semana = [
  {
    id: 'mie',
    letter: 'M',
    day: 'Miércoles',
    title: 'Ombligo de semana',
    body: 'Mitad de semana, cero malagana. Happy hours para los que ya no aguantaban hasta el viernes.',
    tag: 'Happy hours',
  },
  {
    id: 'vie',
    letter: 'V',
    day: 'Viernes',
    title: 'The Club',
    body: 'La pista se prende temprano. Bola disco, vaso rojo y la gente de siempre.',
    tag: 'DJ set',
  },
  {
    id: 'sab',
    letter: 'S',
    day: 'Sábado',
    title: 'Sábado de aterrizaje',
    body: 'La noche grande. Llega antes de las 11 o te toca bailar parado.',
    tag: 'Lleno total',
  },
]

// Archivo de noches. CONFIRMADO desde Instagram.
export const archivo = [
  {
    id: 'ghostlyween',
    title: 'Ghostlyween',
    date: 'Sábado 31.10',
    img: import.meta.env.BASE_URL + 'images/ghostlyween.jpg',
    alt: 'Póster de Ghostlyween: un oso con el cerebro a la vista, en blanco y negro',
    lines: [
      'Concurso de disfraces',
      '1er lugar: $10,000 en consumo',
      '2do lugar: $5,000 en consumo',
      '3er lugar: botella de Tequila Herradura 700 ml',
      'DJs Gletzzi y Emka',
    ],
  },
]

// Promo de cumpleaños. CONFIRMADO desde Instagram ("Wanted for Birthday Boy/Girl —
// Reward 150 shots — Aplican restricciones").
// EJEMPLO — confirmar con el negocio: las restricciones exactas.
export const cumple = {
  reward: '150 shots',
  conditions: [
    'Válido el día de tu cumpleaños o durante esa semana.',
    'Presenta identificación oficial.',
    'Mesa reservada con al menos 10 personas.',
  ],
}
