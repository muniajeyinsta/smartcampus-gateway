export default function PhotoFrame({
  src,
  alt,
  caption,
  className = '',
  imageClassName = '',
  loading = 'lazy',
}) {
  return (
    <figure className={`group relative overflow-hidden bg-mint ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${imageClassName}`}
      />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand/90 to-transparent px-5 pb-4 pt-12 text-sm font-medium text-white">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
