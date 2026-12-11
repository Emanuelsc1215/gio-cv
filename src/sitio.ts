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
  'Mugs', 'Alcancías', 'QR en acrílico', 'Logo y marca', 'Redes sociales',
];

// Trabajos a pantalla completa. "ancho" ajusta el título al ancho de la pantalla.
export const escenas = [
  { id: 'aviso', nombre: 'Avisos', ancho: 2.57, pedido: 'Avisos', texto: 'Luminosos, livianos y de doble cara. Para que te encuentren desde la esquina.' },
  { id: 'rompe', nombre: 'Rompetráficos', ancho: 6, pedido: 'Rompetráfico', texto: 'Frenan al que va de paso y le dicen por qué entrar.' },
  { id: 'camisetas', nombre: 'Camisetas', ancho: 4.14, pedido: 'Camisetas', texto: 'Tu logo o tu diseño, estampado y listo para salir a la calle.' },
  { id: 'tarjetas', nombre: 'Tarjetas', ancho: 3.56, pedido: 'Tarjetas', texto: 'Diseño a tu medida, buena impresión y precio justo.' },
];

export const muro = [
  { id: 'volantes', nombre: 'Volantes', pedido: 'Volantes', texto: 'A todo color, para llegar a más clientes.' },
  { id: 'pendon', nombre: 'Pendones', pedido: 'Pendones', texto: 'Tu negocio completo, colgado en la pared.' },
  { id: 'qr', nombre: 'QR en acrílico', pedido: 'QR en acrílico', texto: 'Escanean y te pagan, te escriben o te siguen.' },
  { id: 'alcancias', nombre: 'Alcancías', pedido: 'Alcancías', texto: 'En MDF, con tu frase y a precio de fábrica.' },
  { id: 'mug', nombre: 'Mugs', pedido: 'Mugs', texto: 'Personalizados, para regalar o vender.' },
];

export const pasos = [
  { t: 'Nos cuentas', d: 'Qué necesitas, las medidas y para cuándo. Por WhatsApp.' },
  { t: 'Diseñamos', d: 'Te mandamos la propuesta y la ajustamos hasta que te guste.' },
  { t: 'Producimos', d: 'Imprimimos y fabricamos para interior o exterior.' },
  { t: 'Instalamos', d: 'Queda puesto en tu negocio, vehículo o evento.' },
];
