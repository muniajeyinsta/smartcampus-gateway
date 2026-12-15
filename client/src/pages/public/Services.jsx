import Button from '../../components/common/Button.jsx';
import { BulletList, InfoCard, PageHero, PageSection, PublicPage } from '../../components/common/PublicPage.jsx';

const services = [
  {
    title: 'Wedding & Event Rentals',
    heading: 'Make Every Guest Feel Welcome.',
    description: 'Help guests move between entrances, parking areas, ceremony spaces and reception venues at weddings and large events.',
    idealFor: ['Weddings and receptions', 'Destination weddings', 'Corporate events', 'Exhibitions and large gatherings', 'Private celebrations'],
    image: '/4.jpeg',
    imageAlt: 'Electric passenger buggy decorated with flowers at an event venue',
  },
  {
    title: 'Resort & Hotel Rentals',
    heading: 'Better Guest Experiences Begin with Better Mobility.',
    description: 'Coordinate electric buggy transportation for guests across large resorts, hotels and hospitality properties. Our deployments include guest movement support at Kaldan Samudhra Palace and Sheraton Grand Chennai Resort & Spa in Mahabalipuram.',
    idealFor: ['Large resorts', 'Hotels and holiday properties', 'Hospitality campuses', 'Guest transportation'],
    image: '/3.jpeg',
    imageAlt: 'Electric passenger buggy parked outdoors',
  },
  {
    title: 'Apartment & Residential Rentals',
    heading: 'Convenient Mobility Within Your Community.',
    description: 'Support internal movement for residents, visitors and facility operations across gated communities and residential townships, including integrated environments such as Mahindra World City.',
    idealFor: ['Gated communities', 'Large apartment complexes', 'Residential townships', 'Visitor transportation', 'Community operations'],
    image: '/7.jpeg',
    imageAlt: 'Electric buggy transporting passengers at a residential property',
  },
  {
    title: 'Corporate Campus Rentals',
    heading: 'Smarter Movement Across Corporate Campuses.',
    description: 'Arrange internal transportation for visitors, employees and campus mobility requirements across large office environments. Our experience includes buggy rental services at Mahindra World City, Chengalpattu.',
    idealFor: ['IT parks', 'Corporate offices', 'Business campuses', 'Institutional properties', 'Visitor transportation'],
    image: '/5.jpeg',
    imageAlt: 'Electric buggy outside a commercial campus building',
  },
  {
    title: 'Industrial Rentals',
    heading: 'Mobility Solutions for Large Industrial Spaces.',
    description: 'Coordinate passenger transportation across industrial premises based on site conditions, seating capacity, rental duration and feasibility. A special assignment at L&T Rubber Factory, Ennore, supported Chief Guest movement and transportation.',
    idealFor: ['Factories', 'Industrial facilities', 'Manufacturing campuses', 'Large operational premises', 'Visitor movement'],
    image: '/1.jpeg',
    imageAlt: 'Electric buggy inside a large covered venue',
  },
  {
    title: 'Long-Term & Customized Rentals',
    heading: 'Have a Unique Requirement? Let’s Work It Out.',
    description: 'Discuss monthly, quarterly or extended rentals, multiple vehicles, different seating configurations and special transportation arrangements.',
    idealFor: ['Long-term organizational use', 'Multiple vehicles', 'Customized durations', 'Special locations and logistics'],
    image: '/8.jpeg',
    imageAlt: 'Electric buggy photographed in a busy indoor public space',
  },
  {
    title: 'Temple & Visitor Mobility',
    heading: 'Thoughtful Mobility for Visitor Destinations.',
    description: 'Arrange buggy transportation to support visitor movement at temples and other institutional destinations. Our deployments include Arulmigu Lakshmi Narasimha Swamy Temple.',
    idealFor: ['Temple visitors', 'Institutional destinations', 'Large public venues', 'Visitor transportation'],
    image: '/8.jpeg',
    imageAlt: 'Electric buggy inside a busy public venue',
  },
];

export default function Services() {
  const description = 'Electric buggy and golf cart rental arrangements for events, resorts, communities, campuses, industries and visitor destinations.';

  return (
    <PublicPage title="Electric Buggy Rental Services" description={description} path="/services">
      <PageHero
        eyebrow="Our Services"
        title="Electric Mobility Solutions for Every Space."
        description="From one-day events to long-term operational requirements, we arrange electric buggy and golf cart rentals for hospitality, communities, campuses, industries and visitor destinations."
      >
        <Button to="/quote">Find the Right Solution</Button>
      </PageHero>
      <PageSection title="Rental Solutions for Different Requirements" description="Choose a service category to start a conversation. Each enquiry is reviewed individually, including vehicle availability, transportation and final pricing." tone="canvas">
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service) => (
            <InfoCard key={service.title} title={service.heading} eyebrow={service.title} image={service.image} imageAlt={service.imageAlt}>
              <p>{service.description}</p>
              <BulletList items={service.idealFor} />
              <Button to="/quote" variant="secondary" className="mt-6">Enquire About This Service</Button>
            </InfoCard>
          ))}
        </div>
      </PageSection>
      <PageSection title="Trusted at Notable Locations." description="Our deployments include L&T Rubber Factory, Mahindra World City, Kaldan Samudhra Palace, Sheraton Grand Chennai Resort & Spa and Arulmigu Lakshmi Narasimha Swamy Temple." >
        <Button to="/projects" variant="secondary">Explore Our Deployments</Button>
      </PageSection>
      <PageSection title="Every Requirement Deserves a Conversation." description="Share your vehicle quantity, seating needs, rental duration and destination. We will review the details and explore suitable arrangements." tone="mint">
        <Button to="/quote">Submit Your Requirement</Button>
      </PageSection>
    </PublicPage>
  );
}
