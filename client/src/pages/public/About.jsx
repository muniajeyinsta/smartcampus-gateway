import Button from '../../components/common/Button.jsx';
import PhotoFrame from '../../components/common/PhotoFrame.jsx';
import { InfoCard, PageHero, PageSection, PublicPage } from '../../components/common/PublicPage.jsx';

const values = [
  ['Customer Convenience', 'We focus on making passenger movement simpler for customers and their guests.'],
  ['Flexible Solutions', 'Different locations and occasions require different arrangements.'],
  ['Reliable Coordination', 'We coordinate vehicle sourcing, transportation and operations around each enquiry.'],
  ['Transparent Communication', 'We explain indicative pricing, additional transport costs and booking conditions before confirmation.'],
];

export default function About() {
  const description = 'Learn about Smart Campus Services and our electric buggy and golf cart rental coordination solutions.';

  return (
    <PublicPage title="About Smart Campus Services" description={description} path="/about">
      <PageHero
        eyebrow="About Smart Campus Services"
        title="Making Movement Easier, One Journey at a Time."
        description="We provide electric buggy and golf cart rental solutions for events, hospitality spaces, residential communities and large operational environments. Based in Chennai, we coordinate vehicle arrangements and transportation based on customer requirements across India."
      >
        <Button to="/quote">Talk to Our Team</Button>
      </PageHero>
      <PageSection title="A Simpler Way to Move People." description="Large spaces often come with a simple challenge: helping people get from one place to another comfortably and conveniently.">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="leading-relaxed text-ink-muted">
              Whether it is guests attending a wedding, visitors exploring a resort or people moving across a
              large campus, transportation plays an important role in the overall experience. Smart Campus
              Services focuses on this need through electric buggy and golf cart rental arrangements.
              We work with customers to understand requirements, identify suitable vehicle configurations
              and coordinate transportation and driver arrangements where needed.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Our approach is simple: understand the requirement, plan the arrangement and help make every journey easier.
            </p>
          </div>
          <PhotoFrame src="/3.jpeg" alt="Electric passenger buggy parked on a tree-lined street" className="aspect-[4/3]" />
        </div>
      </PageSection>
      <PageSection title="Our Mission and Vision" tone="canvas">
        <div className="grid gap-5 md:grid-cols-2">
          <InfoCard title="Our Mission">To make transportation within large spaces more accessible, comfortable and convenient through flexible electric mobility rental solutions.</InfoCard>
          <InfoCard title="Our Vision">To build a dependable electric mobility rental and coordination network that connects customers with suitable buggy and golf cart solutions across India.</InfoCard>
        </div>
      </PageSection>
      <PageSection title="What We Stand For">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([title, text]) => <InfoCard key={title} title={title}>{text}</InfoCard>)}
        </div>
      </PageSection>
      <PageSection title="Let's Make Your Next Journey Easier." description="Have a requirement for electric buggies or golf carts? Let's discuss how we can help." tone="mint">
        <Button to="/contact">Talk to Our Team</Button>
      </PageSection>
    </PublicPage>
  );
}
