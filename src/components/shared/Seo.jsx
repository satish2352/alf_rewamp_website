import { Helmet } from 'react-helmet-async'

const SITE = 'ALF Engineering'
const BASE = 'https://www.alfengineering.com'

/** Per-page SEO: title, description, path (canonical), optional jsonLd object/array. */
export default function Seo({ title, description, path = '/', jsonLd }) {
  const fullTitle = title ? `${title} — ${SITE}` : `${SITE} — Automotive Chassis & Assembly OEM`
  const url = `${BASE}${path}`
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
