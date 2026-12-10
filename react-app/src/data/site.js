import { IMG } from './images'

export const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact-us', label: 'Contact Us' },
]

export const PROJECT_LINKS = [
  { to: '/projects/jv', label: 'JV (Joint Venture)' },
  { to: '/projects/interior', label: 'Interior' },
  { to: '/projects/travel', label: 'Travel' },
  { to: '/projects/land', label: 'Land – (Residential / Commercial)' },
  { to: '/projects/development', label: 'Development' },
  { to: '/projects/residential', label: 'Residential' },
  {
    to: '/projects/commercial',
    label: 'Commercial',
    children: [
      { to: '/projects/flats', label: 'Flats' },
      { to: '/projects/shops', label: 'Shops' },
      { to: '/projects/showrooms', label: 'Showrooms' },
    ],
  },
  { to: '/projects/education-consulting', label: 'Education Consulting (Healthcare Industry) National & International' },
  { to: '/projects/sale', label: 'Sale' },
  { to: '/projects/rent', label: 'Rent' },
  { to: '/projects/lease', label: 'Lease' },
]

export const ALL_PROJECT_LINKS = PROJECT_LINKS.flatMap((item) =>
  item.children ? [{ to: item.to, label: item.label }, ...item.children] : [item],
)

export const SERVICES = [
  ['Property Consultation & Advisory', 'A clear starting point for clients who want to explore real estate but need help defining the right direction. We begin with location, property type, purpose, budget, timeline and priorities so the conversation stays relevant.'],
  ['Buying Assistance', 'For residential or commercial purchases, Nobelcrest helps organise the search around the actual buying requirement. Support may include discovery, shortlisting, visit coordination and communication through the decision process.'],
  ['Selling Support', 'Nobelcrest works with owners to understand the property, the intended sale and the buyer conversation required. Property details, media and claims are verified before publication or circulation.'],
  ['Rent & Leasing Assistance', 'Support for residential and commercial rental or leasing requirements, including people looking to rent and owners exploring rental or lease opportunities.'],
  ['Residential Real Estate', 'Guidance for homes, apartments and selected residential opportunities based on location, lifestyle needs, budget and intended use. Current focus includes Pune, Mumbai and Dubai, subject to verified inventory.'],
  ['Commercial Real Estate', 'Commercial decisions require attention to location, accessibility, use, configuration and terms. Nobelcrest helps structure purchase, rent and lease conversations across the markets it serves.'],
  ['India Property Guidance', 'In India, Nobelcrest currently focuses on Maharashtra, primarily Pune and Mumbai, across residential and commercial requirements.'],
  ['Dubai Real Estate Guidance', 'Dubai is Nobelcrest’s core Middle East market. The team’s UAE experience supports clients exploring residential or commercial opportunities, with project-specific details published only after verification.'],
]

export const LEADERS = [
  {
    name: 'Dr. Panjab Kathe',
    role: 'Director',
    photo: '/team/dr-panjab-kathe.jpg',
    experience: '20+ Years of Experience',
    copy: 'An accomplished entrepreneur with over two decades of experience across leadership, business development, construction, project development and large-scale management. His background brings a broad commercial and project-oriented perspective to Nobelcrest.',
    bio: [
      'Dr. Panjab Kathe Sir is a distinguished professional, entrepreneur and institutional leader with extensive experience across real estate, healthcare, education and social development. He serves as a Director of Nobelcrest Properties LLP, contributing his professional experience and strategic leadership to the organisation.',
      'He has built a significant presence in the healthcare sector through a network of eight diagnostic centres, including Dr. Kathe Diagnostic Centre, Pune, bringing institutional insight into healthcare administration and service delivery. His commitment to social development is reflected in his association with the Dr. Panjabrao Kathe Foundation, Pune, supporting community engagement and development initiatives.',
      'In education, Dr. Kathe Sir is associated with Dr. Paramedical College, Narayangaon, Pune, and Dr. Kathe Nursing College, contributing to healthcare education and professional development. He has also served as the Former President of Rotary Club, Narayangaon Highway, Pune, reflecting his long-standing commitment to community leadership and service.',
    ],
    associations: {
      label: 'Key Associations',
      items: ['Director, Nobelcrest Properties LLP', 'Healthcare Leadership, Network of 8 Diagnostic Centres', 'Director, Dr. Kathe Diagnostic Centre, Pune', 'Dr. Panjabrao Kathe Foundation, Pune', 'Dr. Paramedical College, Narayangaon, Pune', 'Dr. Kathe Nursing College', 'Former President, Rotary Club, Narayangaon Highway, Pune'],
    },
  },
  {
    name: 'Ayub Khan',
    role: 'Director',
    photo: '/team/ayub-khan.jpg',
    experience: '30+ Years of Experience',
    copy: 'A veteran business leader with more than three decades of experience across the UAE and Indian real estate markets, along with exposure to infrastructure sectors. His cross-market experience brings a practical perspective to client requirements in India and Dubai.',
  },
  {
    name: 'Ayesha Ayub Khan Pathan',
    role: 'Administrative Manager · Real Estate Agent · Dubai Real Estate Professional',
    photo: '/team/ayesha-ayub-khan-pathan.jpg',
    experience: '4+ Years in Dubai Real Estate',
    copy: 'Ayesha combines hands-on administrative expertise with client-facing real estate experience across property operations, documentation, tenancy procedures, listings, buying, selling and leasing. Her approach is centred on honest communication, professionalism and service.',
    associations: {
      label: 'Key Strengths',
      items: ['Administrative and property operations expertise', 'Real estate sales and client management', 'Property buying, selling and leasing', 'Documentation and tenancy procedures', 'Transparent client follow-up', 'Negotiation and coordination skills'],
    },
  },
]

export const MARKET_CARDS = [
  { title: 'India', detail: 'Maharashtra · Pune · Mumbai', image: IMG.tower },
  { title: 'Dubai', detail: 'United Arab Emirates', image: IMG.glass },
]

export const HOME_FAQS = [
  ['Which real estate markets does Nobelcrest cover?', 'Nobelcrest currently focuses on property opportunities across India and the Middle East. In India, the primary focus is Maharashtra, especially Pune and Mumbai. In the Middle East, the current focus is Dubai.'],
  ['Does Nobelcrest work with residential and commercial property?', 'Yes. Nobelcrest works across residential and commercial real estate requirements, subject to the properties and opportunities available at the time of enquiry.'],
  ['Can Nobelcrest assist with buying, selling, renting and leasing?', 'Yes. Nobelcrest supports clients looking to buy, sell, rent or lease residential and commercial property.'],
  ['How do I start a property enquiry?', 'Share your preferred location, property type, budget or requirement through the website enquiry form. The team can then understand your requirement and guide the next conversation.'],
]
