import { Language, LocalizedList, LocalizedText, translations } from '../i18n';

export type { Language, LocalizedList, LocalizedText };
export { translations };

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

export interface HeroSlide {
  id: string;
  image: string;
  alt: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  fallbackIcon: string;
}

export const HERO_CAROUSEL_SLIDES: HeroSlide[] = [
  {
    id: 'purba-landscape',
    image: '/src/assets/images/hero_purba_paddy_landscape_1796322209946.jpg',
    alt: {
      en: 'Rural Purba Medinipur landscape showing green paddy fields, irrigation canal, village pond, and rural homes',
      bn: 'পূর্ব মেদিনীপুরের গ্রামীণ প্রাকৃতিক দৃশ্য: সবুজ ধানক্ষেত, সেচ খাল, গ্রামের পুকুর এবং গ্রামীণ বসতবাড়ি',
    },
    title: {
      en: 'Purba Medinipur Rural Communities',
      bn: 'পূর্ব মেদিনীপুরের গ্রামীণ সমাজ',
    },
    caption: {
      en: 'Connecting villages across every block with verified schemes, guidance, and local action.',
      bn: 'প্রতিটি ব্লকের গ্রামগুলিকে যাচাইকৃত প্রকল্প, পরামর্শ ও স্থানীয় উদ্যোগের সাথে যুক্ত করা হচ্ছে।',
    },
    fallbackIcon: 'landscape',
  },
  {
    id: 'rural-schools',
    image: '/src/assets/images/hero_rural_high_school_1796322212152.jpg',
    alt: {
      en: 'Rural high school students in Purba Medinipur collaborating with a teacher on a soil and water science model outdoors',
      bn: 'পূর্ব মেদিনীপুরের গ্রামীণ উচ্চ বিদ্যালয়ের ছাত্র-ছাত্রীরা শিক্ষিকার তত্ত্বাবধানে মাটি ও জল পরীক্ষার বিজ্ঞান প্রকল্পে কাজ করছে',
    },
    title: {
      en: 'School–Village Student Innovation',
      bn: 'স্কুল–ভিলেজ ছাত্র উদ্ভাবন কর্মসূচি',
    },
    caption: {
      en: 'Rural high schools and student teams co-creating practical solutions for neighbouring villages.',
      bn: 'গ্রামীণ উচ্চ বিদ্যালয় ও ছাত্র-দলগুলি নিকটবর্তী গ্রামের জন্য ব্যবহারিক সমাধান তৈরি করছে।',
    },
    fallbackIcon: 'school',
  },
  {
    id: 'farmers-irrigation',
    image: '/src/assets/images/hero_farmers_irrigation_1796322215068.jpg',
    alt: {
      en: 'Smallholder farmers in Purba Medinipur inspecting community irrigation water flowing into green paddy plots',
      bn: 'পূর্ব মেদিনীপুরের ক্ষুদ্র কৃষকেরা সবুজ ধানক্ষেতে সমষ্টিগত সেচের জল প্রবাহ পর্যবেক্ষণ করছেন',
    },
    title: {
      en: 'Agricultural & Irrigation Support',
      bn: 'কৃষি ও সেচ সহায়তা',
    },
    caption: {
      en: 'Water-saving irrigation scheduling, crop advisories, and farmer welfare guidance.',
      bn: 'জল-সাশ্রয়ী সেচ পরিকল্পনা, ফসল পরামর্শ এবং কৃষক কল্যাণ প্রকল্পের নির্দেশিকা।',
    },
    fallbackIcon: 'agriculture',
  },
  {
    id: 'coastal-fisheries',
    image: '/src/assets/images/hero_coastal_fisheries_1796322212846.jpg',
    alt: {
      en: 'Inland aquaculture pond in coastal Purba Medinipur with local fish farmers checking nets and water clarity',
      bn: 'উপকূলীয় পূর্ব মেদিনীপুরের অভ্যন্তরীণ মৎস্য চাষের পুকুরে স্থানীয় মৎস্যচাষীরা জাল ও জলের গুণমান পরীক্ষা করছেন',
    },
    title: {
      en: 'Sustainable Inland & Coastal Fisheries',
      bn: 'স্থিতিশীল অভ্যন্তরীণ ও উপকূলীয় মৎস্যচাষ',
    },
    caption: {
      en: 'Pond water quality monitoring and cooperative support for coastal and rural fish farmers.',
      bn: 'উপকূলীয় ও গ্রামীণ মৎস্যচাষীদের জন্য পুকুরের জলের গুণমান পর্যবেক্ষণ ও সমবায় সহায়তা।',
    },
    fallbackIcon: 'set_meal',
  },
  {
    id: 'village-artisans',
    image: '/src/assets/images/hero_village_artisans_1796322214072.jpg',
    alt: {
      en: 'Women self-help group artisans in Purba Medinipur weaving traditional Sabang madur mats and bamboo baskets',
      bn: 'পূর্ব মেদিনীপুরের মহিলা স্বনির্ভর গোষ্ঠীর শিল্পীরা ঐতিহ্যবাহী সবং মাদুর বুনছেন এবং বাঁশের ঝুড়ি সাজাচ্ছেন',
    },
    title: {
      en: 'Women SHGs & Local Artisans',
      bn: 'মহিলা স্বনির্ভর গোষ্ঠী ও স্থানীয় শিল্পী',
    },
    caption: {
      en: 'Packaging, grading, and wider market access for Sabang madur weavers and village enterprises.',
      bn: 'সবং-এর মাদুর শিল্পী ও গ্রামীণ উদ্যোগগুলির জন্য প্যাকেজিং, মান নির্ধারণ এবং বৃহত্তর বাজার সংযোগ।',
    },
    fallbackIcon: 'storefront',
  },
];

export const CHALLENGE_IMAGES = {
  irrigation: '/src/assets/images/hero_farmers_irrigation_1796322215068.jpg',
  pond: '/src/assets/images/hero_coastal_fisheries_1796322212846.jpg',
  market: '/src/assets/images/hero_village_artisans_1796322214072.jpg',
};

