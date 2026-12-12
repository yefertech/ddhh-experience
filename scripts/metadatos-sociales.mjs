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
  const site = productionUrl(configured, deployed, 'https://ddhh-experience.netlify.app/')
  return {
    name: 'identidad-social-narrux',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (!site) return html
        const slug=html.match(/<html\b[^>]*\bdata-campaign="([a-z0-9]+(?:-[a-z0-9]+)*)"/)?.[1]
        const page=slug?new URL('campanas/'+slug+'/',site).href:site
        const imagePath=html.match(/<meta\s+property="og:image"\s+content="\/(assets\/social\/[a-zA-Z0-9._-]+)"\s*\/?>/)?.[1]
        const image=imagePath?new URL(imagePath,site).href:null
        const safe = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
        return {
          html: imagePath&&image?html.replaceAll('content="/'+imagePath+'"', 'content="' + safe(image) + '"'):html,
          tags: [
            { tag: 'link', attrs: { rel: 'canonical', href: page }, injectTo: 'head' },
            { tag: 'meta', attrs: { property: 'og:url', content: page }, injectTo: 'head' },
            { tag: 'meta', attrs: { name: 'twitter:url', content: page }, injectTo: 'head' },
            ...(image?[{ tag:'meta',attrs:{property:'og:image:secure_url',content:image},injectTo:'head' }]:[]),
          ],
        }
      },
    },
  }
}
