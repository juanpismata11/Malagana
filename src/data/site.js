// Datos del negocio.
// CONFIRMADO desde Instagram (@malagana.leon): nombre, giro (bar), días y hora
// de apertura, dirección, lemas ("A place to land", "No bad vibes allowed",
// "House rules: have fun", "Smile, you're at Malagana").

export const site = {
  name: 'Malagana',
  tagline: 'A place to land',
  instagram: 'https://www.instagram.com/malagana.leon/',
  instagramHandle: '@malagana.leon',
  address: {
    street: 'Blvd. Juan Alonso de Torres 2532',
    colonia: 'Lomas del Campestre',
    city: 'León, Gto.',
  },
  mapsQuery: 'Blvd. Juan Alonso de Torres 2532, Lomas del Campestre, León, Guanajuato',

  // Días y hora de apertura: CONFIRMADO (bio de Instagram: "MIÉRCOLES, VIERNES Y SÁBADO 10:00 pm").
  openDays: [3, 5, 6], // 0 = domingo
  hours: [
    { day: 'Miércoles', short: 'Mié', open: '10:00 pm', close: '3:00 am' },
    { day: 'Viernes', short: 'Vie', open: '10:00 pm', close: '3:00 am' },
    { day: 'Sábado', short: 'Sáb', open: '10:00 pm', close: '3:00 am' },
  ],
  // EJEMPLO — confirmar con el negocio: hora de cierre (3:00 am).

  // EJEMPLO — confirmar con el negocio: número de WhatsApp para reservas.
  whatsapp: '524770000000',
  whatsappLabel: '477 000 0000',
}

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`
export const waLink = (text = 'Hola Malagana, quiero apartar mesa') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
