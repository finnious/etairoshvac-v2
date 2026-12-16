// All copy below is taken verbatim from www.etairoshvac.com (Dec 2026).
// Images live in /public/images/ (see scripts/fetch-assets.mjs).

export const site = {
  name: 'Etairos HVAC®',
  tagline: 'Sustainable Outcomes',
  url: 'https://www.etairoshvac.com',
  directions: 'https://maps.app.goo.gl/5Yi7z4PK8vj59cgS8',
  facebook: 'https://www.facebook.com/EtairosHVAC',
  linkedin: 'https://www.linkedin.com/company/etairoshvac/',
  logo: '/images/ETAIROS-Logo-color.webp',
};

export const locations = {
  memphis: {
    label: 'Memphis, TN',
    street: '5366 Crestview Rd',
    cityLine: 'Memphis, TN 38134',
    phones: [
      { label: 'Memphis Equipment Phone', value: '901.345.6100' },
      { label: 'Parts & Wholesale Phone', value: '901.373.5100' },
    ],
  },
  mississippi: {
    label: 'Madison, MS',
    street: '115 Lone Wolf Dr.',
    cityLine: 'Madison, MS 39110',
    phones: [{ label: 'Mississippi Phone', value: '601.391.3535' }],
  },
};

export const tel = (p: string) => 'tel:+1' + p.replace(/\D/g, '');

export const mainNav = [
  { label: 'About', href: '/about-us/' },
  { label: 'Equipment', href: '/equipment/' },
  { label: 'Featured Projects', href: '/featured-projects/' },
  { label: 'Parts & Wholesale', href: '/parts-wholesale/' },
  { label: 'Service', href: '/service/' },
  { label: 'Hilton Properties', href: '/hilton-properties/' },
  { label: 'AAON Selection', href: '/aaonselection/' },
];

export const footerNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-us/' },
  { label: 'Equipment', href: '/equipment/' },
  { label: 'Featured Projects', href: '/featured-projects/' },
  { label: 'Parts & Wholesale', href: '/parts-wholesale/' },
  { label: 'Hilton Properties', href: '/hilton-properties/' },
  { label: 'Contact Us', href: '/contact-us/' },
  { label: 'Privacy Policy', href: '/privacy-policy/' },
];

export const heroSlides = [
  '/images/etairoshvac-project-1.webp',
  '/images/Crane-s2.webp',
  '/images/project-3.webp',
  '/images/project-4.webp',
  '/images/project-5.webp',
];

export const home = {
  headline: 'WE CUSTOMIZE HIGH-PERFORMANCE, ECONOMICAL, SUSTAINABLE MECHANICAL SYSTEMS FOR DESIGNERS, BUILDERS AND OWNERS.',
  intro: [
    'Etairos HVAC® offers a comprehensive suite of sales, service and integration of equipment, as well as components and parts for commercial, institutional and industrial HVAC applications.',
    'We now represent over 30 of the highest caliber manufacturers, arming our clients with the resources to deliver every waterside, airside and refrigeration component required for typical commercial and industrial buildings, along with locally-stocked equipment and parts, all supported by factory-trained service technicians.',
    'Our focus is on the owning experience of HVAC equipment; ensuring comprehensive and holistic satisfaction from every stakeholder during every phase… from budgeting, design, and selection to installation, start-up, and preventive maintenance.',
  ],
  services: [
    {
      title: 'Equipment',
      href: '/equipment/',
      body: 'With some of the most respected names in the industry such as AAON, LG, York, Raypack and Cambridge, the depth & breadth of our equipment offerings are second to none. Our specialty products fulfill the unique or specific requirements of most commercial buildings.',
      more: 'Click here for more.',
    },
    {
      title: 'Parts & Wholesale',
      href: '/parts-wholesale/',
      body: 'Etairos HVAC® has products for any heating and cooling system. From air distribution, to fans, boilers, filters, pumps, and VFDs, we have what you need, when you need it, with the knowledge to support you throughout the buying and owning cycles.',
    },
    {
      title: 'Service',
      href: '/service/',
      body: 'Our factory-trained technicians are both knowledgeable and dependable who proactively work to prevent equipment failure and find energy efficient solutions to protect clients, long-term. We are continually training on the latest technological innovations.',
    },
  ],
  banner: 'Our focus is on the owning experience of HVAC equipment; ensuring comprehensive and holistic satisfaction from every stakeholder during every phase, from budgeting, design, and selection to installation, start-up, and preventive maintenance',
  bannerImage: '/images/home-btm-img.webp',
};

