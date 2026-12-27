// Pack photos live in src/assets/packs. A photo named after a product's slug, such as
// azivex-500-tablets.png, is used for that product by itself. NAME-s is an optional small copy.
const files = Object.fromEntries(
  Object.entries(
    import.meta.glob('../assets/packs/*.{webp,png,jpg,jpeg}', {
      eager: true,
      query: '?url',
      import: 'default',
    }),
  ).map(([path, url]) => [path.match(/([^/]+)\.\w+$/)[1], url]),
);

export const packUrl = (pack, small = false) => (small && files[`${pack}-s`]) || files[pack];

export const packSrcSet = (pack) =>
  files[`${pack}-s`] ? `${files[`${pack}-s`]} 480w, ${files[pack]} 1000w` : undefined;

// Boxes drawn for products that have no pack photo yet. They are used only until a photo of the
// real pack is added, and the page says "Actual pack may differ" beside them.
const designs = Object.fromEntries(
  Object.entries(
    import.meta.glob('../assets/packs/designed/*.webp', {
      eager: true,
      query: '?url',
      import: 'default',
    }),
  ).map(([path, url]) => [path.match(/([^/]+)\.\w+$/)[1], url]),
);

export const designUrl = (slug) => designs[`${slug}-s`];

export const designSrcSet = (slug) => `${designs[`${slug}-s`]} 480w, ${designs[slug]} 1000w`;

export const EMAIL = 'info@vexellapharmaceuticals.com';

// The order here is the order on the page.
export const forms = [
  {
    id: 'injection',
    label: 'Injections',
    one: 'Injection',
  },
  {
    id: 'capsule',
    label: 'Capsules',
    one: 'Capsule',
  },
  {
    id: 'tablet',
    label: 'Tablets',
    one: 'Tablet',
  },
  {
    id: 'liquid',
    label: 'Syrups and drops',
    one: 'Oral liquid',
  },
  {
    id: 'powder',
    label: 'Sachets and powder',
    one: 'Powder',
  },
];

// Medical areas. Visitors do not see them: they only choose the related products on a product page.
export const ranges = [
  {
    id: 'anti-infectives',
    label: 'Anti-infectives',
    text: 'Injectable and oral antibiotics: cephalosporins, carbapenems, penicillin combinations, macrolides, a lincosamide, a penem and a rifamycin.',
  },
  {
    id: 'gastroenterology',
    label: 'Gastroenterology',
    text: 'Proton pump inhibitor capsules with domperidone or levosulpiride, and a probiotic sachet.',
  },
  {
    id: 'respiratory-and-allergy',
    label: 'Respiratory and allergy',
    text: 'Cough syrups, an antihistamine syrup, and fexofenadine with montelukast.',
  },
  {
    id: 'neurology-and-pain',
    label: 'Neurology and pain',
    text: 'Gabapentin and pregabalin combinations, and aceclofenac combinations.',
  },
  {
    id: 'vitamins-and-nutrition',
    label: 'Vitamins and nutrition',
    text: 'Vitamin B12 capsules and injection, calcium with vitamin D3, multivitamins and a protein powder.',
  },
];

