/**
 * Structured domain data for easyUS Tax landing page sections.
 * All monetary figures, timelines, and case outcomes use explicit context and units.
 */

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Clients', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export const CORRIDOR_CITIES = [
  'New York',
  'London',
  'Dubai',
  'Karachi',
  'Mumbai',
  'Toronto',
  'Sydney',
];

export const SERVICES = [
  {
    id: 'expat-1040',
    index: '01',
    title: 'US Expat Form 1040',
    summary:
      'Complete federal and state individual filings tailored for Americans living abroad, integrating Form 2555 Foreign Earned Income Exclusion and Form 1116 Foreign Tax Credits.',
    deliverable: 'Federal 1040 · Form 2555 / 1116 · State Nexus Review',
    icon: 'FileText',
  },
  {
    id: 'fbar-fatca',
    index: '02',
    title: 'FBAR & FATCA Compliance',
    summary:
      'Accurate FinCEN Form 114 and Form 8938 reporting across foreign bank accounts, brokerage holdings, provident funds, and offshore pension structures.',
    deliverable: 'FinCEN 114 · Form 8938 · Multi-Currency Valuation',
    icon: 'Landmark',
  },
  {
    id: 'streamlined',
    index: '03',
    title: 'Streamlined Filing Amnesty',
    summary:
      'Penalty-free IRS catch-up filings for Americans who unknowingly fell behind on US tax obligations while residing outside the United States.',
    deliverable: '3 Years Returns · 6 Years FBARs · Non-Willful Statement',
    icon: 'ShieldCheck',
  },
  {
    id: 'foreign-llc',
    index: '04',
    title: 'Non-Resident US LLC & 5472',
    summary:
      'Full annual compliance for foreign founders operating single-member Delaware or Wyoming LLCs, preventing $25,000 Form 5472 late-filing penalties.',
    deliverable: 'Pro-Forma 1120 · Form 5472 · Form 1040-NR',
    icon: 'Building2',
  },
  {
    id: 'treaty-relief',
    index: '05',
    title: 'Double-Taxation Treaty Relief',
    summary:
      'Strategic bilateral treaty optimization across UK, UAE, Pakistan, India, Canada, and Australia to eliminate dual taxation on dividends, RSUs, and pensions.',
    deliverable: 'Form 8833 · Treaty Position · Totalization Certificates',
    icon: 'Globe2',
  },
  {
    id: 'itin-estate',
    index: '06',
    title: 'ITIN & Cross-Border Estates',
    summary:
      'Certified Acceptance Agent (CAA) ITIN applications without mailing original passports, paired with Form 3520 foreign gift and inheritance reporting.',
    deliverable: 'Form W-7 CAA · Form 3520 / 3520-A · Gift Compliance',
    icon: 'Scale',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: '20-Minute Cross-Border Intake',
    detail:
      'Book a complimentary review with a US Enrolled Agent or CPA. We map your residency status, foreign accounts, and applicable bilateral tax treaties without collecting sensitive IDs upfront.',
    timeframe: 'Day 1',
  },
  {
    step: '02',
    title: 'Encrypted Document Vault',
    detail:
      'Access your private, 256-bit TLS encrypted client portal with a custom checklist of foreign wage statements, bank summaries, and prior returns.',
    timeframe: 'Days 2–4',
  },
  {
    step: '03',
    title: 'CPA Preparation & Treaty Audit',
    detail:
      'Your dedicated tax team prepares every federal, state, and international disclosure form, running an optimization check between FEIE and Foreign Tax Credits.',
    timeframe: 'Days 5–10',
  },
  {
    step: '04',
    title: 'Review, E-File & Year-Round Defense',
    detail:
      'Walk through your draft return line by line before e-signing. We transmit directly to the IRS and FinCEN and remain on call for any future agency notices.',
    timeframe: 'Days 11–14',
  },
];

export const STATS = [
  {
    value: 4200,
    suffix: '+',
    label: 'Cross-Border Returns Filed',
    context: 'Across 48 countries since 2019',
  },
  {
    value: 99.8,
    decimals: 1,
    suffix: '%',
    label: 'On-Time IRS & FinCEN Acceptance',
    context: 'Zero Form 5472 penalty assessments',
  },
  {
    value: 14,
    suffix: ' Days',
    label: 'Average Turnaround Time',
    context: 'From complete portal upload to draft review',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Fixed-Fee Transparency',
    context: 'Upfront written engagement quote',
  },
];

export const WHY_US_PILLARS = [
  {
    title: 'Licensed US Enrolled Agents & CPAs',
    description:
      'Every return is reviewed and co-signed by credentialed practitioners authorized to represent taxpayers before the IRS across all 50 states.',
  },
  {
    title: 'Deep South Asia, UK & MENA Expertise',
    description:
      'Specialized handling of NRE/NRO accounts, Pakistan mutual funds (PFIC Form 8621), UK ISAs and SIPPs, UAE end-of-service gratuity, and Canadian TFSAs.',
  },
  {
    title: 'Zero Hourly Billing Surprises',
    description:
      'Complex international forms—including Form 5471, 5472, and 8865—are quoted upfront at a fixed flat rate before work begins.',
  },
];

