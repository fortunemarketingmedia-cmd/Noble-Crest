import { IMG } from '../data/images'

export const COMMERCIAL = {
  slug: 'commercial', label: 'Commercial', eyebrow: 'Commercial Real Estate', image: IMG.office,
  seoTitle: 'Commercial Property in Pune, Mumbai & Dubai | Nobelcrest',
  metaDescription: 'Explore verified commercial property opportunities for purchase, rent and lease across Pune, Mumbai and Dubai with Nobelcrest Properties.',
  h1: 'Commercial Property Opportunities', heroText: 'Structured guidance for businesses, professionals, investors and owners exploring commercial real estate across Pune, Mumbai and Dubai.',
  introTitle: 'A practical framework for commercial property decisions.', introLead: 'Commercial property requirements are shaped by how a space needs to perform.', introBody: 'Location, access, permitted use, configuration, area, commercial terms and timing can all influence the right option. Nobelcrest begins with the operating requirement before identifying relevant opportunities.',
  subcategories: [
    { to: '/projects/flats', label: 'Flats' },
    { to: '/projects/shops', label: 'Shops' },
    { to: '/projects/showrooms', label: 'Showrooms' },
  ],
  helpTitle: 'Support shaped around commercial priorities.', points: [['Requirement Discovery', 'Clarify intended use, preferred market, size, configuration, timing and commercial priorities.'], ['Opportunity Shortlisting', 'Identify relevant office, retail or other commercial opportunities from verified inventory.'], ['Discussion & Coordination', 'Coordinate property information, visits and next-step conversations with clear communication.']],
  marketText: 'Commercial enquiries are currently considered across Pune, Mumbai and Dubai, subject to verified availability and the property requirements being handled by the team.',
  emptyTitle: 'Commercial opportunities are being verified.', emptyText: 'Listings will be published only after the property type, location, use, area, commercial terms, availability and applicable regulatory information have been confirmed.',
  guidanceTitle: 'Evaluate the space, terms and intended use together.', guidance: ['Confirm the permitted and practical use of the property.', 'Review area, access, configuration and business requirements.', 'Verify commercial terms, availability and documentation.', 'Obtain specialist legal, tax or financial advice where required.'],
  ctaTitle: 'Looking for Commercial Property?', ctaText: 'Share the location, intended use, approximate area and whether you want to buy, rent or lease.', filter: (p) => p.propertyType === 'commercial' || p.categories?.includes('commercial'),
}

export const RESIDENTIAL = {
  slug: 'residential', label: 'Residential', eyebrow: 'Residential Real Estate', image: IMG.home2,
  seoTitle: 'Residential Property in Pune, Mumbai & Dubai | Nobelcrest',
  metaDescription: 'Explore verified residential property opportunities across Pune, Mumbai and Dubai with personalised buying, selling and rental guidance from Nobelcrest.',
  h1: 'Residential Property Opportunities', heroText: 'Personalised guidance for homebuyers, owners and tenants exploring residential real estate across Pune, Mumbai and Dubai.',
  introTitle: 'Start with how the property needs to fit your life.', introLead: 'A residential decision involves more than configuration and price.', introBody: 'Location, commute, lifestyle, family needs, intended use, budget and timing all matter. Nobelcrest structures the conversation around these priorities before relevant homes are shortlisted.',
  helpTitle: 'Residential guidance centred on your requirement.', points: [['Buying a Home', 'Organise the search around location, lifestyle needs, configuration, budget and timing.'], ['Selling a Property', 'Present verified property information and coordinate relevant buyer conversations.'], ['Rental Requirements', 'Support owners and people looking to rent with clear requirement and property coordination.']],
  marketText: 'Residential enquiries are currently considered across Pune, Mumbai and Dubai, subject to verified inventory and availability at the time of enquiry.',
  emptyTitle: 'Residential opportunities are being verified.', emptyText: 'Homes will appear here only after location, configuration, area, availability, media, pricing and relevant regulatory information have been confirmed.',
  guidanceTitle: 'Look beyond the first impression.', guidance: ['Define the purpose, budget, preferred location and timeline.', 'Review configuration, usable space and practical lifestyle needs.', 'Verify pricing, availability, approvals and property documents.', 'Seek qualified advice where legal, tax or financing questions arise.'],
  ctaTitle: 'Tell Us What Home You Are Looking For', ctaText: 'Share your preferred market, configuration, budget and timeline so the team can understand your requirement.', filter: (p) => p.propertyType === 'residential',
}

