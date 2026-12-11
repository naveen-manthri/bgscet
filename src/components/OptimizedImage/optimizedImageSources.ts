type PictureAssetMap = Record<string, string>

const pictureAssets = import.meta.glob(
  '/src/assets/**/*.{jpg,jpeg,png,avif,webp}',
  { eager: true, query: '?url', import: 'default' },
) as PictureAssetMap

const optimizedBySource = new Map<string, { avif?: string; webp?: string }>()
const sourceByUrl = new Map<string, string>()

for (const [assetPath, assetUrl] of Object.entries(pictureAssets)) {
  const extension = assetPath.slice(assetPath.lastIndexOf('.') + 1).toLowerCase()
  if (extension === 'jpg' || extension === 'jpeg' || extension === 'png') {
    sourceByUrl.set(assetUrl, assetPath)
  }
}

export function getOptimizedImageSources(src: string) {
  return optimizedBySource.get(src)
}

for (const [sourceUrl, sourcePath] of sourceByUrl) {
  const basename = sourcePath.slice(0, sourcePath.lastIndexOf('.'))
  const avifUrl = pictureAssets[`${basename}.avif`]
  const webpUrl = pictureAssets[`${basename}.webp`]
  if (avifUrl || webpUrl) optimizedBySource.set(sourceUrl, { avif: avifUrl, webp: webpUrl })
}
