// Per-page meta descriptions (≈150–160 chars) and breadcrumb labels.
export const seo: Record<string, { description: string; crumb?: string }> = {
  '/': { description: 'Etairos HVAC® is the Mid-South’s largest HVAC manufacturers’ rep: commercial equipment sales, YORK® parts & wholesale, and factory-trained service in Memphis and Jackson.' },
  '/about-us/': { crumb: 'About', description: 'Founded in 2020 by merging Memphis’ two oldest HVAC rep firms, Etairos HVAC® brings 150+ years of experience, 17 degreed engineers and factory-trained technicians.' },
  '/equipment/': { crumb: 'Equipment', description: 'Commercial HVAC equipment from 30+ manufacturers — AAON, LG, YORK/Johnson Controls, Raypak, Cambridge, Baltimore Aircoil, Taco and more. Memphis & Mississippi reps.' },
  '/featured-projects/': { crumb: 'Featured Projects', description: 'Featured commercial HVAC projects by Etairos HVAC®: Memphis International Airport, Crystal Bridges, Guesthouse at Graceland, NEA Baptist Hospital and more.' },
  '/parts-wholesale/': { crumb: 'Parts & Wholesale', description: 'Genuine YORK® replacement parts and a fully stocked HVAC parts & wholesale counter in Memphis, TN and Madison, MS. Reserve online, pick up in store or get delivery.' },
  '/service/': { crumb: 'Service', description: 'Commercial HVAC start-up, preventative maintenance contracts and emergency repair on any make or model from Etairos HVAC®’s factory-trained technicians.' },
  '/hilton-properties/': { crumb: 'Hilton Properties', description: 'Etairos HVAC® is an authorized Hilton Supplier and National Accounts rep for AAON packaged rooftop units and Seresco natatorium dehumidification systems.' },
  '/aaonselection/': { crumb: 'AAON Selection Form', description: 'Download the AAON Unit Selection Worksheet from Etairos HVAC® — a starting point for selecting AAON rooftop units, air handlers and other equipment.' },
  '/contact-us/': { crumb: 'Contact Us', description: 'Contact Etairos HVAC®: 5366 Crestview Rd, Memphis, TN 38134 — Equipment 901.345.6100, Parts 901.373.5100 — and 115 Lone Wolf Dr, Madison, MS (601.391.3535).' },
  '/new-location/': { crumb: 'We’ve Moved!', description: 'Etairos HVAC® has consolidated its Memphis equipment and parts operations into one facility at 5366 Crestview Rd, Memphis, TN 38134. Same team, one roof.' },
  '/privacy-policy/': { crumb: 'Privacy Policy', description: 'Privacy policy and SMS terms for the Etairos HVAC® website.' },
  '/404/': { description: 'Page not found.' },
};

export const orgSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.etairoshvac.com/#org',
      name: 'Etairos HVAC',
      url: 'https://www.etairoshvac.com/',
      logo: 'https://www.etairoshvac.com/images/ETAIROS-Logo-color.webp',
      foundingDate: '2020-09',
      slogan: 'Sustainable Outcomes',
      sameAs: ['https://www.facebook.com/EtairosHVAC', 'https://www.linkedin.com/company/etairoshvac/'],
    },
    {
      '@type': 'HVACBusiness',
      '@id': 'https://www.etairoshvac.com/#memphis',
      name: 'Etairos HVAC – Memphis',
      parentOrganization: { '@id': 'https://www.etairoshvac.com/#org' },
      url: 'https://www.etairoshvac.com/',
      image: 'https://www.etairoshvac.com/images/Crane-s2.webp',
      telephone: '+1-901-345-6100',
      address: { '@type': 'PostalAddress', streetAddress: '5366 Crestview Rd', addressLocality: 'Memphis', addressRegion: 'TN', postalCode: '38134', addressCountry: 'US' },
      areaServed: ['Tennessee', 'Arkansas', 'Mississippi'],
      contactPoint: [
        { '@type': 'ContactPoint', contactType: 'sales', telephone: '+1-901-345-6100', name: 'Equipment' },
        { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+1-901-373-5100', name: 'Parts & Wholesale' },
      ],
    },
    {
      '@type': 'HVACBusiness',
      '@id': 'https://www.etairoshvac.com/#mississippi',
      name: 'Etairos HVAC – Mississippi',
      parentOrganization: { '@id': 'https://www.etairoshvac.com/#org' },
      url: 'https://www.etairoshvac.com/contact-us/',
      image: 'https://www.etairoshvac.com/images/Crane-s2.webp',
      telephone: '+1-601-391-3535',
      address: { '@type': 'PostalAddress', streetAddress: '115 Lone Wolf Dr', addressLocality: 'Madison', addressRegion: 'MS', postalCode: '39110', addressCountry: 'US' },
      areaServed: 'Mississippi',
    },
  ],
};