export const about = {
  image: '/images/about-image.webp',
  sideImage: '/images/Memphis-Airport-Approved.webp',
  paragraphs: [
    'Founded in Sept 2020, Etairos HVAC® is the Mid-south’s largest manufacturers’ representative, specializing in the sales, service, and integration of equipment, components and aftermarket parts for commercial, institutional and light industrial Mechanical Systems applications. Our expertise and product lines range across hundreds of applications related to waterside, airside and refrigeration in commercial, institutional and industrial buildings.',
    'Etairos HVAC® was created via merger between Gorham/Schaffler, Inc. and Mills Wilson George, the two oldest rep firms in Memphis, capitalizing on more than 150 years of experience. Months later, Delta Thermal Solutions, the oldest HVAC rep firm in the Jackson/Madison, Mississippi market added their expertise to the Etairos HVAC® team. We represent over 30 premier manufacturers of Mechanical Equipment, with employees housed in 3 locations (Memphis, TN, Jackson, MS), a technically proficient sales team, 17 degreed engineers with 200+ years combined psychrometric experience, factory-trained technicians, ten past presidents of the local Memphis & Jackson ASHRAE Chapters, plus a wholesale and aftermarket operation with two fully-stocked parts stores.',
    'Etairos HVAC® takes a high integrity approach to providing equipment solutions for commercial and institutional buildings. With nearly two centuries’ experience in the selection and application of equipment coupled with our end-user centric approach, we enable contractors, engineers, architects, building owners and management to achieve occupant comfort, optimal operating conditions, sustainability, and reduced equipment downtime — all while lowering total cost of ownership and providing an environment for increased productivity',
    'Etairos means a partner in Biblical Greek and that is just what we strive to be in every interaction. Our company logo, the fire-breathing polar bear symbolizes endurance, tenacity, and courage. Its imagery is one of a strong protective nature, akin to how we approach each endeavor. We want to be your trusted partner, ensuring sustainable outcomes to whatever your situation.',
  ],
  corePurpose: 'We customize high-performance, economical, sustainable HVAC systems for designers, builders and owners.',
  valueProp: 'Our focus is on the owning experience of HVAC equipment; ensure comprehensive and holistic satisfaction from every stakeholder during every phase, from budgeting, design, and selection to installation, start-up and preventive maintenance.',
};

export type Manufacturer = { name: string; logo: string; url: string; desc: string[] };

