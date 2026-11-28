import type { ImageData } from '@/lib/view/image'

/**
 * One CMS image. Sits inside a `.photo` frame (the olive grade) that sets the shape; the image covers it.
 * `decorative` empties the alt when a caption or a link label beside it already says what it shows.
 */
export function Picture({
  image,
  sizes = '100vw',
  priority = false,
  decorative = false,
  className = '',
}: {
  image: ImageData
  sizes?: string
  priority?: boolean
  decorative?: boolean
  className?: string
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Payload already serves resized WebP sizes through srcset.
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      alt={decorative ? '' : image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={image.focal ? { objectPosition: `${image.focal.x}% ${image.focal.y}%` } : undefined}
    />
  )
}
