// Pack photos live in src/assets/packs: NAME.webp (large) and NAME-s.webp (small).
const files = import.meta.glob('../assets/packs/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const packUrl = (pack, small = false) =>
  files[`../assets/packs/${pack}${small ? '-s' : ''}.webp`];

export const packSrcSet = (pack) => `${packUrl(pack, true)} 480w, ${packUrl(pack)} 1000w`;

export const EMAIL = 'vexellapharmaceuticals@gmail.com';

// The order here is the order on the page.
// `packs` are the photos shown for that form in the scroll scene, left to right.
export const forms = [
  {
    id: 'injection',
    label: 'Injections',
    intro: 'Antibiotics and a B-vitamin injection, for I.V. or I.M. use as the pack states.',
    packs: ['MEROVEX', 'VEXEZONE', 'NERVEX25'],
  },
  {
    id: 'capsule',
    label: 'Capsules',
    intro: 'Rabeprazole and esomeprazole combinations, B vitamins, calcium, and multivitamins with omega 3.',
    packs: ['RABIVEXD', 'NERVEX', 'VEXQ'],
  },
  {
    id: 'tablet',
    label: 'Tablets',
    intro: 'Antibiotics, calcium with vitamin D3, and combination tablets.',
    packs: ['CALIVEX', 'RIFAVAX'],
  },
  {
    id: 'liquid',
    label: 'Syrups and drops',
    intro: 'Cough syrups, multivitamin syrup and drops, and an antihistamine syrup.',
    packs: ['VEXCOF', 'VEXOFITS', 'VEXOTUS', 'VEXOFIT'],
  },
  {
    id: 'powder',
    label: 'Sachets and powder',
    intro: 'A probiotic sachet and a protein powder.',
    packs: ['VEXOGUT'],
  },
];

// The groups on the About section, counted from productList.
export const groups = [
  { id: 'antibiotic', label: 'Antibiotics' },
  { id: 'nutrition', label: 'Vitamins and nutrition' },
  { id: 'ppi', label: 'Proton pump inhibitors' },
  { id: 'cough', label: 'Cough syrups' },
  { id: 'antihistamine', label: 'Antihistamines' },
  { id: 'gabapentinoid', label: 'Gabapentinoids' },
  { id: 'aceclofenac', label: 'Aceclofenac combinations' },
];

// To add a product: copy a block, give it a new id, and set
//   form:   'injection' | 'capsule' | 'tablet' | 'liquid' | 'powder', or null if not known
//   pack:   the photo name in src/assets/packs without .webp, or null if there is no photo
//   group:  one of the ids in groups
//   kind:   the class of medicine in a few plain words. Say what it is, never what it treats:
//           India restricts advertising prescription medicines to the public.
//   rx:     true when it needs a prescription (Schedule H or H1, or Rx printed on the pack)
//   onPack: words printed on the pack, such as the route or the pack size
//   warning: a warning the law requires with the product
//   framed: true when the photo is a flat label or has its own background (not a cut-out)
export const productList = [
  {
    id: 1,
    name: "VEXEZONE 1.5 injection",
    composition: "Cefaperozone 1000 Mg + Sulbactum 500 Mg",
    group: 'antibiotic',
    kind: 'Third-generation cephalosporin with a beta-lactamase inhibitor',
    rx: true,
    onPack: 'For I.M. / I.V. use. 1.5 g',
    form: 'injection',
    pack: 'VEXEZONE',
  },
  {
    id: 2,
    name: "MEROVEX 1.5 injection",
    composition: "Meropenem 1000 Mg + Sulbactum 500 Mg",
    group: 'antibiotic',
    kind: 'Carbapenem antibiotic with a beta-lactamase inhibitor',
    rx: true,
    onPack: 'For I.V. use only. 1.5 GM',
    form: 'injection',
    pack: 'MEROVEX',
  },
  {
    id: 3,
    name: "NERVEX  Sofgel Cap",
    composition: "Methyalcobalamin 1500 Mcg + ALA 100 Mg + Folic Acid 1.5 Mg + Pyridoxine 3 Mg",
    group: 'nutrition',
    kind: 'B vitamins with alpha lipoic acid',
    rx: true,
    onPack: '10 x 10 softgel capsules',
    form: 'capsule',
    pack: 'NERVEX',
  },
  {
    id: 4,
    name: "NERVEX 2.5 injection",
    composition: "Methyalcobalamin 2500 Mcg + Pyridoxine 100 Mg + Niacinamide 100 Mg",
    group: 'nutrition',
    kind: 'Vitamins B12, B6 and B3',
    rx: true,
    onPack: 'For I.M. / I.V. use only. 5 x 2 ml',
    form: 'injection',
    pack: 'NERVEX25',
  },
  {
    id: 5,
    name: "TAZOVEX 4.5 injection",
    composition: "Piperacillin 4000 Mg + Tazobactum 500 Mg",
    group: 'antibiotic',
    kind: 'Penicillin antibiotic with a beta-lactamase inhibitor',
    rx: true,
    onPack: 'For I.V. use only. 4.5 GM',
    form: 'injection',
    pack: 'TAZOVEX',
  },
  {
    id: 6,
    name: "RABIVEX LS Cap",
    composition: "Rabeprazole 20 Mg + Levosulpiride 75 Mg SR",
    group: 'ppi',
    kind: 'Proton pump inhibitor with levosulpiride',
    rx: true,
    onPack: '10 x 10 capsules',
    form: 'capsule',
    pack: 'RABIVEX',
  },
  {
    id: 7,
    name: "RABIVEX D Cap",
    composition: "Rabeprazole 20 Mg + Domperidone 30 Mg",
    group: 'ppi',
    kind: 'Proton pump inhibitor with domperidone',
    rx: true,
    onPack: '10 x 10 capsules',
    form: 'capsule',
    pack: 'RABIVEXD',
  },
  {
    id: 8,
    name: "VEX - Q10 Cap",
    composition: "Co Enzyme Q10, 100 Mg + Omega 3 Fatty Acid 150 Mg + Lycopene+ L Carnitine + A to Z Multivitamins + Antioxidants",
    group: 'nutrition',
    kind: 'Coenzyme Q10 with vitamins and omega 3',
    rx: false,
    onPack: '10 x 10 capsules',
    form: 'capsule',
    pack: 'VEXQ',
  },
  {
    id: 9,
    name: "CALIVEX D3 Tablets",
    composition: "Calcium Citrate 1000 Mg +  Magnesium 100 Mg + Vitamin D3 200IU + Zinic 4 Mg",
    group: 'nutrition',
    kind: 'Calcium with vitamin D3 and minerals',
    rx: true,
    onPack: '10 x 10 tablets',
    form: 'tablet',
    pack: 'CALIVEX',
  },
  {
    id: 10,
    name: "VEXOTUS SYP 100 ML & 60 ML",
    composition: "Each 5 ML Dextramethorphan 10 Mg + Phenylephrine 5 Mg + CPM 2 Mg",
    group: 'cough',
    kind: 'Cough suppressant, decongestant and antihistamine',
    rx: false,
    onPack: '60 ml',
    warning: 'Fixed dose combination shall not be used in children below four years of age.',
    form: 'liquid',
    pack: 'VEXOTUS',
  },
  {
    id: 11,
    name: "VEXOFIT Drops 30 ML",
    composition: "Multivitamins+ Antioxidants With DHA & Zinc",
    group: 'nutrition',
    kind: 'Multivitamin and mineral drops',
    rx: false,
    onPack: '30 ml. Mango flavour. With DHA and zinc',
    form: 'liquid',
    pack: 'VEXOFIT',
  },
  {
    id: 12,
    name: "VEXEPENEM 1GM",
    composition: "Meropenem 1000 Mg",
    group: 'antibiotic',
    kind: 'Carbapenem antibiotic',
    rx: true,
    onPack: 'For I.V. use only. Single dose vial. 1 GM',
    form: 'injection',
    pack: 'VEXEPENEM',
  },
  {
    id: 13,
    name: "VEX- GOLD Cap",
    composition: "Omega 3 Fatty Acid + A to Z Multivitamins +  Antioxidants",
    group: 'nutrition',
    kind: 'Multivitamin with omega 3',
    rx: false,
    onPack: '10 x 10 capsules',
    form: 'capsule',
    pack: 'VEXGOLD',
  },
  {
    id: 14,
    name: "VEXETAZ 4.5 injection",
    composition: "Piperacillin 4000 Mg + Tazobactum 500 Mg",
    group: 'antibiotic',
    kind: 'Penicillin antibiotic with a beta-lactamase inhibitor',
    rx: true,
    onPack: 'For I.V. use only. 4.5 GM',
    form: 'injection',
    pack: 'VEXETAZ',
  },
  {
    id: 15,
    name: "VEX- COF Syrup 100 ML & 60 ML",
    composition: "Each 5 ML, Terbutaline 1.25 Mg + Ambroxol Hydrochloride 15 Mg + Guaphenesine 50 Mg + Menthol 1 Mg",
    group: 'cough',
    kind: 'Bronchodilator, mucolytic and expectorant',
    rx: true,
    onPack: '100 ml',
    form: 'liquid',
    pack: 'VEXCOF',
  },
  {
    id: 16,
    name: "VEXOFIT Syrup  200 ML  & 100 ML",
    composition: "Multivitamins+ Antioxidants with DHA",
    group: 'nutrition',
    kind: 'Multivitamin syrup',
    rx: false,
    onPack: '100 ml. Health supplement',
    form: 'liquid',
    pack: 'VEXOFITS',
  },
  {
    id: 17,
    name: "BUTACEF 1 GM injection",
    composition: "Ceftriaxone Sodium 1 GM",
    group: 'antibiotic',
    kind: 'Third-generation cephalosporin antibiotic',
    rx: true,
    onPack: 'For I.V. / I.M. use only. 1 GM',
    form: 'injection',
    pack: 'BUTACEF',
  },
  {
    id: 29,
    name: "VEXOGUT",
    composition: "Bourlardii 250 mg",
    group: 'nutrition',
    kind: 'Probiotic yeast',
    rx: false,
    onPack: '10 x 1 gm sachets. Lemon flavour',
    form: 'powder',
    pack: 'VEXOGUT',
    framed: true,
  },
  {
    id: 30,
    name: "CALIVEX PLUS",
    composition: "Calcitrol + Calcium Citrate Malate + Methylcobalamin + Vitamin K2-7",
    group: 'nutrition',
    kind: 'Calcium with vitamins',
    rx: false,
    onPack: '10 x 10 softgel capsules',
    form: 'capsule',
    pack: 'CALIVEXPLUS',
    framed: true,
  },
  {
    id: 31,
    name: "RIFAVAX 400",
    composition: "",
    group: 'antibiotic',
    kind: 'Rifamycin antibiotic',
    rx: true,
    onPack: 'Rifaximin Tablets 400mg. 10 x 1 x 10 tablets',
    form: 'tablet',
    pack: 'RIFAVAX',
    framed: true,
  },
  {
    id: 32,
    name: "FAROVAX 300",
    composition: "Faropenem Sodium Tablets 300mg",
    group: 'antibiotic',
    kind: 'Penem antibiotic',
    rx: true,
    onPack: 'Faropenem Sodium Tablets 300mg (ER)',
    form: 'tablet',
    pack: 'FAROVAX',
    framed: true,
  },
  {
    id: 18,
    name: "CYPOVEX Syrup 200 ML",
    composition: "Cyproheptadine, tricholine citrate and sorbitol",
    group: 'antihistamine',
    kind: 'Antihistamine with tricholine citrate',
    rx: false,
    form: 'liquid',
    pack: null,
  },
  {
    id: 19,
    name: "GABAVEX-NT 400 Tablet",
    composition: "Gabapenten 400 Mg + Nortripline 10 Mg",
    group: 'gabapentinoid',
    kind: 'Gabapentinoid with nortriptyline',
    rx: true,
    form: 'tablet',
    pack: null,
  },
  {
    id: 20,
    name: "ACECLOVEX- SP",
    composition: "Aceclofenic+ Paracetamol+ Serrotiopeptidase",
    group: 'aceclofenac',
    kind: 'Anti-inflammatory with paracetamol and an enzyme',
    rx: true,
    form: null,
    pack: null,
  },
  {
    id: 21,
    name: "NERVEX -P Cap",
    composition: "Methyalcobalamin+ Pregabalamin",
    group: 'gabapentinoid',
    kind: 'Gabapentinoid with vitamin B12',
    rx: true,
    form: 'capsule',
    pack: null,
  },
  {
    id: 22,
    name: "VEX-KAST Tablet",
    composition: "Fexofenedine + Montulokast",
    group: 'antihistamine',
    kind: 'Antihistamine with a leukotriene receptor antagonist',
    rx: true,
    form: 'tablet',
    pack: null,
  },
  {
    id: 23,
    name: "AZIVEX- 500 Tablet",
    composition: "Azithromycin 500 Mg",
    group: 'antibiotic',
    kind: 'Macrolide antibiotic',
    rx: true,
    form: 'tablet',
    pack: null,
  },
  {
    id: 24,
    name: "AZIVEX-250 Mg",
    composition: "Azithromycin 250 Mg",
    group: 'antibiotic',
    kind: 'Macrolide antibiotic',
    rx: true,
    form: null,
    pack: null,
  },
  {
    id: 25,
    name: "AZIVEX-100",
    composition: "Azithromycin 100 Mg",
    group: 'antibiotic',
    kind: 'Macrolide antibiotic',
    rx: true,
    form: null,
    pack: null,
  },
  {
    id: 26,
    name: "PROTIVEX Powder",
    composition: "High Quality Protein Powder",
    group: 'nutrition',
    kind: 'Protein powder',
    rx: false,
    form: 'powder',
    pack: null,
  },
  {
    id: 27,
    name: "ESOVEX-D Cap",
    composition: "Esomeprazole + Domperidone",
    group: 'ppi',
    kind: 'Proton pump inhibitor with domperidone',
    rx: true,
    form: 'capsule',
    pack: null,
  },
  {
    id: 28,
    name: "ACECLOVEX- TH Tablet",
    composition: "Thiocolchicoside + aceclofenac + paracetamol",
    group: 'aceclofenac',
    kind: 'Muscle relaxant with an anti-inflammatory and paracetamol',
    rx: true,
    form: 'tablet',
    pack: null,
  },
];

// Lets people find a product by the usual spelling as well as the one on the list.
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
      `${p.name} ${p.composition} ${p.form ?? ''} ${p.kind} ${p.onPack ?? ''}`.toLowerCase();
    const extra = Object.keys(otherSpellings)
      .filter((k) => words.includes(k))
      .map((k) => otherSpellings[k])
      .join(' ');
    return [p.id, squash(`${words} ${extra}`)];
  }),
);

// `filter` is 'all', a form id or a group id.
export const findProducts = (query, filter) => {
  const parts = query.split(/\s+/).map(squash).filter(Boolean);
  return productList.filter(
    (p) =>
      (filter === 'all' || p.form === filter || p.group === filter) &&
      parts.every((w) => index.get(p.id).includes(w)),
  );
};
