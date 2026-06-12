import { media } from './media'

// Sample insights — replace with real, ALF-approved articles.
export const posts = [
  {
    slug: 'why-hydroforming-lightweight-chassis',
    title: 'Why hydroforming is reshaping lightweight chassis design',
    excerpt: 'How single-step forming reduces part count, weight and welds while improving fatigue life.',
    category: 'Engineering',
    date: '2026-05-18',
    readTime: '6 min read',
    image: media.blog[0],
    body: [
      'Hydroforming uses high-pressure fluid to shape tubular or sheet blanks into complex, hollow sections in a single step. For chassis engineers, that translates into fewer joints, lower mass and more uniform strength.',
      'Compared with stamped-and-welded assemblies, hydroformed members carry load more efficiently and reduce the number of weld points — a frequent source of fatigue initiation. The result is a frame that is both lighter and stiffer.',
      'At program level, the part-count reduction simplifies logistics and assembly, shortening cycle time on the line. Paired with FEA forming simulation, teams can validate manufacturability before tooling is cut.',
    ],
  },
  {
    slug: 'ced-coating-corrosion-life',
    title: 'CED coating: engineering corrosion life into the chassis',
    excerpt: 'A look at cathodic electrodeposition and why cavity coverage drives warranty performance.',
    category: 'Quality',
    date: '2026-04-30',
    readTime: '5 min read',
    image: media.blog[1],
    body: [
      'Cathodic electrodeposition (CED) deposits a uniform, corrosion-resistant film — even inside recesses and cavities that spray processes struggle to reach.',
      'Coverage in box-section cavities is the difference between meeting and missing a corrosion warranty. Bath chemistry control and validated process windows keep film thickness consistent.',
      'Salt-spray testing validates the result, closing the loop between process control and field performance.',
    ],
  },
  {
    slug: 'robotic-assembly-quality-at-volume',
    title: 'Robotic assembly: holding quality at high volume',
    excerpt: 'How weld monitoring and traceability keep 1,400 frames a day within tolerance.',
    category: 'Operations',
    date: '2026-04-12',
    readTime: '4 min read',
    image: media.blog[2],
    body: [
      'At high volume, consistency is everything. Robotic welding cells deliver repeatable joint quality and cycle time that manual processes cannot match at scale.',
      'Inline weld monitoring captures parameters per joint, feeding traceability systems that let teams trace any part back to its process data.',
      'Combined with statistical process control, this keeps every batch within tolerance — the foundation of OEM-grade delivery.',
    ],
  },
]