export const SALE = {
  slug: 'sale', label: 'Sale', eyebrow: 'Buy or Sell Property', image: IMG.tower,
  seoTitle: 'Property for Sale in Pune, Mumbai & Dubai | Nobelcrest',
  metaDescription: 'Explore verified residential and commercial properties for sale in Pune, Mumbai and Dubai, or discuss selling your property with Nobelcrest.',
  h1: 'Property Opportunities for Sale', heroText: 'Guidance for buyers and property owners across verified residential and commercial sale opportunities in Pune, Mumbai and Dubai.',
  introTitle: 'Bring clarity to a property purchase or sale.', introLead: 'Buying and selling both begin with accurate information and a clear objective.', introBody: 'Nobelcrest helps buyers define their search and helps owners structure the property conversation. Details, media and claims must be verified before any opportunity is published or circulated.',
  helpTitle: 'Support on both sides of the sale conversation.', points: [['Buyer Requirements', 'Understand location, property type, purpose, budget, timeline and priorities.'], ['Owner Requirements', 'Understand the property, intended sale and the buyer conversation required.'], ['Next-Step Coordination', 'Support shortlisting, information exchange, property discussions and visits.']],
  marketText: 'Sale requirements are currently considered across Pune, Mumbai and Dubai for residential and commercial property, subject to verified inventory.',
  emptyTitle: 'Properties for sale are being verified.', emptyText: 'Sale opportunities will be published only when ownership or project information, pricing, specifications, availability, media and required regulatory details have been confirmed.',
  guidanceTitle: 'Use verified information before making a commitment.', guidance: ['Confirm the property identity, location and current availability.', 'Review specifications, pricing and commercial terms.', 'Verify ownership, approvals and applicable registration information.', 'Use qualified professionals for legal, tax and financial advice.'],
  ctaTitle: 'Looking to Buy or Sell?', ctaText: 'Tell Nobelcrest about the property, market, budget and timing involved in your requirement.', filter: (p) => p.requirement === 'sale',
}

export const RENT = {
  slug: 'rent', label: 'Rent', eyebrow: 'Rental Property', image: IMG.living,
  seoTitle: 'Property for Rent in Pune, Mumbai & Dubai | Nobelcrest',
  metaDescription: 'Explore verified residential and commercial rental opportunities across Pune, Mumbai and Dubai with Nobelcrest Properties.',
  h1: 'Property Opportunities for Rent', heroText: 'Guided residential and commercial rental conversations for tenants, occupiers and property owners across Pune, Mumbai and Dubai.',
  introTitle: 'Match the rental to the real requirement.', introLead: 'The right rental depends on intended use, location, timing and practical terms.', introBody: 'Nobelcrest helps organise rental enquiries around what the tenant or occupier needs while also supporting owners who want to discuss verified rental opportunities.',
  helpTitle: 'A more structured rental search.', points: [['Tenant Discovery', 'Clarify market, property type, use, budget, move-in timing and key requirements.'], ['Owner Coordination', 'Collect and verify the information needed to present a rental property accurately.'], ['Property Discussions', 'Coordinate relevant options, visits and the next-stage conversation.']],
  marketText: 'Residential and commercial rental enquiries are currently considered across Pune, Mumbai and Dubai, subject to available and verified properties.',
  emptyTitle: 'Rental opportunities are being verified.', emptyText: 'Rental listings will appear only after location, property details, intended use, availability, commercial terms and media have been confirmed.',
  guidanceTitle: 'Clarify the practical and commercial details.', guidance: ['Confirm location, intended use and move-in timeline.', 'Review configuration, condition and inclusions.', 'Understand rent, deposits and other applicable terms.', 'Verify documentation and obtain specialist advice where necessary.'],
  ctaTitle: 'Searching for a Rental Property?', ctaText: 'Share the market, property type, intended use, budget and preferred move-in timing.', filter: (p) => p.requirement === 'rent',
}

