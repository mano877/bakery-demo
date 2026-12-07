import type { ImgHTMLAttributes } from 'react';

interface PhotoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  /** File name in public/images without extension. A "-sm" version sits beside each one. */
  name: string;
  alt: string;
  /** Load eagerly, for images visible on first paint. */
  priority?: boolean;
}

export function Photo({ name, alt, priority, sizes = '(min-width: 1024px) 33vw, 50vw', className = '', ...rest }: PhotoProps) {
  return (
    <img
      src={`/images/${name}.webp`}
      srcSet={`/images/${name}-sm.webp 720w, /images/${name}.webp 1600w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
      {...rest}
    />
  );
}
