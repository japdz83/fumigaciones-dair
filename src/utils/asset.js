// src/utils/asset.js
// export function getAssetUrl(relativePath) {
//   return new URL(`../assets/img/${relativePath}`, import.meta.url).href
// }

const images = import.meta.glob('../assets/img/**/*', {
  eager: true,
  import: 'default'
})

console.log('Rutas detectadas por Vite:', Object.keys(images))

export function getAssetUrl(relativePath) {
  if (!relativePath) return ''
  const cleanPath = relativePath.replace(/^\/+/, '')
  const key = `../assets/img/${cleanPath}`
  const resolved = images[key]

  if (!resolved) {
    console.warn(`Imagen no encontrada para "${relativePath}" (clave buscada: "${key}")`)
  }

  return resolved || ''
}