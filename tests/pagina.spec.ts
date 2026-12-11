import { test, expect, type Page } from '@playwright/test';

for (const [w, h] of [[1920, 1080], [1440, 900], [1024, 768], [768, 1024], [390, 844], [320, 640]]) {
  test(`sin desborde ni errores a ${w}px`, async ({ page }) => {
    const errores: string[] = [];
    page.on('pageerror', (e) => errores.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/');
    const alto = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < alto; y += 400) {
      await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), y);
      await page.waitForTimeout(60);
    }
    await page.waitForLoadState('networkidle');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(w);
    const cortado = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.panel h3, .neon h2, .lamina h2, .contacto h2, .escena h2, p, .boton, .pedir, .ficha')]
        .filter((e) => !e.hidden && e.offsetWidth && (e.getBoundingClientRect().right > innerWidth + 1 || e.scrollWidth > e.clientWidth + 2))
        .map((e) => e.textContent!.trim()),
    );
    expect(cortado).toEqual([]);
    expect(await page.evaluate(() => [...document.images].filter((i) => i.closest('.visor') ? false : i.loading === 'lazy' ? i.complete && !i.naturalWidth : !i.complete || !i.naturalWidth).map((i) => i.src))).toEqual([]);
    expect(errores).toEqual([]);
  });
}

const espiar = (page: Page) =>
  page.evaluate(() => {
    (window as any).abierto = '';
    window.open = (u) => {
      (window as any).abierto = u;
      return null;
    };
  });
const enviado = async (page: Page) => decodeURIComponent(await page.evaluate(() => (window as any).abierto));
const enviar = (page: Page) => page.getByRole('button', { name: 'Enviar por WhatsApp' }).click();

test('el pedido llega armado al WhatsApp de Gio', async ({ page }) => {
  await page.goto('/');
  await espiar(page);
  await enviar(page);
  await expect(page.locator('#error-trabajo')).toBeVisible();
  await page.locator('[data-pedir="Mugs"]').click();
  await page.getByLabel('Tu nombre o el').fill('Café Luna');
  await enviar(page);
  const url = await enviado(page);
  expect(url).toContain('wa.me/573216623221');
  expect(url).toContain('soy Café Luna');
  expect(url).toContain('cotizar: mugs');
});

test('el simulador de neón pasa el nombre y el color al pedido', async ({ page }) => {
  await page.goto('/');
  await espiar(page);
  await page.getByLabel('Nombre de tu negocio').fill('La Rockola');
  await expect(page.locator('.tubo')).toHaveText('La Rockola');
  await page.getByRole('radio', { name: 'cian' }).check({ force: true });
  await expect(page.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  await page.getByRole('switch').click();
  await expect(page.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
  await page.getByRole('link', { name: 'Quiero este aviso' }).click();
  await enviar(page);
  const url = await enviado(page);
  expect(url).toContain('que diga "La Rockola" en color cian');
  expect(url).toContain('cotizar: avisos');
});

test('el catálogo abre las fotos en grande y cotiza el producto', async ({ page }) => {
  await page.goto('/');
  await espiar(page);
  const fila = page.locator('#cat-stickers');
  await fila.getByRole('button', { name: /foto 1 de/ }).click();
  const visor = page.locator('.visor');
  await expect(visor).toBeVisible();
  await expect(visor.locator('figcaption')).toHaveText(/Stickers · 1 de/);
  await page.keyboard.press('ArrowRight');
  await expect(visor.locator('figcaption')).toHaveText(/Stickers · 2 de/);
  await expect.poll(() => visor.locator('img').evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(visor).toBeHidden();
  await fila.getByRole('link', { name: 'Cotizar' }).click();
  await enviar(page);
  const url = await enviado(page);
  expect(url).toContain('cotizar: stickers');
});
