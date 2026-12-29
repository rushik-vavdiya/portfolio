import { imageInfo } from '../../utils/images.js'

// Responsive image: AVIF/WebP for local files, automatic optimisation for Cloudinary uploads.
export default function Image({ src, alt, sizes = '100vw', priority = false, width, height, ...props }) {
  const info = imageInfo(src)
  const img = (
    <img
      src={info.src}
      srcSet={info.srcSet}
      sizes={info.srcSet ? sizes : undefined}
      alt={alt}
      width={info.width ?? width}
      height={info.height ?? height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
      {...props}
    />
  )
  if (!info.sources) return img
  return (
    <picture className="contents">
      {info.sources.map((s) => <source key={s.type} type={s.type} srcSet={s.srcSet} sizes={sizes} />)}
      {img}
    </picture>
  )
}
