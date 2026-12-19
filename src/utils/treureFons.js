// Treu el fons blanc d'una imatge (p. ex. persona.png) directament al navegador.
// Només esborra el blanc que toca les vores: el blanc de dins (ulls, ulleres...) es queda.
export function treureFonsBlanc(src, llindar = 232) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const w = img.naturalWidth
      const h = img.naturalHeight
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      ctx.drawImage(img, 0, 0)

      const imatge = ctx.getImageData(0, 0, w, h)
      const px = imatge.data
      const esFons = (p) => {
        const i = p * 4
        return px[i + 3] > 0 && px[i] >= llindar && px[i + 1] >= llindar && px[i + 2] >= llindar
      }

      const fons = new Uint8Array(w * h)
      const pila = []
      const afegeix = (x, y) => {
        if (x < 0 || y < 0 || x >= w || y >= h) return
        const p = y * w + x
        if (fons[p] || !esFons(p)) return
        fons[p] = 1
        pila.push(p)
      }

      for (let x = 0; x < w; x++) { afegeix(x, 0); afegeix(x, h - 1) }
      for (let y = 0; y < h; y++) { afegeix(0, y); afegeix(w - 1, y) }
      while (pila.length) {
        const p = pila.pop()
        const x = p % w
        const y = (p / w) | 0
        afegeix(x + 1, y); afegeix(x - 1, y); afegeix(x, y + 1); afegeix(x, y - 1)
      }

      // Vora suau: els píxels clars enganxats al fons es fan mig transparents
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const p = y * w + x
          if (fons[p]) continue
          const toca =
            (x > 0 && fons[p - 1]) || (x < w - 1 && fons[p + 1]) ||
            (y > 0 && fons[p - w]) || (y < h - 1 && fons[p + w])
          if (!toca) continue
          const i = p * 4
          const m = Math.min(px[i], px[i + 1], px[i + 2])
          if (m > 170) px[i + 3] = Math.round(255 * Math.max(0, (255 - m) / 85))
        }
      }
      for (let p = 0; p < w * h; p++) if (fons[p]) px[p * 4 + 3] = 0

      ctx.putImageData(imatge, 0, 0)
      resolve(canvas.toDataURL('image/png'))
    }
    img.onerror = reject
    img.src = src
  })
}