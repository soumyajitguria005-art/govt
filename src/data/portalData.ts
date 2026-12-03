export type Language = 'en' | 'bn';
export type FontScale = 'sm' | 'md' | 'lg';

export type PageRoute =
  | 'home'
  | 'about'
  | 'community-problems'
  | 'student-challenges'
  | 'challenge-detail'
  | 'knowledge-opportunities'
  | 'contact';

export interface NavigationParams {
  route: PageRoute;
  section?: string;
  category?: string;
  challengeId?: string;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDllV1Abmlq84ROUR-HZTNJz4DEoiKU92DnXTX72MKpuMZuTdEdELuH6Alm8QnCMMT-9ZWTqv2R3Lx8yQe0dtbhVpXtVZ2-yAJJ2TQJ4lVyDuzDTkWp-7Hp6xVhFi5dgJvRuS3QqLo8u1unjkcsWVzAzdhIDfuYKnFwvGmIzQ8IGfnJnT8ljWvAD2Exc0dOW8dakVi8ev6BKCLWRsaQbfuzxewqv62f-l0-Plf61zIQAlfi4NdiYfKQLfRfFyF1';

export const CHALLENGE_IMAGES = {
  irrigation:
    'https://lh3.googleusercontent.com/aida/ALJJyrCp9FieD8r7BOjqp6AU6TJXX_atMc6Tmt0fpibBwm1M_kjSzcpskk9xCQeVZ1bH420qlt1hSG1bI2fCXAb0RzbYqdvkfvLi3wATg3p27UkgwjS3MMsuDcJSrgZGGR3JCnjcZ63UnGzk3vjhyojvchZtTjtQauV2lXcFjWwVMa3Arfkwt6Rp452a_YwZmMaEziA4MQe92tESW5N15_Ux4NH4YCP0IbwoU5oLyyOKuR7qeOgkEYVvhZipb8WDpNw',
  pond:
    'https://lh3.googleusercontent.com/aida/ALJJyrDLtV2DkduvB_M65LlvgbC1KYigdOfObvEAgjZ5XoOlVsVbwB_mmjUY_2EnjRKhVHidDsTc2PWeIgZ8IK-WOWuSJna-Nkp-TOC4H68jCoUK2m4Y-cfWg_HjbyHTEMv8Ocxexq5WqgxFOjL7RzMXE0uxq1WeWdUGNh1B1sAAuXAI2tWIxai-KAsKZn5UtinQTFs1B1Vo_ETF0E7etMgwrEkQvk5FIEwJqPME65kvWGeWTcYEsbgfSBBh',
  market:
    'https://lh3.googleusercontent.com/aida/ALJJyrCGIZXYR2BH1yw82UO26qydng_F5TfVYOtBQPtZl-YCaREbknV1rWORc964C7NhVO6ZJif81iZ1AOTlrJivJbkbQRRgF-I25XBVaCfQyZr0ph2nKtpglp-SqCxvXXDdgOuvuM-hAc5Z-__oL5MGMrC3-wdFa7ll-N9dgjQLioQ3bBX3Uv842rn3U7-su0jS6zjEdpkoZVbNcT1dBeP4OT7ebG9fMgQS7X6l1sM_Yszro5Hh6tUxJEC3xNE',
};

export const translations: Record<Language, Record<string, string>> = {
  en: {
    skip_main: 'Skip to Main Content',
    screen_reader: 'Screen Reader Access',
    accessibility_stmt: 'Accessibility Statement',
    gov_wb: 'Government of West Bengal',
    district_title: 'Purba Medinipur District',
    network_title: 'Needs-to-Action Network',
    portal_badge: 'District Citizen Portal',
    nav_home: 'Home',
    nav_about: 'About',
    nav_beneficiary: 'Beneficiary Services',
    nav_problems: 'Community Problems',
    nav_marketplace: 'Student Challenge Marketplace',
    nav_school: 'School–Village Programme',
    nav_knowledge: 'Knowledge & Opportunities',
    nav_contact: 'Contact',
    hero_headline: 'Support that starts with your needs.',
    hero_desc:
      'A district-level platform that connects the people of Purba Medinipur to relevant learning, guidance, schemes, markets and opportunities based on their real needs.',
    btn_explore: 'Explore Services',
    btn_report: 'Report a Community Problem',
    role_heading: 'Choose Your Role',
    role_subtitle: 'Get personalised support, resources and opportunities based on who you are.',
    how_heading: 'How the Network Works',
    how_subtitle: 'A simple process to turn local needs into learning, opportunities and real solutions.',
    marketplace_heading: 'Student Challenge Marketplace',
    marketplace_subtitle: 'Real problems from our communities, open for student innovation.',
    school_heading: 'School–Village Programme',
    school_subtitle:
      'Connecting rural high schools across Purba Medinipur with nearby communities for hands-on learning and local problem-solving.',
    about_title: 'About the Initiative',
    about_subtitle:
      'Purba Medinipur District Needs-to-Action Network is an integrated district-level civic platform under the Government of West Bengal.',
    problems_title: 'Community Problems',
    problems_subtitle:
      'Report local challenges in your village or block. Verified recurring problems are reviewed and published as student innovation challenges.',
    knowledge_title: 'Knowledge & Opportunities',
    knowledge_subtitle:
      'Search verified learning resources, skill training, government schemes, livelihood guidance, and local career opportunities across Purba Medinipur.',
    contact_title: 'Contact District Coordination Cell',
    contact_subtitle:
      'Reach out for beneficiary assistance, school–village programme coordination, or citizen portal support.',
  },
  bn: {
    skip_main: 'মূল বিষয়বস্তুতে যান',
    screen_reader: 'স্ক্রিন রিডার অ্যাক্সেস',
    accessibility_stmt: 'অ্যাক্সেসিবিলিটি বিবৃতি',
    gov_wb: 'পশ্চিমবঙ্গ সরকার',
    district_title: 'পূর্ব মেদিনীপুর জেলা',
    network_title: 'নিডস-টু-অ্যাকশন নেটওয়ার্ক',
    portal_badge: 'জেলা নাগরিক পোর্টাল',
    nav_home: 'হোম',
    nav_about: 'পরিচিতি',
    nav_beneficiary: 'নাগরিক পরিষেবা',
    nav_problems: 'কমিউনিটি সমস্যা',
    nav_marketplace: 'স্টুডেন্ট চ্যালেঞ্জ মার্কেটপ্লেস',
    nav_school: 'স্কুল–ভিলেজ প্রোগ্রাম',
    nav_knowledge: 'জ্ঞান ও সুযোগ',
    nav_contact: 'যোগাযোগ',
    hero_headline: 'সহায়তা যা শুরু হয় আপনার প্রয়োজন থেকে।',
    hero_desc:
      'একটি জেলা-স্তরের প্ল্যাটফর্ম যা পূর্ব মেদিনীপুরের মানুষকে তাদের প্রকৃত প্রয়োজনের ভিত্তিতে প্রাসঙ্গিক শিক্ষা, পরামর্শ, সরকারি প্রকল্প, বাজার এবং সুযোগের সাথে যুক্ত করে।',
    btn_explore: 'পরিষেবা দেখুন',
    btn_report: 'সমস্যার কথা জানান',
    role_heading: 'আপনার ভূমিকা নির্বাচন করুন',
    role_subtitle: 'আপনার পরিচয় ও প্রয়োজন অনুযায়ী ব্যক্তিগতকৃত সহায়তা ও সুযোগ পান।',
    how_heading: 'নেটওয়ার্ক কীভাবে কাজ করে',
    how_subtitle: 'স্থানীয় প্রয়োজনকে শিক্ষা, সুযোগ এবং বাস্তব সমাধানে রূপান্তর করার একটি সহজ প্রক্রিয়া।',
    marketplace_heading: 'স্টুডেন্ট চ্যালেঞ্জ মার্কেটপ্লেস',
    marketplace_subtitle: 'আমাদের কমিউনিটির বাস্তব সমস্যা, ছাত্র-ছাত্রীদের উদ্ভাবনের জন্য উন্মুক্ত।',
    school_heading: 'স্কুল–ভিলেজ প্রোগ্রাম',
    school_subtitle:
      'পূর্ব মেদিনীপুরের গ্রামীণ উচ্চ বিদ্যালয়গুলিকে হাতে-কলমে শিক্ষা ও স্থানীয় সমস্যা সমাধানের জন্য নিকটবর্তী গ্রামের সাথে যুক্ত করা।',
    about_title: 'উদ্যোগ সম্পর্কে',
    about_subtitle:
      'পূর্ব মেদিনীপুর জেলা নিডস-টু-অ্যাকশন নেটওয়ার্ক পশ্চিমবঙ্গ সরকারের অধীনে একটি সমন্বিত জেলা-স্তরের নাগরিক প্ল্যাটফর্ম।',
    problems_title: 'কমিউনিটি সমস্যা',
    problems_subtitle:
      'আপনার গ্রাম বা ব্লকের স্থানীয় সমস্যার কথা জানান। যাচাইকৃত সমস্যাগুলি ছাত্র-ছাত্রীদের উদ্ভাবনী চ্যালেঞ্জ হিসাবে প্রকাশিত হয়।',
    knowledge_title: 'জ্ঞান ও সুযোগ',
    knowledge_subtitle:
      'পূর্ব মেদিনীপুর জুড়ে যাচাইকৃত শিক্ষামূলক সংস্থান, দক্ষতা প্রশিক্ষণ, সরকারি প্রকল্প এবং জীবিকার সুযোগ খুঁজুন।',
    contact_title: 'জেলা সমন্বয় সেলে যোগাযোগ করুন',
    contact_subtitle:
      'নাগরিক সহায়তা, স্কুল–ভিলেজ প্রোগ্রাম সমন্বয় বা পোর্টাল সহায়তার জন্য যোগাযোগ করুন।',
  },
};

export interface BeneficiaryRole {
  id: string;
  title: string;
  titleBn: string;
  description: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  hoverBorder: string;
  hoverBg: string;
  linkColor: string;
  target: NavigationParams;
}

export const BENEFICIARY_ROLES: BeneficiaryRole[] = [
  {
    id: 'students',
    title: 'Students',
    titleBn: 'ছাত্র-ছাত্রী',
    description: 'Learn, take up real challenges, build solutions and grow your skills.',
    icon: 'school',
    iconBg: 'bg-primary-container',
    iconColor: 'text-primary',
    hoverBorder: 'hover:border-secondary',
    hoverBg: 'hover:bg-surface-blue',
    linkColor: 'text-secondary',
    target: { route: 'student-challenges' },
  },
  {
    id: 'farmers',
    title: 'Farmers & Agricultural Workers',
    titleBn: 'কৃষক ও কৃষি শ্রমিক',
    description: 'Access farming guidance, practices, schemes and market support.',
    icon: 'agriculture',
    iconBg: 'bg-gov-green-container',
    iconColor: 'text-gov-green',
    hoverBorder: 'hover:border-gov-green',
    hoverBg: 'hover:bg-gov-green-container/40',
    linkColor: 'text-gov-green',
    target: { route: 'knowledge-opportunities', category: 'agriculture' },
  },
  {
    id: 'fishermen',
    title: 'Fishermen & Fish Farmers',
    titleBn: 'মৎস্যজীবী ও মৎস্যচাষী',
    description: 'Get support on fish farming, pond management and related opportunities.',
    icon: 'set_meal',
    iconBg: 'bg-secondary-container',
    iconColor: 'text-secondary',
    hoverBorder: 'hover:border-secondary',
    hoverBg: 'hover:bg-surface-blue',
    linkColor: 'text-secondary',
    target: { route: 'knowledge-opportunities', category: 'fisheries' },
  },
  {
    id: 'jobs',
    title: 'Job Seekers',
    titleBn: 'চাকরিপ্রার্থী',
    description: 'Find skill development, career guidance and relevant job opportunities.',
    icon: 'work',
    iconBg: 'bg-primary-container',
    iconColor: 'text-primary',
    hoverBorder: 'hover:border-secondary',
    hoverBg: 'hover:bg-surface-blue',
    linkColor: 'text-secondary',
    target: { route: 'knowledge-opportunities', category: 'jobs' },
  },
  {
    id: 'freelancers',
    title: 'Freelancers',
    titleBn: 'ফ্রিল্যান্সার',
    description: 'Discover work opportunities, build skills and connect with local needs.',
    icon: 'laptop_mac',
    iconBg: 'bg-secondary-container',
    iconColor: 'text-secondary',
    hoverBorder: 'hover:border-secondary',
    hoverBg: 'hover:bg-surface-blue',
    linkColor: 'text-secondary',
    target: { route: 'knowledge-opportunities', category: 'freelancing' },
  },
  {
    id: 'women',
    title: 'Women',
    titleBn: 'মহিলা ও স্বনির্ভর গোষ্ঠী',
    description: 'Access training, livelihood options, financial support and entrepreneurship guidance.',
    icon: 'groups',
    iconBg: 'bg-gov-green-container',
    iconColor: 'text-gov-green',
    hoverBorder: 'hover:border-gov-green',
    hoverBg: 'hover:bg-gov-green-container/40',
    linkColor: 'text-gov-green',
    target: { route: 'knowledge-opportunities', category: 'women' },
  },
  {
    id: 'business',
    title: 'Entrepreneurs & Local Businesses',
    titleBn: 'উদ্যোক্তা ও স্থানীয় ব্যবসা',
    description: 'Get business guidance, resources, schemes and market linkages to grow locally.',
    icon: 'storefront',
    iconBg: 'bg-primary-container',
    iconColor: 'text-primary',
    hoverBorder: 'hover:border-secondary',
    hoverBg: 'hover:bg-surface-blue',
    linkColor: 'text-secondary',
    target: { route: 'knowledge-opportunities', category: 'business' },
  },
];

export interface WorkflowStage {
  step: number;
  title: string;
  description: string;
  icon: string;
  variant: 'secondary' | 'green';
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: 1,
    title: 'Share a Need',
    description:
      'People share their needs, challenges, goals and local problems through the website, community visits or voice reports.',
    icon: 'edit_note',
    variant: 'secondary',
  },
  {
    step: 2,
    title: 'Find Relevant Support',
    description:
      'The platform helps connect people with relevant information, learning, guidance, schemes, markets and opportunities.',
    icon: 'manage_search',
    variant: 'green',
  },
  {
    step: 3,
    title: 'Verify Community Challenges',
    description:
      'Recurring community problems are organised and reviewed. Suitable verified problems become student challenges.',
    icon: 'fact_check',
    variant: 'secondary',
  },
  {
    step: 4,
    title: 'Student Teams Develop and Test Solutions',
    description:
      'Student teams work with problem-owners and mentors to develop practical solutions and test them in real settings.',
    icon: 'engineering',
    variant: 'green',
  },
];