// To add a product: copy a block, give it a new id, and set
//   form:   'injection' | 'capsule' | 'tablet' | 'liquid' | 'powder', or null if not known
//   pack:   the photo name in src/assets/packs without .webp. With null, a photo named after
//           the slug is used if there is one, and after that a drawn box in packs/designed
//   slug:   the page address, as in /products/SLUG. Never change it once the site is live
//   range:  one of the ids in ranges
//   actives: the standard names of the ingredients, for the page title and for Google
//   kind:   the class of medicine in a few plain words. Say what it is, never what it treats:
//           India restricts advertising prescription medicines to the public.
//   rx:     true when it needs a prescription (Schedule H or H1, or Rx printed on the pack)
//   onPack: words printed on the pack, such as the route or the pack size
//   warning: a warning the law requires with the product
//   otherMaker: true when the pack carries another company's mark. The page then names no company
//   about:  the company's own text about the product, shown on its page
//   framed: true when the photo is a flat label or has its own background (not a cut-out)
const products = [
  {
    id: 1,
    slug: 'vexezone-1-5-injection',
    name: "VEXEZONE 1.5 injection",
    composition: "Cefoperazone 1000 Mg + Sulbactam 500 Mg",
    range: 'anti-infectives',
    actives: ['Cefoperazone', 'Sulbactam'],
    kind: 'Third-generation cephalosporin with a beta-lactamase inhibitor',
    rx: true,
    onPack: 'For I.M. / I.V. use. 1.5 g',
    form: 'injection',
    pack: 'VEXEZONE',
  },
  {
    id: 2,
    slug: 'merovex-1-5-injection',
    name: "MEROVEX 1.5 injection",
    composition: "Meropenem 1000 Mg + Sulbactam 500 Mg",
    range: 'anti-infectives',
    actives: ['Meropenem', 'Sulbactam'],
    kind: 'Carbapenem antibiotic with a beta-lactamase inhibitor',
    rx: true,
    onPack: 'For I.V. use only. 1.5 GM',
    form: 'injection',
    pack: 'MEROVEX',
  },
  {
    id: 3,
    slug: 'nervex-capsules',
    name: "NERVEX  Sofgel Cap",
    composition: "Methylcobalamin 1500 Mcg + ALA 100 Mg + Folic Acid 1.5 Mg + Pyridoxine 3 Mg",
    range: 'vitamins-and-nutrition',
    actives: ['Methylcobalamin', 'Alpha lipoic acid', 'Folic acid', 'Pyridoxine'],
    kind: 'B vitamins with alpha lipoic acid',
    rx: true,
    onPack: '10 x 10 softgel capsules',
    form: 'capsule',
    pack: 'NERVEX',
  },
  {
    id: 4,
    slug: 'nervex-2-5-injection',
    name: "NERVEX 2.5 injection",
    composition: "Methylcobalamin 2500 Mcg + Pyridoxine 100 Mg + Niacinamide 100 Mg",
    range: 'vitamins-and-nutrition',
    actives: ['Methylcobalamin', 'Pyridoxine', 'Niacinamide'],
    kind: 'Vitamins B12, B6 and B3',
    rx: true,
    onPack: 'For I.M. / I.V. use only. 5 x 2 ml',
    form: 'injection',
    pack: 'NERVEX25',
  },
  {
    id: 33,
    slug: 'nervex-g-tablets',
    name: "NERVEX-G Tablets",
    composition: "Gabapentin 100 Mg + Methylcobalamin 750 Mcg + Nortriptyline 10 Mg",
    range: 'neurology-and-pain',
    actives: ['Gabapentin', 'Nortriptyline', 'Methylcobalamin'],
    kind: 'Gabapentinoid with nortriptyline and vitamin B12',
    rx: true,
    onPack: '10 x 10 tablets',
    form: 'tablet',
    pack: 'NERVEXG',
  },
  {
    id: 5,
    slug: 'tazovex-4-5-injection',
    name: "TAZOVEX 4.5 injection",
    composition: "Piperacillin 4000 Mg + Tazobactam 500 Mg",
    range: 'anti-infectives',
    actives: ['Piperacillin', 'Tazobactam'],
    kind: 'Penicillin antibiotic with a beta-lactamase inhibitor',
    rx: true,
    onPack: 'For I.V. use only. 4.5 GM',
    form: 'injection',
    pack: 'TAZOVEX',
  },
  {
    id: 34,
    slug: 'clinron-600-injection',
    name: "CLINRON-600 injection",
    composition: "Clindamycin 600 mg / 4 ml",
    range: 'anti-infectives',
    actives: ['Clindamycin'],
    kind: 'Lincosamide antibiotic',
    rx: true,
    onPack: 'For IM / IV use only. 4 ml ampoule',
    form: 'injection',
    pack: 'CLINRON',
    otherMaker: true,
  },
  {
    id: 6,
    slug: 'rabivex-ls-capsules',
    name: "RABIVEX LS Cap",
    composition: "Rabeprazole 20 Mg + Levosulpiride 75 Mg SR",
    range: 'gastroenterology',
    actives: ['Rabeprazole', 'Levosulpiride'],
    kind: 'Proton pump inhibitor with levosulpiride',
    rx: true,
    onPack: '10 x 10 capsules',
    form: 'capsule',
    pack: 'RABIVEX',
  },
  {
    id: 7,
    slug: 'rabivex-d-capsules',
    name: "RABIVEX D Cap",
    composition: "Rabeprazole 20 Mg + Domperidone 30 Mg",
    range: 'gastroenterology',
    actives: ['Rabeprazole', 'Domperidone'],
    kind: 'Proton pump inhibitor with domperidone',
    rx: true,
    onPack: '10 x 10 capsules',
    form: 'capsule',
    pack: 'RABIVEXD',
  },
  {
    id: 8,
    slug: 'vex-q10-capsules',
    name: "VEX - Q10 Cap",
    composition: "Co-Enzyme Q10, Lycopene, American Ginseng extract, Ginkgo biloba extract, Green tea extract, Omega-3 fatty acids, L-Arginine, L-Carnitine L-Tartrate with Multivitamins",
    range: 'vitamins-and-nutrition',
    actives: [
      'Coenzyme Q10',
      'Lycopene',
      'American ginseng extract',
      'Ginkgo biloba extract',
      'Green tea extract',
      'Omega 3 fatty acids',
      'L-arginine',
      'L-carnitine L-tartrate',
      'Multivitamins',
    ],
    kind: 'Coenzyme Q10 with vitamins and omega 3',
    rx: false,
    onPack: '10 x 1 x 10 capsules',
    form: 'capsule',
    pack: 'VEXQ',
  },
  {
    id: 9,
    slug: 'calivex-d3-tablets',
    name: "CALIVEX D3 Tablets",
    composition: "Calcium Citrate 1000 Mg +  Magnesium 100 Mg + Vitamin D3 200IU + Zinc 4 Mg",
    range: 'vitamins-and-nutrition',
    actives: ['Calcium citrate', 'Magnesium', 'Vitamin D3', 'Zinc'],
    kind: 'Calcium with vitamin D3 and minerals',
    rx: true,
    onPack: '10 x 10 tablets',
    form: 'tablet',
    pack: 'CALIVEX',
  },
  {
    id: 10,
    slug: 'vexotus-d-syrup',
    name: "VEXOTUS-D Syrup 100 ML",
    composition: "Each 5 ML contains Dextromethorphan 10 Mg + CPM 2 Mg + Phenylephrine 5 Mg",
    range: 'respiratory-and-allergy',
    actives: ['Dextromethorphan', 'Chlorpheniramine', 'Phenylephrine'],
    kind: 'Cough suppressant, decongestant and antihistamine',
    rx: true,
    onPack: '100 ml. Mix fruit flavour',
    warning: 'Fixed dose combination shall not be used in children below four years of age.',
    form: 'liquid',
    pack: 'VEXOTUS',
  },
  {
    id: 35,
    slug: 'vexotus-syrup-60-ml',
    name: "VEXOTUS Syrup 60 ML",
    composition: "Each 5 ML contains Dextromethorphan 10 Mg + CPM 2 Mg + Phenylephrine 5 Mg",
    range: 'respiratory-and-allergy',
    actives: ['Dextromethorphan', 'Chlorpheniramine', 'Phenylephrine'],
    kind: 'Cough suppressant, decongestant and antihistamine',
    rx: true,
    onPack: '60 ml. Mix fruit flavour',
    warning: 'Fixed dose combination shall not be used in children below four years of age.',
    form: 'liquid',
    pack: 'VEXOTUS60',
  },
  {
    id: 11,
    slug: 'vexofit-drops',
    name: "VEXOFIT Drops 30 ML",
    composition: "Multivitamins+ Antioxidants With DHA & Zinc",
    range: 'vitamins-and-nutrition',
    actives: ['Multivitamins', 'Antioxidants', 'DHA', 'Zinc'],
    kind: 'Multivitamin and mineral drops',
    rx: false,
    onPack: '30 ml. Mango flavour. With DHA and zinc',
    form: 'liquid',
    pack: 'VEXOFIT',
  },
  {
    id: 12,
    slug: 'vexepenem-1gm-injection',
    name: "VEXEPENEM 1GM",
    composition: "Meropenem 1000 Mg",
    range: 'anti-infectives',
    actives: ['Meropenem'],
    kind: 'Carbapenem antibiotic',
    rx: true,
    onPack: 'For I.V. use only. Single dose vial. 1 GM',
    form: 'injection',
    pack: 'VEXEPENEM',
  },
  {
    id: 13,
    slug: 'vex-gold-capsules',
    name: "VEX- GOLD Cap",
    composition: "Omega 3 Fatty Acid + A to Z Multivitamins +  Antioxidants",
    range: 'vitamins-and-nutrition',
    actives: ['Omega 3 fatty acids', 'Multivitamins', 'Antioxidants'],
    kind: 'Multivitamin with omega 3',
    rx: false,
    onPack: '10 x 10 capsules',
    form: 'capsule',
    pack: 'VEXGOLD',
  },
  {
    id: 14,
    slug: 'vexetaz-4-5-injection',
    name: "VEXETAZ 4.5 injection",
    composition: "Piperacillin 4000 Mg + Tazobactam 500 Mg",
    range: 'anti-infectives',
    actives: ['Piperacillin', 'Tazobactam'],
    kind: 'Penicillin antibiotic with a beta-lactamase inhibitor',
    rx: true,
    onPack: 'For I.V. use only. 4.5 GM',
    form: 'injection',
    pack: 'VEXETAZ',
  },
  {
    id: 15,
    slug: 'vex-cof-syrup',
    name: "VEX- COF Syrup 100 ML & 60 ML",
    composition: "Each 5 ML, Terbutaline 1.25 Mg + Ambroxol Hydrochloride 15 Mg + Guaiphenesin 50 Mg + Menthol 1 Mg",
    range: 'respiratory-and-allergy',
    actives: ['Terbutaline', 'Ambroxol', 'Guaiphenesin', 'Menthol'],
    kind: 'Bronchodilator, mucolytic and expectorant',
    rx: true,
    onPack: '100 ml',
    form: 'liquid',
    pack: 'VEXCOF',
  },
  {
    id: 16,
    slug: 'vexofit-syrup',
    name: "VEXOFIT Syrup  200 ML  & 100 ML",
    composition: "Multivitamins+ Antioxidants with DHA",
    range: 'vitamins-and-nutrition',
    actives: ['Multivitamins', 'Antioxidants', 'DHA'],
    kind: 'Multivitamin syrup',
    rx: false,
    onPack: '100 ml. Health supplement',
    form: 'liquid',
    pack: 'VEXOFITS',
  },
  {
    id: 17,
    slug: 'butacef-1gm-injection',
    name: "BUTACEF 1 GM injection",
    composition: "Ceftriaxone Sodium 1 GM",
    range: 'anti-infectives',
    actives: ['Ceftriaxone'],
    kind: 'Third-generation cephalosporin antibiotic',
    rx: true,
    onPack: 'For I.V. / I.M. use only. 1 GM',
    form: 'injection',
    pack: 'BUTACEF',
  },
  {
    id: 29,
    slug: 'vexogut-sachet',
    name: "VEXOGUT",
    composition: "Boulardii 250 mg",
    range: 'gastroenterology',
    actives: ['Saccharomyces boulardii'],
    kind: 'Probiotic yeast',
    rx: false,
    onPack: '10 x 1 gm sachets. Lemon flavour',
    form: 'powder',
    pack: 'VEXOGUT',
    framed: true,
  },
  {
    id: 30,
    slug: 'calivex-plus-capsules',
    name: "CALIVEX-PLUS",
    composition: "Calcitriol + Calcium Citrate Malate + Methylcobalamin + Vitamin K2-7",
    range: 'vitamins-and-nutrition',
    actives: ['Calcitriol', 'Calcium citrate malate', 'Methylcobalamin', 'Vitamin K2-7'],
    kind: 'Calcium with vitamins',
    rx: false,
    onPack: '10 x 10 softgel capsules',
    form: 'capsule',
    pack: 'CALIVEXPLUS',
  },
  {
    id: 31,
    slug: 'rifavax-400-tablets',
    name: "RIFAVAX 400",
    composition: "",
    range: 'anti-infectives',
    actives: ['Rifaximin'],
    kind: 'Rifamycin antibiotic',
    rx: true,
    onPack: 'Rifaximin Tablets 400mg. 10 x 1 x 10 tablets',
    form: 'tablet',
    pack: 'RIFAVAX',
    framed: true,
  },
  {
    id: 32,
    slug: 'farovax-300-tablets',
    name: "FAROVAX 300",
    composition: "Faropenem Sodium Tablets 300mg",
    range: 'anti-infectives',
    actives: ['Faropenem'],
    kind: 'Penem antibiotic',
    rx: true,
    onPack: 'Faropenem Sodium Tablets 300mg (ER)',
    form: 'tablet',
    pack: 'FAROVAX',
    framed: true,
  },
  {
    id: 18,
    slug: 'cypovex-syrup',
    name: "CYPOVEX Syrup 200 ML",
    composition: "Cyproheptadine, tricholine citrate and sorbitol",
    range: 'respiratory-and-allergy',
    actives: ['Cyproheptadine', 'Tricholine citrate', 'Sorbitol'],
    kind: 'Antihistamine with tricholine citrate',
    rx: false,
    form: 'liquid',
    pack: null,
  },
  {
    id: 19,
    slug: 'gabavex-nt-400-tablets',
    name: "GABAVEX-NT 400 Tablet",
    composition: "Gabapentin 400 Mg + Nortriptyline 10 Mg",
    range: 'neurology-and-pain',
    actives: ['Gabapentin', 'Nortriptyline'],
    kind: 'Gabapentinoid with nortriptyline',
    rx: true,
    form: 'tablet',
    pack: null,
  },
  {
    id: 20,
    slug: 'aceclovex-sp',
    name: "ACECLOVEX-SP Tablet",
    composition: "Aceclofenac + Paracetamol + Serratiopeptidase",
    range: 'neurology-and-pain',
    actives: ['Aceclofenac', 'Paracetamol', 'Serratiopeptidase'],
    kind: 'Anti-inflammatory with paracetamol and an enzyme',
    rx: true,
    form: 'tablet',
    pack: null,
  },
  {
    id: 21,
    slug: 'nervex-p-capsules',
    name: "NERVEX -P Cap",
    composition: "Methylcobalamin + Pregabalin",
    range: 'neurology-and-pain',
    actives: ['Methylcobalamin', 'Pregabalin'],
    kind: 'Gabapentinoid with vitamin B12',
    rx: true,
    form: 'capsule',
    pack: null,
  },
  {
    id: 22,
    slug: 'vex-kast-tablets',
    name: "VEX-KAST Tablet",
    composition: "Fexofenadine + Montelukast",
    range: 'respiratory-and-allergy',
    actives: ['Fexofenadine', 'Montelukast'],
    kind: 'Antihistamine with a leukotriene receptor antagonist',
    rx: true,
    form: 'tablet',
    pack: null,
  },
  {
    id: 23,
    slug: 'azivex-500-tablets',
    name: "AZIVEX- 500 Tablet",
    composition: "Azithromycin 500 Mg",
    range: 'anti-infectives',
    actives: ['Azithromycin'],
    kind: 'Macrolide antibiotic',
    rx: true,
    form: 'tablet',
    pack: null,
  },
  {
    id: 24,
    slug: 'azivex-250',
    name: "AZIVEX-250 Tablet",
    composition: "Azithromycin 250 Mg",
    range: 'anti-infectives',
    actives: ['Azithromycin'],
    kind: 'Macrolide antibiotic',
    rx: true,
    form: 'tablet',
    pack: null,
  },
  {
    id: 25,
    slug: 'azivex-100',
    name: "AZIVEX-100 Suspension 100 ML",
    composition: "Each 5 ML contains Azithromycin 100 Mg",
    range: 'anti-infectives',
    actives: ['Azithromycin'],
    kind: 'Macrolide antibiotic',
    rx: true,
    form: 'liquid',
    pack: null,
  },
  {
    id: 37,
    slug: 'azivex-200-suspension',
    name: "AZIVEX-200 Suspension 200 ML",
    composition: "Each 5 ML contains Azithromycin 200 Mg",
    range: 'anti-infectives',
    actives: ['Azithromycin'],
    kind: 'Macrolide antibiotic',
    rx: true,
    form: 'liquid',
    pack: null,
  },
  {
    id: 26,
    slug: 'protivex-powder',
    name: "PROTIVEX Powder",
    composition: "High Quality Protein Powder",
    range: 'vitamins-and-nutrition',
    actives: ['Protein'],
    kind: 'Protein powder',
    rx: false,
    form: 'powder',
    pack: null,
  },
  {
    id: 27,
    slug: 'esovex-d-capsules',
    name: "ESOVEX-D Cap",
    composition: "Esomeprazole + Domperidone",
    range: 'gastroenterology',
    actives: ['Esomeprazole', 'Domperidone'],
    kind: 'Proton pump inhibitor with domperidone',
    rx: true,
    form: 'capsule',
    pack: null,
  },
  {
    id: 28,
    slug: 'aceclovex-th-tablets',
    name: "ACECLOVEX- TH Tablet",
    composition: "Thiocolchicoside + aceclofenac + paracetamol",
    range: 'neurology-and-pain',
    actives: ['Thiocolchicoside', 'Aceclofenac', 'Paracetamol'],
    kind: 'Muscle relaxant with an anti-inflammatory and paracetamol',
    rx: true,
    form: 'tablet',
    pack: null,
  },
  {
    id: 36,
    slug: 'itravex-200-capsules',
    name: "ITRAVEX 200 Capsule",
    composition: "Itraconazole 200 Mg",
    range: 'anti-infectives',
    actives: ['Itraconazole'],
    kind: 'Triazole antifungal',
    about:
      'Itraconazole 200 mg is a prescription triazole antifungal capsule used to treat fungal infections of the skin, nails, mouth, throat, and internal organs.',
    rx: true,
    form: 'capsule',
    pack: null,
  },
];

