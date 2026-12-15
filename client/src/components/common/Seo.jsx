import { Helmet } from 'react-helmet-async';
import { config } from '../../utils/config.js';

export default function Seo({ title, description, path = '/', noindex = false }) {
  const url = `${config.siteUrl}${path}`;
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
    </Helmet>
  );
}
