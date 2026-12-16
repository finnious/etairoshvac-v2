// Downloads every image/PDF used by the site from the live WordPress install
// into /public. Run once: `npm run fetch-assets`
import { mkdir, writeFile, access } from 'node:fs/promises';
import { basename, join } from 'node:path';

const BASE = 'https://www.etairoshvac.com/wp-content/';
const U = 'uploads/';
const assets = [
  // brand + sliders
  'uploads/2022/05/ETAIROS-Logo-color.webp',
  'uploads/2020/10/ETAIROS_Lgo_stk_color1-150x150.jpg',
  'uploads/2020/12/cropped-favicon-16x16-1-270x270.png',
  'uploads/2022/05/etairoshvac-project-1.webp',
  'uploads/2022/05/Crane-s2.webp',
  'uploads/2022/05/project-3.webp',
  'uploads/2022/05/project-4.webp',
  'uploads/2022/05/project-5.webp',
  'themes/gorhamschaffler/images/home-btm-img.png',
  // page heroes / inline
  'uploads/2021/01/about-image.jpg',
  'uploads/2014/12/Memphis-Airport-Approved.jpg',
  'uploads/2014/12/HVAC-coils-for-header.jpg',
  'uploads/2021/01/equipment-image.jpg',
  'uploads/2021/02/Featured-Proj-Hero-1.jpg',
  'uploads/2022/10/etairos-truck-1024x768.png',
  'uploads/2020/12/WLZWAKmAifbPzbOySZOsLqN_k5lOaua07w-scaled.jpg',
  // manufacturer logos
  ...[
    '2015/01/AAON_Logo.png', '2015/01/Aircuity-Logo_2011.png', '2015/01/Company-logo-all-brands_rev-2-cropped.png',
    '2026/05/Annexair-Logo_Black-Blue-scaled.png', '2015/01/BACLogo_PMS300.png', '2017/09/bard_logo_new.png',
    '2024/11/BOSCH-LOGO-xAI-scaled.jpeg', '2020/11/Cambridge-logo.jpg', '2020/11/camfil-logo.jpg',
    '2024/02/climacool.png', '2015/01/ClimateCraft-final-logo-NB-crop.png', '2020/11/Climate-Master.png',
    '2015/01/Coilmasterlogo_Color.png', '2020/11/Eaton.jpg', '2024/11/ENERVEX_LOGO.png', '2016/04/Enviro-Tec-logo.jpg',
    '2024/11/Fellowes-Logo.jpeg', '2024/11/FRP-Solutions-Logo.png', '2020/11/fulton.png', '2025/11/Ingenia_logo.jpg',
    '2020/11/jci.png', '2016/04/Kelvion-Logo-Reduced.jpg', '2024/02/lakos-logo.png', '2015/01/lg_logo_1.png',
    '2021/07/magic-aire-vector-logo.png', '2021/04/markel_logo1.png', '2015/01/MASON-logo.png',
    '2021/03/metraflex-master-logo.jpg', '2019/05/AIG_MODINE-LOGO.jpeg', '2024/11/Monoxivent-Logo.png',
    '2015/01/Phoenix-Controls-Logo-w-Mark-copy.png', '2015/01/Pure_Logo_Blue.jpg', '2020/11/raypak.png',
    '2024/11/ROVANCO-LOGO.png', '2024/11/Selkirk-Logo.png', '2015/01/Seresco-NoTag-Logo.png',
    '2024/02/Solaronics_logo2x.png', '2015/01/STERLING-HYDRONIC-PRODUCTS-Color.png', '2020/09/SAT-logo.jpg',
    '2020/11/logo-taco.jpg', '2020/11/Titus.png', '2020/12/uVResourcesLogo_600dpi-scaled.jpg',
  ].map((p) => U + p),
  // featured projects
  ...[
    '2015/01/ASU_Kays_Hall.png', '2015/01/Bonnet_Creek3.jpg', '2015/01/Crystal-Bridges.png',
    '2016/11/Guesthouse-at-Graceland.jpg', '2015/01/Hilton_Garden_Inn_Homewood_Suites_OKC_Bricktown.jpg',
    '2015/01/Homewoods_Suites_Vanderbilt.jpg', '2016/11/Hotel-Chisca.png', '2015/01/NEA_Baptist_Panorama.png',
    '2015/01/PlayhouseSquareExterior.png', '2020/11/Shelby-Farms.jpg', '2015/01/tupelo_aquatic_center.jpg',
    '2015/01/Wright-Medical.png', '2021/01/Canopy-Hotel-1.jpg',
  ].map((p) => U + p),
  // PDFs
  'uploads/2026/01/2026-ETAIROS-Line-Sheet-Manufacturers-MEMPHIS.pdf',
  'uploads/2021/05/Jackson-Line-Card-2021.05.pdf',
  'uploads/2024/11/AAON-Selection-Form.pdf',
];

const exists = (p) => access(p).then(() => true, () => false);
await mkdir('public/images', { recursive: true });
await mkdir('public/files', { recursive: true });
let ok = 0, fail = 0;
for (const a of assets) {
  const dir = a.endsWith('.pdf') ? 'public/files' : 'public/images';
  const out = join(dir, basename(a));
  // images are converted to .webp after download (scripts/optimize-images.py)
  if (await exists(out) || await exists(out.replace(/\.(png|jpe?g)$/i, '.webp'))) { ok++; continue; }
  try {
    const r = await fetch(BASE + a);
    if (!r.ok) throw new Error(r.status);
    await writeFile(out, Buffer.from(await r.arrayBuffer()));
    ok++;
  } catch (e) { fail++; console.warn('FAILED', a, e.message); }
}
console.log(`assets: ${ok} ok, ${fail} failed`);