export const LEASE = {
  slug: 'lease', label: 'Lease', eyebrow: 'Property Leasing', image: IMG.work2,
  seoTitle: 'Commercial Property for Lease in Pune, Mumbai & Dubai | Nobelcrest',
  metaDescription: 'Explore verified commercial and residential property lease opportunities across Pune, Mumbai and Dubai with Nobelcrest Properties.',
  h1: 'Property Opportunities for Lease', heroText: 'Structured lease guidance for businesses, occupiers and owners across commercial and selected residential requirements.',
  introTitle: 'Approach a lease with the full requirement in view.', introLead: 'A lease decision brings together the space, intended use and commercial terms.', introBody: 'Nobelcrest helps define the location, property type, configuration, area, timing and operational priorities before coordinating relevant lease opportunities.',
  helpTitle: 'Lease support from requirement to discussion.', points: [['Occupier Requirements', 'Define the intended use, location, area, layout, timing and practical priorities.'], ['Owner Requirements', 'Verify property information and understand the kind of occupier or lease conversation required.'], ['Visit & Discussion Coordination', 'Support relevant property visits, information exchange and next steps.']],
  marketText: 'Lease requirements are currently considered across Pune, Mumbai and Dubai, particularly for commercial property, subject to verified availability.',
  emptyTitle: 'Lease opportunities are being verified.', emptyText: 'Properties will appear here only after use, area, location, availability, lease terms, media and relevant property information have been confirmed.',
  guidanceTitle: 'Review operational fit alongside lease terms.', guidance: ['Confirm intended use and whether the space supports it.', 'Review configuration, access, services and occupancy timing.', 'Understand rent, deposits, lock-in and other applicable terms.', 'Verify documentation and seek qualified professional advice where needed.'],
  ctaTitle: 'Discuss Your Lease Requirement', ctaText: 'Share the location, intended use, approximate area and timing with the Nobelcrest team.', filter: (p) => p.requirement === 'lease',
}

export const JV = {
  slug: 'jv', label: 'JV (Joint Venture)', eyebrow: 'Joint Venture', image: IMG.glass,
  seoTitle: 'Joint Venture (JV) Real Estate Opportunities | Nobelcrest',
  metaDescription: 'Explore joint venture real estate and land development partnerships across Pune, Mumbai and Dubai with Nobelcrest Properties.',
  h1: 'JV (Joint Venture) Opportunities', heroText: 'Structured introductions and advisory for landowners, developers and strategic partners evaluating joint venture real estate projects.',
  introTitle: 'Aligning land, capital and execution capability.', introLead: 'A successful joint venture begins with clear expectations and verified fundamentals.', introBody: 'Whether you hold a land parcel seeking a development partner or are a developer evaluating joint venture opportunities across Pune, Mumbai or Dubai, Nobelcrest helps structure initial discussions around site potential, zoning, timelines and commercial objectives.',
  helpTitle: 'Support across joint venture discussions.', points: [['Landowner Representation', 'Clarify parcel size, location, title readiness, development potential and partnership priorities.'], ['Developer Alignment', 'Connect landowners with vetted developers aligned on project scale, quality and delivery track record.'], ['Structured Coordination', 'Facilitate site evaluations, initial feasibility exchanges and confidential partnership discussions.']],
  marketText: 'Joint venture enquiries are actively supported across Pune and Maharashtra, Mumbai and selected UAE corridors, subject to parcel verification and mutual alignment.',
  emptyTitle: 'Joint venture mandates are handled confidentially.', emptyText: 'Verified JV opportunities are shared directly after parcel credentials, zoning parameters, title status and partner expectations have been reviewed.',
  guidanceTitle: 'Verify legal, technical and commercial alignment early.', guidance: ['Review land title, demarcation, access and applicable development regulations.', 'Assess development feasibility, FSI/FAR potential and project timelines.', 'Define revenue-share, area-share and governance expectations clearly.', 'Engage independent legal, tax and structural advisers before executing term sheets.'],
  ctaTitle: 'Discuss a Joint Venture Opportunity', ctaText: 'Share your land parcel details or development mandate to begin a confidential conversation.', filter: (p) => p.propertyType === 'jv' || p.categories?.includes('jv'),
}

