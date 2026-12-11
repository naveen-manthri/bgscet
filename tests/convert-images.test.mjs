import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, stat, utimes, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { test } from 'node:test'
import sharp from 'sharp'

const converter = join(process.cwd(), 'scripts', 'convert-images.mjs')

async function withAssetRoot(run) {
  const temporaryDirectory = await mkdtemp(join(tmpdir(), 'bgscet-image-test-'))
  const assetRoot = join(temporaryDirectory, 'assets')
  try {
    await run(assetRoot)
  } finally {
    await rm(temporaryDirectory, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 })
  }
}

let runNumber = 0
async function runConverter(assetRoot, settings = {}) {
  const previousRoot = process.env.IMAGE_ASSET_ROOT
  const previousSettings = Object.fromEntries(Object.keys(settings).map((key) => [key, process.env[key]]))
  const output = []
  const errors = []
  const originalLog = console.log
  const originalError = console.error
  process.env.IMAGE_ASSET_ROOT = assetRoot
  Object.assign(process.env, settings)
  process.exitCode = 0
  console.log = (...values) => output.push(values.join(' '))
  console.error = (...values) => errors.push(values.join(' '))
  try {
    await import(`${pathToFileURL(converter).href}?run=${runNumber++}`)
    return { status: process.exitCode ?? 0, stdout: output.join('\n'), stderr: errors.join('\n') }
  } finally {
    console.log = originalLog
    console.error = originalError
    if (previousRoot === undefined) delete process.env.IMAGE_ASSET_ROOT
    else process.env.IMAGE_ASSET_ROOT = previousRoot
    for (const [key, value] of Object.entries(previousSettings)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
    process.exitCode = 0
  }
}

test('converts nested JPEG, JPG, and transparent PNGs; isolates failures; caches and regenerates outputs', async () => {
  await withAssetRoot(async (assetRoot) => {
    const nested = join(assetRoot, 'nested folder')
    const other = join(assetRoot, 'other')
    await mkdir(nested, { recursive: true })
    await mkdir(other, { recursive: true })
    const jpg = join(nested, 'same name.jpg')
    const jpeg = join(other, 'same name.jpeg')
    const png = join(nested, 'alpha image.png')
    const large = join(nested, 'large image.jpg')
    const corrupt = join(nested, 'broken.png')
    await sharp({ create: { width: 160, height: 100, channels: 3, background: '#1677bb' } }).jpeg().toFile(jpg)
    await sharp({ create: { width: 100, height: 160, channels: 3, background: '#bc5122' } }).jpeg().toFile(jpeg)
    await sharp({ create: { width: 80, height: 80, channels: 4, background: { r: 0, g: 150, b: 80, alpha: 0.4 } } }).png().toFile(png)
    await sharp({ create: { width: 4200, height: 2800, channels: 3, background: '#3c7799' } }).jpeg().toFile(large)
    await writeFile(corrupt, 'not a real image')
    await writeFile(join(nested, 'ignore.txt'), 'unsupported')

    const first = await runConverter(assetRoot)
    assert.equal(first.status, 0, first.stderr)
    assert.match(first.stdout, /Sources: 5; converted\/updated: 4; unchanged: 0; failed: 1/)
    for (const source of [jpg, jpeg, png, large]) {
      assert.ok((await stat(source.replace(/\.(jpe?g|png)$/i, '.avif'))).size > 0)
      assert.ok((await stat(source.replace(/\.(jpe?g|png)$/i, '.webp'))).size > 0)
    }
    const transparentWebp = await sharp(join(nested, 'alpha image.webp')).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    assert.ok(transparentWebp.data[3] > 0 && transparentWebp.data[3] < 255, 'WebP should retain PNG transparency')
    assert.equal((await readFile(jpg)).length > 0, true, 'source images must remain intact')
    assert.equal(await stat(join(nested, 'ignore.txt')).then(() => true), true)

    const second = await runConverter(assetRoot)
    assert.equal(second.status, 0, second.stderr)
    assert.match(second.stdout, /converted\/updated: 0; unchanged: 4; failed: 1/)

    await sharp({ create: { width: 200, height: 120, channels: 3, background: '#e14726' } }).jpeg().toFile(jpg + '.new')
    const replacement = await readFile(jpg + '.new')
    await writeFile(jpg, replacement)
    await rm(jpg + '.new')
    const future = new Date(Date.now() + 2_000)
    await utimes(jpg, future, future)
    await rm(join(other, 'same name.avif'))
    const third = await runConverter(assetRoot)
    assert.equal(third.status, 0, third.stderr)
    assert.match(third.stdout, /converted\/updated: 2; unchanged: 2; failed: 1/)
    assert.ok((await stat(join(other, 'same name.avif'))).size > 0, 'a missing AVIF should be regenerated')
  })
})

test('an empty or missing asset directory completes cleanly', async () => {
  await withAssetRoot(async (assetRoot) => {
    const result = await runConverter(assetRoot)
    assert.equal(result.status, 0, result.stderr)
    assert.match(result.stdout, /Sources: 0; converted\/updated: 0; unchanged: 0; failed: 0/)
  })
})

test('changing compression settings invalidates prior outputs', async () => {
  await withAssetRoot(async (assetRoot) => {
    await mkdir(assetRoot, { recursive: true })
    const source = join(assetRoot, 'settings.jpg')
    await sharp({ create: { width: 120, height: 80, channels: 3, background: '#123456' } }).jpeg().toFile(source)
    assert.equal((await runConverter(assetRoot)).status, 0)
    const changed = await runConverter(assetRoot, { IMAGE_WEBP_QUALITY: '60' })
    assert.equal(changed.status, 0, changed.stderr)
    assert.match(changed.stdout, /converted\/updated: 1; unchanged: 0; failed: 0/)
  })
})
