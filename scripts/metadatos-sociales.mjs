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
        const ddhh=html.includes('data-campaign="derechos-humanos"')
        const page=ddhh?new URL('campanas/derechos-humanos/',site).href:site
        const imagePath=ddhh?'assets/social/ddhh-gacheta-2026-v2.jpg':'assets/social/experiencias.jpg'
        const image = new URL(imagePath, site).href
        const safe = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
        return {
          html: html.replaceAll('content="/'+imagePath+'"', 'content="' + safe(image) + '"'),
          tags: [
            { tag: 'link', attrs: { rel: 'canonical', href: page }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:url', content: page }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:image:secure_url', content: image }, injectTo: 'head' },
          ],
        }
      },
    },
  }
}
