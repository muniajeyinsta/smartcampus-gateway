import { config } from '../../utils/config.js';

export default function BrandLogo({ inverse = false }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 sm:gap-3">
      <img
        src="/logo.png"
        alt=""
        className={`h-[92px] w-[116px] shrink-0 object-contain sm:h-[108px] sm:w-[132px] ${inverse ? 'brightness-0 invert' : ''}`}
      />
      <span className={`whitespace-nowrap font-display text-base font-semibold sm:text-lg lg:text-base xl:text-lg ${inverse ? 'text-white' : 'text-brand'}`}>
        {config.brand}
      </span>
    </span>
  );
}
