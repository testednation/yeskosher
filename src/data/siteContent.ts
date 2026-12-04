import type {
  GivingTier,
  NavItem,
  NewsArticle,
  PriorityItem,
  ProjectPathway,
  ServiceItem,
  WorkshopItem,
} from '../types';

export const SITE_IMAGES = {
  heroGathering: '/src/assets/images/hero_community_gathering_1796356181580.jpg',
  communityLeadership: '/src/assets/images/community_leadership_1796356180862.jpg',
  edmontonVenue: '/src/assets/images/edmonton_accessible_venue_1796356181951.jpg',
  libraryArchives: '/src/assets/images/library_archives_books_1796356183474.jpg',
  kosherBox: '/src/assets/images/kosher_box_culinary_1796356183880.jpg',
  youthArts: '/src/assets/images/youth_arts_workshop_1796356186014.jpg',
} as const;

export const MAIN_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Our Services' },
  { id: 'learning', label: 'Learning & Workshops' },
  { id: 'projects', label: 'Projects & Opportunities' },
  { id: 'micro-grants', label: 'Community Micro-Grants' },
  { id: 'news', label: 'News & Events' },
  { id: 'get-involved', label: 'Get Involved' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'zichron-shloimy-library',
    index: '01',
    name: 'Zichron Shloimy Library',
    tagline: 'Books, Learning, Archives and Preservation.',
    shortDescription:
      'A mobile lending collection and community archive dedicated to lifelong learning, Jewish heritage literature, and safeguarding family and regional stories.',
    fullDescription:
      'Zichron Shloimy Library brings books, study materials, children’s stories, and archival resources directly to community gatherings across Metropolitan Edmonton. Beyond lending, the library works with families and elders to preserve photographs, oral histories, recipes, and written records spanning Mizrahi, Sephardi, and Ashkenazi traditions.',
    whoItServes: 'Readers of all ages, families, youth researchers, seniors, and community historians.',
    highlights: [
      'Curated lending library available at pop-up workshops and community venues',
      'Multicultural Jewish heritage volumes across Mizrahi, Sephardi, and Ashkenazi histories',
      'Accessible reading formats, large-print selections, and guided book circles',
      'Community archiving sessions to document family stories and local Edmonton memory',
    ],
    howToAccess:
      'Browse selections at any mobile gathering or contact us to request a specific title, large-print resource, or archive consultation.',
    photo: SITE_IMAGES.libraryArchives,
    photoAlt:
      'Clothbound Hebrew and English heritage volumes, archival family photographs, and a brass reading lamp on an oak library table.',
    targetPage: 'services',
  },
  {
    slug: 'judaica-gemach',
    index: '02',
    name: 'L/New Judaica Gemach',
    tagline: 'Shared Resources and Practical Support.',
    shortDescription:
      'A dignified lending and sharing resource offering Shabbat, holiday, and lifecycle Judaica so cost never stands in the way of participation.',
    fullDescription:
      'L/New Judaica Gemach operates as a community resource bank of gently used and new ritual, holiday, and educational items. Designed around privacy, dignity, and warmth, the Gemach helps newcomers, students, women-led households, seniors, and families celebrate traditions without financial strain.',
    whoItServes: 'Households, students, newcomers, seniors, and community members across Metropolitan Edmonton.',
    highlights: [
      'Borrowing and practical sharing of Shabbat candlesticks, kiddush cups, menorahs, and seder plates',
      'Holiday preparation kits for families and individuals living independently',
      'Confidential, barrier-free pickup and delivery options for people with disabilities or limited mobility',
      'Welcomes community donations of new or gently cared-for Judaica in good condition',
    ],
    howToAccess:
      'Reach out confidentially through our contact form to request items or arrange a contribution of new or gently used Judaica.',
    targetPage: 'services',
  },
  {
    slug: 'the-kosher-box',
    index: '03',
    name: 'The Kosher Box',
    tagline: 'Food Assistance and Kosher Culinary Arts.',
    shortDescription:
      'Dignified kosher food support paired with hands-on culinary sessions celebrating the rich kitchen traditions of diverse Jewish communities.',
    fullDescription:
      'The Kosher Box addresses both immediate nourishment and cultural connection. Through discreet, respectful kosher food parcels and seasonal pantry support, we help reduce barriers to kosher staples. Alongside practical food assistance, our Kosher Culinary Arts workshops gather participants to bake, cook, and pass down Mizrahi, Sephardi, and Ashkenazi family dishes.',
    whoItServes: 'Individuals and families facing food insecurity, seniors, newcomers, and learners of all ages.',
    highlights: [
      'Confidential kosher staple parcels and holiday food packages delivered across Metropolitan Edmonton',
      'Accessible culinary demonstrations celebrating Sephardi, Mizrahi, and Ashkenazi cooking traditions',
      'Practical kitchen skills, budgeting, and intergenerational recipe exchanges',
      'Adaptive, welcoming culinary setups mindful of dietary and accessibility needs',
    ],
    howToAccess:
      'Contact our team privately for kosher food support or register for an upcoming culinary gathering under Learning & Workshops.',
    photo: SITE_IMAGES.kosherBox,
    photoAlt:
      'A thoughtfully prepared kosher community box holding fresh braided challah, olive oil, pomegranates, seasonal vegetables, herbs, and traditional spices.',
    targetPage: 'services',
  },
  {
    slug: 'youth-jharts',
    index: '04',
    name: 'Youth — J-HARTS',
    tagline: 'Heritage, Arts, Recreation, Training and Skills.',
    shortDescription:
      'Creative programming, mentorship, recreation, and foundational skills training empowering girls, youth, and young people with disabilities.',
    fullDescription:
      'J-HARTS stands for Heritage, Arts, Recreation, Training and Skills. Built to nurture confidence, belonging, and real-world capability, J-HARTS offers hands-on visual arts, storytelling, accessible recreation, and practical leadership workshops where young people—especially girls and youth with disabilities—are supported as creators and contributors.',
    whoItServes: 'Children, pre-teens, teenage girls, youth with disabilities, and emerging young leaders.',
    highlights: [
      'Visual arts, textile crafts, watercolor heritage studies, and storytelling labs',
      'Inclusive recreation and collaborative group activities in barrier-free spaces',
      'Early leadership, communication, and community facilitation skills training',
      'Mentorship connecting youth with women leaders and community artisans',
    ],
    howToAccess:
      'Explore upcoming sessions on our Learning & Workshops and Projects & Opportunities pages, or inquire about youth participation.',
    photo: SITE_IMAGES.youthArts,
    photoAlt:
      'Diverse teenage girls and youth painting watercolor botanical and geometric heritage patterns with a mentor in a bright sunlit studio.',
    targetPage: 'services',
  },
  {
    slug: 'seniors-sisterhood',
    index: '05',
    name: 'Seniors Sisterhood',
    tagline: 'Friendship, Creativity and Shared Wisdom.',
    shortDescription:
      'Warm, accessible gatherings for older women to build lasting friendships, create together, and share lived wisdom across generations.',
    fullDescription:
      'Seniors Sisterhood counters social isolation by creating welcoming, step-free spaces where older women come together for tea, conversation, gentle crafts, and cultural storytelling. Members are honoured not only as participants, but as knowledge keepers whose lived experience enriches younger generations.',
    whoItServes: 'Older women, retirees, isolated seniors, and intergenerational community guests.',
    highlights: [
      'Regular social circles hosted in transit-friendly, wheelchair-accessible Edmonton venues',
      'Needlework, embroidery, memory-book crafting, and seasonal cultural celebrations',
      'Intergenerational afternoons pairing Seniors Sisterhood with Youth — J-HARTS',
      'Friendly check-in circles and practical support connecting seniors to The Kosher Box and Library',
    ],
    howToAccess:
      'Join our next gathering or let us know if you or a loved one would like accessible transit guidance or friendly outreach.',
    photo: SITE_IMAGES.edmontonVenue,
    photoAlt:
      'Seniors and younger women sharing embroidery, tea, and warm conversation in a bright barrier-free Edmonton community hall.',
    targetPage: 'services',
  },
  {
    slug: 'community-micro-grants',
    index: '06',
    name: 'Community Micro-Grants',
    tagline: 'Helping Community Ideas Take Root.',
    shortDescription:
      'A planned grassroots grant initiative designed to back small, community-led cultural, learning, and inclusion projects in Metropolitan Edmonton.',
    fullDescription:
      'Our planned Community Micro-Grants initiative is rooted in a simple conviction: community members know best what their neighbours need. By offering accessible small-scale funding alongside light mentorship, the initiative aims to help local women, youth, artists, and people with disabilities turn thoughtful cultural, educational, and accessibility ideas into reality.',
    whoItServes: 'Local organizers, emerging artists, youth leaders, disability advocates, and neighbourhood groups in Edmonton.',
    highlights: [
      'Accessible, plain-language application process designed without intimidating jargon',
      'Priority support for projects led by women, girls, people with disabilities, and diverse cultural communities',
      'Supports cultural workshops, oral history documentation, accessible community gatherings, and creative pilots',
      'Currently in active development — accepting early expressions of interest and partner inquiries',
    ],
    howToAccess:
      'Visit our Community Micro-Grants page to review planned guidelines and share an early expression of interest.',
    targetPage: 'micro-grants',
  },
];

