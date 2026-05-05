/**
 * siteContent.js
 *
 * Central data store for all site content derived exclusively from the
 * Azriel Lifecare Foundation Institutional Profile 2026.
 *
 * Design decision: Centralising content here decouples data from UI,
 * making future CMS integration straightforward — swap this file for
 * an API call without touching any component.
 */

// ─── Organisation Identity ────────────────────────────────────────────────────

export const orgIdentity = {
  name: 'Azriel Lifecare Foundation',
  tagline: 'For Every Life — Its Full Measure.',
  established: '2026',
  location: 'Abuja, Federal Capital Territory, Nigeria',
  geographicFocus: 'Nigeria and Sub-Saharan Africa',
  classification: 'Humanitarian, Health & Education Foundation',
  type: 'Non-profit Foundation, independent and non-governmental',
}

// ─── Mission & Vision ─────────────────────────────────────────────────────────

export const missionVision = {
  mission:
    'To advance human dignity by investing in the health, education, and development of the most vulnerable — building the institutions, systems, and conditions that make a full life possible for every person, in every community.',
  vision:
    'A world where no life is diminished by the accident of birth, circumstance, or geography. Where every person has access to the conditions of a full and dignified existence — and where institutions exist, endure, and act to make that possible.',
}

// ─── Who We Are ───────────────────────────────────────────────────────────────

export const whoWeAre = {
  paragraphs: [
    'Azriel Lifecare Foundation is a humanitarian and development institution established on the conviction that human dignity is not a condition to be earned, but a foundation upon which all life must be built. We are a non-profit organisation, duly incorporated under Nigerian law, constituted to address the structural and immediate causes of human vulnerability across health, education, and community development.',
    'We operate where systems fall short and where need is most acute — in communities deprived of adequate healthcare, in classrooms that have never had enough, in households where poverty forecloses futures before they begin, and in the aftermath of disasters that strip people of everything they have built.',
    'But Azriel does not only respond. We invest. We design. We advocate. We endow. We build the instruments — the scholarship funds, the health interventions, the education programmes, the policy frameworks — that transform isolated acts of generosity into durable, accountable, and measurable change.',
  ],
  pullquote:
    'We measure our work not by the volume of what we distribute, but by the depth of what we change.',
  closingParagraphs: [
    'We operate with the discipline of stewards and the conviction of founders. We manage endowments and administer named funds on behalf of individuals, corporations, and partners with the rigour of institutions that understand: resources entrusted to this Foundation carry a sacred mandate — not a programme budget.',
    'Azriel Lifecare Foundation is built to endure. We do not operate as a project. We operate as an institution — governed with rigour, funded with discipline, and measured with honesty.',
  ],
}

// ─── Core Values ─────────────────────────────────────────────────────────────

export const coreValues = [
  {
    id: 'dignity',
    title: 'Dignity',
    description:
      'We affirm the inherent worth of every person, regardless of circumstance.',
    icon: 'Heart',
  },
  {
    id: 'accountability',
    title: 'Accountability',
    description:
      'We steward every resource with rigour and full transparency.',
    icon: 'Shield',
  },
  {
    id: 'inclusion',
    title: 'Inclusion',
    description:
      'We design for those most often left at the margins — as a first principle, not an afterthought.',
    icon: 'Users',
  },
  {
    id: 'excellence',
    title: 'Excellence',
    description:
      'We hold our programmes to the highest standards of design, delivery, and impact measurement.',
    icon: 'Star',
  },
  {
    id: 'endurance',
    title: 'Endurance',
    description:
      'We build institutions, not projects — structures designed to outlast any individual initiative.',
    icon: 'Building',
  },
]

// ─── Strategic Pillars ───────────────────────────────────────────────────────