export const INTERIOR = {
  slug: 'interior', label: 'Interior', eyebrow: 'Interior Design & Fit-Out', image: IMG.apt,
  seoTitle: 'Residential & Commercial Interior Solutions | Nobelcrest',
  metaDescription: 'Curated residential and commercial interior design, space planning and turnkey execution support across Pune, Mumbai and Dubai.',
  h1: 'Interior Solutions & Spaces', heroText: 'Thoughtful interior design, space planning and turnkey fit-out coordination for residences, offices, retail spaces and showrooms.',
  introTitle: 'Interiors shaped around how the space will be lived in or worked in.', introLead: 'Design works best when aesthetics, function and budget move together.', introBody: 'From luxury residences and sample flats to corporate offices, retail shops and showrooms, Nobelcrest helps clients coordinate interior concepts, material planning and execution support tailored to the property.',
  helpTitle: 'End-to-end interior coordination.', points: [['Space Planning & Concept', 'Translate lifestyle or brand requirements into practical layouts, mood boards and functional zoning.'], ['Material & Specification Guidance', 'Align finishes, lighting, acoustics and furnishings with durability and budget priorities.'], ['Execution Coordination', 'Support project scheduling, vendor coordination and handover readiness across residential and commercial spaces.']],
  marketText: 'Interior project support is available across Pune, Mumbai and Dubai for newly acquired homes, commercial suites, retail outlets and turnkey developments.',
  emptyTitle: 'Interior showcases are being curated.', emptyText: 'Selected residential and commercial interior portfolios will be published here once project documentation and photography are cleared for release.',
  guidanceTitle: 'Plan scope, timelines and specifications upfront.', guidance: ['Establish a clear brief covering functional needs, style direction and budget.', 'Confirm building permissions, fit-out guidelines and MEP constraints.', 'Review material lead times, warranties and milestone schedules.', 'Ensure written scope and BOQ clarity before work commences.'],
  ctaTitle: 'Planning an Interior Project?', ctaText: 'Share your property type, approximate area, location and timeline with our team.', filter: (p) => p.propertyType === 'interior' || p.categories?.includes('interior'),
}

