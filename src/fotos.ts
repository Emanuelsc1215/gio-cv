// Los dos juegos de imágenes. Se elige con "imagenes" en sitio.ts.
const archivos = import.meta.glob<{ default: ImageMetadata }>('./assets/{3d,reales}/*.png');

const textos: Record<'reales' | '3d', Record<string, [string, string][]>> = {
  reales: {
    aviso: [['aviso', 'Aviso circular de doble cara de la marca Cristal K&A']],
    rompe: [['rompe', 'Rompetráfico de dos caras con los servicios de Beauty Mery']],
    camisetas: [['cam_b', 'Camiseta blanca estampada con una locomotora'], ['cam_n', 'Camiseta café con el mismo estampado']],
    tarjetas: [['tarjetas', 'Pilas de tarjetas impresas para Brosty Carbón']],
    volantes: [['volantes', 'Dos grupos de volantes color turquesa']],
    pendon: [['pendon', 'Pendón morado de Danny’s Diseño y Moda']],
    qr: [['qr', 'Hablador de acrílico con códigos QR']],
    alcancias: [['alcancias', 'Dos alcancías de MDF con frases sobre los sueños']],
    mug: [['mug', 'Mug blanco estampado con un personaje colgado de cabeza']],
  },
  '3d': {
    aviso: [['aviso', 'Aviso circular de doble cara con el logo de GIO Publicidad']],
    rompe: [['rompe', 'Rompetráfico de dos caras que dice: ¿Listo para hacer ruido?']],
    camisetas: [['cam_b', 'Camiseta blanca estampada con el emblema de GIO'], ['cam_n', 'Camiseta negra con el emblema sobre pintura de colores']],
    tarjetas: [['tarjetas', 'Tarjetas de presentación de Giovanny Pulido Vélez']],
    volantes: [['volantes', 'Volantes a todo color en abanico']],
    pendon: [['pendon', 'Pendón colgante de GIO Publicidad']],
    qr: [['qr', 'Hablador de acrílico con un código QR']],
    alcancias: [['alcancias', 'Dos alcancías de madera con frases y monedas adentro']],
    mug: [['mug', 'Mug blanco estampado con el emblema de GIO']],
  },
};

export async function cargarFotos(juego: 'reales' | '3d') {
  const foto = async ([f, alt]: [string, string]) => ({ src: (await archivos[`./assets/${juego}/${f}.png`]()).default, alt });
  const pares = Object.entries(textos[juego]).map(async ([id, l]) => [id, await Promise.all(l.map(foto))] as const);
  return Object.fromEntries(await Promise.all(pares));
}
