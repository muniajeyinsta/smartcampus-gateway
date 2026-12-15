import { MapPin } from 'lucide-react';
import PhotoFrame from './PhotoFrame.jsx';

export default function DeploymentCards({ items }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((deployment) => (
        <article
          key={deployment.venue}
          className="group overflow-hidden rounded-sm border border-line bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lift"
        >
          <PhotoFrame
            src={deployment.image}
            alt={deployment.imageAlt}
            className="aspect-[16/10]"
          />
          <div className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary">
              {deployment.sector}
            </p>
            <h3 className="mt-3 text-xl leading-snug">{deployment.venue}</h3>
            {deployment.location && (
              <p className="mt-2 flex items-center gap-2 text-sm font-medium text-ink-muted">
                <MapPin size={15} aria-hidden="true" />
                {deployment.location}
              </p>
            )}
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">{deployment.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