export const strategicPillars = [
  {
    id: 'pillar-1',
    numeral: 'I',
    title: 'Health as a Human Right',
    description:
      'We advance access to quality healthcare for the vulnerable and underserved — through medical outreaches, health education, preventive interventions, and sustained support — because a society\'s moral standing is measured first at the bedside of its most neglected.',
    icon: 'HeartPulse',
  },
  {
    id: 'pillar-2',
    numeral: 'II',
    title: 'Education as the Architecture of Possibility',
    description:
      'We invest in learners priced out of their own futures — through scholarships, materials, named funds, and targeted programmes — and we engage the systems that determine whether knowledge remains a privilege or becomes a right.',
    icon: 'GraduationCap',
  },
  {
    id: 'pillar-3',
    numeral: 'III',
    title: 'Humanitarian Response as Institutional Duty',
    description:
      'We mobilise with urgency when disaster, crisis, and emergency strip communities of everything — because suffering does not wait for convenience, and neither do we.',
    icon: 'HandHeart',
  },
  {
    id: 'pillar-4',
    numeral: 'IV',
    title: 'Inclusion as Structural Design',
    description:
      'We build programmes that centre those most often left at the margins — children, youth, the elderly, persons with disabilities — not as charity, but as corrections to systems designed without them.',
    icon: 'CircleEqual',
  },
  {
    id: 'pillar-5',
    numeral: 'V',
    title: 'Community Development as a Generational Commitment',
    description:
      'We invest in communities, not only individuals — building the social fabric, economic opportunity, and institutional conditions that make sustainable development possible across generations.',
    icon: 'Sprout',
  },
]

// ─── Programme Areas ─────────────────────────────────────────────────────────

export const programmeAreas = [
  {
    id: 'healthcare',
    number: '01',
    title: 'Healthcare & Wellbeing',
    description:
      'Our healthcare programmes address the acute deficits faced by vulnerable and underserved communities. Through medical outreaches, diagnostic interventions, maternal and child health support, and community health education, we bring essential services to where need is greatest. We invest equally in preventive healthcare awareness and hygiene promotion — building the health literacy that makes communities resilient rather than merely served.',
    icon: 'Stethoscope',
  },
  {
    id: 'education',
    number: '02',
    title: 'Education & Learning',
    description:
      'Education is the single greatest determinant of a life\'s trajectory. Our education programmes span the full spectrum — from direct scholarship support and provision of learning materials to institutional programme design, policy advocacy, and named scholarship fund administration. We work at primary and secondary levels with a commitment to enrolment, retention, and completion: a scholarship that does not keep a child in school to graduation is an incomplete investment.',
    icon: 'BookOpen',
  },
  {
    id: 'humanitarian',
    number: '03',
    title: 'Humanitarian Assistance & Emergency Relief',
    description:
      'When disaster, conflict, or crisis disrupts the foundations of community life, Azriel mobilises with coordinated humanitarian assistance — food relief, emergency health support, shelter materials, and psychosocial services. We work with local, national, and international partners to ensure that our response is timely, dignified, and efficient.',
    icon: 'LifeBuoy',
  },
  {
    id: 'social-welfare',
    number: '04',
    title: 'Social Welfare & Community Development',
    description:
      'Our social welfare programmes address the structural conditions of poverty and exclusion — through skills acquisition, livelihood support, empowerment programmes for women and youth, support for persons with disabilities, and community infrastructure initiatives. Communities develop sustainably only when their social fabric, economic opportunity, and institutional infrastructure develop together.',
    icon: 'TreePine',
  },
]

// ─── Flagship Initiatives ────────────────────────────────────────────────────