// Lets people find a product by the usual spelling as well as the one on the list.
export const productList = products.map((p) =>
  p.pack || !files[p.slug]
    ? { ...p, designed: !p.pack && Boolean(designs[p.slug]) }
    : { ...p, pack: p.slug, framed: true },
);

const otherSpellings = {
  sulbactam: 'sulbactum',
  tazobactam: 'tazobactum',
  cefoperazone: 'cefaperozone',
  methyalcobalamin: 'methylcobalamin vitamin b12',
  methylcobalamin: 'vitamin b12',
  sofgel: 'softgel',
  dextramethorphan: 'dextromethorphan',
  cpm: 'chlorpheniramine',
  guaiphenesin: 'guaifenesin guaphenesine',
  boulardii: 'bourlardii saccharomyces',
  calcitrol: 'calcitriol',
  gabapentin: 'gabapenten',
  nortriptyline: 'nortripline',
  aceclofenac: 'aceclofenic',
  serratiopeptidase: 'serrotiopeptidase',
  pregabalin: 'pregabalamin',
  fexofenadine: 'fexofenedine',
  montelukast: 'montulokast',
  rifavax: 'rifaximin',
  syp: 'syrup',
  suspension: 'syrup',
  expectorant: 'cough',
};

const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const index = new Map(
  productList.map((p) => {
    const words =
      `${p.name} ${p.composition} ${p.form ?? ''} ${p.kind} ${p.onPack ?? ''} ${p.actives.join(' ')}`.toLowerCase();
    const extra = Object.keys(otherSpellings)
      .filter((k) => words.includes(k))
      .map((k) => otherSpellings[k])
      .join(' ');
    return [p.id, squash(`${words} ${extra}`)];
  }),
);

export const findProducts = (query) => {
  const parts = query.split(/\s+/).map(squash).filter(Boolean);
  return productList.filter((p) => parts.every((w) => index.get(p.id).includes(w)));
};

export const cleanName = (product) => product.name.replace(/\s+/g, ' ').trim();

export const inRange = (id) => productList.filter((p) => p.range === id);
