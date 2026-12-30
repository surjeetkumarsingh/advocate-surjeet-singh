// Everything the advocate may want to change lives in this file.
export const advocate = {
  name: 'Surjeet Kumar Singh',
  practice: 'Criminal and civil law',
  place: 'Gaya, Bihar',
  phone: { label: '62021 82035', href: 'tel:+916202182035' },
  phone2: { label: '95764 23478', href: 'tel:+919576423478' },
  whatsapp: '916202182035', // country code + number, no spaces
  email: 'Surjeetkumarsingh804417@gmail.com',
  hours: 'Monday to Saturday, 10 am to 6 pm',
  office: 'Kshatriya Bhawan, Swarajpuri Kendui, near Sun Temple, Gaya, Bihar',
  map: 'https://www.google.com/maps/search/?api=1&query=Kshatriya+Bhawan+Swarajpuri+Kendui+Gaya+Bihar',
}

export const caseTypes = ['Criminal case', 'Civil case', 'Legal consultation', 'Other']

export const services = [
  {
    tab: 'Criminal',
    title: 'Criminal defence',
    text: 'Defence at every stage of criminal proceedings, with your rights protected from the first hearing onward.',
    items: [
      'Murder', 'Attempt to murder', 'Kidnapping', 'Robbery and theft',
      'Fraud and cheating', 'Assault', 'Dowry cases', 'Domestic violence',
      'Drug (NDPS) cases', 'Cyber crime', 'Bail hearings', 'Trials and appeals',
    ],
    ask: 'Ask about a criminal case',
    caseType: 'Criminal case',
    colour: '#14493a',
    ink: '#fff',
  },
  {
    tab: 'Civil',
    title: 'Civil litigation',
    text: 'Representation when a dispute over land, money, family or an agreement has to be settled in court.',
    items: [
      'Property disputes', 'Land title', 'Family partition', 'Stay orders',
      'Rent and eviction', 'Divorce', 'Maintenance', 'Child custody',
      'Wills and succession', 'Contract disputes', 'Money recovery', 'Accident claims',
    ],
    ask: 'Ask about a civil case',
    caseType: 'Civil case',
    colour: '#a3202a',
    ink: '#fff',
  },
  {
    tab: 'Advice',
    title: 'Legal consultation',
    text: 'Understand where you stand and what your options are before you take any legal step.',
    items: ['Case evaluation', 'Legal advice'],
    ask: 'Ask for a consultation',
    caseType: 'Legal consultation',
    colour: '#e0ae55',
    ink: '#18211d',
  },
  {
    tab: 'Court',
    title: 'Court representation',
    text: 'Someone to prepare the papers, stand up for you in court and negotiate on your behalf.',
    items: ['Drafting documents', 'Presenting arguments', 'Negotiating settlements'],
    ask: 'Ask about representation',
    caseType: 'Other',
    colour: '#1d3150',
    ink: '#fff',
  },
]

export const steps = [
  ['You tell me what happened', 'Call or send a message. Bring any notice, FIR, agreement or land paper you already have.'],
  ['We look at where you stand', 'I go through the papers and explain your legal position and the options open to you.'],
  ['The case is drafted', 'Applications, petitions and replies are prepared and filed before the right court.'],
  ['I argue it in court', 'I appear for you at the hearings and tell you what happened and what comes next.'],
  ['It reaches a resolution', 'That may be a settlement or a judgment. If an appeal is needed, we discuss it then.'],
]