export const TRAVEL = {
  slug: 'travel', label: 'Travel', eyebrow: 'Travel & Property Visits', image: IMG.lobby,
  seoTitle: 'Property Visit & Travel Coordination | Nobelcrest Properties',
  metaDescription: 'Curated travel assistance and itinerary coordination for domestic and international property visits across Pune, Mumbai and Dubai.',
  h1: 'Travel & Visit Coordination', heroText: 'Seamless travel planning and on-ground coordination for clients, NRI investors and institutional partners visiting properties across India and Dubai.',
  introTitle: 'Making cross-city and international property visits effortless.', introLead: 'Evaluating opportunities across cities or countries demands well-structured time on the ground.', introBody: 'Nobelcrest assists outstation and international clients with coordinated travel itineraries, scheduled site tours, developer meetings and hospitality logistics across Pune, Mumbai and Dubai.',
  helpTitle: 'Structured support for client travel.', points: [['Site-Tour Itineraries', 'Organise focused multi-property viewing schedules aligned with your arrival dates and priorities.'], ['Cross-Market Logistics', 'Coordinate airport transfers, local transport and stay recommendations across Pune, Mumbai and Dubai.'], ['Dedicated On-Ground Liaison', 'Ensure developer briefings, documentation reviews and meetings run smoothly during your visit.']],
  marketText: 'Travel and site-visit coordination supports clients travelling between Pune, Mumbai, Dubai and international origins.',
  emptyTitle: 'Custom travel itineraries are arranged per enquiry.', emptyText: 'Because every client visit has unique dates, destinations and inspection goals, travel schedules are coordinated directly with our advisory desk.',
  guidanceTitle: 'Prepare your itinerary before you travel.', guidance: ['Share travel dates, preferred cities and shortlisted property categories in advance.', 'Allow buffer time for traffic, developer presentations and neighbourhood inspection.', 'Carry required identification or documentation if evaluating formal bookings.', 'Confirm appointment slots and site access ahead of departure.'],
  ctaTitle: 'Planning a Property Visit?', ctaText: 'Share your travel dates, destination market and property interests so we can coordinate your schedule.', filter: (p) => p.propertyType === 'travel' || p.categories?.includes('travel'),
}

export const LAND = {
  slug: 'land', label: 'Land – (Residential / Commercial)', eyebrow: 'Land Advisory', image: IMG.house,
  seoTitle: 'Residential & Commercial Land in Pune, Mumbai & Dubai | Nobelcrest',
  metaDescription: 'Explore verified residential and commercial land opportunities in Pune, Maharashtra, Mumbai and Dubai with Nobelcrest Properties.',
  h1: 'Land – (Residential / Commercial)', heroText: 'Targeted guidance for residential plots, commercial land parcels and strategic land acquisitions across Pune, Mumbai and Dubai.',
  introTitle: 'Every land acquisition starts with title, zoning and access.', introLead: 'Land decisions carry long-term technical and regulatory considerations.', introBody: 'Nobelcrest supports clients evaluating residential plots, commercial land parcels and development-ready sites—particularly across Pune and Maharashtra—by structuring initial discussions around intended use, connectivity, zone classification and verified documentation.',
  helpTitle: 'Disciplined guidance for land requirements.', points: [['Residential & Plotted Land', 'Identify residential plots and gated land parcels suited to custom homes or long-term holding.'], ['Commercial & Mixed-Use Parcels', 'Evaluate frontage, road width, zoning and commercial viability for retail, hospitality or office use.'], ['Verification & Coordination', 'Facilitate site inspections, document exchanges and owner-side discussions transparently.']],
  marketText: 'Land enquiries are primarily focused on Pune and surrounding Maharashtra growth corridors, alongside selected opportunities in Mumbai and Dubai.',
  emptyTitle: 'Land parcels are verified prior to listing.', emptyText: 'Land opportunities are shared or published only after parcel boundaries, zoning status, title records, access and commercial terms have been confirmed.',
  guidanceTitle: 'Conduct thorough due diligence on every parcel.', guidance: ['Verify ownership chain, 7/12 extracts or title deeds and encumbrance status.', 'Confirm land-use zoning, NA status, FSI/FAR rules and road access.', 'Inspect physical boundaries, topography and utility availability.', 'Obtain independent legal and technical title verification before committing.'],
  ctaTitle: 'Looking for Residential or Commercial Land?', ctaText: 'Share your preferred location, parcel size, intended use and budget range.', filter: (p) => p.propertyType === 'land' || p.categories?.includes('land'),
}