export interface BeneficiaryRole {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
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
    title: {
      en: 'Students',
      bn: 'ছাত্র-ছাত্রী',
    },
    description: {
      en: 'Learn, take up real challenges, build solutions and grow your skills.',
      bn: 'শিখুন, বাস্তব চ্যালেঞ্জ গ্রহণ করুন, সমাধান তৈরি করুন এবং নিজের দক্ষতা বাড়ান।',
    },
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
    title: {
      en: 'Farmers & Agricultural Workers',
      bn: 'কৃষক ও কৃষি শ্রমিক',
    },
    description: {
      en: 'Access farming guidance, practices, schemes and market support.',
      bn: 'কৃষি পরামর্শ, উন্নত চাষপদ্ধতি, সরকারি প্রকল্প এবং বাজার সহায়তা পান।',
    },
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
    title: {
      en: 'Fishermen & Fish Farmers',
      bn: 'মৎস্যজীবী ও মৎস্যচাষী',
    },
    description: {
      en: 'Get support on fish farming, pond management and related opportunities.',
      bn: 'মৎস্যচাষ, পুকুর ব্যবস্থাপনা এবং সংশ্লিষ্ট সরকারি সুযোগ-সুবিধায় সহায়তা পান।',
    },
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
    title: {
      en: 'Job Seekers',
      bn: 'চাকরিপ্রার্থী',
    },
    description: {
      en: 'Find skill development, career guidance and relevant job opportunities.',
      bn: 'দক্ষতা উন্নয়ন, কর্মজীবন নির্দেশিকা এবং প্রাসঙ্গিক কর্মসংস্থানের সুযোগ খুঁজুন।',
    },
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
    title: {
      en: 'Freelancers',
      bn: 'ফ্রিল্যান্সার',
    },
    description: {
      en: 'Discover work opportunities, build skills and connect with local needs.',
      bn: 'কাজের সুযোগ খুঁজুন, দক্ষতা বৃদ্ধি করুন এবং স্থানীয় প্রয়োজনের সাথে যুক্ত হোন।',
    },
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
    title: {
      en: 'Women',
      bn: 'মহিলা ও স্বনির্ভর গোষ্ঠী',
    },
    description: {
      en: 'Access training, livelihood options, financial support and entrepreneurship guidance.',
      bn: 'প্রশিক্ষণ, জীবিকার বিকল্প, আর্থিক সহায়তা এবং উদ্যোগ গড়ে তোলার পরামর্শ পান।',
    },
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
    title: {
      en: 'Entrepreneurs & Local Businesses',
      bn: 'উদ্যোক্তা ও স্থানীয় ব্যবসা',
    },
    description: {
      en: 'Get business guidance, resources, schemes and market linkages to grow locally.',
      bn: 'স্থানীয়ভাবে ব্যবসা বৃদ্ধির জন্য পরামর্শ, সংস্থান, প্রকল্প এবং বাজার সংযোগ পান।',
    },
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
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
  variant: 'secondary' | 'green';
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: 1,
    title: {
      en: 'Share a Need',
      bn: 'প্রয়োজন বা সমস্যা জানান',
    },
    description: {
      en: 'People share their needs, challenges, goals and local problems through the website, community visits or voice reports.',
      bn: 'নাগরিকরা ওয়েবসাইট, কমিউনিটি পরিদর্শন অথবা ভয়েস প্রতিবেদনের মাধ্যমে তাদের প্রয়োজন, চ্যালেঞ্জ ও স্থানীয় সমস্যার কথা জানান।',
    },
    icon: 'edit_note',
    variant: 'secondary',
  },
  {
    step: 2,
    title: {
      en: 'Find Relevant Support',
      bn: 'প্রাসঙ্গিক সহায়তা পান',
    },
    description: {
      en: 'The platform helps connect people with relevant information, learning, guidance, schemes, markets and opportunities.',
      bn: 'এই প্ল্যাটফর্ম মানুষকে প্রাসঙ্গিক তথ্য, শিক্ষা, পরামর্শ, সরকারি প্রকল্প, বাজার এবং সুযোগের সাথে যুক্ত করতে সহায়তা করে।',
    },
    icon: 'manage_search',
    variant: 'green',
  },
  {
    step: 3,
    title: {
      en: 'Verify Community Challenges',
      bn: 'কমিউনিটি চ্যালেঞ্জ যাচাইকরণ',
    },
    description: {
      en: 'Recurring community problems are organised and reviewed. Suitable verified problems become student challenges.',
      bn: 'পুনরাবৃত্ত স্থানীয় সমস্যাগুলি সুসংগঠিত ও পর্যালোচনা করা হয়। উপযুক্ত যাচাইকৃত সমস্যাগুলি ছাত্র চ্যালেঞ্জে পরিণত হয়।',
    },
    icon: 'fact_check',
    variant: 'secondary',
  },
  {
    step: 4,
    title: {
      en: 'Student Teams Develop and Test Solutions',
      bn: 'ছাত্র-দলগুলির সমাধান তৈরি ও পরীক্ষা',
    },
    description: {
      en: 'Student teams work with problem-owners and mentors to develop practical solutions and test them in real settings.',
      bn: 'ছাত্র-দলগুলি স্থানীয় মানুষ ও মেন্টরদের সাথে কাজ করে ব্যবহারিক সমাধান তৈরি করে এবং বাস্তব ক্ষেত্রে পরীক্ষা করে।',
    },
    icon: 'engineering',
    variant: 'green',
  },
];

export const SCHOOL_VILLAGE_ACTIVITIES: LocalizedText[] = [
  { en: 'Community discovery visits', bn: 'কমিউনিটি ক্ষেত্র পরিদর্শন' },
  { en: 'Local problem identification', bn: 'স্থানীয় সমস্যা চিহ্নিতকরণ' },
  { en: 'Student workshops & demos', bn: 'ছাত্র কর্মশালা ও প্রদর্শনী' },
  { en: 'Expert-supported learning', bn: 'বিশেষজ্ঞ-সমর্থিত শিক্ষা' },
  { en: 'Supervised student projects', bn: 'তত্ত্বাবধানে ছাত্র প্রকল্প' },
  { en: 'Community testing & feedback', bn: 'কমিউনিটি পরীক্ষা ও মতামত' },
];

export type ChallengeCategoryKey = 'Agriculture' | 'Fisheries' | 'Local Business';

export const CHALLENGE_CATEGORY_LABELS: Record<ChallengeCategoryKey, LocalizedText> = {
  Agriculture: { en: 'Agriculture', bn: 'কৃষি' },
  Fisheries: { en: 'Fisheries', bn: 'মৎস্যচাষ' },
  'Local Business': { en: 'Local Business', bn: 'স্থানীয় ব্যবসা' },
};

export interface ChallengeProgressItem {
  badge: LocalizedText;
  badgeTone: 'green' | 'primary';
  title: LocalizedText;
  description: LocalizedText;
}

export interface StudentChallenge {
  id: string;
  title: LocalizedText;
  category: ChallengeCategoryKey;
  status: 'Verified';
  location: LocalizedText;
  shortDescription: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  background: LocalizedText;
  communityNeeds: LocalizedList;
  expectedOutcomes: LocalizedList;
  supportingInfo: LocalizedText;
  acceptedApproaches: LocalizedText;
  progress: ChallengeProgressItem[];
}