export const manufacturers: Manufacturer[] = [
  { name: 'AAON', logo: 'AAON_Logo.webp', url: 'https://www.aaon.com', desc: ['Custom Packaged Rooftop Units, Air Handlers, Split Systems, Chillers, Heat Pumps, Heat Recovery and Self Contained Units'] },
  { name: 'Aircuity', logo: 'Aircuity-Logo_2011.webp', url: 'https://www.aircuity.com', desc: ['Remote Air Sampling, Sensing, & Measurement'] },
  { name: 'PEP Filters', logo: 'Company-logo-all-brands_rev-2-cropped.webp', url: 'https://www.pepfilters.com', desc: ['Water Filtration Systems/Pep Filters'] },
  { name: 'Annexair', logo: 'Annexair-Logo_Black-Blue-scaled.webp', url: 'https://www.annexair.com', desc: ['Custom Energy Recovery & Make-up Air Handling Units'] },
  { name: 'Baltimore Aircoil', logo: 'BACLogo_PMS300.webp', url: 'https://www.baltimoreaircoil.com', desc: ['Cooling Towers, Closed Circuit Cooling Towers & Evaporative Condensers'] },
  { name: 'Bard', logo: 'bard_logo_new.webp', url: 'https://www.bardhvac.com', desc: ['Wall mounted heating and cooling units for Schools, Modular, Equipment Shelters & Telecom'] },
  { name: 'Bosch', logo: 'BOSCH-LOGO-xAI-scaled.webp', url: 'https://www.bosch-ai.com', desc: ['Packaged and Split System Air Cooled Heat Pump Systems | Geothermal/Water Source Heat Pumps Systems'] },
  { name: 'Cambridge', logo: 'Cambridge-logo.webp', url: 'https://www.cambridgeair.com', desc: ['Energy Efficient Direct Gas-Fired Blow-Thru Space Heaters & Make-Up Air Heaters'] },
  { name: 'Camfil', logo: 'camfil-logo.webp', url: 'https://www.camfil.com', desc: ['Air Filtration Products'] },
  { name: 'ClimaCool', logo: 'climacool.webp', url: 'https://climacoolcorp.com', desc: ['Modular Chiller System'] },
  { name: 'ClimateCraft', logo: 'ClimateCraft-final-logo-NB-crop.webp', url: 'https://www.climatecraft.com', desc: ['Custom Air Handling Units featuring ACCESS, a custom engineered factory manufactured, field-assembled AHU'] },
  { name: 'ClimateMaster', logo: 'Climate-Master.webp', url: 'https://www.climatemaster.com', desc: ['WaterSource Heat Pumps'] },
  { name: 'Coilmaster', logo: 'Coilmasterlogo_Color.webp', url: 'https://coilmastercorp.com', desc: ['Custom Heat Exchanger Coils, Fluid Coolers, and Remote Air Cooled Condensers'] },
  { name: 'Eaton', logo: 'Eaton.webp', url: 'https://www.eaton.com', desc: ['Variable Frequency Drives, Motor Starters'] },
  { name: 'EnerVex', logo: 'ENERVEX_LOGO.webp', url: 'https://enervex.com', desc: ['Integrated Exhaust Solutions'] },
  { name: 'Enviro-Tec', logo: 'Enviro-Tec-logo.webp', url: 'https://www.enviro-tec.com', desc: ['Variable Volume Terminals, Fan Powered Terminals, Fan Coil Units, Blower Coil Units, Central Station Air Handling Units'] },
  { name: 'Fellowes', logo: 'Fellowes-Logo.webp', url: 'https://www.fellowes.com', desc: ['Indoor Air Quality Management'] },
  { name: 'FRP Solutions', logo: 'FRP-Solutions-Logo.webp', url: 'https://fiberglass-duct.com', desc: ['FRP Duct for pools, wastewater plants, and corrosive environments'] },
  { name: 'Fulton', logo: 'fulton.webp', url: 'https://www.fulton.com', desc: ['Steam & Hydronic Boilers, Thermal Fluid Heaters'] },
  { name: 'Ingenia', logo: 'Ingenia_logo.webp', url: 'https://ingeniatechnologies.com', desc: ['Custom, Modular and Jobsite Assembled Air Handling Units, Coil Products, Silencers'] },
  { name: 'Johnson Controls / YORK', logo: 'jci.webp', url: 'https://www.johnsoncontrols.com', desc: ['Chillers, Air Handling Units, Fan Coil Units, VAV Terminals, Unitary Packaged Air Conditioning Equipment.'] },
  { name: 'Kelvion', logo: 'Kelvion-Logo-Reduced.webp', url: 'https://www.kelvion.com/us', desc: ['Plate and Frame Heat Exchangers'] },
  { name: 'Lakos', logo: 'lakos-logo.webp', url: 'https://www.lakos.com', desc: ['Waterside Centrifugal Separators Filtration Solutions'] },
  { name: 'LG', logo: 'lg_logo_1.webp', url: 'https://www.lghvac.com', desc: ['VRF Heat Recovery Systems Modular Heat Pump Chillers High Efficiency Mini-Splits'] },
  { name: 'Magic-Aire', logo: 'magic-aire-vector-logo.webp', url: 'https://www.magicaire.com', desc: ['Unit Ventilators, Critical Environment AHUs, Commercial Blower Coil Units, Light Commercial AHUs, Fan Coil Units, Cased Coils.'] },
  { name: 'Markel', logo: 'markel_logo1.webp', url: 'https://www.markel-products.com', desc: ['Electric Heat, Controls & Thermostats, Fans & Ventilation'] },
  { name: 'Mason Industries', logo: 'MASON-logo.webp', url: 'https://www.mason-industries.com', desc: ['Vibration Isolation & Seismic products'] },
  { name: 'Metraflex', logo: 'metraflex-master-logo.webp', url: 'https://www.metraflex.com', desc: ['Vibration isolation, Noise dampening, Thermal expansion and contraction'] },
  { name: 'Modine', logo: 'AIG_MODINE-LOGO.webp', url: 'https://www.modine.com', desc: ['Gas Fired Unit Heaters, Make-up Air Units, Gas IR Heaters'] },
  { name: 'Monoxivent', logo: 'Monoxivent-Logo.webp', url: 'https://monoxivent.com', desc: ['VEHICLE EXHAUST and FUME EXTRACTION systems'] },
  { name: 'Phoenix Controls', logo: 'Phoenix-Controls-Logo-w-Mark-copy.webp', url: 'https://www.phoenixcontrols.com', desc: ['Airflow Control for Critical Environments (Labs, Vivariums, Clean Rooms, Bio-Containment Facilities, Operating & Isolation Rooms)'] },
  { name: 'PURE Humidifier', logo: 'Pure_Logo_Blue.webp', url: 'https://www.purehumidifier.com', desc: ['Steam Injection, Electric, Clean Steam, and Gas Fired Humidifiers'] },
  { name: 'Raypak', logo: 'raypak.webp', url: 'https://www.raypak.com', desc: ['Copper-Fin Atmospheric, Forced Draft High Efficiency Hot Water, & Steam Boilers'] },
  { name: 'Rovanco', logo: 'ROVANCO-LOGO.webp', url: 'https://www.rovanco.com', desc: ['Pre-Insulated & Containment Piping System Manufacturers'] },
  { name: 'Selkirk', logo: 'Selkirk-Logo.webp', url: 'https://www.selkirkcorp.com', desc: ['Factory-built commercial vent systems'] },
  { name: 'Seresco', logo: 'Seresco-NoTag-Logo.webp', url: 'https://serescodehumidifiers.com', desc: ['Dehumidification, Temperature, and Air Quality for Natatoriums'] },
  { name: 'Solaronics', logo: 'Solaronics_logo2x.webp', url: 'https://solaronicsusa.com', desc: ['High Intensity Infrared Ceramic Heathers Low Intensity Infrared Tube Heaters'] },
  { name: 'Sterling', logo: 'STERLING-HYDRONIC-PRODUCTS-Color.webp', url: 'https://www.sterlingheat.com', desc: ['Hot Water & Steam Unit Heaters, Commercial Baseboard & Fin Tube Radiation'] },
  { name: 'Strobic Air', logo: 'SAT-logo.webp', url: 'https://www.strobicair.com', desc: ['Lab Fume Hood Exhaust and Heat Recovery, HEPA Filtration, High Temperature Exhaust Systems'] },
  { name: 'Taco', logo: 'logo-taco.webp', url: 'https://www.tacocomfort.com', desc: ['Pumps & Hydronic Components'] },
  { name: 'Titus', logo: 'Titus.webp', url: 'https://www.titus-hvac.com', desc: ['Air Distribution and Air Management Products'] },
  { name: 'UV Resources', logo: 'uVResourcesLogo_600dpi-scaled.webp', url: 'https://www.uvresources.com', desc: ['UV-C Lamps and Lights for Air Quality Control'] },
];