export const PRIORITIES: PriorityItem[] = [
  {
    id: 'women-girls',
    title: 'Women and Girls',
    description:
      'Creating welcoming spaces where women and girls lead, learn, build skills, and see their voices reflected in every program.',
  },
  {
    id: 'disability-inclusion',
    title: 'Disability Inclusion',
    description:
      'Designing activities, venues, and leadership pathways where people with disabilities are active participants and contributors.',
  },
  {
    id: 'practical-support',
    title: 'Practical Support',
    description:
      'Meeting everyday needs with dignity through shared Judaica, kosher food assistance, and accessible community resources.',
  },
  {
    id: 'cultural-heritage',
    title: 'Cultural Heritage',
    description:
      'Honouring, sharing, and preserving the living traditions and histories of Mizrahi, Sephardi, and Ashkenazi communities.',
  },
  {
    id: 'arts-learning',
    title: 'Arts and Learning',
    description:
      'Fostering lifelong curiosity through books, archives, visual arts, culinary workshops, and creative expression.',
  },
  {
    id: 'community-opportunity',
    title: 'Community Opportunity',
    description:
      'Opening doors to mentorship, skills development, volunteer leadership, and grassroots community micro-grants.',
  },
];

export const WORKSHOPS: WorkshopItem[] = [
  {
    id: 'ws-archive-memory',
    title: 'Preserving Family Stories & Photo Archives',
    category: 'Heritage & Archives',
    format: 'Mobile Pop-Up Workshop · Zichron Shloimy Library',
    accessibility: 'Step-free venue · Large-print guides · Seated workstations',
    audience: 'Adults, Seniors & Families',
    schedule: 'Seasonal · Monthly Sunday Afternoons',
    description:
      'Bring family photographs, letters, or treasured memories and learn practical archival handling, oral history interviewing, and digitization basics to preserve Mizrahi, Sephardi, and Ashkenazi family heritage.',
  },
  {
    id: 'ws-spice-table',
    title: 'Three Traditions, One Table: Kosher Culinary Workshop',
    category: 'Kosher Culinary Arts',
    format: 'Hands-On Kitchen Session · The Kosher Box',
    accessibility: 'Adaptive utensils · Seated prep stations · Allergen-aware',
    audience: 'Women, Girls & Intergenerational Participants',
    schedule: 'Bi-Monthly · Weekday Evenings',
    description:
      'Explore kosher cooking and holiday baking across Mizrahi, Sephardi, and Ashkenazi kitchens—from aromatic spice blends and flatbreads to braided challah and seasonal stews.',
  },
  {
    id: 'ws-botanical-arts',
    title: 'J-HARTS Watercolor & Textile Heritage Studio',
    category: 'Youth J-HARTS',
    format: 'Creative Studio Series · Youth — J-HARTS',
    accessibility: 'Sensory-considerate · Adaptive brushes · All materials provided',
    audience: 'Girls & Youth (Ages 10–18)',
    schedule: 'Bi-Weekly · Sunday Mornings',
    description:
      'Guided by local artists, youth explore historic geometric motifs, botanical watercolor painting, and embroidery inspired by Mediterranean, Middle Eastern, and Eastern European Jewish folk art.',
  },
  {
    id: 'ws-sisterhood-circle',
    title: 'Needlework, Tea & Shared Wisdom Afternoon',
    category: 'Intergenerational',
    format: 'Social & Craft Circle · Seniors Sisterhood',
    accessibility: 'Barrier-free entry · Transit-accessible · Quiet acoustic seating',
    audience: 'Senior Women & Intergenerational Guests',
    schedule: 'Twice Monthly · Wednesday Afternoons',
    description:
      'An unhurried afternoon of knitting, embroidery, tea, and conversation where older women connect with peers and welcome younger guests to learn traditional handcrafts and stories.',
  },
  {
    id: 'ws-accessible-storytelling',
    title: 'Accessible Storytelling & Community Zine Lab',
    category: 'Arts & Creativity',
    format: 'Inclusive Creative Lab · Mobile Community Venue',
    accessibility: 'Audio & visual formats · Plain-language prompts · Wheel-friendly layout',
    audience: 'People with Disabilities, Youth & Adults',
    schedule: 'Quarterly Series · Metropolitan Edmonton',
    description:
      'Express personal and neighbourhood stories through collage, illustration, spoken word, or short prose. Completed works are bound into a shared community keepsake for Zichron Shloimy Library.',
  },
  {
    id: 'ws-holiday-craft',
    title: 'Preparing for the Season: Practical Holiday Traditions',
    category: 'Heritage & Archives',
    format: 'Community Learning Session · L/New Judaica Gemach',
    accessibility: 'Step-free space · Take-home resource kits included',
    audience: 'All Ages & Newcomers Welcome',
    schedule: 'Prior to Major Seasonal Holidays',
    description:
      'A welcoming, judgment-free introduction to seasonal traditions, songs, and household preparations—paired with access to the L/New Judaica Gemach lending table.',
  },
];

