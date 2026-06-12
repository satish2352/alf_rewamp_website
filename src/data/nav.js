// Primary navigation + mega-menu data
export const capabilities = [
  { slug: 'hydroforming', title: 'Hydroforming', summary: 'Complex, lightweight high-strength sections in one forming step.', featured: true },
  { slug: 'press-shop', title: 'Press Shop', summary: 'Blanking, stamping & deep-draw of frame parts at volume.' },
  { slug: 'cnc-bending', title: 'CNC Bending', summary: 'Precision tube & pipe bending for rails and links.' },
  { slug: 'laser-cutting', title: 'Laser Cutting', summary: 'High-accuracy 2D/3D cutting with minimal heat-affected zone.' },
  { slug: 'hot-stamping', title: 'Hot Stamping', summary: 'Press-hardened ultra-high-strength crash structures.' },
  { slug: 'robotic-assembly', title: 'Robotic Assembly', summary: 'Automated welding cells with weld monitoring & traceability.' },
  { slug: 'manual-assembly', title: 'Manual Assembly', summary: 'Poka-yoke fixtures with torque & weld verification.' },
  { slug: 'surface-treatment', title: 'Surface Treatment', summary: 'CED + ACC for corrosion protection and durable finish.' },
]

export const products = [
  { slug: 'chassis-frames', title: 'Chassis Frames', summary: 'Ladder & hydroformed frames for pickups, SUVs & CVs.' },
  { slug: 'suspension-assemblies', title: 'Suspension Assemblies', summary: 'Front & rear assemblies, fully fixtured and gauged.' },
  { slug: 'control-arms-links', title: 'Control Arms & Links', summary: 'Formed arms & links with bushing/joint integration.' },
  { slug: 'cradles', title: 'Cradles', summary: 'Engine & sub-frame cradles with NVH control.' },
]

export const mainNav = [
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'Overview', to: '/about/overview' },
      { label: 'Leadership', to: '/about/leadership' },
      { label: 'Vision & Values', to: '/about/vision-values' },
      { label: 'Quality & Certifications', to: '/quality' },
      { label: 'Sustainability', to: '/sustainability' },
    ],
  },
  { label: 'Capabilities', to: '/capabilities', mega: 'capabilities' },
  { label: 'Products', to: '/products', mega: 'products' },
  { label: 'Industries', to: '/industries' },
  { label: 'Projects', to: '/projects' },
  { label: 'Careers', to: '/careers' },
  { label: 'Insights', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]