export const PRICING_TIERS = [
  {
    id: 'essential',
    name: 'Essential Expat',
    price: '$450',
    period: 'per tax year',
    audience: 'Salaried Americans abroad with straightforward foreign income.',
    featured: false,
    features: [
      'Federal Form 1040 preparation & e-file',
      'Form 2555 Foreign Earned Income Exclusion',
      'Up to 5 foreign bank accounts on FBAR (FinCEN 114)',
      'Automatic June 15 / October 15 expat extension',
      'Encrypted portal & dedicated CPA review call',
    ],
    ctaLabel: 'Select Essential Plan',
  },
  {
    id: 'premium',
    name: 'Global Professional',
    price: '$890',
    period: 'per tax year',
    audience: 'Executives, remote founders, and investors with multi-jurisdiction assets.',
    featured: true,
    features: [
      'Everything in Essential Expat',
      'Form 1116 Foreign Tax Credit & RSU/equity optimization',
      'Form 8938 FATCA & unlimited FBAR accounts',
      'State return or Form 8833 Treaty Position filing',
      'Up to 2 PFIC (Form 8621) or Schedule E foreign rentals',
      'Priority 7-business-day turnaround & audit support',
    ],
    ctaLabel: 'Select Global Plan',
  },
  {
    id: 'corporate',
    name: 'Foreign-Owned US LLC',
    price: '$1,350',
    period: 'per tax year',
    audience: 'Non-resident founders operating US LLCs or C-Corps from abroad.',
    featured: false,
    features: [
      'Pro-Forma Form 1120 & mandatory Form 5472',
      'Form 1040-NR non-resident income tax return',
      'Related-party transaction ledger reconciliation',
      'Delaware / Wyoming annual franchise guidance',
      'EIN & ITIN (CAA) coordination included',
      'Year-round international structuring advisory',
    ],
    ctaLabel: 'Select Founder Plan',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'After relocating to London, two local accountants gave me conflicting advice on my US RSUs and UK pension. easyUS Tax reconciled both treaties, applied Form 1116 credits cleanly, and saved $11,400 against my initial self-prepared estimate.',
    name: 'Hannah Lindqvist',
    role: 'VP of Product',
    company: 'Northbridge Payments · London',
    corridor: 'USA ↔ UK',
  },
  {
    id: 't2',
    quote:
      'As a founder in Karachi running a Wyoming LLC, I did not realize Form 5472 carried a $25,000 penalty risk. Their team audited my intercompany transfers, filed our pro-forma 1120 in nine days, and set up clean bookkeeping rules.',
    name: 'Zainab Tariq',
    role: 'Co-Founder & CEO',
    company: 'Kestrel Commerce · Karachi',
    corridor: 'USA ↔ Pakistan',
  },
  {
    id: 't3',
    quote:
      'I had not filed US returns for four years after moving to Dubai. Their Streamlined Foreign Offshore team handled three years of 1040s and six years of FBARs with zero penalties and complete transparency from day one.',
    name: 'Marcus Vance',
    role: 'Regional Infrastructure Director',
    company: 'Meridian Energy Group · Dubai',
    corridor: 'USA ↔ UAE',
  },
  {
    id: 't4',
    quote:
      'Holding NRE accounts and mutual funds in Mumbai triggered PFIC reporting I could not decipher alone. easyUS Tax prepared Form 8621 alongside my 1040 and gave me a clear restructuring roadmap for next year.',
    name: 'Rohan Deshmukh',
    role: 'Principal Systems Architect',
    company: 'Veridian Cloud · Mumbai & Toronto',
    corridor: 'USA ↔ India / Canada',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Do I still need to file a US tax return if I pay taxes abroad?',
    answer:
      'Yes. The United States taxes citizens and green card holders on worldwide income regardless of residency. However, through the Foreign Earned Income Exclusion (Form 2555), Foreign Tax Credits (Form 1116), and bilateral tax treaties, the vast majority of our expat clients reduce their US federal tax liability to zero while remaining fully compliant.',
  },
  {
    id: 'faq-2',
    question: 'What is the Streamlined Foreign Offshore Procedure?',
    answer:
      'If you have lived outside the US for at least 330 days in one of the past three years and unintentionally missed filing your US tax returns or FBARs, the IRS Streamlined Procedure lets you catch up by filing 3 years of tax returns and 6 years of FBARs with zero failure-to-file or FBAR penalties.',
  },
  {
    id: 'faq-3',
    question: 'Do I have to send my SSN, ITIN, or passport in the consultation form?',
    answer:
      'Never. Our public booking form intentionally excludes SSNs, ITINs, passport numbers, and account numbers. Once you engage us, you receive access to our 256-bit encrypted client portal for safe document exchange.',
  },
  {
    id: 'faq-4',
    question: 'I am a non-US resident with a single-member US LLC. What must I file?',
    answer:
      'Even if your Delaware or Wyoming LLC earned zero US-sourced income, foreign-owned single-member LLCs are required by the IRS to file a pro-forma Form 1120 and Form 5472 every year by April 15. Missing this filing carries an automatic $25,000 penalty per form.',
  },
  {
    id: 'faq-5',
    question: 'How do you handle foreign pensions, ISAs, TFSA, or mutual funds?',
    answer:
      'Certain non-US pooled investments (such as non-US mutual funds, ETFs, or unit trusts) are classified by the IRS as Passive Foreign Investment Companies (PFICs) requiring Form 8621, while vehicles like Canadian TFSAs or UK ISAs receive distinct treatment. We audit your holdings before filing and advise on tax-efficient alternatives.',
  },
  {
    id: 'faq-6',
    question: 'How long does the full preparation and filing process take?',
    answer:
      'Once your questionnaire and documents are uploaded to our encrypted portal, most standard expat returns are completed for your review within 10 to 14 calendar days (7 business days on our Global Professional plan).',
  },
];
