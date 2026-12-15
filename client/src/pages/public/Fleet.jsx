import Button from '../../components/common/Button.jsx';
import { InfoCard, PageHero, PageSection, PublicPage } from '../../components/common/PublicPage.jsx';

const vehicles = [
  {
    title: '4-Seater Electric Buggy',
    description: 'A compact passenger transportation option suitable for guest movement and internal mobility across smaller spaces and event venues.',
    suitable: 'Weddings, resorts, residential communities and visitor transportation.',
    image: '/4seat.png',
    imageAlt: 'Passenger buggy photographed on a residential street',
  },
  {
    title: '6-Seater Electric Buggy',
    description: 'A higher-capacity passenger configuration designed for locations that require transportation for larger groups.',
    suitable: 'Large events, hospitality properties, corporate campuses and residential communities.',
    image: '/6seat.png',
    imageAlt: 'Side view of an electric passenger buggy',
  },
  {
    title: '8-Seater Electric Buggy',
    description: 'Additional seating configurations may be arranged for larger passenger groups, subject to vehicle availability.',
    suitable: 'Large-scale events, expansive campuses and customized transportation requirements.',
    image: '/8seat.png',
    imageAlt: 'Extended electric passenger buggy with multiple rows of seating',
  },
];

export default function Fleet() {
  const description = 'Explore electric buggy and golf cart seating configurations, subject to availability and operational confirmation.';

  return (
    <PublicPage title="Our Electric Buggy Fleet" description={description} path="/fleet">
      <PageHero
        eyebrow="Our Fleet"
        title="Explore Our Electric Buggy Fleet."
        description="Discover electric passenger buggy and golf cart configurations for events, hospitality spaces, campuses and large properties. We help arrange suitable vehicles based on your requirements and availability."
      />
      <PageSection title="Find the Right Seating Configuration." description="Tell us how many passengers you need to move, where you need the vehicles and when you need them.">
        <div className="grid gap-5 md:grid-cols-3">
          {vehicles.map((vehicle) => (
            <InfoCard key={vehicle.title} title={vehicle.title} image={vehicle.image} imageAlt={vehicle.imageAlt}>
              <p>{vehicle.description}</p>
              <p className="mt-4"><strong className="text-ink">Suitable for:</strong> {vehicle.suitable}</p>
              <Button to="/quote" variant="secondary" className="mt-6">Enquire About This Vehicle</Button>
            </InfoCard>
          ))}
        </div>
      </PageSection>
      <PageSection title="A Flexible Approach to Vehicle Sourcing." description="Smart Campus Services coordinates a combination of its own vehicles and partner-arranged vehicles. This helps us review requirements by seating capacity, quantity, destination and availability. All arrangements are subject to operational confirmation." tone="canvas" />
      <PageSection title="Not Sure Which Vehicle You Need?" description="Tell us your passenger count, location and rental requirements. We’ll help identify suitable configurations to discuss." tone="mint">
        <Button to="/quote">Get Instant Quote</Button>
      </PageSection>
    </PublicPage>
  );
}
