import { mkdir, readFile, readdir, stat, rename, unlink, writeFile } from 'node:fs/promises'
import { dirname, extname, join, parse } from 'node:path'
import sharp from 'sharp'

const assetRoot = process.env.IMAGE_ASSET_ROOT || join(process.cwd(), 'src', 'assets')
const settingsPath = join(assetRoot, '.image-conversion-settings.json')
const sourceExtensions = new Set(['.jpg', '.jpeg', '.png'])
const avifQuality = readSetting('IMAGE_AVIF_QUALITY', 55, 1, 100)
const webpQuality = readSetting('IMAGE_WEBP_QUALITY', 80, 1, 100)
const avifEffort = readSetting('IMAGE_AVIF_EFFORT', 4, 0, 9)
const webpEffort = readSetting('IMAGE_WEBP_EFFORT', 4, 0, 6)
const totals = { sources: 0, converted: 0, skipped: 0, failed: 0, original: 0, avif: 0, webp: 0 }
const settings = { avifQuality, webpQuality, avifEffort, webpEffort }
let settingsChanged = true
try {
  settingsChanged = JSON.stringify(JSON.parse(await readFile(settingsPath, 'utf8'))) !== JSON.stringify(settings)
} catch {
  // Missing or invalid cache metadata means outputs need to be checked and rebuilt.
}

function readSetting(name, fallback, min, max) {
  const value = Number(process.env[name] ?? fallback)
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`${name} must be an integer between ${min} and ${max}`)
  }
  return value
}

async function walk(directory) {
  let entries
  try {
    entries = await readdir(directory, { withFileTypes: true })
  } catch (error) {
    if (error.code === 'ENOENT' && directory === assetRoot) return []
    throw error
  }

  const files = []
  for (const entry of entries) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) files.push(...await walk(path))
    else if (entry.isFile() && sourceExtensions.has(extname(entry.name).toLowerCase())) files.push(path)
  }
  return files
}

async function isCurrent(sourcePath, outputPath, sourceMtime) {
  try {
    const output = await stat(outputPath)
    return output.isFile() && output.mtimeMs >= sourceMtime
  } catch {
    return false
  }
}

async function convert(sourcePath, format, quality, effort) {
  const outputPath = join(dirname(sourcePath), `${parse(sourcePath).name}.${format}`)
  const sourceStats = await stat(sourcePath)
  if (!settingsChanged && await isCurrent(sourcePath, outputPath, sourceStats.mtimeMs)) return { outputPath, skipped: true }

  const temporaryPath = `${outputPath}.${process.pid}.tmp`
  try {
    let pipeline = sharp(sourcePath, { failOn: 'error', limitInputPixels: 268_402_689 }).rotate()
    pipeline = format === 'avif'
      ? pipeline.avif({ quality, effort })
      : pipeline.webp({ quality, effort })
    await pipeline.toFile(temporaryPath)
    await rename(temporaryPath, outputPath)
    return { outputPath, skipped: false }
  } catch (error) {
    await unlink(temporaryPath).catch(() => {})
    throw error
  }
}

function formatBytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`
}

function reduction(original, optimized) {
  if (!original) return 'n/a'
  return `${((1 - optimized / original) * 100).toFixed(1)}%`
}

const sources = (await walk(assetRoot)).sort((a, b) => a.localeCompare(b))
console.log(`Scanning ${assetRoot} (${sources.length} JPG/JPEG/PNG files)`)
console.log(`Settings: AVIF quality ${avifQuality}, effort ${avifEffort}; WebP quality ${webpQuality}, effort ${webpEffort}`)

for (const sourcePath of sources) {
  totals.sources += 1
  const relativePath = sourcePath.slice(assetRoot.length + 1)
  try {
    const originalBytes = (await stat(sourcePath)).size
    totals.original += originalBytes
    const [avif, webp] = await Promise.all([
      convert(sourcePath, 'avif', avifQuality, avifEffort),
      convert(sourcePath, 'webp', webpQuality, webpEffort),
    ])
    const avifBytes = (await stat(avif.outputPath)).size
    const webpBytes = (await stat(webp.outputPath)).size
    totals.avif += avifBytes
    totals.webp += webpBytes
    if (avif.skipped && webp.skipped) totals.skipped += 1
    else totals.converted += 1
    console.log(`${avif.skipped && webp.skipped ? 'SKIP' : 'OK  '} ${relativePath} | ${formatBytes(originalBytes)} → AVIF ${formatBytes(avifBytes)} (${reduction(originalBytes, avifBytes)}), WebP ${formatBytes(webpBytes)} (${reduction(originalBytes, webpBytes)})`)
  } catch (error) {
    totals.failed += 1
    console.error(`FAIL ${relativePath}: ${error.message}`)
  }
}

console.log('\nImage conversion report')
console.log(`Sources: ${totals.sources}; converted/updated: ${totals.converted}; unchanged: ${totals.skipped}; failed: ${totals.failed}`)
console.log(`Original total: ${formatBytes(totals.original)} | AVIF total: ${formatBytes(totals.avif)} (${reduction(totals.original, totals.avif)}) | WebP total: ${formatBytes(totals.webp)} (${reduction(totals.original, totals.webp)})`)
await mkdir(assetRoot, { recursive: true })
await writeFile(settingsPath, `${JSON.stringify(settings, null, 2)}\n`)