export interface ChallengeProgressItem {
  badge: string;
  badgeTone: 'green' | 'primary';
  title: string;
  description: string;
}

export interface StudentChallenge {
  id: string;
  title: string;
  category: 'Agriculture' | 'Fisheries' | 'Local Business';
  status: 'Verified';
  location: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  background: string;
  communityNeeds: string[];
  expectedOutcomes: string[];
  supportingInfo: string;
  acceptedApproaches: string;
  progress: ChallengeProgressItem[];
}

export const INITIAL_CHALLENGES: StudentChallenge[] = [
  {
    id: 'irrigation',
    title: 'Improve Irrigation Access',
    category: 'Agriculture',
    status: 'Verified',
    location: 'Egra-I & Contai Blocks, Purba Medinipur',
    shortDescription:
      'Explore low-cost and practical solutions for better and more reliable irrigation in villages.',
    image: CHALLENGE_IMAGES.irrigation,
    imageAlt: 'Irrigation pipe supplying water to green paddy fields',
    background:
      'Smallholder farmers across several villages in Egra-I and Contai blocks experience irregular water availability during the dry Boro cultivation season. Shared community pumps and minor irrigation channels often suffer from uncoordinated scheduling, water loss in earthen channels, and high diesel pumping costs.',
    communityNeeds: [
      'Fair, transparent water-sharing schedules among 40+ farming households.',
      'Low-cost soil moisture or canal-level indicators suitable for local use.',
      'Practical guidance on water-saving cropping methods.',
    ],
    expectedOutcomes: [
      'Field-tested low-cost irrigation management tool, device, or community practice.',
      'Reduced pumping cost and improved tail-end field coverage.',
      'Simple bilingual (Bengali/English) operating guide for farmers.',
    ],
    supportingInfo:
      'Block agricultural officers and participating rural high schools have compiled seasonal rainfall logs, canal command maps, and farmer interview notes.',
    acceptedApproaches:
      'Student teams may propose software tools, low-cost hardware sensors, field research, improved agricultural practices, market/supply studies, or community educational methods.',
    progress: [
      {
        badge: 'Stage 3',
        badgeTone: 'green',
        title: 'Community Field Verification Completed',
        description: "Verified with 3 Gram Panchayats and local Farmers' Club representatives.",
      },
      {
        badge: 'Active',
        badgeTone: 'primary',
        title: '2 Student Teams Participating',
        description:
          'Teams from Contai Polytechnic and Egra High School Science Club are conducting baseline field visits.',
      },
    ],
  },
  {
    id: 'pond',
    title: 'Pond Water Quality Monitoring',
    category: 'Fisheries',
    status: 'Verified',
    location: 'Deshapran & Ramnagar Blocks',
    shortDescription:
      'Develop simple and affordable ways to monitor and maintain pond water quality.',
    image: CHALLENGE_IMAGES.pond,
    imageAlt: 'Rural aquaculture pond surrounded by trees',
    background:
      'Inland and coastal aquaculture farmers in Deshapran and Ramnagar blocks depend heavily on small community and family ponds. Sudden shifts in pH, dissolved oxygen, and salinity after coastal rainfall frequently lead to fish stress or stock loss before corrective measures can be taken.',
    communityNeeds: [
      'Affordable water testing routine for pH, turbidity, and salinity levels.',
      'Early warning guidance for post-rain aeration and lime application.',
      'Record-keeping log accessible to pond-cluster cooperatives.',
    ],
    expectedOutcomes: [
      'Practical pond-side monitoring kit, mobile logbook, or visual testing protocol.',
      'Reduced mortality during monsoon and summer temperature spikes.',
      'Hands-on training card in Bengali for rural fish farmers.',
    ],
    supportingInfo:
      'District Fisheries Extension Officers and local Matsyajibi Samitis have shared pond baseline parameters and seasonal water-quality logs from 18 village ponds.',
    acceptedApproaches:
      'Student teams may propose low-cost sensor probes, colorimetric strip charts, mobile/SMS alert logs, or biological pond-balancing guides.',
    progress: [
      {
        badge: 'Stage 3',
        badgeTone: 'green',
        title: 'Fisheries Cooperative Verification Completed',
        description: 'Reviewed across 18 village aquaculture ponds in Deshapran & Ramnagar-I.',
      },
      {
        badge: 'Active',
        badgeTone: 'primary',
        title: '1 Student Team Participating',
        description:
          'A joint team from Mugberia Gangadhar Mahavidyalaya is testing low-cost turbidity and salinity charts.',
      },
    ],
  },
  {
    id: 'market',
    title: 'Local Product Market Access',
    category: 'Local Business',
    status: 'Verified',
    location: 'Tamluk & Sabang Cluster',
    shortDescription:
      'Find ways to help local products such as handicrafts, food items and farm produce reach bigger markets.',
    image: CHALLENGE_IMAGES.market,
    imageAlt: 'Handcrafted bamboo baskets and local produce',
    background:
      'Artisans, madur (mat) weavers, women self-help groups, and small food processors in Tamluk and Sabang produce high-quality goods but rely largely on local weekly haats. Lack of standardised grading, moisture-safe packaging, and direct buyer discovery limits fair pricing and repeat orders.',
    communityNeeds: [
      'Low-cost, moisture-resistant packaging and labelling for regional shipping.',
      'Simple digital or printed product catalogue for district fairs and urban buyers.',
      'Transparent batch aggregation across neighbouring SHG clusters.',
    ],
    expectedOutcomes: [
      'Prototype packaging design or shared catalogue/order-tracking workflow.',
      'Improved shelf life and buyer visibility for 5+ artisan clusters.',
      'Practical pricing and quality-checklist workshop for SHG members.',
    ],
    supportingInfo:
      'Block Mission Management Units (BMMU) and local artisan guilds have documented product categories, seasonal haat calendars, and packaging cost benchmarks.',
    acceptedApproaches:
      'Student teams may propose packaging engineering, market-linkage web catalogues, supply-chain field studies, or branding/costing toolkits.',
    progress: [
      {
        badge: 'Stage 3',
        badgeTone: 'green',
        title: 'SHG Cluster Needs Assessment Completed',
        description: 'Validated with 6 women-led weaving and food-processing groups in Tamluk & Sabang.',
      },
      {
        badge: 'Active',
        badgeTone: 'primary',
        title: '2 Student Teams Participating',
        description:
          'Student groups from Tamralipta Mahavidyalaya and Tamluk Hamilton High School are preparing prototype catalogues.',
      },
    ],
  },
];

