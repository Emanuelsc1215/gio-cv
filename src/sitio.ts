// Datos y textos del sitio. Cambia lo que necesites solo en este archivo.

// CÓMO SE VE LA PÁGINA. Son dos interruptores independientes:
//   estilo:   'elegante' (negro, blanco y magenta)  o  'colorida' (la primera versión)
//   imagenes: 'reales'   (fotos de los trabajos)    o  '3d'       (muestras con el logo de GIO)
// Para volver a la primera versión: estilo 'colorida' e imagenes '3d'.
export const apariencia: { estilo: 'elegante' | 'colorida'; imagenes: 'reales' | '3d' } = {
  estilo: 'elegante',
  imagenes: 'reales',
};

export const sitio = {
  // Indicativo de Colombia (57) + número, sin espacios ni "+"
  whatsapp: '573216623221',
  visible: '321 662 3221',
};

// Opciones del formulario. Cada "pedido" de abajo debe existir en esta lista.
export const pedidos = [
  'Avisos', 'Rompetráfico', 'Pendones', 'Vinilos', 'Camisetas', 'Tarjetas', 'Volantes',
  'Stickers', 'Mugs', 'Alcancías', 'QR en acrílico', 'Logo y marca', 'Redes sociales',
];

// Trabajos a pantalla completa. "ancho" ajusta el título al ancho de la pantalla.
// La página se ordena en estas tres categorías. Cada una abre con una escena a pantalla completa
// ("ancho" ajusta el título al ancho de la pantalla), sigue con las galerías del catálogo y termina con el muro.
export const categorias = [
  {
    id: 'avisos', nombre: 'Avisos', ancho: 2.57, imagen: 'aviso', pedido: 'Avisos', boton: 'Cotizar avisos',
    texto: 'Luminosos, de doble cara o para interiores. Hechos a la medida de tu local.',
    catalogo: ['circulares', 'interiores', 'rectangulares'], muro: [],
  },
  {
    id: 'impresos', nombre: 'Impresos', ancho: 3.74, imagen: 'rompe', pedido: 'Rompetráfico', boton: 'Cotizar impresos',
    texto: 'Pendones, rompetráficos, stickers, volantes y tarjetas que frenan al que va de paso.',
    catalogo: ['pendones', 'rompe', 'stickers'], muro: ['volantes', 'tarjetas'],
  },
  {
    id: 'personalizados', nombre: 'Personalizados', ancho: 6.25, imagen: 'camisetas', pedido: 'Camisetas', boton: 'Cotizar camisetas',
    texto: 'Camisetas, mugs, alcancías y QR en acrílico con tu logo o tu diseño.',
    catalogo: [], muro: ['mug', 'alcancias', 'qr'],
  },
];

export const muro = [
  { id: 'volantes', nombre: 'Volantes', pedido: 'Volantes', texto: 'A todo color, para llegar a más clientes.' },
  { id: 'tarjetas', nombre: 'Tarjetas', pedido: 'Tarjetas', texto: 'Diseño a tu medida, buena impresión y precio justo.' },
  { id: 'mug', nombre: 'Mugs', pedido: 'Mugs', texto: 'Personalizados, para regalar o vender.' },
  { id: 'alcancias', nombre: 'Alcancías', pedido: 'Alcancías', texto: 'En MDF, con tu frase y a precio de fábrica.' },
  { id: 'qr', nombre: 'QR en acrílico', pedido: 'QR en acrílico', texto: 'Escanean y te pagan, te escriben o te siguen.' },
];

// Catálogo con fotos de trabajos entregados. Las fotos están en src/assets/catalogo con el nombre <id>-<número>.jpg.
// "fotos" dice cuáles se muestran y en qué orden.
export const catalogo = [
  {
    id: 'circulares', nombre: 'Avisos circulares', pedido: 'Avisos',
    texto: 'Doble cara y con soporte para instalar. La medida puede variar según lo que necesites.',
    datos: ['40, 50, 60 o 70 cm de radio', 'Doble cara', 'Soporte incluido'],
    // La 4 tiene en el costado la etiqueta de otro fabricante: agrégala solo si Giovanny confirma que es suya.
    fotos: [1, 2, 3, 5],
  },
  {
    id: 'interiores', nombre: 'Avisos luminosos para interiores', pedido: 'Avisos',
    texto: 'Estructura en acrílico y lámina de poli, con el diseño impreso y luz LED.',
    datos: ['Medida a tu gusto', 'Acrílico', 'Luz LED'],
    fotos: [1, 2, 3, 4],
  },
  {
    id: 'rectangulares', nombre: 'Avisos rectangulares', pedido: 'Avisos',
    texto: 'Terminados con luz blanca y lona templada. La estructura resiste el agua y el calor.',
    datos: ['Medida a tu gusto', 'Luz blanca', 'Para exterior'],
    fotos: [1, 2, 3, 4],
  },
  {
    id: 'pendones', nombre: 'Pendones y lonas', pedido: 'Pendones',
    texto: 'Terminados con varillas u ojaletes, según cómo los vayas a instalar.',
    datos: ['Medida a tu gusto', 'Varillas u ojaletes'],
    fotos: [1, 2, 3, 4],
  },
  {
    id: 'rompe', nombre: 'Rompetráficos', pedido: 'Rompetráfico',
    texto: 'También llamados tijeras publicitarias. Estructura resistente al agua y al calor, terminada en lona o lámina.',
    datos: ['100 x 70 cm', 'Lona o lámina', 'Para exterior'],
    // La 2 tiene la marca de agua "@CaminoGrafico": agrégala solo si Giovanny confirma que es suya.
    fotos: [1, 3],
  },
  {
    id: 'stickers', nombre: 'Stickers', pedido: 'Stickers',
    texto: 'Todo tipo de stickers, impresos en digital y gran formato. Alta calidad y full color.',
    datos: ['Cualquier forma', 'Full color', 'Digital y gran formato'],
    fotos: [1, 2, 3, 4, 5],
  },
];

export const pasos = [
  { t: 'Nos cuentas', d: 'Qué necesitas, las medidas y para cuándo. Por WhatsApp.' },
  { t: 'Diseñamos', d: 'Te mandamos la propuesta y la ajustamos hasta que te guste.' },
  { t: 'Producimos', d: 'Imprimimos y fabricamos para interior o exterior.' },
  { t: 'Instalamos', d: 'Queda puesto en tu negocio, vehículo o evento.' },
];