export const PROJECT_PATHWAYS: ProjectPathway[] = [
  {
    id: 'proj-skills',
    index: '01',
    title: 'Women & Youth Leadership and Skills Training',
    focus: 'Confidence, Facilitation & Career Readiness',
    description:
      'Practical workshops and peer-mentored projects designed to help women, teenage girls, and emerging community leaders build transferable skills in event coordination, public speaking, digital literacy, and community organizing.',
    outcomes: [
      'Hands-on facilitation experience co-leading community workshops',
      'Resume-ready project portfolios and community reference support',
      'Peer mentorship paired with experienced Edmonton community leaders',
    ],
  },
  {
    id: 'proj-culinary-hospitality',
    index: '02',
    title: 'Kosher Culinary & Community Kitchen Pathways',
    focus: 'Food Preparation, Safety & Creative Entrepreneurship',
    description:
      'Connected to The Kosher Box, this pathway supports participants interested in food preparation skills, kosher kitchen standards, nutrition planning, and small-scale culinary creativity.',
    outcomes: [
      'Practical kitchen workflow and safe food handling foundations',
      'Experience planning and preparing dignified community meals and holiday boxes',
      'Pathways toward hospitality, catering, and community food coordination',
    ],
  },
  {
    id: 'proj-heritage-archiving',
    index: '03',
    title: 'Community Heritage & Archival Documentation',
    focus: 'Cataloguing, Oral History & Cultural Preservation',
    description:
      'In partnership with Zichron Shloimy Library, participants learn book cataloguing, audio storytelling, and archival preservation—creating meaningful volunteer and future training roles for youth and adults with disabilities.',
    outcomes: [
      'Foundational library organization and metadata documentation skills',
      'Audio recording and respectful oral history interviewing techniques',
      'Tangible published archive entries preserving Edmonton’s diverse Jewish stories',
    ],
  },
  {
    id: 'proj-accessible-inclusion',
    index: '04',
    title: 'Accessible Community Engagement & Employment Readiness',
    focus: 'Disability-Inclusive Participation & Contribution',
    description:
      'We work to break down workplace and community participation barriers by structuring flexible, accessible contributor roles where people with disabilities can develop professional skills, lead sessions, and advise on inclusive design.',
    outcomes: [
      'Co-designed accessible contributor roles tailored to individual strengths',
      'Supportive skill-building in communications, hospitality, arts, and administration',
      'Advocacy and practical partnership with inclusive Edmonton venues and employers',
    ],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-mobile-model',
    category: 'Announcement',
    date: 'November 2026',
    location: 'Metropolitan Edmonton',
    title: 'Expanding Our Mobile Community Model Across Edmonton Neighbourhoods',
    summary:
      'YES KOSHER FRIENDSHIP is bringing workshops, library pop-ups, and social circles to additional barrier-free community spaces throughout Metropolitan Edmonton.',
    photo: SITE_IMAGES.edmontonVenue,
    photoAlt: 'Community members gathered in a bright accessible Edmonton community hall.',
    body: [
      'From the beginning, YES KOSHER FRIENDSHIP was built to meet people where they are. Rather than asking seniors, families with young children, or people with disabilities to navigate a single distant location, our mobile, community-based model travels to welcoming, accessible venues across Metropolitan Edmonton.',
      'This season, we are deepening our venue partnerships so that Zichron Shloimy Library pop-ups, Seniors Sisterhood afternoons, and Youth — J-HARTS creative studios can take place in transit-connected, step-free spaces across multiple neighbourhoods.',
      'If your community league, library branch, or accessible neighbourhood hall would like to host a gathering with us, we warmly invite you to connect through our Get Involved page.',
    ],
  },
  {
    id: 'news-micro-grants-planning',
    category: 'Announcement',
    date: 'October 2026',
    location: 'Edmonton, Alberta',
    title: 'Community Micro-Grants Initiative Enters Community Consultation Phase',
    summary:
      'We are gathering community input and early ideas as we prepare to launch our grassroots Micro-Grants program helping local projects take root.',
    body: [
      'One of our core convictions is that meaningful community impact often starts with a neighbour’s small, well-placed idea: an intergenerational recipe booklet, a barrier-free holiday art afternoon, or an oral history circle.',
      'Our planned Community Micro-Grants initiative will provide modest, accessible support for community-led projects in Metropolitan Edmonton, with dedicated encouragement for women, girls, youth, people with disabilities, and Mizrahi, Sephardi, and Ashkenazi heritage projects.',
      'Before opening formal grant cycles, we are listening to community voices. You can read our planned guidelines and submit an early Expression of Interest on the Community Micro-Grants page.',
    ],
  },
  {
    id: 'news-winter-kosher-box',
    category: 'Upcoming Event',
    date: 'December 2026',
    location: 'Accessible Community Venue, Edmonton',
    title: 'Winter Warmth: The Kosher Box Packing & Intergenerational Culinary Gathering',
    summary:
      'Volunteers and families are invited to help assemble seasonal Kosher Boxes and share traditional winter dishes from Mizrahi, Sephardi, and Ashkenazi kitchens.',
    photo: SITE_IMAGES.kosherBox,
    photoAlt: 'Kosher community food box with fresh challah, produce, olive oil, and spices.',
    body: [
      'Winter in Edmonton calls for practical care and warm company. Our upcoming Winter Warmth gathering pairs volunteer packing for The Kosher Box with an accessible afternoon culinary demonstration celebrating hearty seasonal traditions.',
      'Every box is assembled with care, quality kosher staples, and strict respect for recipient privacy. Volunteers of all ages and abilities are welcome—seated packing stations and clear step-free pathways will be set up throughout the room.',
      'To volunteer, sponsor a Winter Kosher Box, or discreetly request support for yourself or a neighbour, please visit our Get Involved or Contact pages.',
    ],
  },
  {
    id: 'news-heritage-archives',
    category: 'Cultural Heritage',
    date: 'September 2026',
    location: 'Zichron Shloimy Library',
    title: 'Honouring Mizrahi, Sephardi and Ashkenazi Stories in Alberta',
    summary:
      'Zichron Shloimy Library launches a community storytelling call to gather family histories, recipes, and treasured photographs from Edmonton households.',
    photo: SITE_IMAGES.libraryArchives,
    photoAlt: 'Heritage books and archival family photographs on a sunlit wooden table.',
    body: [
      'Every community carries histories worth remembering—stories of migration, resilience, music, language, and daily family life. Yet too often, the distinct traditions of Mizrahi, Sephardi, and Ashkenazi families go unrecorded in local archives.',
      'Through Zichron Shloimy Library, YES KOSHER FRIENDSHIP is inviting Edmonton residents to share copies of family photographs, recorded oral histories, and written reflections in a respectful, community-stewarded archive.',
      'Contributors retain full ownership of their originals while helping ensure future generations can learn from the rich diversity of Jewish life in Edmonton.',
    ],
  },
];

export const GIVING_TIERS: GivingTier[] = [
  {
    amount: 36,
    label: '$36',
    program: 'Zichron Shloimy Library & Gemach',
    impact: 'Helps preserve archival materials or add accessible large-print heritage books and shared Judaica items.',
  },
  {
    amount: 72,
    label: '$72',
    program: 'The Kosher Box',
    impact: 'Helps provide a dignified seasonal kosher food parcel filled with pantry staples and fresh items for an Edmonton household.',
  },
  {
    amount: 180,
    label: '$180',
    program: 'Youth — J-HARTS & Workshops',
    impact: 'Supports adaptive art supplies, learning materials, and barrier-free venue access for a community workshop session.',
  },
  {
    amount: 360,
    label: '$360',
    program: 'Community Micro-Grants & Mobile Programs',
    impact: 'Helps seed grassroots community-led ideas and sustains accessible Seniors Sisterhood gatherings across Metropolitan Edmonton.',
  },
];
