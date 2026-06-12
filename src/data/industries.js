import { media } from './media'

export const industries = [
  { slug: 'suv-mpv', name: 'SUV & MPV', blurb: 'Lightweight, stiff frames and assemblies for passenger platforms.', image: media.industries['suv-mpv'] },
  { slug: 'pickups', name: 'Pickups', blurb: 'Durable load-bearing chassis for utility and lifestyle pickups.', image: media.industries.pickups },
  { slug: 'lcv', name: 'Light Commercial', blurb: 'High-volume frames engineered for payload and reliability.', image: media.industries.lcv },
  { slug: 'scv', name: 'Small Commercial', blurb: 'Cost-optimised structures for last-mile commercial vehicles.', image: media.industries.scv },
  { slug: 'three-wheelers', name: 'Three-Wheelers', blurb: 'Compact, efficient chassis for three-wheel mobility.', image: media.industries['three-wheelers'] },
  { slug: 'ev-platforms', name: 'EV Platforms', blurb: 'Chassis-ready structures adaptable for electric drivetrains.', image: media.industries['ev-platforms'] },
]