export const flagshipInitiatives = [
  {
    id: 'back-to-school',
    tag: 'FLAGSHIP INITIATIVE',
    title: 'The Back-to-School Programme',
    subtitle: 'Access · Retention · Completion',
    description:
      'The Back-to-School Programme is Azriel Lifecare Foundation\'s flagship education initiative — a structured, replicable, and scalable intervention designed to eliminate the financial and material barriers that keep Nigerian children out of school. The Programme operates on a dual mandate: to return out-of-school children to the classroom, and to ensure that every child already enrolled has the resources to stay.',
    details: [
      'The Programme addresses the specific, granular costs that exclude children from low-income and indigent households: school fees, levies, uniforms, bags, textbooks, writing materials, and other essential learning resources. Through rigorous beneficiary identification and verification, targeted disbursement, and structured monitoring of enrolment and retention outcomes, every resource deployed reaches those for whom it was intended.',
      'The Back-to-School Programme also serves as the Foundation\'s primary vehicle for corporate and individual philanthropic engagement in education — offering named fund administration, sponsor reporting, and co-branded initiative management for organisations seeking structured, accountable investment in Nigerian children\'s education.',
    ],
    components: [
      {
        title: 'Scholarship & Fees Support',
        description: 'Tuition, levies, and school costs for verified beneficiaries from indigent households.',
      },
      {
        title: 'Learning Materials Distribution',
        description: 'Uniforms, bags, textbooks, and all required materials to children and under-resourced schools.',
      },
      {
        title: 'Named Fund Management',
        description: 'Named scholarship funds administered on behalf of individuals and corporate partners, with full transparency and reporting.',
      },
    ],
  },
  {
    id: 'community-health',
    tag: 'FLAGSHIP INITIATIVE',
    title: 'Community Health Outreach Programme',
    subtitle: 'Diagnostic · Preventive · Treatment',
    description:
      'A structured programme of free medical outreaches bringing diagnostic, preventive, and treatment services to communities with inadequate healthcare access. Delivered in partnership with healthcare professionals, the Programme addresses diseases of poverty, maternal health, child nutrition, and general wellbeing through a single, organised community engagement model.',
    details: [],
    components: [],
  },
  {
    id: 'humanitarian-relief',
    tag: 'FLAGSHIP INITIATIVE',
    title: 'Humanitarian Relief & Emergency Response',
    subtitle: 'Rapid · Dignified · Accountable',
    description:
      'Azriel Lifecare Foundation maintains a standing humanitarian response capacity for deployment in disasters, communal crises, or displacement emergencies. Relief packages, emergency health services, and psychosocial support are delivered through a managed logistics and partnership framework designed for rapid, dignified, and accountable deployment.',
    details: [],
    components: [],
  },
  {
    id: 'empowerment',
    tag: 'FLAGSHIP INITIATIVE',
    title: 'Empowerment & Livelihoods Programme',
    subtitle: 'Skills · Enterprise · Opportunity',
    description:
      'A skills acquisition and livelihood support programme targeting youth, women, and vulnerable adults — providing vocational training, micro-enterprise support, and access to economic opportunity. The Programme is designed around the conviction that poverty is most durably interrupted through the creation of productive economic agency.',
    details: [],
    components: [],
  },
]

// ─── Operating Model ─────────────────────────────────────────────────────────

export const operatingModel = [
  {
    id: 'direct-delivery',
    title: 'Direct Delivery',
    description:
      'We design, fund, and deliver programmes directly in communities — ensuring local context, verified need, and direct accountability to beneficiaries.',
  },
  {
    id: 'strategic-partnership',
    title: 'Strategic Partnership',
    description:
      'We collaborate with governments, DFIs, international organisations, NGOs, and academic institutions — leveraging shared resources and networks for systemic impact.',
  },
  {
    id: 'fund-stewardship',
    title: 'Fund Stewardship',
    description:
      'We establish and administer endowments, named funds, and programme funds on behalf of donors and partners — providing the governance infrastructure that transforms generosity into sustained institutional investment.',
  },
  {
    id: 'research-advocacy',
    title: 'Research & Advocacy',
    description:
      'We generate and deploy knowledge through research, publications, policy engagement, and public platforms — to change the conditions that create vulnerability, not merely manage their symptoms.',
  },
  {
    id: 'monitoring-evaluation',
    title: 'Monitoring & Evaluation',
    description:
      'We design every programme with defined outcomes, measurement indicators, and independent review mechanisms — because accountability demands evidence, not assertion.',
  },
]

// ─── Governance ──────────────────────────────────────────────────────────────

export const governance = {
  overview:
    'Azriel Lifecare Foundation is incorporated as a non-profit organisation under the Companies and Allied Matters Act (CAMA) 2020 of the Federal Republic of Nigeria, governed by a Board of Trustees constituted to provide strategic oversight, fiduciary responsibility, and institutional accountability.',
  principles: [
    {
      title: 'Transparency',
      description: 'Full transparency in the management of all funds and resources entrusted to the Foundation.',
    },
    {
      title: 'Accountability',
      description: 'Accountability to beneficiaries, partners, and the public in all activities and resource deployment.',
    },
    {
      title: 'Rigour',
      description: 'Rigour in the design, monitoring, and evaluation of all programmes — because accountability demands evidence.',
    },
  ],
  pullquote:
    'The resources entrusted to Azriel Lifecare Foundation are a mandate — not a budget. We govern them accordingly.',
  institutionalFacts: [
    { label: 'Year of Establishment', value: '2026' },
    { label: 'Headquarters', value: 'Abuja, Federal Capital Territory, Nigeria' },
    { label: 'Geographic Focus', value: 'Nigeria and Sub-Saharan Africa' },
    { label: 'Charitable Classification', value: 'Humanitarian, Health & Education Foundation' },
    { label: 'Organisational Type', value: 'Non-profit Foundation, independent and non-governmental' },
    { label: 'Governance Principle', value: 'Full transparency and accountability, with independent verification of resource application' },
  ],
}

