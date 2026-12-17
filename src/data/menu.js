// EJEMPLO — confirmar con el negocio.
// La carta completa NO está publicada en Instagram. Platillos, nombres y precios
// son una propuesta ilustrativa, armada a partir de lo que sí se ve en sus posts:
// vasos rojos, shots de cumpleaños, botellas Tequila Herradura (patrocinio en
// Ghostlyween), Coca-Cola, el trago con smiley y la hamburguesa de BunBoy
// con papas sazonadas. Todo lo demás debe validarse con el dueño.

export const menu = [
  {
    id: 'shots',
    name: 'Shots',
    note: 'Para brindar por lo que sea. O por nada.',
    items: [
      { name: 'Shot Malagana', desc: 'El de la casa. Lleva su secreto y una carita feliz.', price: 85, tag: 'De la casa' },
      { name: 'Shot de tequila blanco', desc: 'Con limón y sal, como se debe.', price: 75 },
      { name: 'Shot de mezcal', desc: 'Con naranja y sal de gusano.', price: 85 },
      { name: 'Ronda de 10', desc: 'Diez shots de la casa para la mesa entera.', price: 690, tag: 'Para compartir' },
    ],
  },
  {
    id: 'tragos',
    name: 'Tragos',
    note: 'Servidos en vaso rojo, a menos que pidas lo contrario.',
    items: [
      { name: 'Smile Highball', desc: 'Ginebra, tónica, limón y el smiley flotando entre el hielo.', price: 165, tag: 'Favorito' },
      { name: 'Borracha pero buena', desc: 'Tequila, toronja, chile y escarchado de Tajín.', price: 155 },
      { name: 'No Bad Vibes', desc: 'Mezcal, maracuyá, jarabe de jamaica y limón.', price: 170 },
      { name: 'Carajillo', desc: 'Licor 43 y espresso, agitado hasta que suene.', price: 160 },
      { name: 'Paloma', desc: 'Tequila, refresco de toronja y sal.', price: 135 },
      { name: 'Cuba', desc: 'Ron y Coca-Cola. Un clásico que no falla.', price: 120 },
    ],
  },
  {
    id: 'cervezas',
    name: 'Cervezas',
    note: 'Bien frías, en botella o en cubeta.',
    items: [
      { name: 'Cerveza nacional', desc: 'Clara u oscura.', price: 65 },
      { name: 'Michelada', desc: 'Limón, sal, salsas y chamoy si te late.', price: 95 },
      { name: 'Cubeta (6)', desc: 'Seis nacionales en hielo para la mesa.', price: 360, tag: 'Para compartir' },
    ],
  },
  {
    id: 'botellas',
    name: 'Botellas',
    note: 'Incluyen refrescos, agua mineral y hielo. Con bengala, obvio.',
    items: [
      { name: 'Tequila Herradura Blanco', desc: '700 ml.', price: 1650, tag: 'Con bengala' },
      { name: 'Tequila Herradura Reposado', desc: '700 ml.', price: 1850, tag: 'Con bengala' },
      { name: 'Mezcal joven', desc: '750 ml.', price: 1700 },
      { name: 'Whisky', desc: '750 ml.', price: 1950 },
      { name: 'Ginebra', desc: '750 ml.', price: 1750 },
    ],
  },
  {
    id: 'bunboy',
    name: 'BunBoy',
    note: 'Lo de comer: hamburguesas en charola roja, porque bailar da hambre.',
    items: [
      { name: 'BunBoy Clásica', desc: 'Carne smash, queso amarillo, cebolla y pan brioche.', price: 165, tag: 'Favorito' },
      { name: 'Doble Malagana', desc: 'Doble carne, doble queso, pepinillos y salsa de la casa.', price: 205 },
      { name: 'Papas sazonadas', desc: 'Con chile en polvo y la salsa negra para mojar.', price: 85 },
      { name: 'Boneless', desc: 'Búfalo, BBQ o mango habanero.', price: 175 },
    ],
  },
  {
    id: 'sin-alcohol',
    name: 'Sin alcohol',
    note: 'Para el que maneja. Tu mesa te lo agradece.',
    items: [
      { name: 'Coca-Cola', desc: 'De vidrio, bien fría.', price: 45 },
      { name: 'Limonada mineral', desc: 'Natural o de pepino.', price: 65 },
      { name: 'Red Bull', desc: 'Para aguantar hasta la última.', price: 85 },
      { name: 'Agua', desc: 'Toma una por cada trago. Hazle caso al oso.', price: 35 },
    ],
  },
]
