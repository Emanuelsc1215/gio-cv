import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends Element>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const mm = gsap.matchMedia();
const MOV = '(prefers-reduced-motion: no-preference)';
const azar = (a: number, b: number) => a + Math.random() * (b - a);

/* ---------- Pintura del cartel ---------- */
const TINTAS =
  document.documentElement.dataset.estilo === 'elegante'
    ? ['#222222', '#2c2c2c', '#1b1b1b', '#ff2e93']
    : ['#ff2e93', '#19c3ff', '#ffd60a', '#e5383b', '#b6f02e', '#a855f7'];
const cartel = $<HTMLElement>('.cartel');
const lienzo = $<HTMLCanvasElement>('.pintura');
const ctx = lienzo.getContext('2d')!;
type Mancha = { x: number; y: number; r: number; c: string; t: number; forma: Path2D; gotas: number[][]; chorros: number[][] };
let manchas: Mancha[] = [];
let corriendo = false;
let tinta = 0;
const VIDA = 4800;
const SALIDA = 800;

function medir() {
  const d = Math.min(devicePixelRatio, 2);
  lienzo.width = cartel.clientWidth * d;
  lienzo.height = cartel.clientHeight * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
}

// Un charco redondo, dedos que salen disparados y gotas al final de cada dedo
function salpicar(x: number, y: number, r: number) {
  const f = new Path2D();
  const gotas: number[][] = [];
  for (let i = 0; i < 9; i++) {
    const a = azar(0, Math.PI * 2);
    f.moveTo(Math.cos(a) * 0.4 + 0.5, Math.sin(a) * 0.4);
    f.arc(Math.cos(a) * 0.4, Math.sin(a) * 0.4, azar(0.35, 0.6), 0, 7);
  }
  const dedos = 11;
  for (let i = 0; i < dedos; i++) {
    const a = (i / dedos) * Math.PI * 2 + azar(-0.25, 0.25);
    const largo = azar(1.1, 2.1);
    const base = azar(0.12, 0.26);
    const punta = azar(0.03, 0.09);
    const c = Math.cos(a);
    const s = Math.sin(a);
    const pt = (d: number, l: number): [number, number] => [c * d - s * l, s * d + c * l];
    f.moveTo(...pt(0.5, base));
    f.quadraticCurveTo(...pt(1, punta * 0.5), ...pt(largo, punta));
    f.lineTo(...pt(largo, -punta));
    f.quadraticCurveTo(...pt(1, -punta * 0.5), ...pt(0.5, -base));
    f.closePath();
    gotas.push([c * largo, s * largo, punta * azar(1.1, 1.8)]);
    if (Math.random() < 0.7) gotas.push([c * largo * azar(1.2, 1.8), s * largo * azar(1.2, 1.8), azar(0.03, 0.11)]);
  }
  const chorros = r > 30 ? Array.from({ length: 2 }, () => [azar(-0.5, 0.5), azar(1.4, 3), azar(0.07, 0.14)]) : [];
  manchas.push({ x, y, r, c: TINTAS[tinta++ % TINTAS.length], t: performance.now(), forma: f, gotas, chorros });
  if (manchas.length > 32) manchas.shift();
  if (!corriendo) {
    corriendo = true;
    requestAnimationFrame(pintar);
  }
}
function circulo(x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
}
function pintar(ahora: number) {
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  manchas = manchas.filter((m) => ahora - m.t < VIDA + SALIDA);
  for (const m of manchas) {
    const e = Math.max(0, ahora - m.t);
    const p = 1 - Math.pow(1 - Math.min(1, e / 380), 4);
    ctx.save();
    ctx.globalAlpha = e > VIDA ? Math.max(0, 1 - (e - VIDA) / SALIDA) : 1;
    ctx.fillStyle = m.c;
    ctx.translate(m.x, m.y);
    const s = m.r * (0.45 + 0.55 * p);
    ctx.scale(s, s);
    ctx.fill(m.forma);
    for (const [gx, gy, gr] of m.gotas) circulo(gx * p, gy * p, gr);
    const q = 1 - Math.pow(1 - Math.min(1, e / 2600), 3);
    for (const [cx, largo, w] of m.chorros) {
      ctx.fillRect(cx - w / 2, 0, w, 0.5 + largo * q);
      circulo(cx, 0.5 + largo * q, w * 0.85);
    }
    ctx.restore();
  }
  if (manchas.length) requestAnimationFrame(pintar);
  else corriendo = false;
}
medir();
new ResizeObserver(medir).observe(cartel);
const punto = (e: PointerEvent) => {
  const b = cartel.getBoundingClientRect();
  return [e.clientX - b.left, e.clientY - b.top] as const;
};
// El párrafo y los botones quedan siempre limpios
const enPie = (y: number, m: number) => y > $<HTMLElement>('.cartel-pie').offsetTop - m;
cartel.addEventListener('pointerdown', (e) => {
  if ((e.target as Element).closest('a')) return;
  const [x, y] = punto(e);
  const r = innerWidth < 760 ? azar(22, 36) : azar(44, 76);
  if (!enPie(y, r)) salpicar(x, y, r);
});

