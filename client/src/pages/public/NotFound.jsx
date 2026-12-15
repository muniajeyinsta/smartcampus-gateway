import Button from '../../components/common/Button.jsx';
import { PageHero, PublicPage } from '../../components/common/PublicPage.jsx';

export default function NotFound() {
  const description = 'The page you are looking for does not exist.';

  return (
    <PublicPage title="Page Not Found" description={description} path="/">
      <PageHero title="We Couldn’t Find That Page." description={description}>
        <Button to="/">Return Home</Button>
        <Button to="/quote" variant="secondary">Get Instant Quote</Button>
      </PageHero>
    </PublicPage>
  );
}
