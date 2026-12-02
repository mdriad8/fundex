import { Helmet } from 'react-helmet-async';
import { absolute, DEFAULT_IMAGE, notFound, routeFor, SITE, type RouteMeta } from './routes';
import { graphFor, toScript } from './schema';

type Props = {
  /** The page's path, e.g. "/hackathon/register". Metadata comes from src/seo/routes.ts. */
  path: string;
  /** Only used for a path that is not in the registry (it is then noindex). */
  title?: string;
  description?: string;
  /** Force noindex, e.g. while a page is in preview. */
  noindex?: boolean;
};

/**
 * Everything a page needs in <head>: title, description, canonical, robots, Open Graph, Twitter card and JSON-LD.
 * One <Seo> per page. The build prerenders it into static HTML, so crawlers see it without running JavaScript.
 */
export default function Seo({ path, title, description, noindex = false }: Props) {
  const known = path === notFound.path ? notFound : routeFor(path);
  const route: RouteMeta = known ?? { path, title: title ?? 'Fundex Global', description: description ?? '', crumbs: [], index: false };
  const indexable = route.index && !noindex && Boolean(known);
  const url = absolute(route.path);
  const image = `${SITE}${route.image ?? DEFAULT_IMAGE}`;

  return (
    <Helmet>
      <title>{route.title}</title>
      <meta name="description" content={route.description} />
      {route !== notFound && <link rel="canonical" href={url} />}
      <meta name="robots" content={indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow'} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Fundex Global" />
      <meta property="og:locale" content="en_AU" />
      <meta property="og:title" content={route.title} />
      <meta property="og:description" content={route.description} />
      {route !== notFound && <meta property="og:url" content={url} />}
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={route.title} />
      <meta name="twitter:description" content={route.description} />
      <meta name="twitter:image" content={image} />
      {indexable && <script type="application/ld+json">{toScript(graphFor(route))}</script>}
    </Helmet>
  );
}
