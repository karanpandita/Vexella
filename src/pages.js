import { cleanName, EMAIL, forms, inRange, productList, ranges } from './constants';

export const SITE = 'https://www.vexellapharmaceuticals.com';
export const COMPANY = 'Vexella Pharmaceuticals';

const list = (words) => words.join(', ').replace(/, ([^,]*)$/, ' and $1');

// Small first letter inside a sentence, except for names such as DHA and L-carnitine.
const small = (word) =>
  /^[A-Z][a-z]/.test(word) && !/^(Saccharomyces|American|Ginkgo)/.test(word)
    ? word[0].toLowerCase() + word.slice(1)
    : word;

const organization = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: COMPANY,
  description:
    'Indian pharmaceutical company and wholesale supplier. It develops, sources and distributes therapies in India.',
  foundingDate: '2010-04',
  url: `${SITE}/`,
  logo: `${SITE}/logo-square.png`,
  email: EMAIL,
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'A/401, Raj Anmol 2, L.M Road, Borivali West',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400103',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Plot 84/7A, Talab Tillo, Bohri',
      addressLocality: 'Jammu',
      addressRegion: 'Jammu and Kashmir',
      postalCode: '180002',
      addressCountry: 'IN',
    },
  ],
};

const crumbs = (...steps) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...steps].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: SITE + path,
  })),
});

const productPage = (p) => {
  const name = cleanName(p);
  const path = `/products/${p.slug}`;
  const range = ranges.find((r) => r.id === p.range);
  const form = forms.find((f) => f.id === p.form);
  return {
    path,
    view: 'product',
    id: p.id,
    title: `${name}: ${list(p.actives.slice(0, 3).map(small))} | ${COMPANY}`,
    description: `${name}${p.otherMaker ? '' : ` by ${COMPANY}`} contains ${list(p.actives.map(small))}. ${p.kind}. See the composition, form and pack details.`,
    data: [
      crumbs([range.label, `/range/${range.id}`], [name, path]),
      {
        '@type': 'MedicalWebPage',
        name,
        url: SITE + path,
        publisher: { '@id': `${SITE}/#organization` },
        // Not Drug or DietarySupplement: both count as a Product, and Google
        // then asks for a price or reviews, which this site does not have.
        about: {
          '@type': 'Substance',
          name,
          description: [
            p.kind,
            form && `Form: ${form.one}`,
            p.rx && 'Prescription medicine',
            p.warning,
          ].filter(Boolean).map((t) => t.replace(/\.$/, '')).join('. ') + '.',
          activeIngredient: p.actives,
        },
      },
    ],
  };
};

const rangePage = (r) => {
  const path = `/range/${r.id}`;
  return {
    path,
    view: 'range',
    id: r.id,
    title: `${r.label}: ${inRange(r.id).length} products | ${COMPANY}`,
    description: `${r.label} from ${COMPANY}. ${r.text}`,
    data: [crumbs([r.label, path])],
  };
};

export const home = {
  path: '/',
  view: 'home',
  title: `${COMPANY} | Prescription medicines and nutrition products`,
  description: `${COMPANY} is an Indian pharmaceutical company, started in April 2010. Search prescription medicines and nutrition products by name or ingredient.`,
  data: [
    organization,
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: COMPANY,
      alternateName: 'Vexella',
      url: `${SITE}/`,
      publisher: { '@id': `${SITE}/#organization` },
    },
  ],
};

const table = {
  path: '/products',
  view: 'table',
  title: `Product list with compositions | ${COMPANY}`,
  description: `${productList.length} products from ${COMPANY} with their composition, form and class of medicine, from A to Z.`,
  data: [crumbs(['Product list', '/products'])],
};

export const notFound = {
  path: '/404',
  view: 'missing',
  title: `Page not found | ${COMPANY}`,
  description: '',
  data: [],
};

export const pages = [home, table, ...ranges.map(rangePage), ...productList.map(productPage)];

export const findPage = (path) => pages.find((p) => p.path === path) ?? notFound;
