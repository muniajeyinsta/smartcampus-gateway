import { config } from '../../utils/config.js';

export default function BrandLogo({ inverse = false }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="relative block h-[68px] w-24 shrink-0 overflow-hidden rounded-md border border-line bg-white">
        <img
          src="/logo.png"
          alt=""
          className="absolute left-1/2 top-[-28px] w-[150px] max-w-none -translate-x-1/2 object-cover"
        />
      </span>
      <span className={`font-display text-lg font-semibold ${inverse ? 'text-white' : 'text-brand'}`}>
        {config.brand}
      </span>
    </span>
  );
}