// ─── Partnership Categories ───────────────────────────────────────────────────

export const partnershipCategories = [
  {
    id: 'government',
    title: 'Government & Public Institutions',
    description:
      'We partner with federal, state, and local agencies to align our programmes with national priorities and extend services to underserved communities.',
  },
  {
    id: 'international',
    title: 'International Organisations & Development Partners',
    description:
      'We collaborate with international foundations, DFIs, UN agencies, and bilateral partners to access global resources, best practice, and systemic influence.',
  },
  {
    id: 'corporate',
    title: 'Corporate & Private Sector',
    description:
      'We structure partnerships allowing businesses and individuals to make meaningful, accountable investments through named funds, programme sponsorship, and co-branded initiatives.',
  },
  {
    id: 'ngo',
    title: 'NGOs & Civil Society',
    description:
      'We build operational partnerships with peer organisations and community groups whose local knowledge and trust amplify the depth of our programmes.',
  },
  {
    id: 'academic',
    title: 'Academic & Research Institutions',
    description:
      'We collaborate with universities and think tanks to ensure our programmes are grounded in evidence and our advocacy is supported by data.',
  },
  {
    id: 'community',
    title: 'Community Leaders & Structures',
    description:
      'Every programme is anchored in community leadership trust — because sustainable change is impossible without the agency of the communities we serve.',
  },
]

// ─── Engagement Pathways ──────────────────────────────────────────────────────

export const engagementPathways = [
  {
    id: 'philanthropic',
    number: '01',
    title: 'Philanthropic Giving',
    description:
      'Make a direct donation — one-time or recurring — in support of the Foundation\'s general programmes or a designated initiative.',
  },
  {
    id: 'named-fund',
    number: '02',
    title: 'Named Fund Establishment',
    description:
      'Establish a named scholarship or programme fund under the Azriel umbrella, fully administered with beneficiary reporting and stewardship on your behalf.',
  },
  {
    id: 'corporate',
    number: '03',
    title: 'Corporate Partnership',
    description:
      'Engage through a structured CSR or shared-value partnership — sponsoring initiatives with co-branding, reporting, and institutional recognition.',
  },
  {
    id: 'endowment',
    number: '04',
    title: 'Endowment Contribution',
    description:
      'Make a capital contribution to the Foundation\'s endowment — ensuring your investment generates perpetual programme income and institutional longevity.',
  },
  {
    id: 'programme',
    number: '05',
    title: 'Programme Collaboration',
    description:
      'Partner operationally with the Foundation to co-design and co-deliver programmes aligned with your organisation\'s development objectives.',
  },
  {
    id: 'advocacy',
    number: '06',
    title: 'Advocacy & Research Partnership',
    description:
      'Commission, co-produce, or sponsor research, policy papers, and advocacy campaigns aligned with the Foundation\'s strategic agenda.',
  },
]

// ─── Contact Information ──────────────────────────────────────────────────────

export const contactInfo = {
  office: {
    name: 'Azriel Lifecare Foundation',
    address: 'Abuja, Federal Capital Territory',
    country: 'Federal Republic of Nigeria',
  },
  emails: {
    general: 'info@azriellifecarefoundation.org',
    partnerships: 'partnerships@azriellifecarefoundation.org',
  },
  website: 'www.azriellifecarefoundation.org',
}

// ─── Navigation structure ─────────────────────────────────────────────────────

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Strategic Pillars', path: '/pillars' },
  { label: 'Programmes', path: '/programmes' },
  { label: 'Flagship Initiatives', path: '/initiatives' },
  { label: 'Partnerships', path: '/partnerships' },
  { label: 'Governance', path: '/governance' },
  { label: 'Get Involved', path: '/get-involved' },
  { label: 'Contact', path: '/contact' },
]