export const INITIAL_CHALLENGES: StudentChallenge[] = [
  {
    id: 'irrigation',
    title: {
      en: 'Improve Irrigation Access',
      bn: 'সেচ ব্যবস্থার উন্নয়ন',
    },
    category: 'Agriculture',
    status: 'Verified',
    location: {
      en: 'Egra-I & Contai Blocks, Purba Medinipur',
      bn: 'এগরা-১ ও কাঁথি ব্লক, পূর্ব মেদিনীপুর',
    },
    shortDescription: {
      en: 'Explore low-cost and practical solutions for better and more reliable irrigation in villages.',
      bn: 'গ্রামে আরও উন্নত ও নির্ভরযোগ্য সেচ ব্যবস্থার জন্য স্বল্পব্যয়ী ও ব্যবহারিক সমাধান অনুসন্ধান করুন।',
    },
    image: CHALLENGE_IMAGES.irrigation,
    imageAlt: {
      en: 'Irrigation pipe supplying water to green paddy fields',
      bn: 'সবুজ ধানক্ষেতে জল সরবরাহকারী সেচ পাইপ',
    },
    background: {
      en: 'Smallholder farmers across several villages in Egra-I and Contai blocks experience irregular water availability during the dry Boro cultivation season. Shared community pumps and minor irrigation channels often suffer from uncoordinated scheduling, water loss in earthen channels, and high diesel pumping costs.',
      bn: 'এগরা-১ ও কাঁথি ব্লকের বেশ কয়েকটি গ্রামের ক্ষুদ্র কৃষকেরা শুষ্ক বোরো চাষের মরসুমে অনিয়মিত সেচ জলের সমস্যায় পড়েন। সমষ্টিগত পাম্প ও ক্ষুদ্র সেচ খালগুলিতে সময়সূচির সমন্বয়ের অভাব, মাটির নালায় জলের অপচয় এবং ডিজেল পাম্পের উচ্চ ব্যয়ের ফলে চাষাবাদ ব্যাহত হয়।',
    },
    communityNeeds: {
      en: [
        'Fair, transparent water-sharing schedules among 40+ farming households.',
        'Low-cost soil moisture or canal-level indicators suitable for local use.',
        'Practical guidance on water-saving cropping methods.',
      ],
      bn: [
        '৪০টিরও বেশি কৃষক পরিবারের মধ্যে ন্যায্য ও স্বচ্ছ জল-বণ্টন সময়সূচি।',
        'স্থানীয়ভাবে ব্যবহারযোগ্য স্বল্পব্যয়ী মাটির আর্দ্রতা বা খালের জলস্তর নির্দেশক।',
        'জল-সাশ্রয়ী চাষপদ্ধতি বিষয়ে ব্যবহারিক নির্দেশিকা।',
      ],
    },
    expectedOutcomes: {
      en: [
        'Field-tested low-cost irrigation management tool, device, or community practice.',
        'Reduced pumping cost and improved tail-end field coverage.',
        'Simple bilingual (Bengali/English) operating guide for farmers.',
      ],
      bn: [
        'ক্ষেত্রে পরীক্ষিত স্বল্পব্যয়ী সেচ ব্যবস্থাপনা উপকরণ, যন্ত্র অথবা সমষ্টিগত পদ্ধতি।',
        'পাম্পের জ্বালানি খরচ হ্রাস এবং প্রান্তিক জমিতে পর্যাপ্ত সেচ সুবিধা নিশ্চিত করা।',
        'কৃষকদের জন্য সহজ দ্বিভাষিক (বাংলা ও ইংরেজি) ব্যবহার নির্দেশিকা।',
      ],
    },
    supportingInfo: {
      en: 'Block agricultural officers and participating rural high schools have compiled seasonal rainfall logs, canal command maps, and farmer interview notes.',
      bn: 'ব্লক কৃষি আধিকারিক এবং অংশগ্রহণকারী গ্রামীণ উচ্চ বিদ্যালয়গুলি মরসুমি বৃষ্টিপাতের নথি, সেচ খালের মানচিত্র এবং কৃষকদের সাক্ষাৎকারের তথ্য সংকলন করেছে।',
    },
    acceptedApproaches: {
      en: 'Student teams may propose software tools, low-cost hardware sensors, field research, improved agricultural practices, market/supply studies, or community educational methods.',
      bn: 'ছাত্র-দলগুলি সফটওয়্যার টুল, স্বল্পব্যয়ী হার্ডওয়্যার সেন্সর, ক্ষেত্র-গবেষণা, উন্নত কৃষি পদ্ধতি, বাজার বা সরবরাহ সমীক্ষা অথবা কমিউনিটি শিক্ষামূলক পদ্ধতির প্রস্তাব দিতে পারে।',
    },
    progress: [
      {
        badge: { en: 'Stage 3', bn: 'ধাপ ৩' },
        badgeTone: 'green',
        title: {
          en: 'Community Field Verification Completed',
          bn: 'কমিউনিটি ক্ষেত্র যাচাইকরণ সম্পন্ন হয়েছে',
        },
        description: {
          en: "Verified with 3 Gram Panchayats and local Farmers' Club representatives.",
          bn: '৩টি গ্রাম পঞ্চায়েত এবং স্থানীয় কৃষক ক্লাবের প্রতিনিধিদের সাথে যাচাই করা হয়েছে।',
        },
      },
      {
        badge: { en: 'Active', bn: 'সক্রিয়' },
        badgeTone: 'primary',
        title: {
          en: '2 Student Teams Participating',
          bn: '২টি ছাত্র-দল অংশগ্রহণ করছে',
        },
        description: {
          en: 'Teams from Contai Polytechnic and Egra High School Science Club are conducting baseline field visits.',
          bn: 'কাঁথি পলিটেকনিক এবং এগরা হাই স্কুল সায়েন্স ক্লাবের দলগুলি প্রাথমিক ক্ষেত্র-পরিদর্শন পরিচালনা করছে।',
        },
      },
    ],
  },
  {
    id: 'pond',
    title: {
      en: 'Pond Water Quality Monitoring',
      bn: 'পুকুরের জলের গুণমান পর্যবেক্ষণ',
    },
    category: 'Fisheries',
    status: 'Verified',
    location: {
      en: 'Deshapran & Ramnagar Blocks',
      bn: 'দেশপ্রাণ ও রামনগর ব্লক',
    },
    shortDescription: {
      en: 'Develop simple and affordable ways to monitor and maintain pond water quality.',
      bn: 'পুকুরের জলের গুণমান পরীক্ষা ও বজায় রাখার জন্য সহজ এবং সাশ্রয়ী উপায় উদ্ভাবন করুন।',
    },
    image: CHALLENGE_IMAGES.pond,
    imageAlt: {
      en: 'Rural aquaculture pond surrounded by trees',
      bn: 'গাছপালা ঘেরা গ্রামীণ মৎস্য চাষের পুকুর',
    },
    background: {
      en: 'Inland and coastal aquaculture farmers in Deshapran and Ramnagar blocks depend heavily on small community and family ponds. Sudden shifts in pH, dissolved oxygen, and salinity after coastal rainfall frequently lead to fish stress or stock loss before corrective measures can be taken.',
      bn: 'দেশপ্রাণ ও রামনগর ব্লকের অভ্যন্তরীণ এবং উপকূলীয় মৎস্যচাষীরা মূলত ছোট পারিবারিক ও সমষ্টিগত পুকুরের ওপর নির্ভরশীল। উপকূলীয় বৃষ্টির পর হঠাৎ জলের পিএইচ (pH), দ্রবীভূত অক্সিজেন ও লবণাক্ততার পরিবর্তনে অনেক সময় প্রতিরোধমূলক ব্যবস্থা নেওয়ার আগেই মাছের রোগ বা মড়ক দেখা দেয়।',
    },
    communityNeeds: {
      en: [
        'Affordable water testing routine for pH, turbidity, and salinity levels.',
        'Early warning guidance for post-rain aeration and lime application.',
        'Record-keeping log accessible to pond-cluster cooperatives.',
      ],
      bn: [
        'জলের পিএইচ, ঘোলাটে ভাব ও লবণাক্ততা পরীক্ষার সাশ্রয়ী নিয়মিত ব্যবস্থা।',
        'বৃষ্টির পর জলে বায়ু সঞ্চালন ও চুন প্রয়োগের আগাম সতর্কতা নির্দেশিকা।',
        'পুকুর-সমবায়গুলির জন্য সহজলভ্য তথ্য নথিভুক্তকরণ খাতা।',
      ],
    },
    expectedOutcomes: {
      en: [
        'Practical pond-side monitoring kit, mobile logbook, or visual testing protocol.',
        'Reduced mortality during monsoon and summer temperature spikes.',
        'Hands-on training card in Bengali for rural fish farmers.',
      ],
      bn: [
        'পুকুরপাড়ে ব্যবহারযোগ্য পর্যবেক্ষণ কিট, মোবাইল লগবুক অথবা সহজ চাক্ষুষ পরীক্ষা পদ্ধতি।',
        'বর্ষা ও গ্রীষ্মের তাপমাত্রা বৃদ্ধির সময় মাছের মৃত্যুহার কমানো।',
        'গ্রামীণ মৎস্যচাষীদের জন্য বাংলায় হাতে-কলমে প্রশিক্ষণ কার্ড।',
      ],
    },
    supportingInfo: {
      en: 'District Fisheries Extension Officers and local Matsyajibi Samitis have shared pond baseline parameters and seasonal water-quality logs from 18 village ponds.',
      bn: 'জেলা মৎস্য সম্প্রসারণ আধিকারিক এবং স্থানীয় মৎস্যজীবী সমিতিগুলি ১৮টি গ্রামীণ পুকুরের প্রাথমিক তথ্য ও মরসুমি জলের মানের নথি সরবরাহ করেছে।',
    },
    acceptedApproaches: {
      en: 'Student teams may propose low-cost sensor probes, colorimetric strip charts, mobile/SMS alert logs, or biological pond-balancing guides.',
      bn: 'ছাত্র-দলগুলি স্বল্পব্যয়ী সেন্সর প্রোব, রঙ-ভিত্তিক টেস্ট স্ট্রিপ চার্ট, মোবাইল বা এসএমএস সতর্কতা নথি অথবা জৈবিক পুকুর পরিচর্যা নির্দেশিকা প্রস্তাব করতে পারে।',
    },
    progress: [
      {
        badge: { en: 'Stage 3', bn: 'ধাপ ৩' },
        badgeTone: 'green',
        title: {
          en: 'Fisheries Cooperative Verification Completed',
          bn: 'মৎস্য সমবায় যাচাইকরণ সম্পন্ন হয়েছে',
        },
        description: {
          en: 'Reviewed across 18 village aquaculture ponds in Deshapran & Ramnagar-I.',
          bn: 'দেশপ্রাণ ও রামনগর-১ ব্লকের ১৮টি গ্রামীণ মৎস্য পুকুরে পর্যালোচনা সম্পন্ন হয়েছে।',
        },
      },
      {
        badge: { en: 'Active', bn: 'সক্রিয়' },
        badgeTone: 'primary',
        title: {
          en: '1 Student Team Participating',
          bn: '১টি ছাত্র-দল অংশগ্রহণ করছে',
        },
        description: {
          en: 'A joint team from Mugberia Gangadhar Mahavidyalaya is testing low-cost turbidity and salinity charts.',
          bn: 'মুগবেড়িয়া গঙ্গাধর মহাবিদ্যালয়ের একটি যৌথ দল স্বল্পব্যয়ী ঘোলাটে ভাব ও লবণাক্ততা চার্ট পরীক্ষা করছে।',
        },
      },
    ],
  },
  {
    id: 'market',
    title: {
      en: 'Local Product Market Access',
      bn: 'স্থানীয় পণ্যের বাজার সংযোগ',
    },
    category: 'Local Business',
    status: 'Verified',
    location: {
      en: 'Tamluk & Sabang Cluster',
      bn: 'তমলুক ও সবং ক্লাস্টার',
    },
    shortDescription: {
      en: 'Find ways to help local products such as handicrafts, food items and farm produce reach bigger markets.',
      bn: 'হস্তশিল্প, খাদ্যদ্রব্য এবং কৃষিজ পণ্যের মতো স্থানীয় সামগ্রীকে বৃহত্তর বাজারে পৌঁছে দেওয়ার উপায় উদ্ভাবন করুন।',
    },
    image: CHALLENGE_IMAGES.market,
    imageAlt: {
      en: 'Handcrafted bamboo baskets and local produce',
      bn: 'হাতে তৈরি বাঁশের ঝুড়ি ও ঐতিহ্যবাহী স্থানীয় মাদুর শিল্প',
    },
    background: {
      en: 'Artisans, madur (mat) weavers, women self-help groups, and small food processors in Tamluk and Sabang produce high-quality goods but rely largely on local weekly haats. Lack of standardised grading, moisture-safe packaging, and direct buyer discovery limits fair pricing and repeat orders.',
      bn: 'তমলুক ও সবং এলাকার শিল্পী, মাদুর তাঁতি, মহিলা স্বনির্ভর গোষ্ঠী এবং ক্ষুদ্র খাদ্য প্রক্রিয়াকরণকারীরা উৎকৃষ্ট মানের সামগ্রী তৈরি করলেও প্রধানত স্থানীয় সাপ্তাহিক হাটের ওপর নির্ভর করেন। মানসম্মত গ্রেডিং, আর্দ্রতা-নিরোধক প্যাকেজিং এবং সরাসরি ক্রেতা সংযোগের অভাবে ন্যায্য মূল্য ও নিয়মিত চাহিদা সীমিত থাকে।',
    },
    communityNeeds: {
      en: [
        'Low-cost, moisture-resistant packaging and labelling for regional shipping.',
        'Simple digital or printed product catalogue for district fairs and urban buyers.',
        'Transparent batch aggregation across neighbouring SHG clusters.',
      ],
      bn: [
        'আঞ্চলিক পরিবহনের জন্য স্বল্পব্যয়ী, আর্দ্রতা-নিরোধক প্যাকেজিং ও লেবেলিং।',
        'জেলা মেলা ও শহুরে ক্রেতাদের জন্য সহজ ডিজিটাল বা মুদ্রিত পণ্যের ক্যাটালগ।',
        'পার্শ্ববর্তী স্বনির্ভর গোষ্ঠী ক্লাস্টারগুলির মধ্যে স্বচ্ছ পণ্য সংগ্রহ ও সমন্বয়।',
      ],
    },
    expectedOutcomes: {
      en: [
        'Prototype packaging design or shared catalogue/order-tracking workflow.',
        'Improved shelf life and buyer visibility for 5+ artisan clusters.',
        'Practical pricing and quality-checklist workshop for SHG members.',
      ],
      bn: [
        'নমুনা প্যাকেজিং নকশা অথবা যৌথ ক্যাটালগ ও অর্ডার-ট্র্যাকিং ব্যবস্থা।',
        '৫টিরও বেশি শিল্পী ক্লাস্টারের পণ্যের স্থায়িত্ব ও ক্রেতা পরিচিতি বৃদ্ধি।',
        'স্বনির্ভর গোষ্ঠীর সদস্যদের জন্য ব্যবহারিক মূল্য নির্ধারণ ও গুণমান যাচাই কর্মশালা।',
      ],
    },
    supportingInfo: {
      en: 'Block Mission Management Units (BMMU) and local artisan guilds have documented product categories, seasonal haat calendars, and packaging cost benchmarks.',
      bn: 'ব্লক মিশন ম্যানেজমেন্ট ইউনিট (বিএমএমইউ) এবং স্থানীয় শিল্পী সংঘগুলি পণ্যের তালিকা, মরসুমি হাটের সময়সূচি এবং প্যাকেজিং ব্যয়ের তথ্য নথিভুক্ত করেছে।',
    },
    acceptedApproaches: {
      en: 'Student teams may propose packaging engineering, market-linkage web catalogues, supply-chain field studies, or branding/costing toolkits.',
      bn: 'ছাত্র-দলগুলি প্যাকেজিং নকশা, বাজার সংযোগ ওয়েব ক্যাটালগ, সরবরাহ-শৃঙ্খল সমীক্ষা অথবা ব্র্যান্ডিং ও ব্যয় হিসাবের টুলকিট প্রস্তাব করতে পারে।',
    },
    progress: [
      {
        badge: { en: 'Stage 3', bn: 'ধাপ ৩' },
        badgeTone: 'green',
        title: {
          en: 'SHG Cluster Needs Assessment Completed',
          bn: 'স্বনির্ভর গোষ্ঠী ক্লাস্টারের চাহিদা সমীক্ষা সম্পন্ন',
        },
        description: {
          en: 'Validated with 6 women-led weaving and food-processing groups in Tamluk & Sabang.',
          bn: 'তমলুক ও সবং-এর ৬টি মহিলা পরিচালিত বয়ন ও খাদ্য প্রক্রিয়াকরণ গোষ্ঠীর সাথে যাচাই করা হয়েছে।',
        },
      },
      {
        badge: { en: 'Active', bn: 'সক্রিয়' },
        badgeTone: 'primary',
        title: {
          en: '2 Student Teams Participating',
          bn: '২টি ছাত্র-দল অংশগ্রহণ করছে',
        },
        description: {
          en: 'Student groups from Tamralipta Mahavidyalaya and Tamluk Hamilton High School are preparing prototype catalogues.',
          bn: 'তাম্রলিপ্ত মহাবিদ্যালয় এবং তমলুক হ্যামিল্টন হাই স্কুলের ছাত্র-দলগুলি নমুনা ক্যাটালগ প্রস্তুত করছে।',
        },
      },
    ],
  },
];