export const DEVELOPMENT = {
  slug: 'development', label: 'Development', eyebrow: 'Real Estate Development', image: IMG.work,
  seoTitle: 'Real Estate Development & Redevelopment | Nobelcrest Properties',
  metaDescription: 'Real estate development, redevelopment and turnkey project advisory across Pune, Mumbai and Dubai with Nobelcrest Properties.',
  h1: 'Development Projects & Advisory', heroText: 'Supporting residential, commercial and mixed-use development initiatives from concept positioning to market readiness.',
  introTitle: 'Bringing market clarity to every stage of development.', introLead: 'Strong developments align architectural vision with real buyer and occupier demand.', introBody: 'Drawing on leadership experience across construction, project development and cross-border real estate in India and the UAE, Nobelcrest supports development planning, redevelopment evaluation, product mix positioning and go-to-market coordination.',
  helpTitle: 'How we support development initiatives.', points: [['Project Concept & Positioning', 'Align unit sizes, amenities and commercial formats with micro-market demand in Pune, Mumbai or Dubai.'], ['Redevelopment Coordination', 'Assist societies, landowners and developers in structuring clear, transparent project discussions.'], ['Sales & Market Readiness', 'Prepare verified project collateral, pricing frameworks and structured channel outreach.']],
  marketText: 'Development advisory and project mandates are considered across Pune, Mumbai and Dubai, subject to technical and regulatory readiness.',
  emptyTitle: 'Active development mandates are being verified.', emptyText: 'Development projects are published once statutory approvals, RERA registrations (where applicable), timelines and project specifications are confirmed.',
  guidanceTitle: 'Anchor every development on verified approvals.', guidance: ['Confirm statutory sanctions, environmental clearances and RERA registration status.', 'Benchmark product configuration and pricing against micro-market absorption.', 'Establish realistic construction milestones and quality standards.', 'Engage qualified architects, engineers and legal counsel throughout execution.'],
  ctaTitle: 'Discuss a Development Mandate', ctaText: 'Share details of your site, redevelopment society or development requirement with our leadership team.', filter: (p) => p.propertyType === 'development' || p.categories?.includes('development'),
}

export const FLATS = {
  slug: 'flats', label: 'Flats', eyebrow: 'Commercial & Residential · Flats', image: IMG.home,
  seoTitle: 'Verified Flats & Apartments in Pune, Mumbai & Dubai | Nobelcrest',
  metaDescription: 'Explore verified 1, 2, 3, 4 & 5 BHK flats and apartments across Pune, Mumbai and Dubai with Nobelcrest Properties.',
  h1: 'Flats & Apartment Residences', heroText: 'Explore verified apartment developments across leading micro-markets, from well-planned 1 & 2 BHK homes to expansive luxury residences.',
  introTitle: 'Finding the right flat starts with how you live.', introLead: 'Configuration, carpet area, light, ventilation and location shape daily life.', introBody: 'Nobelcrest curates verified apartment projects from reputed developers across Pune, Mumbai and Dubai, helping you compare floor plans, possession timelines, pricing and neighbourhood connectivity clearly.',
  helpTitle: 'Guidance across every apartment search.', points: [['Configuration & Budget Fit', 'Compare verified 1, 2, 3, 4 and 5+ BHK options matched to your family size and budget.'], ['Developer & RERA Transparency', 'Review developer track record, RERA registration details, carpet areas and payment schedules.'], ['Site Visits & Shortlisting', 'Coordinate focused developer visits and floor-plan walkthroughs without unnecessary noise.']],
  marketText: 'Verified flat inventory is currently showcased in Pune (Kharadi, Kalyani Nagar, Mundhwa, Magarpatta, Keshav Nagar and Wagholi), with bespoke sourcing in Mumbai and Dubai.',
  emptyTitle: 'Flats are published once verified.', emptyText: 'Apartment listings appear here once pricing, floor plans, availability and regulatory registration details have been confirmed.',
  guidanceTitle: 'Compare carpet area, terms and possession clearly.', guidance: ['Compare RERA carpet area alongside total all-inclusive pricing.', 'Check possession timelines, payment plans and floor-rise or PLC charges.', 'Inspect orientation, ventilation, parking allocation and amenity access.', 'Verify MahaRERA registration and project documentation independently.'],
  ctaTitle: 'Looking for a Flat or Apartment?', ctaText: 'Tell us your preferred locality, BHK configuration, budget and possession timeline.', filter: (p) => p.propertyType === 'flats' || p.categories?.includes('flats'),
}

