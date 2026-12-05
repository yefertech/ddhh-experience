import { test, expect } from '@playwright/test'

const viewports = [
  { width: 320, height: 568 }, { width: 360, height: 640 },
  { width: 390, height: 844 }, { width: 430, height: 932 },
  { width: 844, height: 390 }, { width: 768, height: 1024 },
  { width: 1366, height: 768 }, { width: 1920, height: 1080 },
]

for (const viewport of viewports) {
  test('escenas dentro de pantalla ' + viewport.width + 'x' + viewport.height, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    const assertFit = async () => {
      const sizes = await page.evaluate(() => {
        const selectors = ['.experience-header', '.headline', '.scene-description', '.primary-action', '.scene-art', '.experience-footer']
        return { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight,
          bounds: selectors.map(selector => {
            const r = document.querySelector(selector)!.getBoundingClientRect()
            return { selector, left: r.left, right: r.right, top: r.top, bottom: r.bottom }
          }) }
      })
      expect(sizes.width).toBeLessThanOrEqual(viewport.width + 1)
      expect(sizes.height).toBeLessThanOrEqual(viewport.height + 1)
      for (const b of sizes.bounds) {
        expect(b.left, b.selector).toBeGreaterThanOrEqual(-1)
        expect(b.top, b.selector).toBeGreaterThanOrEqual(-1)
        expect(b.right, b.selector).toBeLessThanOrEqual(viewport.width + 1)
        expect(b.bottom, b.selector).toBeLessThanOrEqual(viewport.height + 1)
      }
    }
    await expect(page.getByRole('heading', { level: 1 })).toContainText('bienvenida al')
    await expect(page.locator('.mascot-frame img')).toHaveAttribute('data-variant', 'photo')
    await expect.poll(() => page.locator('.mascot-frame img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
    await expect(page.getByText('Alcaldía Municipal de Gachetá', { exact: true })).toHaveCount(0)
    await expect(page.getByText('EL PODER ES PARA SERVIR', { exact: true })).toHaveCount(0)
    await expect(page.locator('.scene-count, .replay-control, .eyebrow, .eyebrow-dot')).toHaveCount(0)
    await expect(page.locator('.welcome-message')).toContainText('Diferentes historias. Los mismos derechos.')
    await expect(page.locator('.ambient-field')).toHaveAttribute('aria-hidden', 'true')
    await expect(page.locator('.ambient-blob')).toHaveCount(4)
    await expect(page.locator('.ambient-blob').first()).toHaveCSS('animation-name', 'none')
    await assertFit()
    await page.getByRole('button', { name: 'Continuar a la historia' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Todo comenzó')
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
    await expect(page.locator('[data-history-years]')).toHaveText('78')
    await expect(page.locator('[data-history-article]')).toHaveCount(30)
    await expect(page.locator('.history-axis')).toHaveCSS('animation-name', 'none')
    await expect(page.getByText('10 de diciembre de 1948', { exact: true })).toBeVisible()
    await assertFit()
    await page.getByRole('button', { name: 'Volver al inicio' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('bienvenida al')
  })
}

test('control de movimiento y navegación', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Pausar animaciones' }).click()
  await expect(page.locator('main')).toHaveAttribute('data-motion', 'off')
  await expect(page.locator('.ambient-blob').first()).toHaveCSS('animation-name', 'none')
  await page.getByRole('button', { name: 'Activar animaciones' }).click()
  await expect(page.locator('main')).toHaveAttribute('data-motion', 'on')
  await expect(page.locator('.ambient-blob').first()).toHaveCSS('animation-name', 'ambient-drift')
  await expect(page.locator('.ambient-color').first()).toHaveCSS('animation-name', 'ambient-chroma')
  await page.getByRole('button', { name: 'Historia', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Todo comenzó')
})

test('navegación vertical mediante teclado, rueda y gestos', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const heading = page.getByRole('heading', { level: 1 })
  await expect(heading).toBeVisible()
  await heading.focus()
  await expect(heading).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(page.locator('main')).toHaveAttribute('data-scene', 'intro')
  await page.keyboard.press('ArrowUp')
  await expect(page.locator('main')).toHaveAttribute('data-scene', 'welcome')
  await page.mouse.move(195, 360)
  await page.mouse.wheel(0, 120)
  await expect(page.locator('main')).toHaveAttribute('data-scene', 'intro')
  await page.locator('.scene').dispatchEvent('pointerdown', { pointerType: 'touch', pointerId: 1, isPrimary: true, clientX: 180, clientY: 200 })
  await page.locator('.scene').dispatchEvent('pointerup', { pointerType: 'touch', pointerId: 1, isPrimary: true, clientX: 180, clientY: 360 })
  await expect(page.locator('main')).toHaveAttribute('data-scene', 'welcome')
  await page.locator('.scene').dispatchEvent('pointerdown', { pointerType: 'touch', pointerId: 2, isPrimary: true, clientX: 180, clientY: 360 })
  await page.locator('.scene').dispatchEvent('pointerup', { pointerType: 'touch', pointerId: 2, isPrimary: true, clientX: 180, clientY: 200 })
  await expect(page.locator('main')).toHaveAttribute('data-scene', 'intro')
})

test('apertura cinematográfica antes de la coreografía y solo una vez por carga', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const main = page.locator('main')
  await expect(main).toHaveAttribute('data-opening', 'true')
  await expect(page.locator('.opening-curtain')).toHaveCount(1)
  await expect(page.locator('.scene')).toHaveCSS('visibility', 'hidden')
  await expect(page.locator('.word-mask > span').first()).toHaveCSS('animation-name', 'none')
  await expect(main).toHaveAttribute('data-opening', 'false')
  await expect(page.locator('.opening-curtain')).toHaveCount(0)
  await expect(page.locator('.word-mask > span').first()).toHaveCSS('animation-name', 'word-rise')
  await page.getByRole('button', { name: 'Continuar a la historia' }).click()
  await page.getByRole('button', { name: 'Volver al inicio' }).click()
  await expect(page.locator('.opening-curtain')).toHaveCount(0)
  await page.reload()
  await expect(main).toHaveAttribute('data-opening', 'true')
  await page.keyboard.press('Escape')
  await expect(main).toHaveAttribute('data-opening', 'false')
})

test('la preferencia de movimiento reducido omite el telón', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('main')).toHaveAttribute('data-opening', 'false')
  await expect(page.locator('.opening-curtain')).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('historia construida por etapas y contador animado', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await expect(page.locator('main')).toHaveAttribute('data-opening', 'false')
  await page.getByRole('button', { name: 'Continuar a la historia' }).click()
  await expect(page.getByRole('heading', { name: 'Todo comenzó hace 78 años.' })).toBeVisible()
  await expect(page.locator('.history-axis')).toHaveCSS('animation-name', 'history-trace')
  await expect(page.locator('.history-paper')).toHaveCSS('animation-delay', '1.51s')
  await expect(page.locator('[data-history-article="1"]')).toHaveCSS('animation-delay', '2.25s')
  await expect(page.locator('[data-history-article="30"]')).toHaveCSS('animation-delay', '3.642s')
  await expect(page.locator('[data-history-years]')).toHaveText('78')
  await expect(page.locator('.history-copy-line').last()).toHaveCSS('opacity', '1')
  await page.getByRole('button', { name: 'Pausar animaciones' }).click()
  await expect(page.locator('.history-axis')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('[data-history-years]')).toHaveText('78')
  await page.getByRole('button', { name: 'Volver al inicio' }).click()
  await expect(page.locator('.opening-curtain')).toHaveCount(0)
  await expect(page.locator('.history-artwork')).toHaveCount(0)
  await expect(page.locator('.eyebrow, .eyebrow-dot')).toHaveCount(0)
})
