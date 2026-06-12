// Illustrative case studies — replace metrics with ALF-approved data.
import { media } from './media'

export const projects = [
  {
    slug: 'lightweight-suv-frame',
    title: 'Lightweight SUV Frame via Hydroforming',
    segment: 'SUV / MPV',
    metric: '-12% frame weight',
    image: media.projects['lightweight-suv-frame'],
    challenge: 'An OEM needed a 12% lighter frame without losing torsional stiffness.',
    solution: 'Re-engineered rails as hydroformed sections, cutting weld joints by 30%.',
    outcome: 'Weight target met, stiffness retained, fewer fatigue hotspots.',
    technologies: ['Hydroforming', 'FEA Simulation', 'Robotic Welding', 'CED'],
  },
  {
    slug: 'lcv-frame-volume-ramp',
    title: 'LCV Frame Line Ramp to Volume',
    segment: 'Light Commercial',
    metric: 'High-volume daily output',
    image: media.projects['lcv-frame-volume-ramp'],
    challenge: 'Scale to high daily volume while holding OEM quality.',
    solution: 'Robotic assembly cells with SPC and JIT logistics.',
    outcome: 'Sustained high-volume output with OEM quality acceptance.',
    technologies: ['Robotic Assembly', 'SPC', 'JIT Logistics'],
  },
  {
    slug: 'corrosion-life-improvement',
    title: 'Corrosion-Life Improvement Program',
    segment: 'Commercial Chassis',
    metric: 'Improved salt-spray life',
    image: media.projects['corrosion-life-improvement'],
    challenge: 'Extend corrosion warranty for commercial chassis.',
    solution: 'Optimised CED bath/process with cavity-coverage validation.',
    outcome: 'Improved salt-spray performance versus the prior baseline.',
    technologies: ['CED Coating', 'Process Validation', 'Salt-Spray Testing'],
  },
]