export type ProblemStatus = 'Verified' | 'Under Review' | 'Submitted';

export interface CommunityProblemReport {
  id: string;
  category: string;
  location: string;
  status: ProblemStatus;
  title: string;
  description: string;
  mode?: 'text' | 'voice';
  voiceDuration?: string;
  attachmentName?: string;
  linkedChallengeId?: string;
}

export const INITIAL_PROBLEMS: CommunityProblemReport[] = [
  {
    id: 'prob-1',
    category: 'Agriculture',
    location: 'Egra-I Block',
    status: 'Verified',
    title: 'Low-cost irrigation scheduling for dry-season paddy',
    description:
      'Smallholder farmers in 4 villages face uneven canal water distribution during Boro cultivation.',
    linkedChallengeId: 'irrigation',
  },
  {
    id: 'prob-2',
    category: 'Fisheries',
    location: 'Contai-III Block',
    status: 'Under Review',
    title: 'Monsoon salinity fluctuation in inland fish ponds',
    description:
      'Fish farmers need timely water quality alerts after heavy coastal rainfall.',
  },
  {
    id: 'prob-3',
    category: 'Women’s Livelihoods',
    location: 'Tamluk Block',
    status: 'Submitted',
    title: 'Packaging & grading support for SHG mat weavers',
    description:
      'Women self-help groups seek standardised packaging to supply regional exhibitions.',
  },
];

