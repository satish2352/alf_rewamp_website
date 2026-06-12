// Curated imagery (Unsplash). All images receive a brand duotone overlay in the UI,
// so they read as cohesive industrial texture even before real ALF photography is supplied.
const u = (id, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const media = {
  heroBg: u('1518709268805-4e9042af9f23', 1920), // welding sparks
  showcase: u('1565043666747-69f6646db940', 1200), // welder at work
  factory: u('1504917595217-d4dc5ebe6122', 1400), // industrial line
  cta: u('1565793298595-6a879b1d9492', 1920), // dark industrial
  capabilities: u('1581092160562-40aa08e78837', 1200), // engineer industrial

  industries: {
    'suv-mpv': u('1503376780353-7e6692767b70'),
    pickups: u('1558618666-fcd25c85cd64'),
    lcv: u('1601584115197-04ecc0da31d7'),
    scv: u('1566207474742-de921626ad0c'),
    'three-wheelers': u('1597762470488-3877b1f538c6'),
    'ev-platforms': u('1593941707882-a5bba14938c7'),
  },

  projects: {
    'lightweight-suv-frame': u('1486262715619-67b85e0b08d3'),
    'lcv-frame-volume-ramp': u('1504328345606-18bbc8c9d7d1'),
    'corrosion-life-improvement': u('1581091226825-a6a2a5aee158'),
  },

  quality: u('1532187863486-abf9dbad1b69', 1400),
  sustainability: u('1509391366360-2e959784a276', 1600),

  // Facility gallery (lightbox) — captions paired in the gallery data
  gallery: [
    { src: u('1518709268805-4e9042af9f23', 1400), caption: 'Robotic welding cell — sparks fly on the assembly line' },
    { src: u('1565043666747-69f6646db940', 1400), caption: 'Hydroforming & fabrication at the Nashik plant' },
    { src: u('1504917595217-d4dc5ebe6122', 1400), caption: 'High-volume press shop operations' },
    { src: u('1485827404703-89b55fcc595e', 1400), caption: 'Automated robotic assembly' },
    { src: u('1532187863486-abf9dbad1b69', 1400), caption: 'Dimensional & metallurgical inspection lab' },
    { src: u('1581092160562-40aa08e78837', 1400), caption: 'Engineering & process control' },
  ],
  careers: u('1522071820081-009f0129c71c', 1600),
  careersGrid: [
    u('1600880292203-757bb62b4baf', 800),
    u('1517048676732-d65bc937f952', 800),
    u('1581092918056-0c4c3acd3789', 800),
  ],

  // Interactive capability showcase — one image per capability slug
  capShowcase: {
    hydroforming: u('1565043666747-69f6646db940'),
    'press-shop': u('1504917595217-d4dc5ebe6122'),
    'cnc-bending': u('1530124566582-a618bc2615dc'),
    'laser-cutting': u('1518709268805-4e9042af9f23'),
    'hot-stamping': u('1473773508845-188df298d2d1'),
    'robotic-assembly': u('1485827404703-89b55fcc595e'),
    'manual-assembly': u('1581092580497-e0d23cbdf1dc'),
    'surface-treatment': u('1581092160562-40aa08e78837'),
  },

  blog: [
    u('1607349913338-fca6f7fc42d0', 800),
    u('1518611012118-696072aa579a', 800),
    u('1454165804606-c3d57bc86b40', 800),
  ],
}