export type ProblemStatus = 'Verified' | 'Under Review' | 'Submitted';

export interface ProblemCategoryOption {
  value: string;
  label: LocalizedText;
}

export const PROBLEM_CATEGORIES: ProblemCategoryOption[] = [
  { value: 'Agriculture', label: { en: 'Agriculture', bn: 'কৃষি' } },
  { value: 'Fisheries', label: { en: 'Fisheries', bn: 'মৎস্যচাষ' } },
  { value: 'Education', label: { en: 'Education', bn: 'শিক্ষা' } },
  { value: 'Employment', label: { en: 'Employment', bn: 'কর্মসংস্থান' } },
  { value: 'Women’s Livelihoods', label: { en: 'Women’s Livelihoods', bn: 'মহিলাদের জীবিকা' } },
  { value: 'Local Business', label: { en: 'Local Business', bn: 'স্থানীয় ব্যবসা' } },
  {
    value: 'Community Infrastructure',
    label: { en: 'Community Infrastructure', bn: 'কমিউনিটি পরিকাঠামো' },
  },
  { value: 'Other Local Needs', label: { en: 'Other Local Needs', bn: 'অন্যান্য স্থানীয় প্রয়োজন' } },
];

export interface ApproachOption {
  value: string;
  label: LocalizedText;
}

