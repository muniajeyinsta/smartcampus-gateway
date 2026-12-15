import Button from '../../components/common/Button.jsx';
import DeploymentCards from '../../components/common/DeploymentCards.jsx';
import { PageHero, PageSection, PublicPage } from '../../components/common/PublicPage.jsx';
import { deployments } from '../../data/deployments.js';

export default function Projects() {
  const description = 'Selected electric buggy rental projects and event arrangements from Smart Campus Services.';

  return (
    <PublicPage title="Projects & Experiences" description={description} path="/projects">
      <PageHero
        eyebrow="Projects & Experiences"
        title="Trusted Locations. Proven Mobility."
        description="Smart Campus Services has supported guest, visitor and Chief Guest movement at notable industrial, commercial, hospitality and institutional locations."
      />
      <PageSection title="Our Prestigious Deployments" description="From industrial assignments and integrated townships to luxury hospitality and temple visitor movement, each deployment is planned around the location and its guests." tone="canvas">
        <DeploymentCards items={deployments} />
        <p className="mt-6 text-sm text-ink-muted">
          Photos are selected from supplied company imagery and may not depict the exact named venue.
        </p>
      </PageSection>
      <PageSection title="What Our Customers Say." description="Customer experiences matter to us. Verified testimonials will be featured here after they are supplied and approved." >
        <div className="rounded-sm border border-line bg-canvas p-6 text-sm text-ink-muted">
          Customer testimonials will be featured here once verified.
        </div>
      </PageSection>
      <PageSection title="Have an Event or Project Coming Up?" description="Let’s discuss how electric buggy rentals can make passenger transportation easier at your next event or location." tone="mint">
        <Button to="/quote">Plan Your Rental</Button>
      </PageSection>
    </PublicPage>
  );
}
