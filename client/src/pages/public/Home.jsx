import { ArrowRight, CalendarCheck, MapPin, Users } from 'lucide-react';
import Button from '../../components/common/Button.jsx';
import DeploymentCards from '../../components/common/DeploymentCards.jsx';
import PhotoFrame from '../../components/common/PhotoFrame.jsx';
import { InfoCard, PageSection, PublicPage } from '../../components/common/PublicPage.jsx';
import { deployments } from '../../data/deployments.js';
import { config, whatsappLink } from '../../utils/config.js';

const services = [
  ['Wedding & Event Mobility', 'Help guests move between entrances, parking areas and event spaces.'],
  ['Resorts & Hotels', 'Arrange convenient internal transportation across hospitality properties.'],
  ['Residential Communities', 'Support movement for residents, visitors and facility operations.'],
  ['Corporate Campuses', 'Coordinate internal transportation for employees and visitors.'],
  ['Industrial Facilities', 'Arrange passenger mobility for large operational premises.'],
  ['Temples & Visitor Destinations', 'Support visitor movement at public and institutional locations.'],
  ['Customized Rentals', 'Discuss your location, vehicle quantity and rental duration with our team.'],
];

const advantages = [
  ['Flexible Rental Arrangements', 'Choose a duration based on your event or operational requirements.'],
  ['Vehicle & Logistics Coordination', 'We coordinate transportation and driver requirements around your location.'],
  ['Multiple Seating Options', 'Explore configurations based on passenger needs and availability.'],
  ['Personalized Quotations', 'Pricing is reviewed against quantity, duration, location and logistics.'],
];

const steps = [
  ['01', 'Share Your Requirements', 'Tell us the destination, vehicle quantity and rental dates.'],
  ['02', 'Receive an Estimate', 'Get an indicative estimate; transportation is considered separately.'],
  ['03', 'Discuss the Details', 'We review the enquiry, check availability and coordinate arrangements.'],
  ['04', 'Confirm Your Rental', 'Booking is confirmed only after availability, logistics and final pricing are agreed.'],
];