export const APPROACH_OPTIONS: ApproachOption[] = [
  { value: 'Agricultural Practices', label: { en: 'Agricultural Practices', bn: 'উন্নত কৃষি পদ্ধতি' } },
  {
    value: 'Hardware / Low-cost Sensor',
    label: { en: 'Hardware / Low-cost Sensor', bn: 'হার্ডওয়্যার / স্বল্পব্যয়ী সেন্সর' },
  },
  {
    value: 'Software / Scheduling Tool',
    label: { en: 'Software / Scheduling Tool', bn: 'সফটওয়্যার / সময়সূচি টুল' },
  },
  {
    value: 'Field Research / Market Study',
    label: { en: 'Field Research / Market Study', bn: 'ক্ষেত্র-গবেষণা / বাজার সমীক্ষা' },
  },
  { value: 'Educational Method', label: { en: 'Educational Method', bn: 'শিক্ষামূলক পদ্ধতি' } },
];

export function getProblemCategoryLabel(value: string, language: Language): string {
  const found = PROBLEM_CATEGORIES.find((item) => item.value === value);
  return found ? found.label[language] : value;
}

export function getApproachLabel(value: string, language: Language): string {
  const found = APPROACH_OPTIONS.find((item) => item.value === value);
  return found ? found.label[language] : value;
}

export interface CommunityProblemReport {
  id: string;
  category: string;
  location: string;
  locationBn?: string;
  status: ProblemStatus;
  title: string;
  titleBn?: string;
  description: string;
  descriptionBn?: string;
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
    locationBn: 'এগরা-১ ব্লক',
    status: 'Verified',
    title: 'Low-cost irrigation scheduling for dry-season paddy',
    titleBn: 'শুষ্ক মরসুমের ধান চাষের জন্য স্বল্পব্যয়ী সেচ সময়সূচি',
    description:
      'Smallholder farmers in 4 villages face uneven canal water distribution during Boro cultivation.',
    descriptionBn:
      'বোরো চাষের সময় ৪টি গ্রামের ক্ষুদ্র কৃষকেরা খালের জল অসম বণ্টনের সমস্যায় পড়ছেন।',
    linkedChallengeId: 'irrigation',
  },
  {
    id: 'prob-2',
    category: 'Fisheries',
    location: 'Contai-III Block',
    locationBn: 'কাঁথি-৩ ব্লক',
    status: 'Under Review',
    title: 'Monsoon salinity fluctuation in inland fish ponds',
    titleBn: 'বর্ষায় অভ্যন্তরীণ মাছের পুকুরে লবণাক্ততার তারতম্য',
    description: 'Fish farmers need timely water quality alerts after heavy coastal rainfall.',
    descriptionBn:
      'উপকূলীয় ভারী বৃষ্টিপাতের পর মৎস্যচাষীদের সময়মতো জলের গুণমান সংক্রান্ত সতর্কতা প্রয়োজন।',
  },
  {
    id: 'prob-3',
    category: 'Women’s Livelihoods',
    location: 'Tamluk Block',
    locationBn: 'তমলুক ব্লক',
    status: 'Submitted',
    title: 'Packaging & grading support for SHG mat weavers',
    titleBn: 'স্বনির্ভর গোষ্ঠীর মাদুর শিল্পীদের জন্য প্যাকেজিং ও গ্রেডিং সহায়তা',
    description: 'Women self-help groups seek standardised packaging to supply regional exhibitions.',
    descriptionBn:
      'আঞ্চলিক মেলায় পণ্য সরবরাহের জন্য মহিলা স্বনির্ভর গোষ্ঠীগুলি মানসম্মত প্যাকেজিং সহায়তা চাইছেন।',
  },
];

export interface KnowledgeHighlight {
  heading: LocalizedText;
  detail: LocalizedText;
  office: LocalizedText;
}

export interface KnowledgeResourceCategory {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  badgeText: LocalizedText;
  icon: string;
  iconColor: string;
  roleCategories: string[];
  highlights: KnowledgeHighlight[];
}

