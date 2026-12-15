import Seo from './Seo.jsx';
import PhotoFrame from './PhotoFrame.jsx';

export function PublicPage({ title, description, path, children }) {
  return (
    <>
      <Seo title={`${title} | Smart Campus Services`} description={description} path={path} />
      {children}
    </>
  );
}

export function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="page-hero bg-gradient-to-b from-mint to-canvas py-16 md:py-24">
      <div className="page-x">
        {eyebrow && (
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-secondary">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-4xl text-4xl leading-tight md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-muted">{description}</p>
        {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
      </div>
    </section>
  );
}

export function PageSection({ eyebrow, title, description, children, tone = 'white' }) {
  const background = tone === 'mint' ? 'bg-mint' : tone === 'canvas' ? 'bg-canvas' : 'bg-white';

  return (
    <section className={`section ${background}`}>
      <div className="page-x">
        {eyebrow && (
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-secondary">
            {eyebrow}
          </p>
        )}
        {title && <h2 className="max-w-3xl text-3xl leading-tight md:text-5xl">{title}</h2>}
        {description && (
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-muted">{description}</p>
        )}
        {children && <div className={title || description || eyebrow ? 'mt-10' : ''}>{children}</div>}
      </div>
    </section>
  );
}

export function InfoCard({ title, children, eyebrow, image, imageAlt }) {
  return (
    <article className="h-full border border-line bg-white p-6 shadow-sm">
      {image && (
        <PhotoFrame
          src={image}
          alt={imageAlt || title}
          className="-mx-6 -mt-6 mb-5 aspect-[16/10]"
        />
      )}
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-secondary">
          {eyebrow}
        </p>
      )}
      <h3 className="text-xl">{title}</h3>
      <div className="mt-3 text-sm leading-relaxed text-ink-muted">{children}</div>
    </article>
  );
}

export function BulletList({ items }) {
  return (
    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
