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
  { id: 'injection', label: 'Injections', packs: ['MEROVEX', 'VEXEZONE', 'NERVEX25'] },
  { id: 'capsule', label: 'Capsules', packs: ['RABIVEXD', 'NERVEX', 'VEXQ'] },
  { id: 'tablet', label: 'Tablets', packs: ['CALIVEX', 'RIFAVAX'] },
  { id: 'liquid', label: 'Syrups and drops', packs: ['VEXCOF', 'VEXOFITS', 'VEXOTUS', 'VEXOFIT'] },
  { id: 'powder', label: 'Sachets and powder', packs: ['VEXOGUT'] },
];

// To add a product: copy a block, give it a new id, and set
//   form:   'injection' | 'capsule' | 'tablet' | 'liquid' | 'powder', or null if not known
//   pack:   the photo name in src/assets/packs without .webp, or null if there is no photo
//   framed: true when the photo is a flat label or has its own background (not a cut-out)
export const productList = [
  {
    id: 1,
    name: "VEXEZONE 1.5 injection",
    composition: "Cefaperozone 1000 Mg + Sulbactum 500 Mg",
    form: 'injection',
    pack: 'VEXEZONE',
  },
  {
    id: 2,
    name: "MEROVEX 1.5 injection",
    composition: "Meropenem 1000 Mg + Sulbactum 500 Mg",
    form: 'injection',
    pack: 'MEROVEX',
  },
  {
    id: 3,
    name: "NERVEX  Sofgel Cap",
    composition: "Methyalcobalamin 1500 Mcg + ALA 100 Mg + Folic Acid 1.5 Mg + Pyridoxine 3 Mg",
    form: 'capsule',
    pack: 'NERVEX',
  },
  {
    id: 4,
    name: "NERVEX 2.5 injection",
    composition: "Methyalcobalamin 2500 Mcg + Pyridoxine 100 Mg + Niacinamide 100 Mg",
    form: 'injection',
    pack: 'NERVEX25',
  },
  {
    id: 5,
    name: "TAZOVEX 4.5 injection",
    composition: "Piperacillin 4000 Mg + Tazobactum 500 Mg",
    form: 'injection',
    pack: 'TAZOVEX',
  },
  {
    id: 6,
    name: "RABIVEX LS Cap",
    composition: "Rabeprazole 20 Mg + Levosulpiride 75 Mg SR",
    form: 'capsule',
    pack: 'RABIVEX',
  },
  {
    id: 7,
    name: "RABIVEX D Cap",
    composition: "Rabeprazole 20 Mg + Domperidone 30 Mg",
    form: 'capsule',
    pack: 'RABIVEXD',
  },
  {
    id: 8,
    name: "VEX - Q10 Cap",
    composition: "Co Enzyme Q10, 100 Mg + Omega 3 Fatty Acid 150 Mg + Lycopene+ L Carnitine + A to Z Multivitamins + Antioxidants",
    form: 'capsule',
    pack: 'VEXQ',
  },
  {
    id: 9,
    name: "CALIVEX D3 Tablets",
    composition: "Calcium Citrate 1000 Mg +  Magnesium 100 Mg + Vitamin D3 200IU + Zinic 4 Mg",
    form: 'tablet',
    pack: 'CALIVEX',
  },
  {
    id: 10,
    name: "VEXOTUS SYP 100 ML & 60 ML",
    composition: "Each 5 ML Dextramethorphan 10 Mg + Phenylephrine 5 Mg + CPM 2 Mg",
    form: 'liquid',
    pack: 'VEXOTUS',
  },
  {
    id: 11,
    name: "VEXOFIT Drops 30 ML",
    composition: "Multivitamins+ Antioxidants With DHA & Zinc",
    form: 'liquid',
    pack: 'VEXOFIT',
  },
  {
    id: 12,
    name: "VEXEPENEM 1GM",
    composition: "Meropenem 1000 Mg",
    form: 'injection',
    pack: 'VEXEPENEM',
  },
  {
    id: 13,
    name: "VEX- GOLD Cap",
    composition: "Omega 3 Fatty Acid + A to Z Multivitamins +  Antioxidants",
    form: 'capsule',
    pack: 'VEXGOLD',
  },
  {
    id: 14,
    name: "VEXETAZ 4.5 injection",
    composition: "Piperacillin 4000 Mg + Tazobactum 500 Mg",
    form: 'injection',
    pack: 'VEXETAZ',
  },
  {
    id: 15,
    name: "VEX- COF Syrup 100 ML & 60 ML",
    composition: "Each 5 ML, Terbutaline 1.25 Mg + Ambroxol Hydrochloride 15 Mg + Guaphenesine 50 Mg + Menthol 1 Mg",
    form: 'liquid',
    pack: 'VEXCOF',
  },
  {
    id: 16,
    name: "VEXOFIT Syrup  200 ML  & 100 ML",
    composition: "Multivitamins+ Antioxidants with DHA",
    form: 'liquid',
    pack: 'VEXOFITS',
  },
  {
    id: 17,
    name: "BUTACEF 1 GM injection",
    composition: "Ceftriaxone Sodium 1 GM",
    form: 'injection',
    pack: 'BUTACEF',
  },
  {
    id: 29,
    name: "VEXOGUT",
    composition: "Bourlardii 250 mg",
    form: 'powder',
    pack: 'VEXOGUT',
    framed: true,
  },
  {
    id: 30,
    name: "CALIVEX PLUS",
    composition: "Calcitrol + Calcium Citrate Malate + Methylcobalamin + Vitamin K2-7",
    form: 'capsule',
    pack: 'CALIVEXPLUS',
    framed: true,
  },
  {
    id: 31,
    name: "RIFAVAX 400",
    composition: "",
    form: 'tablet',
    pack: 'RIFAVAX',
    framed: true,
  },
  {
    id: 32,
    name: "FAROVAX 300",
    composition: "Faropenem Sodium Tablets 300mg",
    form: 'tablet',
    pack: 'FAROVAX',
    framed: true,
  },
  {
    id: 18,
    name: "CYPOVEX Syrup 200 ML",
    composition: "Cyproheptadine, tricholine citrate and sorbitol",
    form: 'liquid',
    pack: null,
  },
  {
    id: 19,
    name: "GABAVEX-NT 400 Tablet",
    composition: "Gabapenten 400 Mg + Nortripline 10 Mg",
    form: 'tablet',
    pack: null,
  },
  {
    id: 20,
    name: "ACECLOVEX- SP",
    composition: "Aceclofenic+ Paracetamol+ Serrotiopeptidase",
    form: null,
    pack: null,
  },
  {
    id: 21,
    name: "NERVEX -P Cap",
    composition: "Methyalcobalamin+ Pregabalamin",
    form: 'capsule',
    pack: null,
  },
  {
    id: 22,
    name: "VEX-KAST Tablet",
    composition: "Fexofenedine + Montulokast",
    form: 'tablet',
    pack: null,
  },
  {
    id: 23,
    name: "AZIVEX- 500 Tablet",
    composition: "Azithromycin 500 Mg",
    form: 'tablet',
    pack: null,
  },
  {
    id: 24,
    name: "AZIVEX-250 Mg",
    composition: "Azithromycin 250 Mg",
    form: null,
    pack: null,
  },
  {
    id: 25,
    name: "AZIVEX-100",
    composition: "Azithromycin 100 Mg",
    form: null,
    pack: null,
  },
  {
    id: 26,
    name: "PROTIVEX Powder",
    composition: "High Quality Protein Powder",
    form: 'powder',
    pack: null,
  },
  {
    id: 27,
    name: "ESOVEX-D Cap",
    composition: "Esomeprazole + Domperidone",
    form: 'capsule',
    pack: null,
  },
  {
    id: 28,
    name: "ACECLOVEX- TH Tablet",
    composition: "Thiocolchicoside + aceclofenac + paracetamol",
    form: 'tablet',
    pack: null,
  },
];

// Lets people find a product by the usual spelling as well as the one on the list.
const otherSpellings = {
  sulbactum: 'sulbactam',
  tazobactum: 'tazobactam',
  cefaperozone: 'cefoperazone',
  methyalcobalamin: 'methylcobalamin',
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
};

const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const index = new Map(
  productList.map((p) => {
    const words = `${p.name} ${p.composition} ${p.form ?? ''}`.toLowerCase();
    const extra = Object.keys(otherSpellings)
      .filter((k) => words.includes(k))
      .map((k) => otherSpellings[k])
      .join(' ');
    return [p.id, squash(`${words} ${extra}`)];
  }),
);

export const findProducts = (query, form) => {
  const parts = query.split(/\s+/).map(squash).filter(Boolean);
  return productList.filter(
    (p) =>
      (form === 'all' || p.form === form) && parts.every((w) => index.get(p.id).includes(w)),
  );
};