export interface KnowledgeResourceCategory {
  id: string;
  title: string;
  description: string;
  badgeText: string;
  icon: string;
  iconColor: string;
  roleCategories: string[];
  highlights: {
    heading: string;
    detail: string;
    office: string;
  }[];
}

export const KNOWLEDGE_RESOURCES: KnowledgeResourceCategory[] = [
  {
    id: 'learning-resources',
    title: 'Learning Resources',
    description:
      'Bilingual study guides, STEM project kits, and rural school science club manuals for students.',
    badgeText: '12 Guides Available',
    icon: 'menu_book',
    iconColor: 'text-primary',
    roleCategories: ['students'],
    highlights: [
      {
        heading: 'School–Village Field Observation Handbook (Bengali & English)',
        detail: 'Step-by-step templates for rural high school students documenting village water, soil, and livelihood challenges.',
        office: 'District Education & Science Club Cell, Tamluk',
      },
      {
        heading: 'Low-Cost Science & Sensor Prototyping Primer',
        detail: 'Practical manual covering basic moisture probes, pH test kits, and solar micro-controllers.',
        office: 'Contai Polytechnic Innovation Cell',
      },
    ],
  },
  {
    id: 'skills-training',
    title: 'Skills and Training',
    description:
      'Block-level vocational training centres, Utkarsh Bangla courses, and digital literacy workshops.',
    badgeText: '8 Training Centres',
    icon: 'handyman',
    iconColor: 'text-gov-green',
    roleCategories: ['students', 'jobs', 'women'],
    highlights: [
      {
        heading: 'Utkarsh Bangla Skill Batches — Purba Medinipur',
        detail: 'Short-term certified courses in electrical repair, solar technician work, tailoring, and data entry across Tamluk, Haldia, and Egra.',
        office: 'District Skill Development Mission (PBSSD)',
      },
      {
        heading: 'Rural Digital & Financial Literacy Workshops',
        detail: 'Weekly community classes on UPI safety, online scheme portals, and basic spreadsheet skills.',
        office: 'Block Development Office Facilitation Desks',
      },
    ],
  },
  {
    id: 'government-schemes',
    title: 'Government Schemes',
    description:
      'Eligibility, documentation, and block office contacts for West Bengal citizen, student, and livelihood schemes.',
    badgeText: '15 Active Schemes',
    icon: 'policy',
    iconColor: 'text-primary',
    roleCategories: ['students', 'agriculture', 'fisheries', 'women', 'business'],
    highlights: [
      {
        heading: 'Krishak Bandhu & Bangla Shasya Bima',
        detail: 'Crop insurance and annual farm assistance registration guidance through Duare Sarkar and Krishi Bhavan.',
        office: 'Assistant Director of Agriculture (ADA) Block Offices',
      },
      {
        heading: 'Student Credit Card, Kanyashree & Swami Vivekananda Scholarship',
        detail: 'Checklist of institutional verification steps and bank documentation for higher secondary and college students.',
        office: 'District Nodal Officer (Scholarships), Tamluk',
      },
    ],
  },
  {
    id: 'jobs-career',
    title: 'Jobs and Career Opportunities',
    description:
      'District employment exchange notices, apprenticeship openings, and career counselling schedules.',
    badgeText: 'Updated Weekly',
    icon: 'work',
    iconColor: 'text-secondary',
    roleCategories: ['jobs', 'students'],
    highlights: [
      {
        heading: 'Haldia Industrial & Port Apprenticeship Drive',
        detail: 'ITI and diploma apprenticeship openings in logistics, mechanical maintenance, and chemical safety.',
        office: 'District Employment Exchange, Haldia & Tamluk',
      },
      {
        heading: 'Block Youth Career Counselling Clinics',
        detail: 'Bi-weekly resume reviews and competitive exam orientation at subdivision youth offices.',
        office: 'District Youth Services & Sports Office',
      },
    ],
  },
  {
    id: 'freelancing',
    title: 'Freelancing Opportunities',
    description:
      'Local digital documentation, design, translation, and technical support needs for independent workers.',
    badgeText: '6 Local Listings',
    icon: 'laptop_mac',
    iconColor: 'text-secondary',
    roleCategories: ['freelancing', 'jobs'],
    highlights: [
      {
        heading: 'Bilingual Bengali–English Content & Catalogue Digitisation',
        detail: 'SHG clusters and local artisans seek freelance cataloguing, product photography, and translation support.',
        office: 'District MSME & SHG Facilitation Cell',
      },
      {
        heading: 'Gram Panchayat & School Website / Data Support',
        detail: 'Short-term technical assignments for local web maintenance, form digitisation, and GIS mapping.',
        office: 'District e-Governance Coordination Desk',
      },
    ],
  },
  {
    id: 'agricultural-guidance',
    title: 'Agricultural Guidance',
    description:
      'Soil health testing, salinity-tolerant paddy varieties, and seasonal pest advisories for Purba Medinipur.',
    badgeText: 'Block Advisories',
    icon: 'agriculture',
    iconColor: 'text-gov-green',
    roleCategories: ['agriculture'],
    highlights: [
      {
        heading: 'Dry-Season Boro Water Budgeting & Alternate Wetting/Drying',
        detail: 'Field practices for Egra-I, Contai, and Bhagwanpur farmers to cut diesel irrigation costs by up to 20%.',
        office: 'Krishi Vigyan Kendra (KVK), Purba Medinipur',
      },
      {
        heading: 'Coastal Salinity-Tolerant Paddy & Soil Health Card Testing',
        detail: 'Recommended seed varieties and free soil sample collection schedules at Gram Panchayat Krishi offices.',
        office: 'District Agriculture Office, Tamluk',
      },
    ],
  },
  {
    id: 'fisheries-guidance',
    title: 'Fisheries Guidance',
    description:
      'Pond water management, sustainable aquaculture practices, and cooperative support for coastal & inland fishers.',
    badgeText: '9 Technical Guides',
    icon: 'set_meal',
    iconColor: 'text-secondary',
    roleCategories: ['fisheries'],
    highlights: [
      {
        heading: 'Post-Monsoon Pond Salinity & Dissolved Oxygen Protocol',
        detail: 'Practical water exchange, liming, and aeration schedule for Deshapran, Ramnagar, and Khejuri ponds.',
        office: 'Assistant Director of Fisheries (ADF), Contai',
      },
      {
        heading: 'Matsyajibi Credit Card & Cooperative Cold-Chain Access',
        detail: 'Guidance on cooperative membership, ice-box subsidies, and hygienic landing centre access.',
        office: 'District Fisheries Development Office',
      },
    ],
  },
  {
    id: 'markets-business',
    title: 'Markets and Business Support',
    description:
      'District haat schedules, SHG product fairs, cooperative buyer linkages, and MSME registration help.',
    badgeText: 'Market Linkages',
    icon: 'storefront',
    iconColor: 'text-primary',
    roleCategories: ['business', 'women', 'agriculture'],
    highlights: [
      {
        heading: 'Sabang Madur & Tamluk Handicraft Buyer Linkage Directory',
        detail: 'Verified schedules for Sabla Mela, district haats, and state craft emporium onboarding.',
        office: 'District Industries Centre (DIC), Tamluk',
      },
      {
        heading: 'Udyam MSME Registration & FSSAI Compliance Helpdesk',
        detail: 'Step-by-step documentation for local food processors, paddy mills, and rural retailers.',
        office: 'DIC Facilitation Desk, Purba Medinipur',
      },
    ],
  },
  {
    id: 'entrepreneurship-resources',
    title: 'Entrepreneurship Resources',
    description:
      'Micro-enterprise planning templates, bank credit facilitation, and women-led enterprise mentorship.',
    badgeText: '10 Toolkits',
    icon: 'lightbulb',
    iconColor: 'text-gov-green',
    roleCategories: ['women', 'business'],
    highlights: [
      {
        heading: 'Anandadhara SHG Micro-Enterprise & Credit Linkage Guide',
        detail: 'Simple cash-flow templates and bank linkage checklists for women-led collectives.',
        office: 'District Rural Development Cell (DRDC)',
      },
      {
        heading: 'Karma Sathi & Bhabishyat Credit Card Facilitation',
        detail: 'Loan eligibility, DPR templates, and block-level screening schedules for first-time district entrepreneurs.',
        office: 'Block MSME & Livelihood Desks',
      },
    ],
  },
];

export const CATEGORY_LABELS: Record<string, string> = {
  agriculture: 'Farmers & Agricultural Workers',
  fisheries: 'Fishermen & Fish Farmers',
  jobs: 'Job Seekers',
  freelancing: 'Freelancers',
  women: 'Women',
  business: 'Entrepreneurs & Local Businesses',
};
