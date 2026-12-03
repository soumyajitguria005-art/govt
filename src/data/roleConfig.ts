import { ChallengeCategoryKey, NavigationParams } from './portalData';
import { LocalizedList, LocalizedText } from '../i18n';

export type UserRoleId =
  | 'student'
  | 'farmer'
  | 'fisherman'
  | 'job-seeker'
  | 'freelancer'
  | 'woman'
  | 'entrepreneur'
  | 'officer'
  | 'community';

export interface RoleQuickAction {
  id: string;
  label: LocalizedText;
  icon: string;
  variant: 'primary' | 'secondary';
  target: NavigationParams;
}

export interface RoleServiceCard {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
  ctaLabel: LocalizedText;
  target: NavigationParams;
}

export interface RoleFeatureSection {
  eyebrow: LocalizedText;
  heading: LocalizedText;
  description: LocalizedText;
  points: LocalizedList;
  primaryAction: RoleQuickAction;
  secondaryAction?: RoleQuickAction;
}

export interface RoleConfig {
  id: UserRoleId;
  name: LocalizedText;
  shortName: LocalizedText;
  icon: string;
  iconBg: string;
  iconColor: string;
  accentBar: string;
  modalHighlights: LocalizedList;
  heroSlideId: string;
  dashboardHeading: LocalizedText;
  dashboardSubtitle: LocalizedText;
  quickActions: RoleQuickAction[];
  servicesHeading: LocalizedText;
  servicesSubtitle: LocalizedText;
  services: RoleServiceCard[];
  featureSection: RoleFeatureSection;
  priorityKnowledgeIds: string[];
  knowledgeCategorySlug?: string;
  priorityChallengeCategories: ChallengeCategoryKey[];
  defaultProblemCategory?: string;
  showStudentJourney?: boolean;
  showOfficerGovernancePanel?: boolean;
  showProblemSnapshot?: boolean;
}