export const SHOPS = {
  slug: 'shops', label: 'Shops', eyebrow: 'Commercial · Shops', image: IMG.retail,
  seoTitle: 'Commercial Shops & Retail Units in Pune, Mumbai & Dubai | Nobelcrest',
  metaDescription: 'Explore commercial shops and high-street retail spaces for purchase, rent or lease across Pune, Mumbai and Dubai.',
  h1: 'Commercial Shops & Retail Units', heroText: 'High-street, neighbourhood and podium retail shop spaces selected for visibility, footfall and practical commercial terms.',
  introTitle: 'A retail shop succeeds on visibility, catchment and access.', introLead: 'Frontage, ceiling height, parking and surrounding demographics drive retail performance.', introBody: 'Whether you are an end-user opening a retail outlet, a clinic or café, or an investor evaluating commercial shop units, Nobelcrest helps shortlist verified retail spaces across high-growth residential and commercial catchments.',
  helpTitle: 'Retail shop guidance built around footfall.', points: [['Catchment & Visibility Review', 'Evaluate surrounding residential density, road frontage, corner exposure and pedestrian access.'], ['Technical & Use Compatibility', 'Verify permitted commercial uses, power load, water/drainage provisions and signage rights.'], ['Buy, Rent or Lease Support', 'Coordinate pricing, rental terms, lock-in clauses and handover condition clearly.']],
  marketText: 'Commercial shop enquiries are handled across Pune, Mumbai and Dubai for purchase, rental and long-term lease requirements.',
  emptyTitle: 'Commercial shop listings are being verified.', emptyText: 'Retail shop units will be published here once area, frontage, permitted use, commercial terms and regulatory details have been confirmed.',
  guidanceTitle: 'Verify retail permissions before committing.', guidance: ['Confirm carpet area, frontage width, clear height and mezzanine permissions.', 'Check society/mall rules for your specific business category and operating hours.', 'Verify power load, exhaust, plumbing and customer parking access.', 'Review lease tenure, escalation, deposit and lock-in terms with legal counsel.'],
  ctaTitle: 'Searching for a Commercial Shop?', ctaText: 'Share your business type, preferred area, size requirement and whether you wish to buy or lease.', filter: (p) => p.propertyType === 'shops' || p.categories?.includes('shops'),
}

export const SHOWROOMS = {
  slug: 'showrooms', label: 'Showrooms', eyebrow: 'Commercial · Showrooms', image: IMG.mall,
  seoTitle: 'Commercial Showrooms in Pune, Mumbai & Dubai | Nobelcrest',
  metaDescription: 'Explore prime commercial showroom spaces with high-street frontage across Pune, Mumbai and Dubai with Nobelcrest Properties.',
  h1: 'Commercial Showrooms & Flagship Spaces', heroText: 'Main-road and arterial showroom properties offering strong street presence, generous display frontage and customer accessibility.',
  introTitle: 'Showrooms demand presence, scale and effortless arrival.', introLead: 'Flagship retail, automotive, lifestyle and healthcare brands rely on landmark visibility.', introBody: 'Nobelcrest assists brands, franchisees and investors in identifying main-road and commercial-hub showroom spaces across Pune, Mumbai and Dubai—focusing on frontage, double-height volumes, parking and clear commercial terms.',
  helpTitle: 'Structured support for showroom requirements.', points: [['Main-Road & Hub Sourcing', 'Target arterial corridors and commercial hubs with strong visibility and brand adjacency.'], ['Display & Access Assessment', 'Review glass frontage, ceiling heights, loading access and dedicated customer parking.'], ['Commercial Structuring', 'Coordinate outright purchase or long-term lease conversations with transparent documentation.']],
  marketText: 'Showroom enquiries are supported across prime commercial corridors in Pune, Mumbai and Dubai.',
  emptyTitle: 'Showroom opportunities are being verified.', emptyText: 'Showroom spaces are published only after frontage dimensions, carpet/chargeable area, permitted use and commercial terms have been confirmed.',
  guidanceTitle: 'Evaluate display capability alongside lease or purchase terms.', guidance: ['Verify main-road frontage, signage permissions and clear floor-to-ceiling height.', 'Check customer valet/parking capacity and service access.', 'Confirm commercial occupancy certificate, fire NOC and sanctioned power load.', 'Review long-term lease escalation, fit-out period and exit clauses carefully.'],
  ctaTitle: 'Looking for a Showroom Space?', ctaText: 'Share your brand category, target corridor, required square footage and preferred transaction type.', filter: (p) => p.propertyType === 'showrooms' || p.categories?.includes('showrooms'),
}

