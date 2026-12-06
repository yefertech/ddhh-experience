// Los rastreadores sociales leen el HTML inicial, no la aplicación React.
export function productionUrl(...candidates) {
  for (const value of candidates) {
    if (!value) continue
    try {
      const url = new URL(value.trim())
      if (url.protocol !== 'https:' || url.username || url.password ||
          !url.hostname.includes('.') || /^\d+\.\d+\.\d+\.\d+$/.test(url.hostname) ||
          /\.(localhost|local|internal|test|invalid)$/.test(url.hostname) ||
          url.hostname.includes('--')) continue
      url.hash = ''; url.search = ''
      if (!url.pathname.endsWith('/')) url.pathname += '/'
      return url.href
    } catch { /* probar el siguiente valor */ }
  }
  return null
}

export function socialMetadata(configured, deployed) {
  const site = productionUrl(configured, deployed)
  return {
    name: 'identidad-social-ddhh',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (!site) return html
        const image = new URL('assets/social/ddhh-gacheta-2026-v2.jpg', site).href
        const safe = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
        return {
          html: html.replaceAll('content="/assets/social/ddhh-gacheta-2026-v2.jpg"', 'content="' + safe(image) + '"'),
          tags: [
            { tag: 'link', attrs: { rel: 'canonical', href: site }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:url', content: site }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:image:secure_url', content: image }, injectTo: 'head' },
          ],
        }
      },
    },
  }
}
