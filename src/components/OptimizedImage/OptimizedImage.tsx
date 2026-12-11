import { memo, useState, type ImgHTMLAttributes } from 'react'
import { getOptimizedImageSources } from './optimizedImageSources'
import './OptimizedImage.css'

export type OptimizedImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
  src: string
  alt: string
  sizes?: string
  avifSrcSet?: string
  webpSrcSet?: string
  pictureClassName?: string
}

function OptimizedImageComponent({
  src,
  alt,
  loading = 'lazy',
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
  ...imgProps
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const formats = getOptimizedImageSources(src)
  const stateClass = failed ? 'optimized-image--failed' : loaded ? 'optimized-image--loaded' : 'optimized-image--loading'
  return (
    <picture className={['optimized-image', pictureClassName].filter(Boolean).join(' ')}>
      {formats?.avif && <source type="image/avif" srcSet={avifSrcSet ?? formats.avif} sizes={sizes} />}
      {formats?.webp && <source type="image/webp" srcSet={webpSrcSet ?? formats.webp} sizes={sizes} />}
      <img
        {...imgProps}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        width={width}
        height={height}
        className={['optimized-image__img', stateClass, className].filter(Boolean).join(' ')}
        onLoad={(event) => {
          setLoaded(true)
          setFailed(false)
          onLoad?.(event)
        }}
        onError={(event) => {
          setFailed(true)
          onError?.(event)
        }}
      />
    </picture>
  )
}

export const OptimizedImage = memo(OptimizedImageComponent)
export default OptimizedImage