export const EDUCATION_CONSULTING = {
  slug: 'education-consulting', label: 'Education Consulting (Healthcare Industry) National & International', eyebrow: 'Healthcare Education Advisory', image: IMG.work2,
  seoTitle: 'Education Consulting (Healthcare Industry) National & International | Nobelcrest',
  metaDescription: 'National and international healthcare education consulting, institutional advisory and campus support by Nobelcrest.',
  h1: 'Education Consulting (Healthcare Industry)', heroText: 'National & International — Advisory and institutional guidance for medical, nursing, paramedical and allied healthcare education initiatives.',
  introTitle: 'Bridging healthcare leadership with national and global education opportunities.', introLead: 'Healthcare education requires domain credibility, regulatory clarity and structured planning.', introBody: 'Informed by leadership experience across diagnostic networks, paramedical and nursing colleges, Nobelcrest’s Healthcare Education Consulting practice supports institutional collaborations, campus/infrastructure advisory and national as well as international healthcare education pathways.',
  helpTitle: 'Focused consulting across healthcare education.', points: [['Institutional & Campus Advisory', 'Support healthcare education groups with campus planning, academic infrastructure and facility expansion in India and abroad.'], ['National & International Pathways', 'Facilitate cross-border institutional partnerships, healthcare training collaborations and student/program advisory.'], ['Healthcare Ecosystem Alignment', 'Connect clinical training, diagnostic environments and academic institutions for practical readiness.']],
  marketText: 'Healthcare education consulting engagements span India (including Pune and Maharashtra) and international corridors including the UAE and partner destinations.',
  emptyTitle: 'Mandates & programs are shared directly.', emptyText: 'Due to the institutional and bespoke nature of healthcare education consulting, active collaborations and international program details are shared directly upon enquiry.',
  guidanceTitle: 'Align academic goals with regulatory standards.', guidance: ['Verify statutory body recognition and accreditation norms in the target jurisdiction.', 'Evaluate clinical tie-ups, laboratory infrastructure and faculty readiness.', 'Review cross-border compliance and institutional MoU frameworks carefully.', 'Consult qualified regulatory and legal advisers for formal institutional approvals.'],
  ctaTitle: 'Connect for Healthcare Education Consulting', ctaText: 'Share whether your enquiry is national or international, and outline your institutional or academic goal.', filter: (p) => p.propertyType === 'education-consulting' || p.categories?.includes('education-consulting'),
}

export const PROJECT_CATEGORIES_BY_SLUG = {
  commercial: COMMERCIAL,
  residential: RESIDENTIAL,
  sale: SALE,
  rent: RENT,
  lease: LEASE,
  jv: JV,
  interior: INTERIOR,
  travel: TRAVEL,
  land: LAND,
  development: DEVELOPMENT,
  flats: FLATS,
  shops: SHOPS,
  showrooms: SHOWROOMS,
  'education-consulting': EDUCATION_CONSULTING,
}