export const KNOWLEDGE_RESOURCES: KnowledgeResourceCategory[] = [
  {
    id: 'learning-resources',
    title: {
      en: 'Learning Resources',
      bn: 'শিক্ষামূলক সংস্থান',
    },
    description: {
      en: 'Bilingual study guides, STEM project kits, and rural school science club manuals for students.',
      bn: 'ছাত্র-ছাত্রীদের জন্য দ্বিভাষিক অধ্যয়ন নির্দেশিকা, বিজ্ঞান প্রকল্প কিট এবং গ্রামীণ স্কুল সায়েন্স ক্লাব ম্যানুয়াল।',
    },
    badgeText: {
      en: '12 Guides Available',
      bn: '১২টি নির্দেশিকা উপলব্ধ',
    },
    icon: 'menu_book',
    iconColor: 'text-primary',
    roleCategories: ['students'],
    highlights: [
      {
        heading: {
          en: 'School–Village Field Observation Handbook (Bengali & English)',
          bn: 'স্কুল–ভিলেজ ক্ষেত্র পর্যবেক্ষণ পুস্তিকা (বাংলা ও ইংরেজি)',
        },
        detail: {
          en: 'Step-by-step templates for rural high school students documenting village water, soil, and livelihood challenges.',
          bn: 'গ্রামীণ উচ্চ বিদ্যালয়ের ছাত্র-ছাত্রীদের গ্রামের জল, মাটি ও জীবিকা সংক্রান্ত সমস্যা নথিভুক্ত করার ধাপে ধাপে নির্দেশিকা।',
        },
        office: {
          en: 'District Education & Science Club Cell, Tamluk',
          bn: 'জেলা শিক্ষা ও সায়েন্স ক্লাব সেল, তমলুক',
        },
      },
      {
        heading: {
          en: 'Low-Cost Science & Sensor Prototyping Primer',
          bn: 'স্বল্পব্যয়ী বিজ্ঞান ও সেন্সর মডেল তৈরির প্রাথমিক নির্দেশিকা',
        },
        detail: {
          en: 'Practical manual covering basic moisture probes, pH test kits, and solar micro-controllers.',
          bn: 'মাটির আর্দ্রতা পরিমাপক, পিএইচ টেস্ট কিট এবং সৌর মাইক্রো-কন্ট্রোলার তৈরির ব্যবহারিক পুস্তিকা।',
        },
        office: {
          en: 'Contai Polytechnic Innovation Cell',
          bn: 'কাঁথি পলিটেকনিক উদ্ভাবন সেল',
        },
      },
    ],
  },
  {
    id: 'skills-training',
    title: {
      en: 'Skills and Training',
      bn: 'দক্ষতা উন্নয়ন ও প্রশিক্ষণ',
    },
    description: {
      en: 'Block-level vocational training centres, Utkarsh Bangla courses, and digital literacy workshops.',
      bn: 'ব্লক-স্তরের বৃত্তিমূলক প্রশিক্ষণ কেন্দ্র, উৎকর্ষ বাংলা কোর্স এবং ডিজিটাল সাক্ষরতা কর্মশালা।',
    },
    badgeText: {
      en: '8 Training Centres',
      bn: '৮টি প্রশিক্ষণ কেন্দ্র',
    },
    icon: 'handyman',
    iconColor: 'text-gov-green',
    roleCategories: ['students', 'jobs', 'women'],
    highlights: [
      {
        heading: {
          en: 'Utkarsh Bangla Skill Batches — Purba Medinipur',
          bn: 'উৎকর্ষ বাংলা দক্ষতা প্রশিক্ষণ ব্যাচ — পূর্ব মেদিনীপুর',
        },
        detail: {
          en: 'Short-term certified courses in electrical repair, solar technician work, tailoring, and data entry across Tamluk, Haldia, and Egra.',
          bn: 'তমলুক, হলদিয়া ও এগরায় বৈদ্যুতিক মেরামতি, সৌর টেকনিশিয়ান, সেলাই এবং ডেটা এন্ট্রি বিষয়ে স্বল্পমেয়াদি শংসাপত্রপ্রাপ্ত কোর্স।',
        },
        office: {
          en: 'District Skill Development Mission (PBSSD)',
          bn: 'জেলা দক্ষতা উন্নয়ন মিশন (পিবিএসএসডি)',
        },
      },
      {
        heading: {
          en: 'Rural Digital & Financial Literacy Workshops',
          bn: 'গ্রামীণ ডিজিটাল ও আর্থিক সাক্ষরতা কর্মশালা',
        },
        detail: {
          en: 'Weekly community classes on UPI safety, online scheme portals, and basic spreadsheet skills.',
          bn: 'ইউপিআই নিরাপত্তা, অনলাইন সরকারি প্রকল্প পোর্টাল ব্যবহার এবং প্রাথমিক স্প্রেডশিট দক্ষতা বিষয়ে সাপ্তাহিক কর্মশালা।',
        },
        office: {
          en: 'Block Development Office Facilitation Desks',
          bn: 'ব্লক উন্নয়ন আধিকারিক (বিডিও) সহায়তা ডেস্ক',
        },
      },
    ],
  },
  {
    id: 'government-schemes',
    title: {
      en: 'Government Schemes',
      bn: 'সরকারি প্রকল্পসমূহ',
    },
    description: {
      en: 'Eligibility, documentation, and block office contacts for West Bengal citizen, student, and livelihood schemes.',
      bn: 'পশ্চিমবঙ্গের নাগরিক, ছাত্র ও জীবিকা প্রকল্পগুলির যোগ্যতা, প্রয়োজনীয় নথি এবং ব্লক অফিসের যোগাযোগের তথ্য।',
    },
    badgeText: {
      en: '15 Active Schemes',
      bn: '১৫টি সক্রিয় প্রকল্প',
    },
    icon: 'policy',
    iconColor: 'text-primary',
    roleCategories: ['students', 'agriculture', 'fisheries', 'women', 'business'],
    highlights: [
      {
        heading: {
          en: 'Krishak Bandhu & Bangla Shasya Bima',
          bn: 'কৃষক বন্ধু ও বাংলা শস্য বিমা',
        },
        detail: {
          en: 'Crop insurance and annual farm assistance registration guidance through Duare Sarkar and Krishi Bhavan.',
          bn: 'দুয়ারে সরকার ও কৃষি ভবনের মাধ্যমে শস্য বিমা এবং বার্ষিক কৃষি সহায়তা নিবন্ধনের নির্দেশিকা।',
        },
        office: {
          en: 'Assistant Director of Agriculture (ADA) Block Offices',
          bn: 'সহকারী কৃষি অধিকর্তা (এডিএ) ব্লক কার্যালয়',
        },
      },
      {
        heading: {
          en: 'Student Credit Card, Kanyashree & Swami Vivekananda Scholarship',
          bn: 'স্টুডেন্ট ক্রেডিট কার্ড, কন্যাশ্রী ও স্বামী বিবেকানন্দ স্কলারশিপ',
        },
        detail: {
          en: 'Checklist of institutional verification steps and bank documentation for higher secondary and college students.',
          bn: 'উচ্চ মাধ্যমিক ও কলেজ ছাত্র-ছাত্রীদের জন্য প্রাতিষ্ঠানিক যাচাইকরণ ধাপ এবং ব্যাঙ্ক নথিপত্রের তালিকা।',
        },
        office: {
          en: 'District Nodal Officer (Scholarships), Tamluk',
          bn: 'জেলা নোডাল আধিকারিক (বৃত্তি), তমলুক',
        },
      },
    ],
  },
  {
    id: 'jobs-career',
    title: {
      en: 'Jobs and Career Opportunities',
      bn: 'চাকরি ও কর্মজীবনের সুযোগ',
    },
    description: {
      en: 'District employment exchange notices, apprenticeship openings, and career counselling schedules.',
      bn: 'জেলা এমপ্লয়মেন্ট এক্সচেঞ্জ বিজ্ঞপ্তি, শিক্ষানবিশি সুযোগ এবং কর্মজীবন পরামর্শের সময়সূচি।',
    },
    badgeText: {
      en: 'Updated Weekly',
      bn: 'সাপ্তাহিক হালনাগাদ',
    },
    icon: 'work',
    iconColor: 'text-secondary',
    roleCategories: ['jobs', 'students'],
    highlights: [
      {
        heading: {
          en: 'Haldia Industrial & Port Apprenticeship Drive',
          bn: 'হলদিয়া শিল্প ও বন্দর শিক্ষানবিশি কর্মসূচি',
        },
        detail: {
          en: 'ITI and diploma apprenticeship openings in logistics, mechanical maintenance, and chemical safety.',
          bn: 'লজিস্টিকস, যান্ত্রিক রক্ষণাবেক্ষণ এবং রাসায়নিক নিরাপত্তা ক্ষেত্রে আইটিআই ও ডিপ্লোমা শিক্ষানবিশি সুযোগ।',
        },
        office: {
          en: 'District Employment Exchange, Haldia & Tamluk',
          bn: 'জেলা এমপ্লয়মেন্ট এক্সচেঞ্জ, হলদিয়া ও তমলুক',
        },
      },
      {
        heading: {
          en: 'Block Youth Career Counselling Clinics',
          bn: 'ব্লক যুব কর্মজীবন পরামর্শ শিবির',
        },
        detail: {
          en: 'Bi-weekly resume reviews and competitive exam orientation at subdivision youth offices.',
          bn: 'মহকুমা যুব কার্যালয়ে পাক্ষিক জীবনপঞ্জি পর্যালোচনা এবং প্রতিযোগিতামূলক পরীক্ষার দিকনির্দেশনা।',
        },
        office: {
          en: 'District Youth Services & Sports Office',
          bn: 'জেলা যুব কল্যাণ ও ক্রীড়া দপ্তর',
        },
      },
    ],
  },
  {
    id: 'freelancing',
    title: {
      en: 'Freelancing Opportunities',
      bn: 'ফ্রিল্যান্সিং ও স্বনির্ভর কাজের সুযোগ',
    },
    description: {
      en: 'Local digital documentation, design, translation, and technical support needs for independent workers.',
      bn: 'স্বাধীন কর্মীদের জন্য স্থানীয় ডিজিটাল নথিপত্র তৈরি, ডিজাইন, অনুবাদ এবং প্রযুক্তিগত সহায়তার কাজ।',
    },
    badgeText: {
      en: '6 Local Listings',
      bn: '৬টি স্থানীয় সুযোগ',
    },
    icon: 'laptop_mac',
    iconColor: 'text-secondary',
    roleCategories: ['freelancing', 'jobs'],
    highlights: [
      {
        heading: {
          en: 'Bilingual Bengali–English Content & Catalogue Digitisation',
          bn: 'দ্বিভাষিক বাংলা–ইংরেজি বিষয়বস্তু ও ক্যাটালগ ডিজিটাইজেশন',
        },
        detail: {
          en: 'SHG clusters and local artisans seek freelance cataloguing, product photography, and translation support.',
          bn: 'স্বনির্ভর গোষ্ঠী ক্লাস্টার এবং স্থানীয় শিল্পীদের জন্য ক্যাটালগ তৈরি, পণ্যের ফটোগ্রাফি এবং অনুবাদ সহায়তা।',
        },
        office: {
          en: 'District MSME & SHG Facilitation Cell',
          bn: 'জেলা এমএসএমই ও স্বনির্ভর গোষ্ঠী সহায়তা সেল',
        },
      },
      {
        heading: {
          en: 'Gram Panchayat & School Website / Data Support',
          bn: 'গ্রাম পঞ্চায়েত ও বিদ্যালয়ের ওয়েবসাইট ও তথ্য সহায়তা',
        },
        detail: {
          en: 'Short-term technical assignments for local web maintenance, form digitisation, and GIS mapping.',
          bn: 'স্থানীয় ওয়েবসাইট রক্ষণাবেক্ষণ, ফর্ম ডিজিটাইজেশন এবং জিআইএস মানচিত্র তৈরির স্বল্পমেয়াদি কারিগরি কাজ।',
        },
        office: {
          en: 'District e-Governance Coordination Desk',
          bn: 'জেলা ই-গভর্ন্যান্স সমন্বয় ডেস্ক',
        },
      },
    ],
  },
  {
    id: 'agricultural-guidance',
    title: {
      en: 'Agricultural Guidance',
      bn: 'কৃষি পরামর্শ ও নির্দেশিকা',
    },
    description: {
      en: 'Soil health testing, salinity-tolerant paddy varieties, and seasonal pest advisories for Purba Medinipur.',
      bn: 'পূর্ব মেদিনীপুরের জন্য মাটির স্বাস্থ্য পরীক্ষা, লবণ-সহনশীল ধানের জাত এবং মরসুমি কীটপতঙ্গ দমন পরামর্শ।',
    },
    badgeText: {
      en: 'Block Advisories',
      bn: 'ব্লক-ভিত্তিক পরামর্শ',
    },
    icon: 'agriculture',
    iconColor: 'text-gov-green',
    roleCategories: ['agriculture'],
    highlights: [
      {
        heading: {
          en: 'Dry-Season Boro Water Budgeting & Alternate Wetting/Drying',
          bn: 'শুষ্ক মরসুমে বোরো ধানের জল ব্যবস্থাপনা ও পর্যায়ক্রমিক সেচ পদ্ধতি',
        },
        detail: {
          en: 'Field practices for Egra-I, Contai, and Bhagwanpur farmers to cut diesel irrigation costs by up to 20%.',
          bn: 'এগরা-১, কাঁথি এবং ভগবানপুরের কৃষকদের ডিজেল সেচ ব্যয় ২০% পর্যন্ত কমানোর ব্যবহারিক ক্ষেত্র-পদ্ধতি।',
        },
        office: {
          en: 'Krishi Vigyan Kendra (KVK), Purba Medinipur',
          bn: 'কৃষি বিজ্ঞান কেন্দ্র (কেভিকে), পূর্ব মেদিনীপুর',
        },
      },
      {
        heading: {
          en: 'Coastal Salinity-Tolerant Paddy & Soil Health Card Testing',
          bn: 'উপকূলীয় লবণ-সহনশীল ধান এবং সয়েল হেলথ কার্ড পরীক্ষা',
        },
        detail: {
          en: 'Recommended seed varieties and free soil sample collection schedules at Gram Panchayat Krishi offices.',
          bn: 'গ্রাম পঞ্চায়েত কৃষি কার্যালয়ে অনুমোদিত বীজের জাত এবং বিনামূল্যে মাটির নমুনা সংগ্রহের সময়সূচি।',
        },
        office: {
          en: 'District Agriculture Office, Tamluk',
          bn: 'জেলা কৃষি দপ্তর, তমলুক',
        },
      },
    ],
  },
  {
    id: 'fisheries-guidance',
    title: {
      en: 'Fisheries Guidance',
      bn: 'মৎস্যচাষ পরামর্শ ও নির্দেশিকা',
    },
    description: {
      en: 'Pond water management, sustainable aquaculture practices, and cooperative support for coastal & inland fishers.',
      bn: 'উপকূলীয় ও অভ্যন্তরীণ মৎস্যচাষীদের জন্য পুকুরের জল ব্যবস্থাপনা, স্থিতিশীল মৎস্যচাষ পদ্ধতি এবং সমবায় সহায়তা।',
    },
    badgeText: {
      en: '9 Technical Guides',
      bn: '৯টি কারিগরি নির্দেশিকা',
    },
    icon: 'set_meal',
    iconColor: 'text-secondary',
    roleCategories: ['fisheries'],
    highlights: [
      {
        heading: {
          en: 'Post-Monsoon Pond Salinity & Dissolved Oxygen Protocol',
          bn: 'বর্ষা-পরবর্তী পুকুরের লবণাক্ততা ও দ্রবীভূত অক্সিজেন নিয়ন্ত্রণ পদ্ধতি',
        },
        detail: {
          en: 'Practical water exchange, liming, and aeration schedule for Deshapran, Ramnagar, and Khejuri ponds.',
          bn: 'দেশপ্রাণ, রামনগর এবং খেজুরির পুকুরগুলির জন্য ব্যবহারিক জল পরিবর্তন, চুন প্রয়োগ এবং বায়ু সঞ্চালন সময়সূচি।',
        },
        office: {
          en: 'Assistant Director of Fisheries (ADF), Contai',
          bn: 'সহকারী মৎস্য অধিকর্তা (এডিএফ), কাঁথি',
        },
      },
      {
        heading: {
          en: 'Matsyajibi Credit Card & Cooperative Cold-Chain Access',
          bn: 'মৎস্যজীবী ক্রেডিট কার্ড ও সমবায় হিমঘর সুবিধা',
        },
        detail: {
          en: 'Guidance on cooperative membership, ice-box subsidies, and hygienic landing centre access.',
          bn: 'সমবায় সদস্যপদ, আইস-বক্স ভর্তুকি এবং স্বাস্থ্যসম্মত মৎস্য অবতরণ কেন্দ্র ব্যবহারের নির্দেশিকা।',
        },
        office: {
          en: 'District Fisheries Development Office',
          bn: 'জেলা মৎস্য উন্নয়ন দপ্তর',
        },
      },
    ],
  },
  {
    id: 'markets-business',
    title: {
      en: 'Markets and Business Support',
      bn: 'বাজার ও ব্যবসায়িক সহায়তা',
    },
    description: {
      en: 'District haat schedules, SHG product fairs, cooperative buyer linkages, and MSME registration help.',
      bn: 'জেলা হাটের সময়সূচি, স্বনির্ভর গোষ্ঠী পণ্য মেলা, সমবায় ক্রেতা সংযোগ এবং এমএসএমই নিবন্ধন সহায়তা।',
    },
    badgeText: {
      en: 'Market Linkages',
      bn: 'বাজার সংযোগ',
    },
    icon: 'storefront',
    iconColor: 'text-primary',
    roleCategories: ['business', 'women', 'agriculture'],
    highlights: [
      {
        heading: {
          en: 'Sabang Madur & Tamluk Handicraft Buyer Linkage Directory',
          bn: 'সবং মাদুর ও তমলুক হস্তশিল্প ক্রেতা সংযোগ নির্দেশিকা',
        },
        detail: {
          en: 'Verified schedules for Sabla Mela, district haats, and state craft emporium onboarding.',
          bn: 'সবলা মেলা, জেলা হাট এবং রাজ্য হস্তশিল্প বিপণিতে অংশগ্রহণের যাচাইকৃত সময়সূচি।',
        },
        office: {
          en: 'District Industries Centre (DIC), Tamluk',
          bn: 'জেলা শিল্প কেন্দ্র (ডিআইসি), তমলুক',
        },
      },
      {
        heading: {
          en: 'Udyam MSME Registration & FSSAI Compliance Helpdesk',
          bn: 'উদ্যম এমএসএমই নিবন্ধন ও এফএসএসএআই অনুমোদন হেল্পডেস্ক',
        },
        detail: {
          en: 'Step-by-step documentation for local food processors, paddy mills, and rural retailers.',
          bn: 'স্থানীয় খাদ্য প্রক্রিয়াকরণকারী, ধান কল এবং গ্রামীণ ব্যবসায়ীদের জন্য ধাপে ধাপে নথিপত্র সহায়তা।',
        },
        office: {
          en: 'DIC Facilitation Desk, Purba Medinipur',
          bn: 'ডিআইসি সহায়তা ডেস্ক, পূর্ব মেদিনীপুর',
        },
      },
    ],
  },
  {
    id: 'entrepreneurship-resources',
    title: {
      en: 'Entrepreneurship Resources',
      bn: 'উদ্যোগ ও স্বনির্ভরতা সংস্থান',
    },
    description: {
      en: 'Micro-enterprise planning templates, bank credit facilitation, and women-led enterprise mentorship.',
      bn: 'ক্ষুদ্র উদ্যোগ পরিকল্পনার কাঠামো, ব্যাঙ্ক ঋণ সহায়তা এবং মহিলা-পরিচালিত উদ্যোগের পরামর্শ।',
    },
    badgeText: {
      en: '10 Toolkits',
      bn: '১০টি টুলকিট',
    },
    icon: 'lightbulb',
    iconColor: 'text-gov-green',
    roleCategories: ['women', 'business'],
    highlights: [
      {
        heading: {
          en: 'Anandadhara SHG Micro-Enterprise & Credit Linkage Guide',
          bn: 'আনন্দধারা স্বনির্ভর গোষ্ঠী ক্ষুদ্র উদ্যোগ ও ঋণ সংযোগ নির্দেশিকা',
        },
        detail: {
          en: 'Simple cash-flow templates and bank linkage checklists for women-led collectives.',
          bn: 'মহিলা-পরিচালিত গোষ্ঠীগুলির জন্য সহজ আয়-ব্যয়ের হিসাব কাঠামো ও ব্যাঙ্ক ঋণ নথির তালিকা।',
        },
        office: {
          en: 'District Rural Development Cell (DRDC)',
          bn: 'জেলা গ্রামীণ উন্নয়ন সেল (ডিআরডিসি)',
        },
      },
      {
        heading: {
          en: 'Karma Sathi & Bhabishyat Credit Card Facilitation',
          bn: 'কর্মসাথী ও ভবিষ্যৎ ক্রেডিট কার্ড সহায়তা',
        },
        detail: {
          en: 'Loan eligibility, DPR templates, and block-level screening schedules for first-time district entrepreneurs.',
          bn: 'জেলার নতুন উদ্যোক্তাদের জন্য ঋণের যোগ্যতা, প্রকল্প প্রতিবেদন কাঠামো এবং ব্লক-স্তরের যাচাইকরণ সময়সূচি।',
        },
        office: {
          en: 'Block MSME & Livelihood Desks',
          bn: 'ব্লক এমএসএমই ও জীবিকা সহায়তা ডেস্ক',
        },
      },
    ],
  },
];

export const CATEGORY_LABELS: Record<string, LocalizedText> = {
  students: { en: 'Students', bn: 'ছাত্র-ছাত্রী' },
  agriculture: { en: 'Farmers & Agricultural Workers', bn: 'কৃষক ও কৃষি শ্রমিক' },
  fisheries: { en: 'Fishermen & Fish Farmers', bn: 'মৎস্যজীবী ও মৎস্যচাষী' },
  jobs: { en: 'Job Seekers', bn: 'চাকরিপ্রার্থী' },
  freelancing: { en: 'Freelancers', bn: 'ফ্রিল্যান্সার' },
  women: { en: 'Women', bn: 'মহিলা ও স্বনির্ভর গোষ্ঠী' },
  business: { en: 'Entrepreneurs & Local Businesses', bn: 'উদ্যোক্তা ও স্থানীয় ব্যবসা' },
};