mm.add(`${MOV} and (hover: hover)`, () => {
  let ux = 0;
  let uy = 0;
  const ex = gsap.quickTo('.escudo', 'x', { duration: 0.9, ease: 'power3' });
  const ey = gsap.quickTo('.escudo', 'y', { duration: 0.9, ease: 'power3' });
  const sx = gsap.quickTo('.splash', 'x', { duration: 1.3, ease: 'power3' });
  const sy = gsap.quickTo('.splash', 'y', { duration: 1.3, ease: 'power3' });
  const mover = (e: PointerEvent) => {
    const [x, y] = punto(e);
    const dx = x / innerWidth - 0.5;
    const dy = y / innerHeight - 0.5;
    ex(dx * 26);
    ey(dy * 18);
    sx(dx * -44);
    sy(dy * -30);
    if (Math.hypot(x - ux, y - uy) < 130) return;
    ux = x;
    uy = y;
    const r = azar(8, 20);
    if (!enPie(y, r * 3)) salpicar(x, y, r);
  };
  cartel.addEventListener('pointermove', mover);
  return () => cartel.removeEventListener('pointermove', mover);
});

/* ---------- Entrada y scroll ---------- */
mm.add(MOV, () => {
  gsap
    .timeline({ defaults: { ease: 'power4.out' } })
    .from('.l > span', { yPercent: 110, duration: 0.85, stagger: 0.08 })
    .from('.splash', { scale: 0.5, opacity: 0, duration: 0.8, ease: 'expo.out' }, 0.25)
    .from('.emblema', { yPercent: 35, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }, 0.3)
    .from('.cartel-pie', { opacity: 0, y: 16, duration: 0.5, clearProps: 'all' }, 0.55);

  // Al salir del cartel, el emblema sube y las letras se separan
  gsap.to('.l1 > span', { xPercent: -6, ease: 'none', scrollTrigger: { trigger: cartel, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.l3 > span', { xPercent: 6, ease: 'none', scrollTrigger: { trigger: cartel, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.emblema', { yPercent: -14, ease: 'none', immediateRender: false, scrollTrigger: { trigger: cartel, start: 'top top', end: 'bottom top', scrub: true } });

  gsap.fromTo('.cinta-a .cinta-tren', { xPercent: 0 }, { xPercent: -26, ease: 'none', scrollTrigger: { trigger: '.cintas', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
  gsap.fromTo('.cinta-b .cinta-tren', { xPercent: -26 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.cintas', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });

  const lista = $$<HTMLElement>('.escena');
  lista.forEach((e, i) => {
    $$('.producto img', e).forEach((img, k) =>
      gsap.fromTo(img, { yPercent: 38, rotation: k ? -9 : 9 }, { yPercent: 0, rotation: 0, ease: 'power2.out', scrollTrigger: { trigger: e, start: 'top 85%', end: 'top top', scrub: 0.4 } }),
    );
    gsap.fromTo($('h2', e), { xPercent: i % 2 ? 14 : -14 }, { xPercent: 0, ease: 'power2.out', scrollTrigger: { trigger: e, start: 'top bottom', end: 'top top', scrub: true } });
    // La escena que queda debajo retrocede
    const encima = e.nextElementSibling;
    if (encima)
      gsap.to($('.interior', e), { scale: 0.92, opacity: 0.4, ease: 'none', scrollTrigger: { trigger: encima, start: 'top bottom', end: 'top top', scrub: true } });
  });

  gsap.fromTo('.lamina', { yPercent: -92 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.salida', start: 'top 70%', end: 'bottom 100%', scrub: 0.4 } });
  gsap.fromTo('.impresora b', { left: '2%' }, { left: '92%', ease: 'sine.inOut', repeat: 5, yoyo: true, duration: 1, scrollTrigger: { trigger: '.salida', start: 'top 75%', end: 'bottom 100%', scrub: 0.4 } });
});
addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());

/* ---------- Aviso de neón ---------- */
const neon = $<HTMLElement>('.neon');
const letrero = $<HTMLElement>('.letrero');
const tubo = $<HTMLElement>('.tubo');
const entrada = $<HTMLInputElement>('#neon-nombre');
const suiche = $<HTMLButtonElement>('.suiche');
const ajustar = () => {
  tubo.style.fontSize = '100px';
  const pared = letrero.parentElement!;
  const ancho = pared.clientWidth * 0.86;
  const max = Math.min(pared.clientHeight * 0.36, 210);
  tubo.style.fontSize = `${Math.min(max, (ancho / tubo.offsetWidth) * 100)}px`;
};
entrada.addEventListener('input', () => {
  tubo.textContent = entrada.value.trim() || 'Tu negocio';
  ajustar();
});
$$<HTMLInputElement>('[name=luz]').forEach((r) => r.addEventListener('change', () => (neon.dataset.color = r.value)));
const luz = (on: boolean) => {
  suiche.setAttribute('aria-checked', String(on));
  letrero.classList.toggle('encendido', on);
  neon.classList.toggle('apagada', !on);
};
suiche.addEventListener('click', () => luz(suiche.getAttribute('aria-checked') !== 'true'));
document.fonts?.ready.then(ajustar);
new ResizeObserver(ajustar).observe($('.pared'));
mm.add(MOV, () => {
  luz(false);
  ScrollTrigger.create({ trigger: '.pared', start: 'top 45%', once: true, onEnter: () => luz(true) });
  return () => luz(true);
});

/* ---------- Catálogo: carriles y visor ---------- */
for (const g of $$<HTMLElement>('.galeria')) {
  const carril = $<HTMLElement>('.carril', g);
  const flechas = $<HTMLElement>('.flechas', g);
  const [atras, adelante] = $$<HTMLButtonElement>('.flecha', g);
  const revisar = () => {
    const sobra = carril.scrollWidth - carril.clientWidth;
    flechas.hidden = sobra < 4;
    atras.disabled = carril.scrollLeft < 4;
    adelante.disabled = carril.scrollLeft > sobra - 4;
  };
  $$<HTMLButtonElement>('.flecha', g).forEach((b) =>
    b.addEventListener('click', () => carril.scrollBy({ left: Number(b.dataset.dir) * carril.clientWidth * 0.8, behavior: matchMedia(MOV).matches ? 'smooth' : 'auto' })),
  );
  carril.addEventListener('scroll', revisar, { passive: true });
  new ResizeObserver(revisar).observe(carril);
}

const visor = $<HTMLDialogElement>('.visor');
const grande = $<HTMLImageElement>('img', visor);
const pie = $<HTMLElement>('figcaption', visor);
let lista: HTMLButtonElement[] = [];
let actual = 0;
let origen: HTMLButtonElement | null = null;
const mostrar = (i: number) => {
  actual = (i + lista.length) % lista.length;
  const chica = $<HTMLImageElement>('img', lista[actual]);
  grande.sizes = '92vw';
  grande.srcset = chica.srcset;
  grande.src = chica.src;
  const nombre = lista[actual].closest('.producto-cat')!.querySelector('h3')!.textContent;
  pie.textContent = `${nombre} · ${actual + 1} de ${lista.length}`;
  grande.alt = `${nombre}, foto ${actual + 1} de ${lista.length}`;
};
$$<HTMLButtonElement>('.miniatura').forEach((b) =>
  b.addEventListener('click', () => {
    lista = $$<HTMLButtonElement>('.miniatura', b.closest('.carril')!);
    origen = b;
    mostrar(lista.indexOf(b));
    visor.showModal();
  }),
);
$$<HTMLButtonElement>('.visor-ir').forEach((b) => b.addEventListener('click', () => mostrar(actual + Number(b.dataset.dir))));
$('.visor-cerrar').addEventListener('click', () => visor.close());
visor.addEventListener('click', (e) => e.target === visor && visor.close());
visor.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') mostrar(actual + 1);
  if (e.key === 'ArrowLeft') mostrar(actual - 1);
});
visor.addEventListener('close', () => origen?.focus());

/* ---------- Pedido por WhatsApp ---------- */
const form = $<HTMLFormElement>('.pedido');
const error = $<HTMLElement>('#error-trabajo');
const idea = $<HTMLTextAreaElement>('[name=idea]', form);
const marcar = (v: string) => {
  const c = $$<HTMLInputElement>('[name=trabajo]', form).find((x) => x.value === v);
  if (c) c.checked = true;
  error.hidden = true;
};
$$<HTMLElement>('[data-pedir]').forEach((a) =>
  a.addEventListener('click', () => {
    marcar(a.dataset.pedir!);
    const d = a.dataset.detalle;
    if (d && d !== a.dataset.pedir && !idea.value.includes(d)) idea.value = [`${d}.`, idea.value.trim()].filter(Boolean).join('\n');
  }),
);
$('#neon-pedir').addEventListener('click', () => {
  marcar('Avisos');
  const n = entrada.value.trim();
  const nombre = $<HTMLInputElement>('[name=nombre]', form);
  if (n && !nombre.value) nombre.value = n;
  const frase = `Un aviso luminoso${n ? ` que diga "${n}"` : ''} en color ${neon.dataset.color}.`;
  const previo = idea.value.replace(/Un aviso luminoso.*? en color \w+\.\s*/, '').trim();
  idea.value = [frase, previo].filter(Boolean).join('\n');
});
form.addEventListener('input', () => {
  error.hidden = true;
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = new FormData(form);
  const lista = d.getAll('trabajo').map(String);
  const detalle = idea.value.trim();
  const nombre = String(d.get('nombre')).trim();
  if (!lista.length && !detalle) {
    error.hidden = false;
    $<HTMLInputElement>('input', form).focus();
    return;
  }
  const msg = [
    nombre ? `Hola Gio, soy ${nombre}.` : 'Hola Gio.',
    lista.length ? `Quiero cotizar: ${lista.join(', ').toLowerCase().replace('qr', 'QR')}.` : 'Quiero una cotización.',
    detalle,
  ]
    .filter(Boolean)
    .join('\n');
  window.open(`https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});