export const ROLE_CONFIGS: RoleConfig[] = [
  {
    id: 'student',
    name: {
      en: 'Student',
      bn: 'ছাত্র-ছাত্রী',
    },
    shortName: {
      en: 'Student',
      bn: 'ছাত্র-ছাত্রী',
    },
    icon: 'school',
    iconBg: 'bg-primary-container',
    iconColor: 'text-primary',
    accentBar: 'bg-primary',
    modalHighlights: {
      en: [
        'Learning resources',
        'Skill development',
        'Student challenges',
        'Innovation projects',
        'Mentorship opportunities',
      ],
      bn: [
        'শিক্ষামূলক সংস্থান',
        'দক্ষতা উন্নয়ন',
        'স্টুডেন্ট চ্যালেঞ্জ',
        'উদ্ভাবনী প্রকল্প',
        'মেন্টরশিপের সুযোগ',
      ],
    },
    heroSlideId: 'rural-schools',
    dashboardHeading: {
      en: 'Welcome to Your Student Portal',
      bn: 'আপনার ছাত্র পোর্টালে স্বাগতম',
    },
    dashboardSubtitle: {
      en: 'Explore study guides, develop practical skills, join verified village innovation challenges, form teams with mentors, and track your project progress across Purba Medinipur.',
      bn: 'অধ্যয়ন নির্দেশিকা খুঁজুন, ব্যবহারিক দক্ষতা বাড়ান, যাচাইকৃত গ্রামীণ উদ্ভাবনী চ্যালেঞ্জে অংশ নিন, মেন্টরের তত্ত্বাবধানে দল গঠন করুন এবং আপনার প্রকল্পের অগ্রগতি অনুসরণ করুন।',
    },
    quickActions: [
      {
        id: 'student-explore-challenges',
        label: { en: 'Explore Challenges', bn: 'চ্যালেঞ্জ দেখুন' },
        icon: 'emoji_objects',
        variant: 'primary',
        target: { route: 'student-challenges' },
      },
      {
        id: 'student-learning-resources',
        label: { en: 'Find Learning Resources', bn: 'শিক্ষামূলক সংস্থান খুঁজুন' },
        icon: 'menu_book',
        variant: 'secondary',
        target: { route: 'knowledge-opportunities', category: 'students' },
      },
    ],
    servicesHeading: {
      en: 'Student Services & Innovation Tools',
      bn: 'ছাত্র পরিষেবা ও উদ্ভাবন সহায়তা',
    },
    servicesSubtitle: {
      en: 'Everything you need to learn, build skills, collaborate in teams, and submit community-tested solutions.',
      bn: 'শেখা, দক্ষতা বৃদ্ধি, দলগত সহযোগিতা এবং কমিউনিটি-পরীক্ষিত সমাধান জমা দেওয়ার প্রয়োজনীয় সমস্ত সুবিধা।',
    },
    services: [
      {
        id: 'st-learning',
        title: { en: 'Learning & Study Resources', bn: 'শিক্ষা ও অধ্যয়ন সংস্থান' },
        description: {
          en: 'Bilingual STEM guides, science club handbooks, and field observation manuals.',
          bn: 'দ্বিভাষিক বিজ্ঞান নির্দেশিকা, সায়েন্স ক্লাব হ্যান্ডবুক এবং ক্ষেত্র পর্যবেক্ষণ পুস্তিকা।',
        },
        icon: 'menu_book',
        ctaLabel: { en: 'Open Guides', bn: 'নির্দেশিকা দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'students' },
      },
      {
        id: 'st-skills',
        title: { en: 'Skill Development Programmes', bn: 'দক্ষতা উন্নয়ন কর্মসূচি' },
        description: {
          en: 'Utkarsh Bangla courses, digital literacy batches, and hands-on technical workshops.',
          bn: 'উৎকর্ষ বাংলা কোর্স, ডিজিটাল সাক্ষরতা ব্যাচ এবং হাতে-কলমে কারিগরি কর্মশালা।',
        },
        icon: 'handyman',
        ctaLabel: { en: 'View Training', bn: 'প্রশিক্ষণ দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'students' },
      },
      {
        id: 'st-marketplace',
        title: { en: 'Student Challenge Marketplace', bn: 'স্টুডেন্ট চ্যালেঞ্জ মার্কেটপ্লেস' },
        description: {
          en: 'Browse verified rural problems from farmers, fishers, and local businesses open for student solutions.',
          bn: 'কৃষক, মৎস্যচাষী ও স্থানীয় ব্যবসায়ীদের যাচাইকৃত সমস্যাগুলি দেখুন যা ছাত্র সমাধানের জন্য উন্মুক্ত।',
        },
        icon: 'hub',
        ctaLabel: { en: 'Browse Marketplace', bn: 'মার্কেটপ্লেস দেখুন' },
        target: { route: 'student-challenges' },
      },
      {
        id: 'st-teams',
        title: { en: 'Team Formation & Proposal Submission', bn: 'দল গঠন ও প্রস্তাবনা জমা' },
        description: {
          en: 'Form a team of 2–5 students, select an approach, and submit practical proposals directly on any challenge.',
          bn: '২–৫ জন ছাত্র-ছাত্রীর দল গঠন করুন, পদ্ধতি বেছে নিন এবং যেকোনো চ্যালেঞ্জে ব্যবহারিক প্রস্তাবনা জমা দিন।',
        },
        icon: 'groups',
        ctaLabel: { en: 'Submit a Proposal', bn: 'প্রস্তাবনা জমা দিন' },
        target: { route: 'challenge-detail', challengeId: 'irrigation' },
      },
      {
        id: 'st-mentorship',
        title: { en: 'Mentor-Supported & School–Village Projects', bn: 'মেন্টর-সমর্থিত ও স্কুল–ভিলেজ প্রকল্প' },
        description: {
          en: 'Collaborate with faculty coordinators, domain mentors, and adopted villages for real-world field testing.',
          bn: 'বাস্তব ক্ষেত্র-পরীক্ষার জন্য শিক্ষক সমন্বয়কারী, বিশেষজ্ঞ মেন্টর এবং যুক্ত গ্রামগুলির সাথে কাজ করুন।',
        },
        icon: 'supervisor_account',
        ctaLabel: { en: 'View Programme', bn: 'কর্মসূচি দেখুন' },
        target: { route: 'home', section: 'school-village' },
      },
      {
        id: 'st-verified-problems',
        title: { en: 'Verified Community Problems & Progress', bn: 'যাচাইকৃত কমিউনিটি সমস্যা ও অগ্রগতি' },
        description: {
          en: 'Inspect newly submitted village issues, verification stages, and active student team progress logs.',
          bn: 'নতুন জমা পড়া গ্রামীণ সমস্যা, যাচাইকরণের ধাপ এবং সক্রিয় ছাত্র-দলগুলির অগ্রগতি দেখুন।',
        },
        icon: 'fact_check',
        ctaLabel: { en: 'View Problem Registry', bn: 'সমস্যার তালিকা দেখুন' },
        target: { route: 'community-problems' },
      },
    ],
    featureSection: {
      eyebrow: { en: 'Featured Student Mission', bn: 'বিশেষ ছাত্র উদ্যোগ' },
      heading: { en: 'Solve Real Community Problems', bn: 'বাস্তব কমিউনিটি সমস্যার সমাধান করুন' },
      description: {
        en: 'Explore verified challenges shared by farmers, fish farmers, women artisans, and local businesses across Purba Medinipur. Understand local needs, form a student team, submit a practical proposal, and test your solution with mentor guidance.',
        bn: 'পূর্ব মেদিনীপুরের কৃষক, মৎস্যচাষী, মহিলা শিল্পী ও স্থানীয় ব্যবসায়ীদের জানানো যাচাইকৃত চ্যালেঞ্জগুলি দেখুন। স্থানীয় প্রয়োজন বুঝুন, ছাত্র-দল গড়ুন, বাস্তব সমাধানের প্রস্তাবনা জমা দিন এবং মেন্টরের সহায়তায় ক্ষেত্রে পরীক্ষা করুন।',
      },
      points: {
        en: [
          'Open to software, hardware, agricultural practices, field research, and educational methods',
          'Direct team registration & proposal tracking on each verified challenge page',
          'Supervised community testing and documented feedback with problem-owners',
        ],
        bn: [
          'সফটওয়্যার, হার্ডওয়্যার, কৃষি পদ্ধতি, ক্ষেত্র-গবেষণা ও শিক্ষামূলক সকল পদ্ধতির জন্য উন্মুক্ত',
          'প্রতিটি যাচাইকৃত চ্যালেঞ্জ পাতায় সরাসরি দল নিবন্ধন ও প্রস্তাবনার অগ্রগতি অনুসরণ',
          'তত্ত্বাবধানে কমিউনিটি পরীক্ষা এবং স্থানীয় মানুষদের সাথে নথিভুক্ত মতামত বিনিময়',
        ],
      },
      primaryAction: {
        id: 'st-feat-explore',
        label: { en: 'Open Challenge Marketplace', bn: 'চ্যালেঞ্জ মার্কেটপ্লেস খুলুন' },
        icon: 'arrow_forward',
        variant: 'primary',
        target: { route: 'student-challenges' },
      },
      secondaryAction: {
        id: 'st-feat-report',
        label: { en: 'View Community Reports', bn: 'কমিউনিটি প্রতিবেদন দেখুন' },
        icon: 'assignment',
        variant: 'secondary',
        target: { route: 'community-problems' },
      },
    },
    priorityKnowledgeIds: ['learning-resources', 'skills-training', 'government-schemes'],
    knowledgeCategorySlug: 'students',
    priorityChallengeCategories: ['Agriculture', 'Fisheries', 'Local Business'],
    defaultProblemCategory: 'Education',
    showStudentJourney: true,
  },
  {
    id: 'farmer',
    name: {
      en: 'Farmer / Agricultural Worker',
      bn: 'কৃষক ও কৃষি শ্রমিক',
    },
    shortName: {
      en: 'Farmer / Agricultural Worker',
      bn: 'কৃষক ও কৃষি শ্রমিক',
    },
    icon: 'agriculture',
    iconBg: 'bg-gov-green-container',
    iconColor: 'text-gov-green',
    accentBar: 'bg-gov-green',
    modalHighlights: {
      en: [
        'Farming guidance',
        'Crop-related information',
        'Soil and irrigation support',
        'Agricultural schemes',
        'Market opportunities',
      ],
      bn: [
        'কৃষি পরামর্শ ও নির্দেশিকা',
        'ফসল সংক্রান্ত তথ্য',
        'মাটি ও সেচ সহায়তা',
        'সরকারি কৃষি প্রকল্প',
        'বাজার ও বিক্রয়ের সুযোগ',
      ],
    },
    heroSlideId: 'farmers-irrigation',
    dashboardHeading: {
      en: 'Welcome to Your Agriculture Support Portal',
      bn: 'আপনার কৃষি সহায়তা পোর্টালে স্বাগতম',
    },
    dashboardSubtitle: {
      en: 'Access crop advisories, soil and irrigation practices, West Bengal farmer schemes, local training demonstrations, and report village farming challenges for practical solutions.',
      bn: 'ফসল পরামর্শ, মাটি ও সেচ পদ্ধতি, সরকারি কৃষি প্রকল্প, স্থানীয় প্রশিক্ষণ প্রদর্শনী দেখুন এবং বাস্তব সমাধানের জন্য আপনার গ্রামের কৃষি সমস্যার কথা জানান।',
    },
    quickActions: [
      {
        id: 'farmer-guidance',
        label: { en: 'Agricultural Guidance', bn: 'কৃষি পরামর্শ দেখুন' },
        icon: 'agriculture',
        variant: 'primary',
        target: { route: 'knowledge-opportunities', category: 'agriculture' },
      },
      {
        id: 'farmer-report',
        label: { en: 'Report a Farming Problem', bn: 'কৃষি সমস্যার কথা জানান' },
        icon: 'campaign',
        variant: 'secondary',
        target: { route: 'community-problems', category: 'Agriculture' },
      },
    ],
    servicesHeading: {
      en: 'Farming Support & Agricultural Resources',
      bn: 'কৃষি সহায়তা ও প্রাসঙ্গিক সংস্থান',
    },
    servicesSubtitle: {
      en: 'Curated guidance, schemes, irrigation support, and market linkages for farmers across Purba Medinipur.',
      bn: 'পূর্ব মেদিনীপুরের কৃষকদের জন্য বাছাইকৃত পরামর্শ, সরকারি প্রকল্প, সেচ সহায়তা ও বাজার সংযোগ।',
    },
    services: [
      {
        id: 'fm-guidance',
        title: { en: 'Crop & Farming Guidance', bn: 'ফসল ও চাষাবাদ নির্দেশিকা' },
        description: {
          en: 'Salinity-tolerant paddy varieties, Boro cultivation practices, and seasonal pest advisories.',
          bn: 'লবণ-সহনশীল ধানের জাত, বোরো চাষের পদ্ধতি এবং মরসুমি কীটপতঙ্গ দমন পরামর্শ।',
        },
        icon: 'eco',
        ctaLabel: { en: 'Read Advisories', bn: 'পরামর্শ পড়ুন' },
        target: { route: 'knowledge-opportunities', category: 'agriculture' },
      },
      {
        id: 'fm-soil-irrigation',
        title: { en: 'Soil Health & Irrigation Support', bn: 'মাটির স্বাস্থ্য ও সেচ সহায়তা' },
        description: {
          en: 'Soil Health Card testing schedules and water-budgeting methods to lower diesel pumping costs.',
          bn: 'সয়েল হেলথ কার্ড পরীক্ষার সময়সূচি এবং ডিজেল সেচ ব্যয় কমানোর জল-ব্যবস্থাপনা পদ্ধতি।',
        },
        icon: 'water_drop',
        ctaLabel: { en: 'Explore Support', bn: 'সহায়তা দেখুন' },
        target: { route: 'challenge-detail', challengeId: 'irrigation' },
      },
      {
        id: 'fm-schemes',
        title: { en: 'Agricultural Schemes', bn: 'সরকারি কৃষি প্রকল্প' },
        description: {
          en: 'Documentation checklists and block Krishi Bhavan contacts for Krishak Bandhu & Bangla Shasya Bima.',
          bn: 'কৃষক বন্ধু ও বাংলা শস্য বিমার নথির তালিকা এবং ব্লক কৃষি ভবনের যোগাযোগের তথ্য।',
        },
        icon: 'policy',
        ctaLabel: { en: 'View Schemes', bn: 'প্রকল্প দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'agriculture' },
      },
      {
        id: 'fm-training',
        title: { en: 'Training & Field Demonstrations', bn: 'প্রশিক্ষণ ও ক্ষেত্র প্রদর্শনী' },
        description: {
          en: 'Krishi Vigyan Kendra (KVK) workshops and school–village agricultural demonstrations.',
          bn: 'কৃষি বিজ্ঞান কেন্দ্রের (কেভিকে) কর্মশালা এবং স্কুল–ভিলেজ কৃষি প্রদর্শনী।',
        },
        icon: 'model_training',
        ctaLabel: { en: 'See Programmes', bn: 'কর্মসূচি দেখুন' },
        target: { route: 'home', section: 'school-village' },
      },
      {
        id: 'fm-markets',
        title: { en: 'Market & Selling Opportunities', bn: 'বাজার ও বিক্রয়ের সুযোগ' },
        description: {
          en: 'District haat schedules, cooperative buyer linkages, and local farm produce aggregation.',
          bn: 'জেলা হাটের সময়সূচি, সমবায় ক্রেতা সংযোগ এবং স্থানীয় কৃষিজ পণ্যের বাজারজাতকরণ।',
        },
        icon: 'storefront',
        ctaLabel: { en: 'Explore Markets', bn: 'বাজার সংযোগ দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'agriculture' },
      },
      {
        id: 'fm-report',
        title: { en: 'Report a Local Farming Problem', bn: 'স্থানীয় কৃষি সমস্যার কথা জানান' },
        description: {
          en: 'Submit irrigation, soil, drainage, or crop challenges via text or voice for review and student innovation.',
          bn: 'সেচ, মাটি, নিকাশি বা ফসলের সমস্যা লেখা বা ভয়েস বার্তায় জানান যাচাইকরণ ও উদ্ভাবনী সমাধানের জন্য।',
        },
        icon: 'edit_note',
        ctaLabel: { en: 'Submit Report', bn: 'প্রতিবেদন জমা দিন' },
        target: { route: 'community-problems', category: 'Agriculture' },
      },
    ],
    featureSection: {
      eyebrow: { en: 'Community-to-Solution Pathway', bn: 'সমস্যা থেকে সমাধানের পথ' },
      heading: { en: 'Find Support for Your Farming Needs', bn: 'আপনার কৃষি প্রয়োজনের সহায়তা খুঁজুন' },
      description: {
        en: 'Share recurring village challenges such as uneven canal irrigation, seasonal drainage, or post-harvest storage. Verified agricultural problems enter the shared problem registry and can become practical student innovation challenges tested alongside local farmers.',
        bn: 'খালের জল বণ্টন, মরসুমি নিকাশি বা ফসল সংরক্ষণের মতো পুনরাবৃত্ত গ্রামীণ সমস্যার কথা জানান। যাচাইকৃত কৃষি সমস্যাগুলি যৌথ সমস্যা তালিকায় যুক্ত হয় এবং স্থানীয় কৃষকদের সাথে পরীক্ষার জন্য ছাত্র উদ্ভাবনী চ্যালেঞ্জ হিসেবে প্রকাশিত হতে পারে।',
      },
      points: {
        en: [
          'Report in Bengali or English using simple text or voice recording',
          'Track how verified farming issues progress into real field-tested prototypes',
          'Personal contact details are never published publicly',
        ],
        bn: [
          'সহজ লেখা বা ভয়েস রেকর্ডিংয়ের মাধ্যমে বাংলা বা ইংরেজিতে জানান',
          'যাচাইকৃত কৃষি সমস্যা কীভাবে বাস্তব পরীক্ষিত সমাধানে পৌঁছায় তা অনুসরণ করুন',
          'ব্যক্তিগত যোগাযোগের তথ্য কখনোই প্রকাশ্যে দেখানো হয় না',
        ],
      },
      primaryAction: {
        id: 'fm-feat-report',
        label: { en: 'Report a Farming Problem', bn: 'কৃষি সমস্যা জানান' },
        icon: 'campaign',
        variant: 'primary',
        target: { route: 'community-problems', category: 'Agriculture' },
      },
      secondaryAction: {
        id: 'fm-feat-innovation',
        label: { en: 'See Active Irrigation Innovation', bn: 'সক্রিয় সেচ উদ্ভাবন দেখুন' },
        icon: 'arrow_forward',
        variant: 'secondary',
        target: { route: 'challenge-detail', challengeId: 'irrigation' },
      },
    },
    priorityKnowledgeIds: ['agricultural-guidance', 'government-schemes', 'markets-business'],
    knowledgeCategorySlug: 'agriculture',
    priorityChallengeCategories: ['Agriculture', 'Local Business'],
    defaultProblemCategory: 'Agriculture',
  },
  {
    id: 'fisherman',
    name: {
      en: 'Fisherman / Fish Farmer',
      bn: 'মৎস্যজীবী ও মৎস্যচাষী',
    },
    shortName: {
      en: 'Fisherman / Fish Farmer',
      bn: 'মৎস্যজীবী ও মৎস্যচাষী',
    },
    icon: 'set_meal',
    iconBg: 'bg-secondary-container',
    iconColor: 'text-secondary',
    accentBar: 'bg-secondary',
    modalHighlights: {
      en: [
        'Fish farming guidance',
        'Pond water quality',
        'Fisheries schemes',
        'Disease prevention information',
        'Market and business opportunities',
      ],
      bn: [
        'মৎস্যচাষ নির্দেশিকা',
        'পুকুরের জলের গুণমান',
        'সরকারি মৎস্য প্রকল্প',
        'মাছের রোগ প্রতিরোধ তথ্য',
        'বাজার ও ব্যবসার সুযোগ',
      ],
    },
    heroSlideId: 'coastal-fisheries',
    dashboardHeading: {
      en: 'Welcome to Your Fisheries Support Portal',
      bn: 'আপনার মৎস্যচাষ সহায়তা পোর্টালে স্বাগতম',
    },
    dashboardSubtitle: {
      en: 'Find practical pond management guides, post-monsoon salinity and dissolved oxygen practices, fisheries schemes, cooperative market connections, and report pond-related challenges.',
      bn: 'পুকুর ব্যবস্থাপনা নির্দেশিকা, বর্ষা-পরবর্তী লবণাক্ততা ও অক্সিজেন নিয়ন্ত্রণ পদ্ধতি, মৎস্য প্রকল্প, সমবায় বাজার সংযোগ দেখুন এবং পুকুর সংক্রান্ত সমস্যার কথা জানান।',
    },
    quickActions: [
      {
        id: 'fish-pond-mgmt',
        label: { en: 'Pond Management', bn: 'পুকুর ব্যবস্থাপনা' },
        icon: 'set_meal',
        variant: 'primary',
        target: { route: 'knowledge-opportunities', category: 'fisheries' },
      },
      {
        id: 'fish-report',
        label: { en: 'Report a Fisheries Problem', bn: 'মৎস্যচাষের সমস্যা জানান' },
        icon: 'campaign',
        variant: 'secondary',
        target: { route: 'community-problems', category: 'Fisheries' },
      },
    ],
    servicesHeading: {
      en: 'Fisheries Guidance & Pond Support',
      bn: 'মৎস্যচাষ নির্দেশিকা ও পুকুর সহায়তা',
    },
    servicesSubtitle: {
      en: 'Resources tailored for inland pond cultivators and coastal fishing communities across Purba Medinipur.',
      bn: 'পূর্ব মেদিনীপুরের অভ্যন্তরীণ পুকুর মৎস্যচাষী ও উপকূলীয় মৎস্যজীবী সমাজের জন্য উপযোগী সংস্থান।',
    },
    services: [
      {
        id: 'fs-guidance',
        title: { en: 'Fish Farming & Pond Management', bn: 'মৎস্যচাষ ও পুকুর ব্যবস্থাপনা' },
        description: {
          en: 'Scientific stocking practices, liming schedules, and seasonal pond preparation guides.',
          bn: 'বিজ্ঞানসম্মত পোনা মজুত, চুন প্রয়োগের সময়সূচি এবং মরসুমি পুকুর প্রস্তুতির নির্দেশিকা।',
        },
        icon: 'set_meal',
        ctaLabel: { en: 'View Technical Guides', bn: 'কারিগরি নির্দেশিকা দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'fisheries' },
      },
      {
        id: 'fs-water',
        title: { en: 'Water Quality & Disease Prevention', bn: 'জলের গুণমান ও রোগ প্রতিরোধ' },
        description: {
          en: 'Monitor pH, dissolved oxygen, and coastal rainfall salinity shifts to prevent fish stress and mortality.',
          bn: 'মাছের রোগ ও মড়ক রোধে জলের পিএইচ, দ্রবীভূত অক্সিজেন এবং উপকূলীয় বৃষ্টির পর লবণাক্ততা পর্যবেক্ষণ করুন।',
        },
        icon: 'water',
        ctaLabel: { en: 'Explore Water Monitoring', bn: 'জল পর্যবেক্ষণ দেখুন' },
        target: { route: 'challenge-detail', challengeId: 'pond' },
      },
      {
        id: 'fs-schemes',
        title: { en: 'Fisheries Schemes & Credit Support', bn: 'মৎস্য প্রকল্প ও ঋণ সহায়তা' },
        description: {
          en: 'Matsyajibi Credit Card guidance, ice-box subsidies, and Fisheries Extension Officer contacts.',
          bn: 'মৎস্যজীবী ক্রেডিট কার্ড নির্দেশিকা, আইস-বক্স ভর্তুকি এবং মৎস্য আধিকারিকের যোগাযোগের তথ্য।',
        },
        icon: 'policy',
        ctaLabel: { en: 'Explore Schemes', bn: 'প্রকল্প দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'fisheries' },
      },
      {
        id: 'fs-training',
        title: { en: 'Training & Cooperative Support', bn: 'প্রশিক্ষণ ও সমবায় সহায়তা' },
        description: {
          en: 'Block fisheries training sessions, Matsyajibi Samiti onboarding, and cold-chain access.',
          bn: 'ব্লক মৎস্য প্রশিক্ষণ শিবির, মৎস্যজীবী সমিতি সদস্যপদ এবং হিমঘর সুবিধা।',
        },
        icon: 'groups',
        ctaLabel: { en: 'Find Training', bn: 'প্রশিক্ষণ খুঁজুন' },
        target: { route: 'knowledge-opportunities', category: 'fisheries' },
      },
      {
        id: 'fs-markets',
        title: { en: 'Market & Cold-Chain Connections', bn: 'বাজার ও হিমঘর সংযোগ' },
        description: {
          en: 'Hygienic landing centres, local market linkages, and cooperative buyer channels.',
          bn: 'স্বাস্থ্যসম্মত মৎস্য অবতরণ কেন্দ্র, স্থানীয় বাজার সংযোগ এবং সমবায় ক্রেতা ব্যবস্থা।',
        },
        icon: 'storefront',
        ctaLabel: { en: 'Explore Markets', bn: 'বাজার দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'business' },
      },
      {
        id: 'fs-report',
        title: { en: 'Fisheries Problem Reporting', bn: 'মৎস্যচাষ সমস্যা নথিভুক্তকরণ' },
        description: {
          en: 'Share pond water-quality, salinity, or storage challenges for verification and low-cost student innovation.',
          bn: 'পুকুরের জলের মান, লবণাক্ততা বা সংরক্ষণের সমস্যা জানান যাচাইকরণ ও সাশ্রয়ী ছাত্র উদ্ভাবনের জন্য।',
        },
        icon: 'campaign',
        ctaLabel: { en: 'Report a Problem', bn: 'সমস্যা জানান' },
        target: { route: 'community-problems', category: 'Fisheries' },
      },
    ],
    featureSection: {
      eyebrow: { en: 'Aquaculture Support & Innovation', bn: 'মৎস্যচাষ সহায়তা ও উদ্ভাবন' },
      heading: { en: 'Improve Your Fisheries Practices', bn: 'আপনার মৎস্যচাষ পদ্ধতি উন্নত করুন' },
      description: {
        en: 'Share pond water-quality or coastal aquaculture challenges affecting your village. Verified fisheries issues connect Matsyajibi Samitis with fisheries extension support and student teams developing affordable water-testing tools.',
        bn: 'আপনার গ্রামের পুকুরের জলের গুণমান বা উপকূলীয় মৎস্যচাষের সমস্যার কথা জানান। যাচাইকৃত মৎস্য সমস্যাগুলি মৎস্যজীবী সমিতিগুলিকে মৎস্য দপ্তরের সহায়তা এবং সাশ্রয়ী জল-পরীক্ষা যন্ত্র তৈরিকারী ছাত্র-দলগুলির সাথে যুক্ত করে।',
      },
      points: {
        en: [
          'Report post-rain salinity, turbidity, or oxygen drop issues via text or voice',
          'Review active Pond Water Quality Monitoring solutions tested in Deshapran & Ramnagar',
          'Access block Assistant Director of Fisheries (ADF) guidance & cooperative resources',
        ],
        bn: [
          'বৃষ্টি-পরবর্তী লবণাক্ততা, ঘোলাটে ভাব বা অক্সিজেন ঘাটতির সমস্যা লেখা বা ভয়েসে জানান',
          'দেশপ্রাণ ও রামনগরে পরীক্ষিত সক্রিয় পুকুরের জল পর্যবেক্ষণ সমাধান দেখুন',
          'সহকারী মৎস্য অধিকর্তার (এডিএফ) নির্দেশিকা এবং সমবায় সংস্থান দেখুন',
        ],
      },
      primaryAction: {
        id: 'fs-feat-report',
        label: { en: 'Share a Pond Challenge', bn: 'পুকুরের সমস্যা জানান' },
        icon: 'campaign',
        variant: 'primary',
        target: { route: 'community-problems', category: 'Fisheries' },
      },
      secondaryAction: {
        id: 'fs-feat-challenge',
        label: { en: 'View Pond Monitoring Challenge', bn: 'পুকুর পর্যবেক্ষণ চ্যালেঞ্জ দেখুন' },
        icon: 'arrow_forward',
        variant: 'secondary',
        target: { route: 'challenge-detail', challengeId: 'pond' },
      },
    },
    priorityKnowledgeIds: ['fisheries-guidance', 'government-schemes', 'markets-business'],
    knowledgeCategorySlug: 'fisheries',
    priorityChallengeCategories: ['Fisheries', 'Local Business'],
    defaultProblemCategory: 'Fisheries',
  },
  {
    id: 'job-seeker',
    name: {
      en: 'Job Seeker',
      bn: 'চাকরিপ্রার্থী',
    },
    shortName: {
      en: 'Job Seeker',
      bn: 'চাকরিপ্রার্থী',
    },
    icon: 'work',
    iconBg: 'bg-primary-container',
    iconColor: 'text-primary',
    accentBar: 'bg-primary',
    modalHighlights: {
      en: [
        'Career guidance',
        'Job opportunities',
        'Skill development',
        'Training programmes',
        'Employment resources',
      ],
      bn: [
        'কর্মজীবন নির্দেশিকা',
        'চাকরির সুযোগ',
        'দক্ষতা উন্নয়ন',
        'প্রশিক্ষণ কর্মসূচি',
        'কর্মসংস্থান সংস্থান',
      ],
    },
    heroSlideId: 'rural-schools',
    dashboardHeading: {
      en: 'Welcome to Your Career and Employment Portal',
      bn: 'আপনার কর্মজীবন ও কর্মসংস্থান পোর্টালে স্বাগতম',
    },
    dashboardSubtitle: {
      en: 'Discover district employment notices, Haldia and Tamluk apprenticeship drives, Utkarsh Bangla skill training batches, and career counselling clinics across Purba Medinipur.',
      bn: 'জেলা এমপ্লয়মেন্ট এক্সচেঞ্জ বিজ্ঞপ্তি, হলদিয়া ও তমলুকের শিক্ষানবিশি সুযোগ, উৎকর্ষ বাংলা দক্ষতা প্রশিক্ষণ ব্যাচ এবং কর্মজীবন পরামর্শ শিবিরের তথ্য জানুন।',
    },
    quickActions: [
      {
        id: 'job-explore',
        label: { en: 'Explore Jobs', bn: 'চাকরির সুযোগ দেখুন' },
        icon: 'work',
        variant: 'primary',
        target: { route: 'knowledge-opportunities', category: 'jobs' },
      },
      {
        id: 'job-training',
        label: { en: 'Find Training', bn: 'প্রশিক্ষণ খুঁজুন' },
        icon: 'handyman',
        variant: 'secondary',
        target: { route: 'knowledge-opportunities', category: 'jobs' },
      },
    ],
    servicesHeading: {
      en: 'Career, Training & Employment Support',
      bn: 'কর্মজীবন, প্রশিক্ষণ ও কর্মসংস্থান সহায়তা',
    },
    servicesSubtitle: {
      en: 'Verified pathways to build industry-ready skills and apply for local and regional openings.',
      bn: 'কর্মদক্ষতা গড়ে তোলা এবং স্থানীয় ও আঞ্চলিক চাকরিতে আবেদনের যাচাইকৃত নির্দেশিকা।',
    },
    services: [
      {
        id: 'jb-openings',
        title: { en: 'Job & Apprenticeship Opportunities', bn: 'চাকরি ও শিক্ষানবিশি সুযোগ' },
        description: {
          en: 'District Employment Exchange notices and Haldia industrial/port ITI & diploma apprenticeships.',
          bn: 'জেলা এমপ্লয়মেন্ট এক্সচেঞ্জ বিজ্ঞপ্তি এবং হলদিয়া শিল্প ও বন্দর আইটিআই ও ডিপ্লোমা শিক্ষানবিশি।',
        },
        icon: 'work',
        ctaLabel: { en: 'View Listings', bn: 'সুযোগ দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'jobs' },
      },
      {
        id: 'jb-counselling',
        title: { en: 'Career Guidance & Application Help', bn: 'কর্মজীবন পরামর্শ ও আবেদন সহায়তা' },
        description: {
          en: 'Bi-weekly resume reviews, interview preparation, and competitive exam orientation clinics.',
          bn: 'পাক্ষিক জীবনপঞ্জি পর্যালোচনা, সাক্ষাৎকার প্রস্তুতি এবং প্রতিযোগিতামূলক পরীক্ষার দিকনির্দেশনা।',
        },
        icon: 'assignment_ind',
        ctaLabel: { en: 'View Clinics', bn: 'পরামর্শ শিবির দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'jobs' },
      },
      {
        id: 'jb-skills',
        title: { en: 'Utkarsh Bangla Skill Programmes', bn: 'উৎকর্ষ বাংলা দক্ষতা কর্মসূচি' },
        description: {
          en: 'Short-term certified courses in electrical work, solar maintenance, tailoring, and data entry.',
          bn: 'বৈদ্যুতিক কাজ, সৌর রক্ষণাবেক্ষণ, সেলাই ও ডেটা এন্ট্রি বিষয়ে শংসাপত্রপ্রাপ্ত স্বল্পমেয়াদি কোর্স।',
        },
        icon: 'handyman',
        ctaLabel: { en: 'Explore Courses', bn: 'কোর্স দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'jobs' },
      },
      {
        id: 'jb-schemes',
        title: { en: 'Government Employment Schemes', bn: 'সরকারি কর্মসংস্থান প্রকল্প' },
        description: {
          en: 'Guidance on state youth employment support, skill stipends, and block facilitation desks.',
          bn: 'রাজ্য যুব কর্মসংস্থান সহায়তা, দক্ষতা বৃত্তি এবং ব্লক সহায়তা ডেস্কের নির্দেশিকা।',
        },
        icon: 'policy',
        ctaLabel: { en: 'Check Schemes', bn: 'প্রকল্প দেখুন' },
        target: { route: 'knowledge-opportunities' },
      },
      {
        id: 'jb-learning',
        title: { en: 'Relevant Learning & Digital Literacy', bn: 'প্রাসঙ্গিক শিক্ষা ও ডিজিটাল সাক্ষরতা' },
        description: {
          en: 'Weekly digital skills, spreadsheet training, and online application workshops at BDO desks.',
          bn: 'বিডিও সহায়তা ডেস্কে সাপ্তাহিক ডিজিটাল দক্ষতা, স্প্রেডশিট প্রশিক্ষণ ও অনলাইন আবেদন কর্মশালা।',
        },
        icon: 'menu_book',
        ctaLabel: { en: 'Open Resources', bn: 'সংস্থান দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'jobs' },
      },
      {
        id: 'jb-community',
        title: { en: 'Share Local Employment Needs', bn: 'স্থানীয় কর্মসংস্থান সমস্যা জানান' },
        description: {
          en: 'Report local skill gaps or training access barriers in your block to inform district planning.',
          bn: 'আপনার ব্লকে প্রশিক্ষণের অভাব বা কর্মসংস্থান সংক্রান্ত সমস্যার কথা জানান।',
        },
        icon: 'campaign',
        ctaLabel: { en: 'Report a Need', bn: 'প্রয়োজন জানান' },
        target: { route: 'community-problems', category: 'Employment' },
      },
    ],
    featureSection: {
      eyebrow: { en: 'Employment Readiness', bn: 'কর্মসংস্থান প্রস্তুতি' },
      heading: { en: 'Bridge Your Skills to Local Opportunities', bn: 'দক্ষতা বাড়িয়ে স্থানীয় কর্মসংস্থানের সাথে যুক্ত হোন' },
      description: {
        en: 'Explore certified vocational batches across Tamluk, Haldia, and Egra, prepare stronger job applications through subdivision youth counselling clinics, and discover local freelance or technical openings.',
        bn: 'তমলুক, হলদিয়া ও এগরায় শংসাপত্রপ্রাপ্ত বৃত্তিমূলক ব্যাচ খুঁজুন, মহকুমা যুব পরামর্শ শিবিরের মাধ্যমে চাকরির আবেদন প্রস্তুত করুন এবং স্থানীয় কারিগরি ও ফ্রিল্যান্স কাজের সুযোগ জানুন।',
      },
      points: {
        en: [
          'Updated weekly employment exchange and apprenticeship notices',
          'Certified PBSSD / Utkarsh Bangla training centres across Purba Medinipur',
          'Open digital & technical freelancing listings for independent earners',
        ],
        bn: [
          'সাপ্তাহিক হালনাগাদ এমপ্লয়মেন্ট এক্সচেঞ্জ ও শিক্ষানবিশি বিজ্ঞপ্তি',
          'পূর্ব মেদিনীপুর জুড়ে অনুমোদিত পিবিএসএসডি / উৎকর্ষ বাংলা প্রশিক্ষণ কেন্দ্র',
          'স্বনির্ভর কর্মীদের জন্য স্থানীয় ডিজিটাল ও কারিগরি ফ্রিল্যান্সিং তালিকা',
        ],
      },
      primaryAction: {
        id: 'jb-feat-jobs',
        label: { en: 'Browse Jobs & Training', bn: 'চাকরি ও প্রশিক্ষণ দেখুন' },
        icon: 'arrow_forward',
        variant: 'primary',
        target: { route: 'knowledge-opportunities', category: 'jobs' },
      },
      secondaryAction: {
        id: 'jb-feat-freelance',
        label: { en: 'Explore Local Freelancing', bn: 'স্থানীয় ফ্রিল্যান্সিং দেখুন' },
        icon: 'laptop_mac',
        variant: 'secondary',
        target: { route: 'knowledge-opportunities', category: 'freelancing' },
      },
    },
    priorityKnowledgeIds: ['jobs-career', 'skills-training', 'freelancing'],
    knowledgeCategorySlug: 'jobs',
    priorityChallengeCategories: ['Local Business', 'Agriculture'],
    defaultProblemCategory: 'Employment',
  },
  {
    id: 'freelancer',
    name: {
      en: 'Freelancer',
      bn: 'ফ্রিল্যান্সার',
    },
    shortName: {
      en: 'Freelancer',
      bn: 'ফ্রিল্যান্সার',
    },
    icon: 'laptop_mac',
    iconBg: 'bg-secondary-container',
    iconColor: 'text-secondary',
    accentBar: 'bg-secondary',
    modalHighlights: {
      en: [
        'Freelancing opportunities',
        'Skill development',
        'Project opportunities',
        'Client and market connections',
        'Professional growth resources',
      ],
      bn: [
        'ফ্রিল্যান্সিং কাজের সুযোগ',
        'দক্ষতা উন্নয়ন',
        'প্রকল্পে কাজের সুযোগ',
        'ক্রেতা ও বাজার সংযোগ',
        'পেশাগত উন্নয়নের সংস্থান',
      ],
    },
    heroSlideId: 'village-artisans',
    dashboardHeading: {
      en: 'Welcome to Your Freelance Opportunity Portal',
      bn: 'আপনার ফ্রিল্যান্সিং সুযোগ পোর্টালে স্বাগতম',
    },
    dashboardSubtitle: {
      en: 'Discover local digital documentation, bilingual translation, catalogue design, and web support assignments across Purba Medinipur while building your portfolio and skills.',
      bn: 'পূর্ব মেদিনীপুর জুড়ে স্থানীয় ডিজিটাল নথিপত্র, দ্বিভাষিক অনুবাদ, ক্যাটালগ ডিজাইন এবং ওয়েব সহায়তার কাজ খুঁজুন এবং আপনার পোর্টফোলিও ও দক্ষতা সমৃদ্ধ করুন।',
    },
    quickActions: [
      {
        id: 'fl-explore-work',
        label: { en: 'Explore Freelance Work', bn: 'ফ্রিল্যান্সিং কাজ দেখুন' },
        icon: 'laptop_mac',
        variant: 'primary',
        target: { route: 'knowledge-opportunities', category: 'freelancing' },
      },
      {
        id: 'fl-challenges',
        label: { en: 'Local Project Needs', bn: 'স্থানীয় প্রকল্পের প্রয়োজন' },
        icon: 'hub',
        variant: 'secondary',
        target: { route: 'student-challenges' },
      },
    ],
    servicesHeading: {
      en: 'Freelancing & Independent Work Resources',
      bn: 'ফ্রিল্যান্সিং ও স্বাধীন কাজের সংস্থান',
    },
    servicesSubtitle: {
      en: 'Connect your digital, creative, or technical skills with local businesses, SHGs, schools, and community needs.',
      bn: 'আপনার ডিজিটাল, সৃজনশীল বা কারিগরি দক্ষতাকে স্থানীয় ব্যবসা, স্বনির্ভর গোষ্ঠী ও বিদ্যালয়ের প্রয়োজনের সাথে যুক্ত করুন।',
    },
    services: [
      {
        id: 'fl-listings',
        title: { en: 'Local Freelance Project Opportunities', bn: 'স্থানীয় ফ্রিল্যান্স প্রকল্পের সুযোগ' },
        description: {
          en: 'Bilingual translation, SHG product photography, catalogue digitisation, and web support assignments.',
          bn: 'দ্বিভাষিক অনুবাদ, স্বনির্ভর গোষ্ঠীর পণ্যের ফটোগ্রাফি, ক্যাটালগ ডিজিটাইজেশন ও ওয়েব সহায়তা।',
        },
        icon: 'laptop_mac',
        ctaLabel: { en: 'View Local Listings', bn: 'স্থানীয় তালিকা দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'freelancing' },
      },
      {
        id: 'fl-skills',
        title: { en: 'Skill Development & Digital Workshops', bn: 'দক্ষতা উন্নয়ন ও ডিজিটাল কর্মশালা' },
        description: {
          en: 'Upgrade digital literacy, data entry, GIS mapping, and office software proficiency locally.',
          bn: 'স্থানীয়ভাবে ডিজিটাল সাক্ষরতা, ডেটা এন্ট্রি, জিআইএস মানচিত্র ও সফটওয়্যার দক্ষতা বাড়ান।',
        },
        icon: 'handyman',
        ctaLabel: { en: 'Explore Workshops', bn: 'কর্মশালা দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'jobs' },
      },
      {
        id: 'fl-clients',
        title: { en: 'Local Artisan & SHG Client Connections', bn: 'স্থানীয় শিল্পী ও স্বনির্ভর গোষ্ঠী সংযোগ' },
        description: {
          en: 'Help Sabang madur weavers, food processors, and small enterprises build digital catalogues and branding.',
          bn: 'সবং মাদুর শিল্পী, খাদ্য প্রক্রিয়াকরণকারী ও ক্ষুদ্র ব্যবসায়ীদের ডিজিটাল ক্যাটালগ ও ব্র্যান্ডিংয়ে সহায়তা করুন।',
        },
        icon: 'storefront',
        ctaLabel: { en: 'Explore Market Challenge', bn: 'বাজার চ্যালেঞ্জ দেখুন' },
        target: { route: 'challenge-detail', challengeId: 'market' },
      },
      {
        id: 'fl-portfolio',
        title: { en: 'Portfolio & Professional Learning', bn: 'পোর্টফোলিও ও পেশাগত শিক্ষা' },
        description: {
          en: 'Build real district case studies by solving verified local digital and documentation challenges.',
          bn: 'যাচাইকৃত স্থানীয় ডিজিটাল ও নথিপত্রের সমস্যার সমাধান করে বাস্তব পোর্টফোলিও তৈরি করুন।',
        },
        icon: 'work_history',
        ctaLabel: { en: 'Browse Challenges', bn: 'চ্যালেঞ্জ দেখুন' },
        target: { route: 'student-challenges' },
      },
      {
        id: 'fl-enterprise',
        title: { en: 'Self-Employment & MSME Registration', bn: 'স্বনির্ভর উদ্যোগ ও এমএসএমই নিবন্ধন' },
        description: {
          en: 'Guidance on Udyam registration and local business compliance for independent service providers.',
          bn: 'স্বাধীন পরিষেবা প্রদানকারীদের জন্য উদ্যম নিবন্ধন ও স্থানীয় ব্যবসায়িক নির্দেশিকা।',
        },
        icon: 'badge',
        ctaLabel: { en: 'View Business Help', bn: 'ব্যবসায়িক সহায়তা দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'business' },
      },
      {
        id: 'fl-report',
        title: { en: 'Share Local Digital Needs', bn: 'স্থানীয় ডিজিটাল সমস্যার কথা জানান' },
        description: {
          en: 'Suggest community digitisation or connectivity gaps in your block for district review.',
          bn: 'আপনার ব্লকের ডিজিটাইজেশন বা সংযোগ সংক্রান্ত সমস্যার কথা জেলা পর্যালোচনার জন্য জানান।',
        },
        icon: 'edit_note',
        ctaLabel: { en: 'Report a Need', bn: 'সমস্যা জানান' },
        target: { route: 'community-problems', category: 'Local Business' },
      },
    ],
    featureSection: {
      eyebrow: { en: 'Local Digital Economy', bn: 'স্থানীয় ডিজিটাল অর্থনীতি' },
      heading: { en: 'Connect Your Skills With Local District Projects', bn: 'আপনার দক্ষতাকে জেলার স্থানীয় প্রকল্পের সাথে যুক্ত করুন' },
      description: {
        en: 'Artisan clusters, women self-help groups, rural schools, and local enterprises across Purba Medinipur need practical design, Bengali–English translation, product photography, and technical support.',
        bn: 'পূর্ব মেদিনীপুরের শিল্পী ক্লাস্টার, মহিলা স্বনির্ভর গোষ্ঠী, গ্রামীণ বিদ্যালয় ও স্থানীয় উদ্যোগগুলির ব্যবহারিক ডিজাইন, বাংলা–ইংরেজি অনুবাদ, পণ্যের ফটোগ্রাফি এবং কারিগরি সহায়তার প্রয়োজন রয়েছে।',
      },
      points: {
        en: [
          'Verified local listings via the District MSME, SHG, and e-Governance desks',
          'Real-world portfolio building through community market-access projects',
          'Access to local vocational and financial literacy workshops',
        ],
        bn: [
          'জেলা এমএসএমই, স্বনির্ভর গোষ্ঠী এবং ই-গভর্ন্যান্স ডেস্কের যাচাইকৃত স্থানীয় তালিকা',
          'কমিউনিটি বাজার-সংযোগ প্রকল্পের মাধ্যমে বাস্তব পোর্টফোলিও গঠনের সুযোগ',
          'স্থানীয় বৃত্তিমূলক ও আর্থিক সাক্ষরতা কর্মশালায় অংশগ্রহণ',
        ],
      },
      primaryAction: {
        id: 'fl-feat-listings',
        label: { en: 'View Freelancing Opportunities', bn: 'ফ্রিল্যান্সিং সুযোগ দেখুন' },
        icon: 'arrow_forward',
        variant: 'primary',
        target: { route: 'knowledge-opportunities', category: 'freelancing' },
      },
      secondaryAction: {
        id: 'fl-feat-market',
        label: { en: 'See Market Access Challenge', bn: 'বাজার সংযোগ চ্যালেঞ্জ দেখুন' },
        icon: 'storefront',
        variant: 'secondary',
        target: { route: 'challenge-detail', challengeId: 'market' },
      },
    },
    priorityKnowledgeIds: ['freelancing', 'skills-training', 'markets-business'],
    knowledgeCategorySlug: 'freelancing',
    priorityChallengeCategories: ['Local Business'],
    defaultProblemCategory: 'Employment',
  },
  {
    id: 'woman',
    name: {
      en: 'Woman / Women’s Livelihood Group',
      bn: 'মহিলা ও স্বনির্ভর গোষ্ঠী',
    },
    shortName: {
      en: 'Women’s Livelihood Group',
      bn: 'মহিলা ও স্বনির্ভর গোষ্ঠী',
    },
    icon: 'groups',
    iconBg: 'bg-gov-green-container',
    iconColor: 'text-gov-green',
    accentBar: 'bg-gov-green',
    modalHighlights: {
      en: [
        'Livelihood opportunities',
        'Training programmes',
        'Self-help group resources',
        'Financial assistance information',
        'Entrepreneurship support',
      ],
      bn: [
        'জীবিকার সুযোগ',
        'প্রশিক্ষণ কর্মসূচি',
        'স্বনির্ভর গোষ্ঠী সংস্থান',
        'আর্থিক সহায়তা তথ্য',
        'উদ্যোগ গঠনের সহায়তা',
      ],
    },
    heroSlideId: 'village-artisans',
    dashboardHeading: {
      en: 'Welcome to Your Women’s Livelihood Portal',
      bn: 'আপনার মহিলা জীবিকা ও স্বনির্ভরতা পোর্টালে স্বাগতম',
    },
    dashboardSubtitle: {
      en: 'Explore Self-Help Group (SHG) resources, Anandadhara credit linkage guidance, skill training, financial literacy workshops, district craft fairs, and share livelihood challenges.',
      bn: 'স্বনির্ভর গোষ্ঠীর সংস্থান, আনন্দধারা ঋণ সংযোগ নির্দেশিকা, দক্ষতা প্রশিক্ষণ, আর্থিক সাক্ষরতা কর্মশালা, জেলা হস্তশিল্প মেলা এবং জীবিকা সংক্রান্ত সহায়তার তথ্য পান।',
    },
    quickActions: [
      {
        id: 'wm-resources',
        label: { en: 'SHG & Livelihood Resources', bn: 'স্বনির্ভর গোষ্ঠী ও জীবিকা সংস্থান' },
        icon: 'groups',
        variant: 'primary',
        target: { route: 'knowledge-opportunities', category: 'women' },
      },
      {
        id: 'wm-report',
        label: { en: 'Report a Livelihood Need', bn: 'জীবিকা সংক্রান্ত সমস্যা জানান' },
        icon: 'campaign',
        variant: 'secondary',
        target: { route: 'community-problems', category: 'Women’s Livelihoods' },
      },
    ],
    servicesHeading: {
      en: 'Women’s Livelihood & SHG Services',
      bn: 'মহিলা জীবিকা ও স্বনির্ভর গোষ্ঠী পরিষেবা',
    },
    servicesSubtitle: {
      en: 'Dedicated training, financial assistance guidance, and market linkages for women and SHG collectives.',
      bn: 'মহিলা ও স্বনির্ভর গোষ্ঠীগুলির জন্য নির্দিষ্ট প্রশিক্ষণ, আর্থিক সহায়তা নির্দেশিকা এবং বাজার সংযোগ।',
    },
    services: [
      {
        id: 'wm-shg',
        title: { en: 'Self-Help Group (SHG) Resources', bn: 'স্বনির্ভর গোষ্ঠী (এসএইচজি) সংস্থান' },
        description: {
          en: 'Anandadhara micro-enterprise templates, group cash-flow guides, and DRDC facilitation contacts.',
          bn: 'আনন্দধারা ক্ষুদ্র উদ্যোগ কাঠামো, গোষ্ঠীর আয়-ব্যয়ের হিসাব নির্দেশিকা এবং ডিআরডিসি সহায়তা।',
        },
        icon: 'groups',
        ctaLabel: { en: 'Open SHG Guides', bn: 'এসএইচজি নির্দেশিকা দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'women' },
      },
      {
        id: 'wm-training',
        title: { en: 'Training & Skill Development', bn: 'প্রশিক্ষণ ও দক্ষতা উন্নয়ন' },
        description: {
          en: 'Certified tailoring, food processing, handicrafts, and digital literacy batches across blocks.',
          bn: 'ব্লক-স্তরে শংসাপত্রপ্রাপ্ত সেলাই, খাদ্য প্রক্রিয়াকরণ, হস্তশিল্প ও ডিজিটাল সাক্ষরতা প্রশিক্ষণ।',
        },
        icon: 'handyman',
        ctaLabel: { en: 'Find Training', bn: 'প্রশিক্ষণ খুঁজুন' },
        target: { route: 'knowledge-opportunities', category: 'women' },
      },
      {
        id: 'wm-schemes',
        title: { en: 'Government Assistance & Financial Literacy', bn: 'সরকারি সহায়তা ও আর্থিক সাক্ষরতা' },
        description: {
          en: 'Guidance on women welfare schemes, bank credit linkage checklists, and safe UPI/digital banking.',
          bn: 'মহিলা কল্যাণ প্রকল্প, ব্যাঙ্ক ঋণ সংযোগের নথিপত্র এবং নিরাপদ ডিজিটাল ব্যাঙ্কিং নির্দেশিকা।',
        },
        icon: 'policy',
        ctaLabel: { en: 'View Schemes', bn: 'প্রকল্প দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'women' },
      },
      {
        id: 'wm-markets',
        title: { en: 'Market Connections & Craft Fairs', bn: 'বাজার সংযোগ ও হস্তশিল্প মেলা' },
        description: {
          en: 'Sabla Mela schedules, Sabang madur & Tamluk handicraft buyer linkages, and emporium onboarding.',
          bn: 'সবলা মেলার সময়সূচি, সবং মাদুর ও তমলুক হস্তশিল্পের ক্রেতা সংযোগ এবং বিপণি অন্তর্ভুক্তি।',
        },
        icon: 'storefront',
        ctaLabel: { en: 'Explore Markets', bn: 'বাজার দেখুন' },
        target: { route: 'challenge-detail', challengeId: 'market' },
      },
      {
        id: 'wm-enterprise',
        title: { en: 'Women Entrepreneurship Support', bn: 'মহিলা উদ্যোক্তা সহায়তা' },
        description: {
          en: 'Packaging, grading, pricing checklists, and micro-enterprise mentorship for women-led groups.',
          bn: 'মহিলা পরিচালিত গোষ্ঠীগুলির জন্য প্যাকেজিং, গ্রেডিং, মূল্য নির্ধারণ ও ক্ষুদ্র উদ্যোগ পরামর্শ।',
        },
        icon: 'lightbulb',
        ctaLabel: { en: 'View Toolkits', bn: 'টুলকিট দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'women' },
      },
      {
        id: 'wm-report',
        title: { en: 'Report a Community or SHG Challenge', bn: 'কমিউনিটি বা স্বনির্ভর গোষ্ঠীর সমস্যা জানান' },
        description: {
          en: 'Share packaging, raw material, or market-access barriers so verified needs receive practical support.',
          bn: 'প্যাকেজিং, কাঁচামাল বা বাজার সংযোগের বাধা জানান যাতে যাচাইকৃত সমস্যায় ব্যবহারিক সহায়তা মেলে।',
        },
        icon: 'campaign',
        ctaLabel: { en: 'Submit Report', bn: 'প্রতিবেদন জমা দিন' },
        target: { route: 'community-problems', category: 'Women’s Livelihoods' },
      },
    ],
    featureSection: {
      eyebrow: { en: 'SHG & Artisan Empowerment', bn: 'স্বনির্ভর গোষ্ঠী ও শিল্পী ক্ষমতায়ন' },
      heading: { en: 'Expand Your Livelihood & Market Reach', bn: 'আপনার জীবিকা ও বাজারের পরিধি বাড়ান' },
      description: {
        en: 'Discover how Tamluk and Sabang women self-help groups are partnering with student teams on moisture-safe packaging, product grading, and digital buyer catalogues — or share a challenge from your own SHG cluster.',
        bn: 'তমলুক ও সবং-এর মহিলা স্বনির্ভর গোষ্ঠীগুলি কীভাবে ছাত্র-দলগুলির সাথে আর্দ্রতা-নিরোধক প্যাকেজিং, পণ্যের মান নির্ধারণ এবং ডিজিটাল ক্রেতা ক্যাটালগে কাজ করছে তা দেখুন অথবা আপনার গোষ্ঠীর সমস্যার কথা জানান।',
      },
      points: {
        en: [
          'Anandadhara SHG micro-enterprise cash-flow & bank credit linkage checklists',
          'Sabla Mela, district haats, and state craft emporium buyer directories',
          'Confidential problem reporting in Bengali or English via text or voice',
        ],
        bn: [
          'আনন্দধারা স্বনির্ভর গোষ্ঠী ক্ষুদ্র উদ্যোগ ও ব্যাঙ্ক ঋণ সংযোগের সহজ নির্দেশিকা',
          'সবলা মেলা, জেলা হাট এবং রাজ্য হস্তশিল্প বিপণির ক্রেতা নির্দেশিকা',
          'লেখা বা ভয়েসের মাধ্যমে বাংলা বা ইংরেজিতে গোপনীয়ভাবে সমস্যা জানানো',
        ],
      },
      primaryAction: {
        id: 'wm-feat-resources',
        label: { en: 'Explore Women’s Resources', bn: 'মহিলা সংস্থান দেখুন' },
        icon: 'arrow_forward',
        variant: 'primary',
        target: { route: 'knowledge-opportunities', category: 'women' },
      },
      secondaryAction: {
        id: 'wm-feat-market',
        label: { en: 'View Local Product Challenge', bn: 'স্থানীয় পণ্যের চ্যালেঞ্জ দেখুন' },
        icon: 'storefront',
        variant: 'secondary',
        target: { route: 'challenge-detail', challengeId: 'market' },
      },
    },
    priorityKnowledgeIds: ['entrepreneurship-resources', 'markets-business', 'skills-training'],
    knowledgeCategorySlug: 'women',
    priorityChallengeCategories: ['Local Business'],
    defaultProblemCategory: 'Women’s Livelihoods',
  },
  {
    id: 'entrepreneur',
    name: {
      en: 'Entrepreneur / Local Business Owner',
      bn: 'উদ্যোক্তা ও স্থানীয় ব্যবসা',
    },
    shortName: {
      en: 'Entrepreneur / Local Business',
      bn: 'উদ্যোক্তা ও স্থানীয় ব্যবসা',
    },
    icon: 'storefront',
    iconBg: 'bg-primary-container',
    iconColor: 'text-primary',
    accentBar: 'bg-primary',
    modalHighlights: {
      en: [
        'Business guidance',
        'Government schemes',
        'Market connections',
        'Business development resources',
        'Local entrepreneurship opportunities',
      ],
      bn: [
        'ব্যবসায়িক নির্দেশিকা',
        'সরকারি প্রকল্প',
        'বাজার সংযোগ',
        'ব্যবসা উন্নয়ন সংস্থান',
        'স্থানীয় উদ্যোগের সুযোগ',
      ],
    },
    heroSlideId: 'village-artisans',
    dashboardHeading: {
      en: 'Welcome to Your Business Support Portal',
      bn: 'আপনার ব্যবসায়িক সহায়তা পোর্টালে স্বাগতম',
    },
    dashboardSubtitle: {
      en: 'Access Udyam MSME registration help, Karma Sathi & Bhabishyat Credit Card facilitation, regional market linkages, local product promotion, and student-supported business problem solving.',
      bn: 'উদ্যম এমএসএমই নিবন্ধন সহায়তা, কর্মসাথী ও ভবিষ্যৎ ক্রেডিট কার্ড নির্দেশিকা, আঞ্চলিক বাজার সংযোগ, স্থানীয় পণ্যের প্রচার এবং ছাত্র-সমর্থিত ব্যবসায়িক সমস্যার সমাধান খুঁজুন।',
    },
    quickActions: [
      {
        id: 'biz-support',
        label: { en: 'Business Support', bn: 'ব্যবসায়িক সহায়তা' },
        icon: 'storefront',
        variant: 'primary',
        target: { route: 'knowledge-opportunities', category: 'business' },
      },
      {
        id: 'biz-markets',
        label: { en: 'Explore Markets', bn: 'বাজার সংযোগ দেখুন' },
        icon: 'local_mall',
        variant: 'secondary',
        target: { route: 'challenge-detail', challengeId: 'market' },
      },
    ],
    servicesHeading: {
      en: 'Enterprise Development & Market Services',
      bn: 'উদ্যোগ উন্নয়ন ও বাজার পরিষেবা',
    },
    servicesSubtitle: {
      en: 'Practical district resources to register, finance, package, and scale local businesses across Purba Medinipur.',
      bn: 'পূর্ব মেদিনীপুর জুড়ে স্থানীয় ব্যবসা নিবন্ধন, অর্থায়ন, প্যাকেজিং ও সম্প্রসারণের ব্যবহারিক জেলা সংস্থান।',
    },
    services: [
      {
        id: 'bz-guidance',
        title: { en: 'MSME Registration & Compliance Help', bn: 'এমএসএমই নিবন্ধন ও অনুমোদন সহায়তা' },
        description: {
          en: 'Step-by-step Udyam MSME registration and FSSAI compliance guidance via DIC Tamluk.',
          bn: 'ডিআইসি তমলুকের মাধ্যমে ধাপে ধাপে উদ্যম এমএসএমই নিবন্ধন ও এফএসএসএআই অনুমোদন নির্দেশিকা।',
        },
        icon: 'business_center',
        ctaLabel: { en: 'View DIC Guidance', bn: 'ডিআইসি নির্দেশিকা দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'business' },
      },
      {
        id: 'bz-schemes',
        title: { en: 'Credit & Government Schemes', bn: 'ঋণ ও সরকারি প্রকল্প' },
        description: {
          en: 'Karma Sathi & Bhabishyat Credit Card eligibility, DPR templates, and block screening schedules.',
          bn: 'কর্মসাথী ও ভবিষ্যৎ ক্রেডিট কার্ডের যোগ্যতা, প্রকল্প প্রতিবেদন কাঠামো ও ব্লক যাচাইকরণ সময়সূচি।',
        },
        icon: 'policy',
        ctaLabel: { en: 'Explore Schemes', bn: 'প্রকল্প দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'business' },
      },
      {
        id: 'bz-markets',
        title: { en: 'Market Opportunities & Local Promotion', bn: 'বাজার সুযোগ ও স্থানীয় পণ্য প্রচার' },
        description: {
          en: 'District haats, craft fairs, cooperative buyer directories, and regional buyer discovery.',
          bn: 'জেলা হাট, হস্তশিল্প মেলা, সমবায় ক্রেতা নির্দেশিকা এবং আঞ্চলিক ক্রেতা সংযোগ।',
        },
        icon: 'storefront',
        ctaLabel: { en: 'Explore Markets', bn: 'বাজার দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'business' },
      },
      {
        id: 'bz-training',
        title: { en: 'Business Training & Toolkits', bn: 'ব্যবসায়িক প্রশিক্ষণ ও টুলকিট' },
        description: {
          en: 'Micro-enterprise planning templates, cash-flow guides, and digital payment safety workshops.',
          bn: 'ক্ষুদ্র উদ্যোগ পরিকল্পনার কাঠামো, আয়-ব্যয়ের নির্দেশিকা এবং ডিজিটাল পেমেন্ট নিরাপত্তা কর্মশালা।',
        },
        icon: 'lightbulb',
        ctaLabel: { en: 'Open Toolkits', bn: 'টুলকিট দেখুন' },
        target: { route: 'knowledge-opportunities', category: 'business' },
      },
      {
        id: 'bz-innovation',
        title: { en: 'Community & Student Problem-Solving', bn: 'কমিউনিটি ও ছাত্র সমস্যা-সমাধান' },
        description: {
          en: 'Partner with local student teams working on packaging, cataloguing, and supply-chain improvements.',
          bn: 'প্যাকেজিং, ক্যাটালগ তৈরি ও সরবরাহ-শৃঙ্খল উন্নয়নে কাজ করা স্থানীয় ছাত্র-দলগুলির সাথে যুক্ত হোন।',
        },
        icon: 'emoji_objects',
        ctaLabel: { en: 'View Challenges', bn: 'চ্যালেঞ্জ দেখুন' },
        target: { route: 'challenge-detail', challengeId: 'market' },
      },
      {
        id: 'bz-report',
        title: { en: 'Report a Local Business Bottleneck', bn: 'স্থানীয় ব্যবসায়িক সমস্যা জানান' },
        description: {
          en: 'Submit shared packaging, logistics, or market-linkage challenges for community verification.',
          bn: 'প্যাকেজিং, পরিবহন বা বাজার সংযোগের যৌথ সমস্যার কথা কমিউনিটি যাচাইকরণের জন্য জানান।',
        },
        icon: 'campaign',
        ctaLabel: { en: 'Report a Problem', bn: 'সমস্যা জানান' },
        target: { route: 'community-problems', category: 'Local Business' },
      },
    ],
    featureSection: {
      eyebrow: { en: 'Local Enterprise Growth', bn: 'স্থানীয় উদ্যোগ উন্নয়ন' },
      heading: { en: 'Take Local Products to Wider Markets', bn: 'স্থানীয় পণ্যকে বৃহত্তর বাজারে পৌঁছে দিন' },
      description: {
        en: 'Access DIC facilitation resources, connect with student teams designing moisture-safe packaging and digital product catalogues, or submit recurring local business challenges to the district problem registry.',
        bn: 'ডিআইসি সহায়তা সংস্থান ব্যবহার করুন, আর্দ্রতা-নিরোধক প্যাকেজিং ও ডিজিটাল পণ্যের ক্যাটালগ তৈরিকারী ছাত্র-দলগুলির সাথে যুক্ত হোন অথবা জেলা সমস্যা তালিকায় স্থানীয় ব্যবসায়িক সমস্যার কথা জানান।',
      },
      points: {
        en: [
          'Udyam MSME & FSSAI compliance checklists for food processors and local producers',
          'Karma Sathi & Bhabishyat Credit Card DPR guidance and block desks',
          'Direct link to the verified Local Product Market Access student challenge',
        ],
        bn: [
          'খাদ্য প্রক্রিয়াকরণকারী ও স্থানীয় উৎপাদকদের জন্য উদ্যম এমএসএমই ও এফএসএসএআই নির্দেশিকা',
          'কর্মসাথী ও ভবিষ্যৎ ক্রেডিট কার্ড প্রকল্প প্রতিবেদন এবং ব্লক সহায়তা ডেস্ক',
          'যাচাইকৃত স্থানীয় পণ্যের বাজার সংযোগ ছাত্র চ্যালেঞ্জের সাথে সরাসরি সংযোগ',
        ],
      },
      primaryAction: {
        id: 'bz-feat-support',
        label: { en: 'Open Business Resources', bn: 'ব্যবসায়িক সংস্থান খুলুন' },
        icon: 'arrow_forward',
        variant: 'primary',
        target: { route: 'knowledge-opportunities', category: 'business' },
      },
      secondaryAction: {
        id: 'bz-feat-report',
        label: { en: 'Report a Business Challenge', bn: 'ব্যবসায়িক সমস্যা জানান' },
        icon: 'campaign',
        variant: 'secondary',
        target: { route: 'community-problems', category: 'Local Business' },
      },
    },
    priorityKnowledgeIds: ['markets-business', 'entrepreneurship-resources', 'government-schemes'],
    knowledgeCategorySlug: 'business',
    priorityChallengeCategories: ['Local Business', 'Agriculture'],
    defaultProblemCategory: 'Local Business',
  },
  {
    id: 'officer',
    name: {
      en: 'Government / Institutional Officer',
      bn: 'সরকারি ও প্রাতিষ্ঠানিক আধিকারিক',
    },
    shortName: {
      en: 'Government / Institutional Officer',
      bn: 'সরকারি / প্রাতিষ্ঠানিক আধিকারিক',
    },
    icon: 'account_balance',
    iconBg: 'bg-primary-container',
    iconColor: 'text-primary',
    accentBar: 'bg-primary',
    modalHighlights: {
      en: [
        'Community needs overview',
        'Submitted problem reports',
        'School–Village programme information',
        'Institutional coordination',
        'Relevant administrative resources',
      ],
      bn: [
        'কমিউনিটি চাহিদার সংক্ষিপ্ত বিবরণ',
        'জমা পড়া সমস্যার প্রতিবেদন',
        'স্কুল–ভিলেজ প্রোগ্রাম তথ্য',
        'প্রাতিষ্ঠানিক সমন্বয়',
        'প্রাসঙ্গিক প্রশাসনিক সংস্থান',
      ],
    },
    heroSlideId: 'purba-landscape',
    dashboardHeading: {
      en: 'Community Coordination Portal',
      bn: 'কমিউনিটি সমন্বয় পোর্টাল',
    },
    dashboardSubtitle: {
      en: 'Public-facing coordination view of anonymised district community needs, verified student challenges, School–Village Programme adoption hubs, and institutional reference directories.',
      bn: 'নামবিহীন জেলা কমিউনিটি চাহিদা, যাচাইকৃত ছাত্র চ্যালেঞ্জ, স্কুল–ভিলেজ প্রোগ্রাম সমন্বয় কেন্দ্র এবং প্রাতিষ্ঠানিক তথ্য নির্দেশিকার সর্বজনীন সমন্বয় পোর্টাল।',
    },
    quickActions: [
      {
        id: 'off-reports',
        label: { en: 'View Public Reports', bn: 'সর্বজনীন প্রতিবেদন দেখুন' },
        icon: 'assignment',
        variant: 'primary',
        target: { route: 'community-problems' },
      },
      {
        id: 'off-school-village',
        label: { en: 'School–Village Coordination', bn: 'স্কুল–ভিলেজ সমন্বয়' },
        icon: 'account_balance',
        variant: 'secondary',
        target: { route: 'home', section: 'school-village' },
      },
    ],
    servicesHeading: {
      en: 'Public Coordination & Institutional Reference',
      bn: 'সর্বজনীন সমন্বয় ও প্রাতিষ্ঠানিক তথ্য',
    },
    servicesSubtitle: {
      en: 'Read-only public overview of district problem-solving pipelines, participating institutions, and citizen scheme directories.',
      bn: 'জেলার সমস্যা-সমাধান প্রক্রিয়া, অংশগ্রহণকারী প্রতিষ্ঠান এবং নাগরিক প্রকল্প নির্দেশিকার সর্বজনীন বিবরণ।',
    },
    services: [
      {
        id: 'of-overview',
        title: { en: 'Community Needs Overview', bn: 'কমিউনিটি চাহিদার সংক্ষিপ্ত বিবরণ' },
        description: {
          en: 'Review anonymised summaries of reported village challenges grouped by status across Purba Medinipur.',
          bn: 'পূর্ব মেদিনীপুর জুড়ে জমা পড়া গ্রামীণ সমস্যার নামবিহীন সারসংক্ষেপ অবস্থা অনুযায়ী দেখুন।',
        },
        icon: 'analytics',
        ctaLabel: { en: 'Open Public Registry', bn: 'সর্বজনীন তালিকা দেখুন' },
        target: { route: 'community-problems' },
      },
      {
        id: 'of-verified',
        title: { en: 'Verified Student Challenges', bn: 'যাচাইকৃত ছাত্র চ্যালেঞ্জ' },
        description: {
          en: 'Inspect verified community challenges currently active with polytechnic, college, and high school teams.',
          bn: 'পলিটেকনিক, মহাবিদ্যালয় ও উচ্চ বিদ্যালয়ের দলগুলির সাথে সক্রিয় যাচাইকৃত চ্যালেঞ্জগুলি দেখুন।',
        },
        icon: 'verified',
        ctaLabel: { en: 'View Marketplace', bn: 'মার্কেটপ্লেস দেখুন' },
        target: { route: 'student-challenges' },
      },
      {
        id: 'of-school',
        title: { en: 'School–Village Programme Hubs', bn: 'স্কুল–ভিলেজ প্রোগ্রাম কেন্দ্র' },
        description: {
          en: 'Understand how participating rural high schools coordinate with 4–5 neighbouring villages each.',
          bn: 'অংশগ্রহণকারী গ্রামীণ উচ্চ বিদ্যালয়গুলি কীভাবে প্রতিটি ৪–৫টি নিকটবর্তী গ্রামের সাথে সমন্বয় করে তা দেখুন।',
        },
        icon: 'school',
        ctaLabel: { en: 'View Model', bn: 'মডেল দেখুন' },
        target: { route: 'home', section: 'school-village' },
      },
      {
        id: 'of-schemes',
        title: { en: 'Departmental Scheme Directory', bn: 'বিভাগীয় প্রকল্প নির্দেশিকা' },
        description: {
          en: 'Reference list of citizen schemes, facilitation offices, and block-level guidance published on the portal.',
          bn: 'পোর্টালে প্রকাশিত নাগরিক প্রকল্প, সহায়তা দপ্তর এবং ব্লক-স্তরের নির্দেশিকার তালিকা।',
        },
        icon: 'policy',
        ctaLabel: { en: 'Browse Directory', bn: 'নির্দেশিকা দেখুন' },
        target: { route: 'knowledge-opportunities' },
      },
      {
        id: 'of-about',
        title: { en: 'Institutional Participation & Policies', bn: 'প্রাতিষ্ঠানিক অংশগ্রহণ ও নীতিমালা' },
        description: {
          en: 'Review the Needs-to-Action approach, adoption framework, accessibility statement, and privacy policy.',
          bn: 'নিডস-টু-অ্যাকশন পদ্ধতি, গ্রহণ কাঠামো, অ্যাক্সেসিবিলিটি বিবৃতি এবং গোপনীয়তা নীতি পর্যালোচনা করুন।',
        },
        icon: 'description',
        ctaLabel: { en: 'Read Overview', bn: 'বিস্তারিত পড়ুন' },
        target: { route: 'about' },
      },
      {
        id: 'of-contact',
        title: { en: 'District & Programme Coordination Contact', bn: 'জেলা ও কর্মসূচি সমন্বয় যোগাযোগ' },
        description: {
          en: 'Verified Purba Medinipur Collectorate contact details and Needs-to-Action Network coordination form.',
          bn: 'পূর্ব মেদিনীপুর জেলা শাসকের কার্যালয়ের যাচাইকৃত যোগাযোগ তথ্য এবং কর্মসূচি সমন্বয় ফর্ম।',
        },
        icon: 'contact_page',
        ctaLabel: { en: 'Open Contact Page', bn: 'যোগাযোগ পাতা খুলুন' },
        target: { route: 'contact' },
      },
    ],
    featureSection: {
      eyebrow: { en: 'Public-Facing Institutional View', bn: 'সর্বজনীন প্রাতিষ্ঠানিক পোর্টাল' },
      heading: { en: 'Anonymised Community Needs & Protected Access Notice', bn: 'নামবিহীন কমিউনিটি চাহিদা ও সুরক্ষিত অ্যাক্সেস বিজ্ঞপ্তি' },
      description: {
        en: 'This public coordination view displays only anonymised community problem summaries and verified public challenges. Sensitive citizen records, personal reporter details, moderation actions, and administrative controls are not exposed here and require authorised authentication with role-based permissions.',
        bn: 'এই সর্বজনীন সমন্বয় পোর্টালে কেবল নামবিহীন কমিউনিটি সমস্যার সারসংক্ষেপ এবং যাচাইকৃত সর্বজনীন চ্যালেঞ্জ প্রদর্শিত হয়। সংবেদনশীল নাগরিক তথ্য, অভিযোগকারীর ব্যক্তিগত বিবরণ, মডারেশন কার্যক্রম বা প্রশাসনিক নিয়ন্ত্রণ এখানে উন্মুক্ত নয় এবং এর জন্য অনুমোদিত প্রমাণীকরণ ও ভূমিকা-ভিত্তিক অনুমতি আবশ্যক।',
      },
      points: {
        en: [
          'Public view displays aggregate counts and anonymised summaries only',
          'No personal reporter phone numbers, emails, or protected records are exposed',
          'Authorised departmental authentication is required for moderation or administrative workflows',
        ],
        bn: [
          'সর্বজনীন ভিউতে কেবল সামগ্রিক সংখ্যা ও নামবিহীন সারসংক্ষেপ প্রদর্শিত হয়',
          'অভিযোগকারীর ব্যক্তিগত ফোন নম্বর, ইমেল বা সুরক্ষিত নথি প্রকাশ করা হয় না',
          'মডারেশন বা প্রশাসনিক কার্যক্রমের জন্য অনুমোদিত বিভাগীয় প্রমাণীকরণ প্রয়োজন',
        ],
      },
      primaryAction: {
        id: 'of-feat-registry',
        label: { en: 'Inspect Anonymised Reports', bn: 'নামবিহীন প্রতিবেদন দেখুন' },
        icon: 'assignment',
        variant: 'primary',
        target: { route: 'community-problems' },
      },
      secondaryAction: {
        id: 'of-feat-contact',
        label: { en: 'Coordination Contact', bn: 'সমন্বয় যোগাযোগ' },
        icon: 'contact_page',
        variant: 'secondary',
        target: { route: 'contact' },
      },
    },
    priorityKnowledgeIds: ['government-schemes', 'agricultural-guidance', 'fisheries-guidance'],
    priorityChallengeCategories: ['Agriculture', 'Fisheries', 'Local Business'],
    defaultProblemCategory: 'Community Infrastructure',
    showOfficerGovernancePanel: true,
    showProblemSnapshot: true,
  },
  {
    id: 'community',
    name: {
      en: 'Other Community Member',
      bn: 'অন্যান্য কমিউনিটি সদস্য',
    },
    shortName: {
      en: 'Community Member',
      bn: 'কমিউনিটি সদস্য',
    },
    icon: 'diversity_3',
    iconBg: 'bg-secondary-container',
    iconColor: 'text-secondary',
    accentBar: 'bg-secondary',
    modalHighlights: {
      en: [
        'Community problem reporting',
        'Local information',
        'Public resources',
        'General assistance',
      ],
      bn: [
        'কমিউনিটি সমস্যা নথিভুক্তকরণ',
        'স্থানীয় তথ্য',
        'সর্বজনীন সংস্থান',
        'সাধারণ নাগরিক সহায়তা',
      ],
    },
    heroSlideId: 'purba-landscape',
    dashboardHeading: {
      en: 'Community Information and Support Portal',
      bn: 'কমিউনিটি তথ্য ও সহায়তা পোর্টাল',
    },
    dashboardSubtitle: {
      en: 'Report local village or block challenges, browse verified public resources and citizen schemes, explore community-driven student solutions, and reach local assistance across Purba Medinipur.',
      bn: 'আপনার গ্রাম বা ব্লকের স্থানীয় সমস্যার কথা জানান, যাচাইকৃত সর্বজনীন সংস্থান ও নাগরিক প্রকল্প দেখুন, কমিউনিটি-ভিত্তিক ছাত্র সমাধান জানুন এবং সাধারণ সহায়তা পান।',
    },
    quickActions: [
      {
        id: 'cm-report',
        label: { en: 'Report a Community Problem', bn: 'কমিউনিটি সমস্যার কথা জানান' },
        icon: 'campaign',
        variant: 'primary',
        target: { route: 'community-problems' },
      },
      {
        id: 'cm-resources',
        label: { en: 'Browse Public Resources', bn: 'সর্বজনীন সংস্থান দেখুন' },
        icon: 'menu_book',
        variant: 'secondary',
        target: { route: 'knowledge-opportunities' },
      },
    ],
    servicesHeading: {
      en: 'Public Information & General Assistance',
      bn: 'সর্বজনীন তথ্য ও সাধারণ সহায়তা',
    },
    servicesSubtitle: {
      en: 'Simple starting points to report local issues, discover district schemes, and explore community initiatives.',
      bn: 'স্থানীয় সমস্যার কথা জানানো, জেলা প্রকল্প জানা এবং কমিউনিটি উদ্যোগ দেখার সহজ মাধ্যম।',
    },
    services: [
      {
        id: 'cm-srv-report',
        title: { en: 'Report a Community Problem', bn: 'কমিউনিটি সমস্যার কথা জানান' },
        description: {
          en: 'Share local infrastructure, water, livelihood, or community challenges via text or voice.',
          bn: 'স্থানীয় পরিকাঠামো, জল, জীবিকা বা কমিউনিটি সমস্যা লেখা বা ভয়েসের মাধ্যমে জানান।',
        },
        icon: 'campaign',
        ctaLabel: { en: 'Submit a Report', bn: 'প্রতিবেদন জমা দিন' },
        target: { route: 'community-problems' },
      },
      {
        id: 'cm-srv-resources',
        title: { en: 'Browse Public Resources', bn: 'সর্বজনীন সংস্থান দেখুন' },
        description: {
          en: 'Search all verified guides across schemes, training, agriculture, fisheries, jobs, and local markets.',
          bn: 'সরকারি প্রকল্প, প্রশিক্ষণ, কৃষি, মৎস্য, কর্মসংস্থান ও স্থানীয় বাজারের সমস্ত যাচাইকৃত নির্দেশিকা খুঁজুন।',
        },
        icon: 'search',
        ctaLabel: { en: 'Search Directory', bn: 'নির্দেশিকা খুঁজুন' },
        target: { route: 'knowledge-opportunities' },
      },
      {
        id: 'cm-srv-challenges',
        title: { en: 'Explore Community Solutions', bn: 'কমিউনিটি সমাধান দেখুন' },
        description: {
          en: 'See how verified local problems are being tackled by student teams and mentors across the district.',
          bn: 'জেলার ছাত্র-দল ও মেন্টররা কীভাবে যাচাইকৃত স্থানীয় সমস্যার সমাধানে কাজ করছেন তা দেখুন।',
        },
        icon: 'emoji_objects',
        ctaLabel: { en: 'View Challenges', bn: 'চ্যালেঞ্জ দেখুন' },
        target: { route: 'student-challenges' },
      },
      {
        id: 'cm-srv-school',
        title: { en: 'School–Village Programme', bn: 'স্কুল–ভিলেজ প্রোগ্রাম' },
        description: {
          en: 'Learn how rural high schools collaborate with neighbouring villages for hands-on problem solving.',
          bn: 'গ্রামীণ উচ্চ বিদ্যালয়গুলি কীভাবে নিকটবর্তী গ্রামের সাথে হাতে-কলমে সমস্যা সমাধানে কাজ করে তা জানুন।',
        },
        icon: 'school',
        ctaLabel: { en: 'Learn More', bn: 'আরও জানুন' },
        target: { route: 'home', section: 'school-village' },
      },
      {
        id: 'cm-srv-about',
        title: { en: 'About the Initiative', bn: 'উদ্যোগ সম্পর্কে জানুন' },
        description: {
          en: 'Read how the Needs-to-Action Network connects local needs to learning, schemes, and real action.',
          bn: 'নিডস-টু-অ্যাকশন নেটওয়ার্ক কীভাবে স্থানীয় প্রয়োজনকে শিক্ষা, প্রকল্প ও বাস্তব পদক্ষেপে রূপান্তর করে তা পড়ুন।',
        },
        icon: 'info',
        ctaLabel: { en: 'Read Overview', bn: 'পরিচিতি পড়ুন' },
        target: { route: 'about' },
      },
      {
        id: 'cm-srv-contact',
        title: { en: 'General Assistance & Contacts', bn: 'সাধারণ সহায়তা ও যোগাযোগ' },
        description: {
          en: 'Access verified Purba Medinipur District Collectorate contact details and platform support.',
          bn: 'পূর্ব মেদিনীপুর জেলা শাসকের কার্যালয়ের যাচাইকৃত যোগাযোগ তথ্য এবং প্ল্যাটফর্ম সহায়তা দেখুন।',
        },
        icon: 'support_agent',
        ctaLabel: { en: 'Go to Contact', bn: 'যোগাযোগ পাতায় যান' },
        target: { route: 'contact' },
      },
    ],
    featureSection: {
      eyebrow: { en: 'Shared District Action', bn: 'যৌথ জেলা উদ্যোগ' },
      heading: { en: 'Turn Local Needs Into Community Solutions', bn: 'স্থানীয় প্রয়োজনকে কমিউনিটি সমাধানে রূপান্তর করুন' },
      description: {
        en: 'Every resident of Purba Medinipur can contribute by sharing real village challenges. Recurring verified issues enter the Student Challenge Marketplace so local student teams and mentors can design practical, field-tested solutions.',
        bn: 'পূর্ব মেদিনীপুরের প্রতিটি বাসিন্দা বাস্তব গ্রামীণ সমস্যার কথা জানিয়ে অংশগ্রহণ করতে পারেন। পুনরাবৃত্ত যাচাইকৃত সমস্যাগুলি স্টুডেন্ট চ্যালেঞ্জ মার্কেটপ্লেসে প্রকাশিত হয় যাতে স্থানীয় ছাত্র-দল ও মেন্টররা ব্যবহারিক সমাধান তৈরি করতে পারেন।',
      },
      points: {
        en: [
          'Simple text or voice reporting in English or Bengali',
          'Open access to verified public schemes, training, and livelihood guides',
          'Switch to a specific role anytime for a tailored dashboard',
        ],
        bn: [
          'ইংরেজি বা বাংলায় সহজ লেখা বা ভয়েস প্রতিবেদন জমা দেওয়ার সুবিধা',
          'যাচাইকৃত সরকারি প্রকল্প, প্রশিক্ষণ ও জীবিকা নির্দেশিকার উন্মুক্ত অ্যাক্সেস',
          'যেকোনো সময় নির্দিষ্ট ভূমিকায় পরিবর্তন করে ব্যক্তিগতকৃত ড্যাশবোর্ড দেখার সুবিধা',
        ],
      },
      primaryAction: {
        id: 'cm-feat-report',
        label: { en: 'Report a Community Problem', bn: 'সমস্যার কথা জানান' },
        icon: 'campaign',
        variant: 'primary',
        target: { route: 'community-problems' },
      },
      secondaryAction: {
        id: 'cm-feat-resources',
        label: { en: 'Explore All Resources', bn: 'সমস্ত সংস্থান দেখুন' },
        icon: 'arrow_forward',
        variant: 'secondary',
        target: { route: 'knowledge-opportunities' },
      },
    },
    priorityKnowledgeIds: ['government-schemes', 'skills-training', 'markets-business'],
    priorityChallengeCategories: ['Agriculture', 'Fisheries', 'Local Business'],
    defaultProblemCategory: 'Other Local Needs',
    showProblemSnapshot: true,
  },
];

export const DEFAULT_FALLBACK_ROLE: UserRoleId = 'community';

export function isValidRoleId(value: string | null | undefined): value is UserRoleId {
  return ROLE_CONFIGS.some((role) => role.id === value);
}

export function getRoleConfig(roleId: UserRoleId | null | undefined): RoleConfig {
  return ROLE_CONFIGS.find((role) => role.id === roleId) || ROLE_CONFIGS[ROLE_CONFIGS.length - 1];
}
