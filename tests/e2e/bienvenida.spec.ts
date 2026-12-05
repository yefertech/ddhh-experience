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
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Diferentes')
    await expect(page.locator('.mascot-frame img')).toHaveAttribute('data-variant', 'photo')
    await expect.poll(() => page.locator('.mascot-frame img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
    await assertFit()
    await page.getByRole('button', { name: 'Comenzar experiencia' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Libres.')
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
    await assertFit()
    await page.getByRole('button', { name: 'Volver al inicio' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Diferentes')
  })
}

test('control de movimiento y navegación', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Pausar animaciones' }).click()
  await expect(page.locator('main')).toHaveAttribute('data-motion', 'off')
  await page.getByRole('button', { name: 'Activar animaciones' }).click()
  await expect(page.locator('main')).toHaveAttribute('data-motion', 'on')
  await page.getByRole('button', { name: 'Introducción', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Libres.')
})