export const lineCards = [
  { label: 'Download our TN line card', href: '/files/2026-ETAIROS-Line-Sheet-Manufacturers-MEMPHIS.pdf' },
  { label: 'Download our MS line card', href: '/files/Jackson-Line-Card-2021.05.pdf' },
  { label: 'Download our AR line card', href: '/files/2026-ETAIROS-Line-Sheet-Manufacturers-MEMPHIS.pdf' },
];

export const projects = [
  { name: 'Arkansas State University Kays Hall', place: 'Jonesboro, Arkansas', img: 'ASU_Kays_Hall.webp' },
  { name: 'Bonnet Creek', place: 'Orlando, Florida', img: 'Bonnet_Creek3.webp' },
  { name: 'Crystal Bridges', place: 'Bentonville, Arkansas', img: 'Crystal-Bridges.webp' },
  { name: 'Guesthouse at Graceland', place: 'Memphis, Tennessee', img: 'Guesthouse-at-Graceland.webp' },
  { name: 'Hilton Garden Inn & Homewood Suites', place: 'Oklahoma City, Oklahoma', img: 'Hilton_Garden_Inn_Homewood_Suites_OKC_Bricktown.webp' },
  { name: 'Homewood Suites Vanderbilt', place: 'Nashville, Tennessee', img: 'Homewoods_Suites_Vanderbilt.webp' },
  { name: 'Hotel Chisca', place: 'Memphis, Tennessee', img: 'Hotel-Chisca.webp' },
  { name: 'Memphis International Airport', place: 'Memphis, Tennessee', img: 'Memphis-Airport-Approved.webp' },
  { name: 'NEA Baptist Hospital', place: 'Jonesboro, Arkansas', img: 'NEA_Baptist_Panorama.webp' },
  { name: 'Playhouse on the Square', place: 'Memphis, Tennessee', img: 'PlayhouseSquareExterior.webp' },
  { name: 'Shelby Farms', place: 'Memphis, Tennessee', img: 'Shelby-Farms.webp' },
  { name: 'Tupelo Aquatic Center', place: 'Tupelo, Mississippi', img: 'tupelo_aquatic_center.webp' },
  { name: 'Wright Medical Cherry Road', place: 'Memphis, Tennessee', img: 'Wright-Medical.webp' },
  { name: 'Wright Canopy Hotel', place: 'Memphis, Tennessee', img: 'Canopy-Hotel-1.webp' },
];

