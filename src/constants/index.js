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

// The product range, by medical area. Each one has a page at /range/ID.
export const ranges = [
  {
    id: 'anti-infectives',
    label: 'Anti-infectives',
    text: 'Injectable and oral antibiotics: cephalosporins, carbapenems, penicillin combinations, macrolides, a penem and a rifamycin.',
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
//           the slug is used if there is one
//   slug:   the page address, as in /products/SLUG. Never change it once the site is live
//   range:  one of the ids in ranges
//   actives: the standard names of the ingredients, for the page title and for Google
//   kind:   the class of medicine in a few plain words. Say what it is, never what it treats:
//           India restricts advertising prescription medicines to the public.
//   rx:     true when it needs a prescription (Schedule H or H1, or Rx printed on the pack)
//   onPack: words printed on the pack, such as the route or the pack size
//   warning: a warning the law requires with the product
//   framed: true when the photo is a flat label or has its own background (not a cut-out)
const products = [
  {
    id: 1,
    slug: 'vexezone-1-5-injection',
    name: "VEXEZONE 1.5 injection",
    composition: "Cefaperozone 1000 Mg + Sulbactum 500 Mg",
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
    composition: "Meropenem 1000 Mg + Sulbactum 500 Mg",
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
    composition: "Methyalcobalamin 1500 Mcg + ALA 100 Mg + Folic Acid 1.5 Mg + Pyridoxine 3 Mg",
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
    composition: "Methyalcobalamin 2500 Mcg + Pyridoxine 100 Mg + Niacinamide 100 Mg",
    range: 'vitamins-and-nutrition',
    actives: ['Methylcobalamin', 'Pyridoxine', 'Niacinamide'],
    kind: 'Vitamins B12, B6 and B3',
    rx: true,
    onPack: 'For I.M. / I.V. use only. 5 x 2 ml',
    form: 'injection',
    pack: 'NERVEX25',
  },
  {
    id: 5,
    slug: 'tazovex-4-5-injection',
    name: "TAZOVEX 4.5 injection",
    composition: "Piperacillin 4000 Mg + Tazobactum 500 Mg",
    range: 'anti-infectives',
    actives: ['Piperacillin', 'Tazobactam'],
    kind: 'Penicillin antibiotic with a beta-lactamase inhibitor',
    rx: true,
    onPack: 'For I.V. use only. 4.5 GM',
    form: 'injection',
    pack: 'TAZOVEX',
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
    composition: "Co Enzyme Q10, 100 Mg + Omega 3 Fatty Acid 150 Mg + Lycopene+ L Carnitine + A to Z Multivitamins + Antioxidants",
    range: 'vitamins-and-nutrition',
    actives: ['Coenzyme Q10', 'Omega 3 fatty acids', 'Lycopene', 'L-carnitine', 'Multivitamins'],
    kind: 'Coenzyme Q10 with vitamins and omega 3',
    rx: false,
    onPack: '10 x 10 capsules',
    form: 'capsule',
    pack: 'VEXQ',
  },
  {
    id: 9,
    slug: 'calivex-d3-tablets',
    name: "CALIVEX D3 Tablets",
    composition: "Calcium Citrate 1000 Mg +  Magnesium 100 Mg + Vitamin D3 200IU + Zinic 4 Mg",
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
    slug: 'vexotus-syrup',
    name: "VEXOTUS SYP 100 ML & 60 ML",
    composition: "Each 5 ML Dextramethorphan 10 Mg + Phenylephrine 5 Mg + CPM 2 Mg",
    range: 'respiratory-and-allergy',
    actives: ['Dextromethorphan', 'Phenylephrine', 'Chlorpheniramine'],
    kind: 'Cough suppressant, decongestant and antihistamine',
    rx: false,
    onPack: '60 ml',
    warning: 'Fixed dose combination shall not be used in children below four years of age.',
    form: 'liquid',
    pack: 'VEXOTUS',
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
    composition: "Piperacillin 4000 Mg + Tazobactum 500 Mg",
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
    composition: "Each 5 ML, Terbutaline 1.25 Mg + Ambroxol Hydrochloride 15 Mg + Guaphenesine 50 Mg + Menthol 1 Mg",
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
    composition: "Bourlardii 250 mg",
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
    name: "CALIVEX PLUS",
    composition: "Calcitrol + Calcium Citrate Malate + Methylcobalamin + Vitamin K2-7",
    range: 'vitamins-and-nutrition',
    actives: ['Calcitriol', 'Calcium citrate malate', 'Methylcobalamin', 'Vitamin K2-7'],
    kind: 'Calcium with vitamins',
    rx: false,
    onPack: '10 x 10 softgel capsules',
    form: 'capsule',
    pack: 'CALIVEXPLUS',
    framed: true,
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
    composition: "Gabapenten 400 Mg + Nortripline 10 Mg",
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
    name: "ACECLOVEX- SP",
    composition: "Aceclofenic+ Paracetamol+ Serrotiopeptidase",
    range: 'neurology-and-pain',
    actives: ['Aceclofenac', 'Paracetamol', 'Serratiopeptidase'],
    kind: 'Anti-inflammatory with paracetamol and an enzyme',
    rx: true,
    form: null,
    pack: null,
  },
  {
    id: 21,
    slug: 'nervex-p-capsules',
    name: "NERVEX -P Cap",
    composition: "Methyalcobalamin+ Pregabalamin",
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
    composition: "Fexofenedine + Montulokast",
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
    name: "AZIVEX-250 Mg",
    composition: "Azithromycin 250 Mg",
    range: 'anti-infectives',
    actives: ['Azithromycin'],
    kind: 'Macrolide antibiotic',
    rx: true,
    form: null,
    pack: null,
  },
  {
    id: 25,
    slug: 'azivex-100',
    name: "AZIVEX-100",
    composition: "Azithromycin 100 Mg",
    range: 'anti-infectives',
    actives: ['Azithromycin'],
    kind: 'Macrolide antibiotic',
    rx: true,
    form: null,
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
];

// Lets people find a product by the usual spelling as well as the one on the list.
export const productList = products.map((p) =>
  p.pack || !files[p.slug] ? p : { ...p, pack: p.slug, framed: true },
);

const otherSpellings = {
  sulbactum: 'sulbactam',
  tazobactum: 'tazobactam',
  cefaperozone: 'cefoperazone',
  methyalcobalamin: 'methylcobalamin vitamin b12',
  methylcobalamin: 'vitamin b12',
  sofgel: 'softgel',
  zinic: 'zinc',
  dextramethorphan: 'dextromethorphan',
  cpm: 'chlorpheniramine',
  guaphenesine: 'guaifenesin guaiphenesin',
  bourlardii: 'boulardii saccharomyces',
  calcitrol: 'calcitriol',
  gabapenten: 'gabapentin',
  nortripline: 'nortriptyline',
  aceclofenic: 'aceclofenac',
  serrotiopeptidase: 'serratiopeptidase',
  pregabalamin: 'pregabalin',
  fexofenedine: 'fexofenadine',
  montulokast: 'montelukast',
  rifavax: 'rifaximin',
  syp: 'syrup',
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

// `filter` is 'all', a form id or a range id.
export const findProducts = (query, filter) => {
  const parts = query.split(/\s+/).map(squash).filter(Boolean);
  return productList.filter(
    (p) =>
      (filter === 'all' || p.form === filter || p.range === filter) &&
      parts.every((w) => index.get(p.id).includes(w)),
  );
};

export const cleanName = (product) => product.name.replace(/\s+/g, ' ').trim();

export const inRange = (id) => productList.filter((p) => p.range === id);