export default function Home() {
  const wa = whatsappLink();
  const description = 'Electric buggy and golf cart rental solutions for events, hospitality, residential communities and large campuses.';

  return (
    <PublicPage title="Electric Buggy & Golf Cart Rentals in Chennai" description={description} path="/">
      <section className="home-hero relative overflow-hidden bg-gradient-to-b from-mint to-canvas">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand-accent/20 blur-3xl" aria-hidden="true" />
        <div className="page-x relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-accent/60 bg-white px-4 py-1.5 text-sm text-brand-secondary">
              <span className="h-2 w-2 rounded-full bg-brand-accent" />
              <span>Electric buggy/Golf cart rentals!</span>
            </p>
            <h1 className="mt-7 text-5xl leading-[1.04] md:text-7xl">{config.tagline}</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted">
              Make every journey more comfortable with reliable electric buggy and golf cart rental solutions.
              From weddings and resorts to residential communities and corporate campuses, we help move
              your guests, visitors and teams with ease.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button to="/quote" className="px-7 py-3.5">Get Instant Quote <ArrowRight size={16} /></Button>
              <Button to="/fleet" variant="secondary" className="bg-white px-7 py-3.5">Explore Our Fleet</Button>
            </div>
            <p className="mt-6 text-sm text-ink-muted">Based in Chennai. Rental enquiries accepted across India.</p>
          </div>
          <div className="relative lg:col-span-6">
            <PhotoFrame
              src="/12.png"
              alt="Covered electric passenger buggy carrying guests along a landscaped campus road"
              loading="eager"
              className="aspect-[4/5] w-full rounded-t-[7rem] sm:aspect-square lg:aspect-[4/5]"
              imageClassName="object-center"
            />
            <div className="absolute -bottom-5 left-4 border border-line bg-white px-5 py-4 shadow-lift sm:-left-6">
              <p className="font-display text-lg text-brand">Flexible rental arrangements</p>
              <p className="text-sm text-ink-muted">Availability is confirmed for each enquiry</p>
            </div>
          </div>
        </div>
      </section>

      <PageSection eyebrow="Who We Are" title="Moving People. Making Every Journey Easier." description="At Smart Campus Services, we arrange electric buggy and golf cart rentals to make transportation within large spaces simpler, more convenient and comfortable.">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-3xl leading-relaxed text-ink-muted">
            From welcoming guests at a wedding to supporting everyday mobility across a resort or campus,
            we work with you to understand the requirement, identify suitable vehicle configurations and
            coordinate transportation and driver arrangements where needed.
          </p>
          <Button to="/about" variant="secondary">Discover Our Company</Button>
        </div>
      </PageSection>

      <PageSection eyebrow="What We Do" title="One Mobility Solution. Multiple Possibilities." description="Every location has different transportation requirements. We arrange electric buggies and golf carts for events, resorts, communities, corporate campuses, industrial sites and visitor destinations." tone="canvas">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, text]) => <InfoCard key={title} title={title}>{text}</InfoCard>)}
        </div>
        <Button to="/services" variant="secondary" className="mt-8">Explore All Services</Button>
      </PageSection>

      <PageSection eyebrow="Our Fleet" title="The Right Ride for Every Requirement." description="Explore passenger buggy and golf cart configurations. Vehicle models, specifications and availability are subject to confirmation.">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ['6-Seater Electric Buggy', 'A compact passenger configuration for guest movement and internal mobility.', '/2.jpeg'],
            ['8-Seater Electric Buggy', 'A higher-capacity option for larger groups and busy locations.', '/6.jpeg'],
            ['Larger Seating Configurations', 'Additional configurations may be arranged, subject to availability.', '/10.jpeg'],
          ].map(([title, text, image]) => (
            <InfoCard key={title} title={title} image={image} imageAlt="Electric passenger buggy from the Smart Campus Services fleet">
              {text}
            </InfoCard>
          ))}
        </div>
        <Button to="/fleet" variant="secondary" className="mt-8">Explore Our Fleet</Button>
      </PageSection>

      <PageSection eyebrow="The Smart Campus Advantage" title="More Than Just Vehicle Rentals." description="Arranging transportation involves planning, coordination and a clear understanding of your requirements." tone="mint">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map(([title, text]) => <InfoCard key={title} title={title}>{text}</InfoCard>)}
        </div>
      </PageSection>

      <PageSection title="Getting Started Is Simple." tone="canvas">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([number, title, text]) => (
            <InfoCard key={number} eyebrow={`Step ${number}`} title={title}>{text}</InfoCard>
          ))}
        </div>
      </PageSection>

      <PageSection title="Designed for Spaces That Bring People Together." description="From hospitality and residential communities to large corporate and industrial spaces, our mobility arrangements can support a variety of environments.">
        <div className="flex flex-wrap gap-3 text-sm text-brand-secondary">
          {['Weddings & Events', 'Hospitality & Resorts', 'Residential Communities', 'Corporate Campuses', 'Industrial Facilities', 'Educational Institutions'].map((industry) => (
            <span key={industry} className="rounded-full border border-brand-accent/60 bg-mint px-4 py-2">{industry}</span>
          ))}
        </div>
        <Button to="/industries" variant="secondary" className="mt-8">Discover Industries We Serve</Button>
      </PageSection>

      <PageSection eyebrow="Our Prestigious Deployments" title="Trusted Locations. Proven Mobility." description="Experience supporting industrial, commercial, hospitality and institutional locations across Tamil Nadu." tone="canvas">
        <DeploymentCards items={deployments.slice(0, 3)} />
        <p className="mt-6 text-sm text-ink-muted">
          Photos are selected from supplied company imagery and may not depict the exact named venue.
        </p>
        <Button to="/projects" variant="secondary" className="mt-8">Explore All Deployments</Button>
      </PageSection>

      <PageSection title="Based in Chennai. Ready for Enquiries Across India." description="We accept electric buggy and golf cart rental enquiries nationwide. Outstation and interstate vehicle sourcing, transportation and logistics depend on destination and operational feasibility.">
        <div className="flex items-center gap-3 text-brand-secondary"><MapPin size={20} /> Chennai, Tamil Nadu, India</div>
        <Button to="/locations" variant="secondary" className="mt-8">Explore Our Service Areas</Button>
      </PageSection>

      <PageSection title="Planning an Event or Managing a Large Space?" description="Share your requirements and receive an indicative quotation tailored to your needs." tone="mint">
        <div className="flex flex-wrap gap-4">
          <Button to="/quote">Get Instant Quote <ArrowRight size={16} /></Button>
          {wa && <Button href={wa} variant="secondary"><CalendarCheck size={16} /> Chat on WhatsApp</Button>}
          <span className="flex items-center gap-2 text-sm text-ink-muted"><Users size={16} /> Rental arrangements subject to confirmation</span>
        </div>
      </PageSection>
    </PublicPage>
  );
}
