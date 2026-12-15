import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import BrandLogo from '../common/BrandLogo.jsx';
import { navigationItems } from '../../config/navigation.js';
import { config } from '../../utils/config.js';

export default function Footer() {
  const rentalSolutions = [
    ['Wedding & Event Rentals', '/services'],
    ['Resort & Hotel Rentals', '/services'],
    ['Residential Rentals', '/services'],
    ['Corporate Campus Rentals', '/services'],
    ['Industrial Rentals', '/services'],
    ['Long-Term Rentals', '/services'],
  ];

  return (
    <footer className="bg-brand text-white">
      <div className="page-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="min-w-0 sm:col-span-2 lg:col-span-2">
          <BrandLogo inverse />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
            {config.tagline} Electric buggy and golf cart rental solutions for weddings, resorts,
            residential communities, corporate campuses and more.
          </p>
          <p className="mt-3 text-sm text-white/70">Based in Chennai, Tamil Nadu. Accepting rental enquiries across India.</p>
        </div>
        <div className="min-w-0">
          <h2 className="font-semibold">Quick Links</h2>
          <nav aria-label="Footer quick links" className="mt-4 grid gap-2 text-sm text-white/80">
            {navigationItems.map((item) => (
              <Link key={item.label} to={item.path ? `/${item.path}` : '/'} className="hover:text-brand-accent">{item.label}</Link>
            ))}
          </nav>
        </div>
        <div className="min-w-0">
          <h2 className="font-semibold">Rental Solutions</h2>
          <nav aria-label="Rental solutions" className="mt-4 grid gap-2 text-sm text-white/80">
            {rentalSolutions.map(([label, path]) => <Link key={label} to={path} className="hover:text-brand-accent">{label}</Link>)}
          </nav>
        </div>
        <div className="min-w-0">
          <h2 className="font-semibold">Get in Touch</h2>
          <div className="mt-4 space-y-2 text-sm text-white/80">
            <p>Phone / WhatsApp: <a href={`tel:${config.phone.replace(/\s/g, '')}`} className="hover:text-brand-accent">{config.phone}</a></p>
            <p>Email: <a href={`mailto:${config.email}`} className="break-all hover:text-brand-accent">{config.email}</a></p>
            <p>smartcampusservices.com</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="page-x flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-semibold">Need Electric Buggy Rentals?</p>
            <p className="mt-1 text-sm text-white/70">Let’s make your next journey easier.</p>
          </div>
          <Button to="/quote" variant="light">Get Instant Quote</Button>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        Copyright © {new Date().getFullYear()} {config.brand}. All Rights Reserved.
      </div>
    </footer>
  );
}