export const partsList = [
  'DX/refrigeration', 'Cooling towers', 'Air Distribution', 'Fans', 'Boilers', 'Camfil filters',
  'Taco Pumps', 'VFDs', 'Water Source Heat Pumps', 'Vibration Isolation', 'Tools',
];

export const partsContacts = {
  memphis: [
    { dept: 'Parts', people: [{ name: 'John Cornelius', phone: '901-333-8061' }, { name: 'John Gleason', phone: '901-333-8069' }] },
    { dept: 'Filters & UV Products', people: [{ name: 'Suzanne O’Daniel', phone: '901-333-8077' }] },
    { dept: 'Wholesale & Aftermarket Dept Head', people: [{ name: 'Stan Wilson', phone: '901-333-8062' }] },
  ],
  jackson: [{ name: 'Shelby Jones and Stephanie Chenault', phone: '601-391-3535' }],
};

export const yorkBenefits = [
  ['Unmatched Quality & Reliability', 'Ensure optimal system operation with OEM-approved YORK® parts.'],
  ['Enhanced System Efficiency', 'Reduce energy consumption and maintain peak efficiency with genuine YORK® components.'],
  ['Reduced Downtime', 'Minimize disruptions and get your system back online faster with readily available replacement parts.'],
  ['Expert Support', 'Leverage our exceptional technical expertise for all your YORK® parts and service needs.'],
];

export const serviceItems = [
  { title: 'START UP', body: 'Performed correctly, Start-up Services extend the life of your equipment and deliver maximum energy savings. We perform start-up service for equipment we sell.' },
  { title: 'MAINTENANCE', body: 'If you’re a building owner or property manager looking to control costs through a fixed bid maintenance contract, we can present you with options for regularly scheduled and preventative maintenance by our factory trained technicians.' },
  { title: 'REPAIR', body: 'From adverse weather conditions to the simple effects of time, HVAC systems will eventually need to be fixed. The Etairos HVAC® service team provides emergency and scheduled repair for your equipment, no matter the make or model.' },
];

export const pageHero = {
  default: '/images/HVAC-coils-for-header.webp',
  about: '/images/about-image.webp',
  equipment: '/images/equipment-image.webp',
  projects: '/images/Featured-Proj-Hero-1.webp',
};
