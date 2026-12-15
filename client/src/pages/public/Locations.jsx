import Button from '../../components/common/Button.jsx';
import { InfoCard, PageHero, PageSection, PublicPage } from '../../components/common/PublicPage.jsx';

export default function Locations() {
  const description = 'Smart Campus Services is based in Chennai and accepts rental enquiries across India, subject to location, availability and feasibility.';

  return (
    <PublicPage title="Electric Buggy Rental Locations" description={description} path="/locations">
      <PageHero
        eyebrow="Locations We Serve"
        title="From Chennai to Destinations Across India."
        description="Smart Campus Services is based in Chennai, Tamil Nadu, and accepts electric buggy and golf cart rental enquiries from customers across India. Vehicle arrangements, transportation and logistics depend on your destination and requirements."
      />
      <PageSection title="Where Do You Need the Vehicles?" tone="canvas">
        <div className="grid gap-5 lg:grid-cols-3">
          <InfoCard title="Local: Chennai" eyebrow="Within 50 km">
            <p>We coordinate local rental enquiries within our defined operating radius of 50 km from Chennai, subject to vehicle availability and operational requirements.</p>
            <Button to="/quote" variant="secondary" className="mt-6">Get a Chennai Rental Quote</Button>
          </InfoCard>
          <InfoCard title="Outstation: Tamil Nadu" eyebrow="Beyond local radius">
            <p>For destinations elsewhere in Tamil Nadu, we review vehicle transportation and rental arrangements. Transportation costs and final pricing depend on distance, logistics and availability.</p>
            <Button to="/quote" variant="secondary" className="mt-6">Enquire for Outstation Rentals</Button>
          </InfoCard>
          <InfoCard title="Interstate: Beyond Tamil Nadu" eyebrow="Individual assessment">
            <p>For other states, we assess vehicle sourcing and transportation through our network based on location and operational feasibility. Pricing and availability are confirmed after review.</p>
            <Button to="/quote" variant="secondary" className="mt-6">Discuss Interstate Requirements</Button>
          </InfoCard>
        </div>
      </PageSection>
      <PageSection title="How We Classify Locations.">
        <div className="grid gap-4 md:grid-cols-3">
          <p className="border border-line bg-white p-5 text-ink-muted"><strong className="text-brand">Local:</strong> Within a 50 km radius of Chennai.</p>
          <p className="border border-line bg-white p-5 text-ink-muted"><strong className="text-brand">Outstation:</strong> Beyond the defined Chennai operating radius, within Tamil Nadu.</p>
          <p className="border border-line bg-white p-5 text-ink-muted"><strong className="text-brand">Interstate:</strong> Outside Tamil Nadu.</p>
        </div>
      </PageSection>
      <PageSection title="Not Sure Whether We Can Serve Your Location?" description="Share your destination, rental dates and vehicle requirements. Our team will review the location and confirm whether a suitable arrangement can be made." tone="mint">
        <Button to="/quote">Check Location Availability</Button>
      </PageSection>
    </PublicPage>
  );
}
