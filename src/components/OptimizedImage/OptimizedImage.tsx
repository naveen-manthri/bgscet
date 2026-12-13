import { memo, useEffect, useRef, useState, type ImgHTMLAttributes } from 'react'
import { getOptimizedImageSources } from './optimizedImageSources'
import './OptimizedImage.css'

export type OptimizedImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
  src: string
  alt: string
  sizes?: string
  avifSrcSet?: string
  webpSrcSet?: string
  pictureClassName?: string
  skeletonShape?: 'square' | 'rectangle' | 'circle'
  skeletonClassName?: string
}

function OptimizedImageComponent({
  src,
  alt,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  width,
  height,
  sizes,
  className,
  onLoad,
  onError,
  avifSrcSet,
  webpSrcSet,
  pictureClassName,
  srcSet,
  skeletonShape = 'square',
  skeletonClassName,
  ...imgProps
}: OptimizedImageProps) {
  const [loadState, setLoadState] = useState({ src, loaded: false, failed: false })
  const [formatState, setFormatState] = useState<{ src: string; attempt: 'avif' | 'webp' | 'original' }>({ src, attempt: 'avif' })
  const imageRef = useRef<HTMLImageElement>(null)
  const pictureRef = useRef<HTMLPictureElement>(null)
  const currentSrcRef = useRef(src)
  const formats = getOptimizedImageSources(src)
  const loaded = loadState.src === src && loadState.loaded
  const failed = loadState.src === src && loadState.failed
  const formatAttempt = formatState.src === src ? formatState.attempt : 'avif'
  const stateClass = failed ? 'optimized-image--failed' : loaded ? 'optimized-image--loaded' : 'optimized-image--loading'

  useEffect(() => {
    currentSrcRef.current = src

    const image = imageRef.current
    if (image?.complete && image.naturalWidth > 0) {
      const completeImage = async () => {
        try {
          await image.decode()
        } catch {
          if (image.naturalWidth === 0) return
        }
        if (currentSrcRef.current === src && image.naturalWidth > 0) {
          setLoadState({ src, loaded: true, failed: false })
        }
      }
      void completeImage()
    }
  }, [src])

  useEffect(() => {
    const picture = pictureRef.current
    if (!picture) return

    let timeoutId: number | undefined
    let observer: IntersectionObserver | undefined

    const startTimeout = () => {
      if (timeoutId !== undefined) return
      timeoutId = window.setTimeout(() => {
        if (currentSrcRef.current === src) {
          setLoadState((current) => current.src === src
            ? { src, loaded: current.loaded, failed: current.failed || !current.loaded }
            : { src, loaded: false, failed: true })
        }
      }, 30_000)
    }

    if (loading === 'eager') {
      startTimeout()
    } else if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) startTimeout()
        },
        { rootMargin: '300px 0px' },
      )
      observer.observe(picture)
    }

    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
      observer?.disconnect()
    }
  }, [src, loading, loaded])

  return (
    <picture
      ref={pictureRef}
      className={[ 'optimized-image', stateClass,  `optimized-image--skeleton-${skeletonShape}`,
        `skeleton-${skeletonShape}`, skeletonClassName,
        pictureClassName, ].filter(Boolean).join(' ')} aria-busy={!loaded && !failed} >
      {formatAttempt === 'avif' && formats?.avif && <source type="image/avif" srcSet={avifSrcSet ?? formats.avif} sizes={sizes} />}
      {formatAttempt === 'webp' && formats?.webp && <source type="image/webp" srcSet={webpSrcSet ?? formats.webp} sizes={sizes} />}
      <img
        {...imgProps}
        key={`${src}-${formatAttempt}`}
        ref={imageRef}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        width={width}
        height={height} className={['optimized-image__img', stateClass, className].filter(Boolean).join(' ')}
        onLoad={(event) => {
          const image = event.currentTarget
          void (async () => {
            try {
              await image.decode()
            } catch {
              if (image.naturalWidth === 0) return
            }
            if (currentSrcRef.current === src && image.naturalWidth > 0) {
              setLoadState({ src, loaded: true, failed: false })
              onLoad?.(event)
            }
          })()
        }}
        onError={(event) => {
          if (currentSrcRef.current !== src) return

          if (formatAttempt === 'avif' && formats?.avif && formats.webp) {
            setLoadState({ src, loaded: false, failed: false })
            setFormatState({ src, attempt: 'webp' })
            return
          }
          if (formatAttempt === 'avif' && formats?.avif) {
            setLoadState({ src, loaded: false, failed: false })
            setFormatState({ src, attempt: 'original' })
            return
          }
          if (formatAttempt === 'webp' && formats?.webp) {
            setLoadState({ src, loaded: false, failed: false })
            setFormatState({ src, attempt: 'original' })
            return
          }

          setLoadState({ src, loaded: false, failed: true })
          onError?.(event)
        }}
      />
      {failed && (
        <span className="optimized-image__fallback" role="img" aria-label={`${alt} unavailable`}>
          {alt}
        </span>
      )}
    </picture>
  )
}

export const OptimizedImage = memo(OptimizedImageComponent)
export default OptimizedImage
