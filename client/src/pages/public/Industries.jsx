import Button from '../../components/common/Button.jsx';
import { InfoCard, PageHero, PageSection, PublicPage } from '../../components/common/PublicPage.jsx';

const industries = [
  {
    title: 'Weddings & Events',
    text: 'Make guest transportation easier across large venues, function spaces and event locations.',
    image: '/4.jpeg',
    alt: 'Electric passenger buggy decorated with flowers at an event venue',
  },
  {
    title: 'Hospitality & Resorts',
    text: 'Support guest mobility across hospitality properties. Our deployments include Kaldan Samudhra Palace and Sheraton Grand Chennai Resort & Spa in Mahabalipuram.',
    image: '/2.jpeg',
    alt: 'Electric passenger buggy parked outdoors',
  },
  {
    title: 'Residential Communities',
    text: 'Improve convenience for residents and visitors in integrated townships and large apartment developments, including Mahindra World City.',
    image: '/7.jpeg',
    alt: 'Electric buggy transporting passengers at a residential property',
  },
  {
    title: 'Corporate & IT Campuses',
    text: 'Facilitate internal passenger transportation across business and office campuses. Our buggy rental services have supported operations at Mahindra World City, Chengalpattu.',
    image: '/5.jpeg',
    alt: 'Electric buggy outside a commercial campus building',
  },
  {
    title: 'Industrial & Manufacturing Facilities',
    text: 'Support visitor movement and passenger transportation needs across industrial properties, including a special Chief Guest movement assignment at L&T Rubber Factory, Ennore.',
    image: '/9.jpeg',
    alt: 'Electric buggy at a company visitor event',
  },
  {
    title: 'Educational Institutions',
    text: 'Explore buggy rental arrangements for visitor movement and campus transportation, subject to operational suitability.',
    image: '/3.jpeg',
    alt: 'Electric passenger buggy beside a campus sports area',
  },
  {
    title: 'Temples & Visitor Destinations',
    text: 'Support visitor movement at public and institutional destinations, including Arulmigu Lakshmi Narasimha Swamy Temple.',
    image: '/8.jpeg',
    alt: 'Electric buggy inside a busy public venue',
  },
];

export default function Industries() {
  const description = 'Electric buggy and golf cart rental arrangements for hospitality, residential, corporate, industrial and visitor destinations.';

  return (
    <PublicPage title="Industries We Serve" description={description} path="/industries">
      <PageHero
        eyebrow="Industries We Serve"
        title="One Solution. A Wide Range of Applications."
        description="Electric buggy and golf cart rentals can support passenger movement across a range of environments. Our deployments include hospitality venues, integrated townships, industrial facilities and visitor destinations."
      />
      <PageSection title="Mobility for Different Environments" tone="canvas">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <InfoCard
              key={industry.title}
              title={industry.title}
              image={industry.image}
              imageAlt={industry.alt}
            >
              {industry.text}
            </InfoCard>
          ))}
        </div>
      </PageSection>
      <PageSection title="Every Industry Has Different Mobility Needs." description="Vehicle quantity, seating capacity, rental duration and transportation requirements vary between industries. We work with each customer to understand these needs and coordinate suitable rental arrangements." tone="mint">
        <Button to="/quote">Discuss Your Requirements</Button>
      </PageSection>
    </PublicPage>
  );
}
