/* eslint-disable @next/next/no-img-element */
/** Site photography, saved at two widths in public/photos. Stock from Pexels; the people are models, not members. */
export function Photo({ name, alt, sizes = "100vw", position, priority = false }: { name: string; alt: string; sizes?: string; position?: string; priority?: boolean }) {
  return (
    <img
      className="photo"
      src={`/photos/${name}-900.webp`}
      srcSet={`/photos/${name}-900.webp 900w, /photos/${name}-2000.webp 2000w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
