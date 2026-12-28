// Vite exposes the configured `base` as import.meta.env.BASE_URL (always ends with "/").
// Strip the trailing slash so existing `${ASSET_PREFIX}/images/...` templates keep working.
export const ASSET_PREFIX = import.meta.env.BASE_URL.replace(/\/$/, "");

// Replace with the live Zoho / lead form URL before launch.
export const LEAD_FORM_URL = "";

export const PAGE_TITLE = "The Making of a University Applicant";

export const HERO_CONTENT = {
  titleLead: "The Making of a",
  titleAccent: "University Applicant",
  subtitle: "Where academic ambition meets purposeful strategy.",
  ctaLabel: "Speak With an Advisor",
  image: `${ASSET_PREFIX}/images/hero/event.jpg`,
  imageAlt: "Rostrum students and families at a university admissions seminar",
};

export const STORY_CONTENT = {
  title: "The Rostrum Story",
  intro: [
    "Every student has a different starting point, a different set of interests and a different idea of what their future could look like.",
    "Rostrum Education was created to address a critical gap in global university admissions: students often put in years of effort without a clear strategy connecting their academic choices, extracurricular experiences and long-term ambitions.",
  ],
  middle: [
    "We believe that meaningful outcomes begin much earlier than the application season.",
    "Our approach brings together academic guidance, research, profile development, specialist mentorship and admissions strategy within one connected journey.",
  ],
  closing:
    "From exploring interests in Grade 9 to making final university decisions in Grade 12, we help students turn potential into purpose and effort into meaningful progress.",
  quote:
    "The ambitions we've backed. The milestones we've reached. The possibilities we've helped create.",
  image: `${ASSET_PREFIX}/images/story/group.jpg`,
  imageAlt: "Rostrum students with a mentor in front of a university backdrop",
  sparkle: `${ASSET_PREFIX}/images/story/sparkle.svg`,
};

export const NUMBERS_CONTENT = {
  title: "Our Journey In Numbers",
  ctaLabel: "Request a Consultation",
  rows: [
    [
      { value: "88", label: "Top 10 UK university acceptances", width: 435 },
      { value: "2,250 Students", label: "mentored globally", width: 700 },
      { value: "92%", label: "Top 5 Choice Offers", width: 317.723 },
      { value: "100% UK Medicine", label: "admissions success", width: 700 },
      { value: "$10M", label: "Scholarships secured", width: 340 },
    ],
    [
      { value: "61", label: "Top 20 US university acceptances", width: 340 },
      { value: "177 Ivy League", label: "Acceptances", width: 700 },
      { value: "99%", label: ["Top 50", "admission rate"], width: 340 },
      { value: "20", label: "Countries represented", width: 340 },
      { value: "120 Oxbridge", label: "acceptances", width: 700 },
    ],
  ],
} as const;

export const PILLARS_CONTENT = {
  title: "Where Strategy Meets Substance",
  intro: [
    "University applications are the final outcome of a much longer journey. What students learn, explore, create and pursue along the way shapes the applications they eventually submit.",
    "At Rostrum, we connect these different parts of a student's development through four key pillars.",
  ],
  arrow: `${ASSET_PREFIX}/images/pillars/arrow-right.svg`,
  cards: [
    {
      id: "pillar-1",
      label: "PILLAR 1",
      title: "Direction Before Decisions",
      icon: `${ASSET_PREFIX}/images/pillars/icon-1.svg`,
      iconIncludesTile: false,
      iconClass: "-scale-x-100",
      backTitle: "Build the right academic foundation.",
      points: [
        "Academic planning and subject selection",
        "IB, A Levels, AP and IGCSE guidance",
        "SAT, ACT and UK admissions test preparation",
        "University and course strategy",
      ],
    },
    {
      id: "pillar-2",
      label: "PILLAR 2",
      title: "Purpose Over Checklists",
      icon: `${ASSET_PREFIX}/images/pillars/icon-2.svg`,
      iconIncludesTile: true,
      iconClass: "-scale-y-100",
      backTitle: "Build experiences around genuine interests.",
      points: [
        "Build experiences around genuine interests.",
        "Passion projects and independent initiatives.",
        "Profile development around individual interests.",
        "Capstone projects designed for meaningful impact.",
        "Competitions, leadership and extracurricular activities.",
      ],
    },
    {
      id: "pillar-3",
      label: "PILLAR 3",
      title: "Depth That Sets You Apart",
      icon: `${ASSET_PREFIX}/images/pillars/icon-3.svg`,
      iconIncludesTile: true,
      iconClass: "-scale-y-100",
      backTitle: "Go beyond classroom learning.",
      points: [
        "Personalised academic tutoring",
        "Subject-specific mentor support",
        "Research papers and academic exploration",
        "Enrichment beyond the classroom",
      ],
    },
    {
      id: "pillar-4",
      label: "PILLAR 4",
      title: "A Story That Connects",
      icon: `${ASSET_PREFIX}/images/pillars/icon-4.svg`,
      iconIncludesTile: true,
      iconClass: "-scale-y-100",
      backTitle: "Bring every part of the journey together.",
      points: [
        "Personalised counselling and application strategy",
        "University selection and positioning",
        "Personal statement and essay guidance",
        "Final application review and refinement",
      ],
    },
  ],
} as const;

export const POD_CONTENT = {
  title: "The Team Behind The Strategy",
  lead: "More than one perspective. A connected team working towards one direction.",
  intro:
    "University admissions demand expertise across academics, research, extracurriculars and applications. Rostrum brings these specialists together in a dedicated pod for every student.",
  podTitle: "The Specialist Pod",
  podLead: "One connected team. One shared strategy. Evolving support at every stage.",
  cards: [
    {
      id: "strategy-lead",
      number: "01",
      title: "Strategy Lead",
      description: "Sets the roadmap and guides key decisions.",
      image: `${ASSET_PREFIX}/images/pod/card-1.jpg`,
      imageAlt: "Student writing notes in a journal during a strategy session",
    },
    {
      id: "research-mentor",
      number: "02",
      title: "Research Mentor",
      description: "Guides research and academic exploration.",
      image: `${ASSET_PREFIX}/images/pod/card-2.jpg`,
      imageAlt: "Mentor speaking with students around a seminar table",
    },
    {
      id: "narrative-architect",
      number: "03",
      title: "Narrative Architect",
      description: "Shapes the student's story and application narrative.",
      image: `${ASSET_PREFIX}/images/pod/card-3.jpg`,
      imageAlt: "Students in a workshop discussion around long tables",
    },
    {
      id: "academic-test-specialist",
      number: "04",
      title: "Academic & Test Specialist",
      description: "Strengthens academics and test readiness.",
      image: `${ASSET_PREFIX}/images/pod/card-4.jpg`,
      imageAlt: "Pencil filling in answers on a standardized test sheet",
    },
    {
      id: "insider-audit-panel",
      number: "05",
      title: "Insider Audit Panel",
      description: "Reviews applications through an admissions lens.",
      image: `${ASSET_PREFIX}/images/pod/card-5.jpg`,
      imageAlt: "Hand writing notes while reviewing application materials",
    },
    {
      id: "extracurricular-profile-strategist",
      number: "06",
      title: "Extracurricular & Profile Strategist",
      description: "Identifies relevant programmes, competitions and leadership opportunities.",
      image: `${ASSET_PREFIX}/images/pod/card-6.jpg`,
      imageAlt: "Student holding a Futurepreneurs Challenge winner cheque",
    },
  ],
} as const;

export const EXPERTS_CONTENT = {
  title: "The Insider Perspective",
  intro: "Experience that goes beyond knowing the application process.",
  ctaLabel: "Meet Our Team",
  ctaHref: "https://rostrumedu.com/our-team/",
  rule: `${ASSET_PREFIX}/images/experts/crimson-rule.svg`,
  ruleHover: `${ASSET_PREFIX}/images/experts/crimson-rule-hover.svg`,
  divider: `${ASSET_PREFIX}/images/experts/line.svg`,
  dividerHover: `${ASSET_PREFIX}/images/experts/line-hover.svg`,
  cards: [
    {
      id: "gwyn",
      name: "Gwyn",
      role: "Head Mentor",
      credential: "Oxbridge Expert",
      bio: "Gwyn, Head Mentor and Oxbridge Expert at Rostrum Education, brings 30+ years of experience in finance and education. A former Head Trader and Neurolinguistics specialist, he has spent over two decades guiding students into Oxford, the Ivy League, and global careers.",
      image: `${ASSET_PREFIX}/images/experts/gwyn.webp`,
      imageAlt: "Gwyn, Head Mentor and Oxbridge Expert at Rostrum Education",
      photoClass: "expert-photo-gwyn",

      placement: "expert-slot-gwyn",
    },
    {
      id: "whitney",
      name: "Whitney",
      role: "Former Admissions Officer",
      credential: "Carnegie Mellon University",
      bio: "Whitney is a college admissions consultant with 8 years of experience guiding students into top US, UK, and Australian universities including Brown, Duke, UC Berkeley, UCL, and the University of Melbourne through strategic planning and expert essay support.",
      image: `${ASSET_PREFIX}/images/experts/whitney.webp`,
      imageAlt: "Whitney, former admissions officer and college admissions consultant",
      photoClass: "expert-photo-whitney",
      placement: "expert-slot-whitney",
    },
    {
      id: "gabriel",
      name: "Gabriel",
      role: "Former Admissions Officer",
      credential: "Vanderbilt University",
      bio: "Gabriel, an Former Admissions Officer at Rostrum Education with 16+ years in higher education, is a former Vanderbilt Admissions Officer holding degrees from Vanderbilt and NYU. He specializes in STEM, engineering, and business admissions, alongside US transfers, scholarships, and athletic recruitment.",
      image: `${ASSET_PREFIX}/images/experts/gabriel.webp`,
      imageAlt: "Gabriel, former Vanderbilt admissions officer",
      photoClass: "expert-photo-gabriel",
      placement: "expert-slot-gabriel",
    },
    {
      id: "pamela",
      name: "Dr. Pamela",
      role: "Former Admissions Officer",
      credential: "Harvard Alumna | Stanford PhD",
      bio: "Dr. Pamela, a former Stanford Undergraduate Admissions Committee member, holds degrees from Harvard, Georgetown, and a Stanford PhD. With 10+ years of experience, she guides STEM and humanities applicants and mentors award-winning ISEF, Regeneron STS, and JSHS researchers.",
      image: `${ASSET_PREFIX}/images/experts/pamela.webp`,
      imageAlt: "Dr. Pamela, former Stanford admissions committee member",
      photoClass: "expert-photo-pamela",
      placement: "expert-slot-pamela",
    },
    {
      id: "ben",
      name: "Ben",
      role: "US Admissions Expert",
      credential: "Harvard Graduate",
      bio: "Ben is Head Mentor and US Admissions Expert at Rostrum Education, with six years of experience helping over 75 students, including international applicants, gain admission to top US universities. He specialises in admissions strategy, extracurricular planning, and building strong, goal-oriented applications.",
      image: `${ASSET_PREFIX}/images/experts/ben.webp`,
      imageAlt: "Ben, Head Mentor and US Admissions Expert at Rostrum Education",
      photoClass: "expert-photo-ben",
      placement: "expert-slot-ben",
    },
    {
      id: "vincent",
      name: "Vincent",
      role: "Ivy League Specialist",
      credential: "Former Admissions Officer, Harvard",
      bio: "Vincent, former Director of Admissions at Harvard T.H. Chan School of Public Health, brings 30+ years of Harvard and MIT experience. Having reviewed thousands of applications, he offers tailored admissions guidance for top public health and health administration programs.",
      image: `${ASSET_PREFIX}/images/experts/vincent.webp`,
      imageAlt: "Vincent, former Director of Admissions at Harvard T.H. Chan School of Public Health",
      photoClass: "expert-photo-vincent",
      placement: "expert-slot-vincent",
    },
    {
      id: "martin",
      name: "Martin",
      role: "US Admissions Expert",
      credential: "Former Admissions Officer, Stanford University",
      bio: "Martin is a Former Admissions Officer at Stanford University with extensive experience in university admissions and applicant evaluation. At Rostrum, he helps students develop strong application strategies, refine their personal narratives, and build competitive profiles.",
      image: `${ASSET_PREFIX}/images/experts/martin.webp`,
      imageAlt: "Martin, former Stanford admissions officer",
      photoClass: "expert-photo-martin",
      placement: "expert-slot-martin",
    },
  ],
} as const;

export const JOURNEY_CONTENT = {
  title: "A Structured Journey From Grade 9 To 12",
  intro: "Four years. Four strategic stages. One connected direction.",
  stages: [
    {
      id: "grade-9",
      grade: "9",
      name: "Orientation",
      summary: "Explore widely. Build a strong foundation.",
      points: [
        { label: "Academic foundation:", text: "Strengthen academics, writing and research skills." },
        { label: "Interest exploration:", text: "Explore STEM, business, humanities and the arts." },
        { label: "Exposure:", text: "Discover strengths through clubs, sports and leadership." },
        { label: "Intellectual Curiosity:", text: "Explore summer programmes and independent learning." },
        { label: "Skill Development:", text: "Build critical thinking and problem-solving skills." },
      ],
    },
    {
      id: "grade-10",
      grade: "10",
      name: "Consolidation",
      summary: "Focus intentionally. Build depth and direction.",
      points: [
        { label: "Academic Depth:", text: "Strengthen subject knowledge and performance." },
        { label: "Profile Development:", text: "Build depth in one or two key interests." },
        { label: "Early Differentiation:", text: "Pursue competitions, projects and research." },
        { label: "Leadership & Initiative:", text: "Take ownership and create impact." },
        { label: "Enrichment:", text: "Explore selective summer programmes and internships." },
      ],
    },
    {
      id: "grade-11",
      grade: "11",
      name: "Acceleration",
      summary: "Turn potential into recognised expertise.",
      points: [
        { label: "Academic Specialisation:", text: "Align coursework with university goals." },
        { label: "Advanced Research:", text: "Pursue independent research with expert mentors." },
        { label: "Leadership & Initiative:", text: "Turn projects into ventures and initiatives." },
        { label: "University Readiness:", text: "Prepare for admissions tests and university applications." },
      ],
    },
    {
      id: "grade-12",
      grade: "12",
      name: "Culmination",
      summary: "The final stage turns years of preparation into focused applications.",
      points: [
        { label: "University Strategy:", text: "Finalise university lists and application plans." },
        { label: "Application Development:", text: "Refine essays and personal statements." },
        { label: "Interviews & Testing:", text: "Prepare through mock interviews and test practice." },
        { label: "Submission Management:", text: "Manage applications, deadlines and submissions." },
      ],
    },
  ],
} as const;

export const PROFILE_CONTENT = {
  title: "Academic and Profile Developement",
  bullets: [
    "Go beyond the school curriculum through online courses, independent reading, and expert mentorship.",
    "Explore fields like neuroscience or public policy to strengthen your foundation for university applications.",
  ],
  cards: [
    {
      id: "academic-enrichment",
      title: "Academic Enrichment",
      icon: `${ASSET_PREFIX}/images/profile/academic-enrichment.svg`,
      iconClass: "h-[27px] w-[37px]",
    },
    {
      id: "research-papers",
      title: "Research Papers",
      icon: `${ASSET_PREFIX}/images/profile/research-papers.svg`,
      iconClass: "h-[39px] w-[33px]",
    },
    {
      id: "awards",
      title: "Awards and Competitions",
      icon: `${ASSET_PREFIX}/images/profile/awards.svg`,
      iconClass: "h-[43px] w-[34px]",
    },
    {
      id: "summer-internships",
      title: "Strategic Summer & Internships",
      icon: `${ASSET_PREFIX}/images/profile/summer-internships.svg`,
      iconClass: "h-10 w-10",
    },
  ],
} as const;

export const ESSAY_CONTENT = {
  title: "Essay & Application Strategy",
  intro:
    "We help students find their authentic voice and develop essays that contribute meaningfully to their broader application narrative.",
  closing: "Our Four-Phase Essay Strategy",
  ellipse: `${ASSET_PREFIX}/images/essay/ellipse.svg`,
  ellipseSm: `${ASSET_PREFIX}/images/essay/ellipse-sm.svg`,
  rule: `${ASSET_PREFIX}/images/essay/rule.svg`,
  ruleSm: `${ASSET_PREFIX}/images/essay/rule-sm.svg`,
  dash: `${ASSET_PREFIX}/images/essay/dash.svg`,
  arrowNext: `${ASSET_PREFIX}/images/essay/arrow-next.svg`,
  arrowPrev: `${ASSET_PREFIX}/images/essay/arrow-prev.svg`,
  cards: [
    {
      id: "phase-1",
      phase: "Phase 1",
      title: "Ideation & Narrative Alignment",
      points: [
        "Map essay themes to the wider application narrative.",
        "Uncover defining experiences, values and personal stories.",
      ],
    },
    {
      id: "phase-2",
      phase: "Phase 2",
      title: "Story Architecture & Execution",
      points: [
        "Build compelling narratives with strong openings and clear takeaways.",
        "Develop university-specific essays that show academic interest and fit.",
      ],
    },
    {
      id: "phase-3",
      phase: "Phase 3",
      title: "Voice Preservation & Iteration",
      points: [
        "Refine drafts through structured feedback rounds.",
        "Strengthen clarity, tone and flow while preserving the student's voice.",
      ],
    },
    {
      id: "phase-4",
      phase: "Phase 4",
      title: "Insider & Committee Evaluation",
      points: [
        "Review essays against university admissions criteria.",
        "Conduct final reviews with Former Admissions Professionals.",
      ],
    },
  ],
} as const;

export const STORIES_CONTENT = {
  title: "More Than An Acceptance Letter",
  cards: [
    {
      name: "Agastya Gupta",
      school: "Duke University",
      quote:
        "“Driven by a fascination with human behavior, Agastya deepened his focus on psychology through Yale and Wesleyan courses, an Extended Essay on attachment patterns, and an internship at Fortis Hospital. He paired this with environmental conservation through Project 404—leading reforestation at the Rajaji National Tiger Reserve—while captaining his national-level basketball team to victory. Bringing together psychology, sustainability, and ethics, Agastya earned admission to Duke University with a 100% scholarship.”",
      image: `${ASSET_PREFIX}/images/stories/agastya.png`,
      imageAlt: "Agastya Gupta",
      photoClass: "story-photo-agastya",
    },
    {
      name: "Niharika Dutta",
      school: "University of Oxford",
      quote:
        "Working with Rostrum for over 15 months completely transformed the way I approached my application journey. What began as scattered ideas gradually evolved into a clear and compelling narrative through their guidance, structure, and belief in my potential.",
      image: `${ASSET_PREFIX}/images/stories/niharika.png`,
      imageAlt: "Niharika Dutta",
      photoClass: "story-photo-niharika",
    },
  ],
} as const;

const SHARED_JOURNEY_QUOTE =
  '"Their guidance strengthened my essays while keeping my voice authentic. Rostrum helped me navigate the application process with clarity and confidence. Their guidance strengthened my essays while keeping my voice authentic, ultimately helping me secure admission to my dream university."';

export const JOURNEYS_CONTENT = {
  title: "Student Journeys",
  instagram: "https://www.instagram.com/rostrumedu/",
  playLarge: `${ASSET_PREFIX}/images/journeys/play-lg.svg`,
  playMedium: `${ASSET_PREFIX}/images/journeys/play-md.svg`,
  playSmall: `${ASSET_PREFIX}/images/journeys/play-sm.svg`,
  ring: `${ASSET_PREFIX}/images/journeys/ring-a.svg`,
  columns: [
    [
      {
        type: "video" as const,
        name: "Niharika Dutta",
        image: `${ASSET_PREFIX}/images/journeys/video-niharika.jpg`,
        video: `${ASSET_PREFIX}/videos/journeys/niharika.mp4`,
        imageAlt: "Niharika Dutta speaking about her Oxford admission",
        play: "large" as const,
        frameClass: "journey-video-niharika",
      },
      {
        type: "quote" as const,
        name: "Yashvi Agarwal",
        school: "National University of Singapore",
        quote: SHARED_JOURNEY_QUOTE,
        image: `${ASSET_PREFIX}/images/journeys/yashvi.png`,
        imageAlt: "Yashvi Agarwal",
        photoClass: "journey-photo-yashvi",
        logo: `${ASSET_PREFIX}/images/journeys/logo-nus.png`,
        logoClass: "journey-logo-nus",
        size: "wide" as const,
      },
      {
        type: "quote" as const,
        name: "Sirjan Kaur Bawa",
        school: "King’s College London",
        quote: SHARED_JOURNEY_QUOTE,
        image: `${ASSET_PREFIX}/images/journeys/sirjan.png`,
        imageAlt: "Sirjan Kaur Bawa",
        photoClass: "journey-photo-sirjan",
        logo: `${ASSET_PREFIX}/images/journeys/logo-kcl.svg`,
        logoClass: "journey-logo-kcl",
        size: "wide" as const,
      },
    ],
    [
      {
        type: "quote" as const,
        name: "Saisha Jain",
        school: "University of Cambridge",
        quote:
          '"Working with Rostrum definitely improved my writing, my reading and the way that I approach different topics and I think that reflected in my personal statement. I knew that I had the support, but still it was just so scary to open the offer and once I saw it, I just froze. Working with Gwyn over 3 years was such a good opportunity for me to be able to expand my thinking in a way that aligned with what the Cambridge admissions process requires. "',
        image: `${ASSET_PREFIX}/images/journeys/saisha.png`,
        imageAlt: "Saisha Jain",
        photoClass: "journey-photo-saisha",
        logo: `${ASSET_PREFIX}/images/journeys/logo-cambridge.png`,
        logoClass: "journey-logo-cambridge",
        size: "saisha" as const,
      },
      {
        type: "video" as const,
        name: "Uday Vir Khosla",
        image: `${ASSET_PREFIX}/images/journeys/video-uday.jpg`,
        video: `${ASSET_PREFIX}/videos/journeys/uday.mp4`,
        imageAlt: "Uday Vir Khosla speaking about his Yale admission",
        play: "medium" as const,
        frameClass: "journey-video-uday",
      },
      {
        type: "quote" as const,
        name: "Ananya Arora",
        school: "Columbia University",
        quote:
          "When I first started the application process, it felt quite overwhelming. There were so many decisions to make, ranging from university and course selection to other aspects of the application. Working with Rostrum made the entire process much more structured and manageable.",
        image: `${ASSET_PREFIX}/images/journeys/ananya.png`,
        imageAlt: "Ananya Arora",
        photoClass: "journey-photo-ananya",
        logo: `${ASSET_PREFIX}/images/journeys/logo-columbia.png`,
        logoClass: "journey-logo-columbia",
        size: "middle" as const,
      },
    ],
    [
      {
        type: "quote" as const,
        name: "Agastya Gupta",
        school: "Duke University",
        quote:
          '"Rostrum pushed me to think more deeply and express myself more honestly. I’m incredibly grateful to Gwyn for the role he played in helping me reach this milestone. His guidance went far beyond the application process. He taught me how to genuinely analyze books and studies, form thoughtful and complex opinions, and communicate them with clarity and precision."',
        image: `${ASSET_PREFIX}/images/journeys/agastya.png`,
        imageAlt: "Agastya Gupta",
        photoClass: "journey-photo-agastya",
        logo: `${ASSET_PREFIX}/images/journeys/logo-duke.svg`,
        logoClass: "journey-logo-duke",
        size: "wide" as const,
      },
      {
        type: "quote" as const,
        name: "Tanya Dhawan",
        school: "University of Oxford",
        quote:
          "Rostrum played a pivotal role in helping me navigate a highly demanding and often overwhelming application cycle. What stood out most was their ability to balance structure with genuine personalization. I would definitely recommend Rostrum to any student looking for insightful guidance and individualized mentorship.",
        image: `${ASSET_PREFIX}/images/journeys/tanya.png`,
        imageAlt: "Tanya Dhawan",
        photoClass: "journey-photo-tanya",
        logo: `${ASSET_PREFIX}/images/journeys/logo-oxford.png`,
        logoClass: "journey-logo-oxford",
        size: "wide" as const,
      },
      {
        type: "video" as const,
        name: "Tamanna Yadav",
        image: `${ASSET_PREFIX}/images/journeys/video-tamanna.jpg`,
        video: `${ASSET_PREFIX}/videos/journeys/tamanna.mp4`,
        imageAlt: "Tamanna Yadav speaking about her university admission",
        play: "small" as const,
        frameClass: "journey-video-tamanna",
      },
    ],
  ],
} as const;

export const CTA_CONTENT = {
  title: "Ready to Take the Next Step?",
  subtitle: "Let's understand your goals and figure out the right way forward.",
  ctaLabel: "Request a Consultation",
  image: `${ASSET_PREFIX}/images/cta/banner.jpg`,
  imageAlt: "Stone university building under a bright blue sky",
  arrow: `${ASSET_PREFIX}/images/cta/arrow-up-right.svg`,
} as const;

export const LOCATIONS_CONTENT = {
  title: "Where to Find Us?",
  subtitle: "Our team is just a call or visit away.",
  email: "info@rostrumedu.com",
  decor: `${ASSET_PREFIX}/images/locations/decor.svg`,
  cities: [
    {
      id: "delhi",
      label: "Delhi",
      address: [
        "13th Floor, Avanta Business Center,",
        "Amba Deep Building, 12, 14,",
        "KG Marg, New Delhi, Delhi 110001",
      ],
      phones: ["+91 92117 13376", "+91 72899 15813"],
      mapQuery: "Avanta Business Center, Amba Deep Building, 14 KG Marg, New Delhi 110001",
    },
    {
      id: "dubai",
      label: "Dubai",
      address: ["902,Citadel Tower,", "Business Bay, Dubai, UAE"],
      phones: ["+971-509750320", "+971-43 265 957"],
      mapQuery: "Rostrum Education, Citadel Tower, Business Bay, Dubai",
    },
    {
      id: "hong-kong",
      label: "Hong Kong",
      address: ["Office is 7/F, Causeway tower,", "Causeway bay, Hong Kong"],
      phones: ["+852 6146 9854"],
      mapQuery: "Causeway Tower, Causeway Bay, Hong Kong",
    },
  ],
} as const;

export const FOOTER_CONTENT = {
  decor: `${ASSET_PREFIX}/images/footer/decor.svg`,
  cities: "Dubai · New Delhi · Hong Kong",
  copyright: "© 2026. All rights reserved.",
  legal: [
    { label: "Privacy Policy", href: "https://rostrumedu.com/privacy-policy/" },
    { label: "Terms & Conditions", href: "https://rostrumedu.com/terms-and-conditions/" },
  ],
  social: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/rostrum-edu/",
      icon: `${ASSET_PREFIX}/images/footer/linkedin.png`,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/rostrumedu/",
      icon: `${ASSET_PREFIX}/images/footer/instagram.png`,
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@rostrumeducation",
      icon: `${ASSET_PREFIX}/images/footer/youtube.png`,
    },
  ],
  groups: [
    {
      title: "QUICK LINKS",
      links: [
        { label: "Ivy League & US Admissions", href: "https://rostrumedu.com/ivy-league-schools-colleges-admission-consultant-india-dubai/" },
        { label: "Oxbridge & UK Admissions", href: "https://rostrumedu.com/oxbridge-university-interview-prep/" },
        { label: "SAT/ACT Tutoring", href: "https://rostrumedu.com/scholastic-assessment-test/" },
        { label: "Business Schools", href: "https://rostrumedu.com/best-business-schools-in-the-world/" },
        { label: "PG Medical Schools", href: "https://rostrumedu.com/med-school-admissions-consulting/" },
        { label: "Graduate Courses", href: "https://rostrumedu.com/study-in-uk-and-us/" },
        { label: "Fashion, Design, & Architecture", href: "https://rostrumedu.com/best-fashion-designing-schools-collges-in-the-world/" },
      ],
    },
    {
      title: "RESOURCES",
      links: [
        { label: "Events", href: "https://rostrumedu.com/events/" },
        { label: "Webinars", href: "https://rostrumedu.com/webinar/" },
        { label: "Blogs", href: "https://rostrumedu.com/latest-articles/" },
        { label: "Newsletter", href: "https://rostrumedu.com/contact-us/" },
      ],
    },
    {
      title: "ABOUT US",
      links: [
        { label: "Our Story", href: "https://rostrumedu.com/about-rostrum-education/" },
        { label: "Meet Our Team", href: "https://rostrumedu.com/our-team/" },
        { label: "Testimonials", href: "https://rostrumedu.com/reviews/" },
        { label: "Careers", href: "https://rostrumedu.keka.com/careers" },
        { label: "Featured In", href: "https://rostrumedu.com/featured-in/" },
      ],
    },
    {
      title: "CONTACT US",
      links: [
        { label: "HK:+44 2039784582", href: "tel:+442039784582" },
        { label: "UAE:+97 1509750320", href: "tel:+971509750320" },
        { label: "IND:+91 9899966077", href: "tel:+919899966077" },
      ],
    },
  ],
} as const;

export const TUTORING_CONTENT = {
  title: "Strong Academics. Strategic Preparation.",
  intro:
    "Rostrum's Tutoring & Test Preparation division helps students strengthen subject knowledge, improve academic performance and prepare for university admissions tests.",
  chevronLight: `${ASSET_PREFIX}/images/tutoring/chevron-light.svg`,
  chevronDarkDown: `${ASSET_PREFIX}/images/tutoring/chevron-dark-down.svg`,
  chevronDarkUp: `${ASSET_PREFIX}/images/tutoring/chevron-dark-up.svg`,
  underlineWhite: `${ASSET_PREFIX}/images/tutoring/underline-white.svg`,
  underlineBlue: `${ASSET_PREFIX}/images/tutoring/underline-blue.svg`,
  cards: [
    {
      id: "learning-experience",
      tone: "blue",
      title: "What Shapes the Learning Experience",
      image: `${ASSET_PREFIX}/images/tutoring/medals.png`,
      imageClass: "tutoring-media-medals",
      groups: [
        {
          items: [
            { label: "Curated Study Resources:", text: "Focused materials for each subject and examination." },
            { label: "Expert Tutors:", text: "Guidance from tutors with international teaching experience." },
            { label: "One-to-One Mentoring:", text: "Individual attention and personalised learning plans." },
            { label: "Performance Analysis:", text: "Identify learning gaps and track progress." },
            { label: "Mentor Feedback:", text: "Regular reviews and updates for parents." },
          ],
        },
      ],
    },
    {
      id: "test-preparation",
      tone: "white",
      title: "University Admissions Test Preparation",
      image: `${ASSET_PREFIX}/images/tutoring/castle.png`,
      imageClass: "tutoring-media-castle",
      groups: [
        {
          heading: "Admissions Tests",
          items: [
            { text: "SAT and ACT" },
            { text: "LNAT" },
            { text: "UCAT" },
            { text: "TMUA and ESAT" },
            { text: "TARA" },
          ],
        },
        {
          heading: "School Curricula",
          items: [
            { text: "International Baccalaureate (IB)" },
            { text: "A Levels" },
            { text: "Advanced Placement (AP)" },
          ],
        },
      ],
    },
    {
      id: "structured-approach",
      tone: "blue",
      title: "A Structured Approach to Preparation",
      image: `${ASSET_PREFIX}/images/tutoring/books.png`,
      imageClass: "tutoring-media-books",
      groups: [
        {
          items: [
            { label: "Diagnostic Assessment:", text: "Understand current strengths and learning gaps." },
            { label: "Personalised Study Plan:", text: "Set clear learning goals and priorities." },
            { label: "Concept-Based Learning:", text: "Strengthen subject understanding." },
            { label: "Timed Practice:", text: "Build accuracy, confidence and exam readiness." },
            { label: "Mock Examinations:", text: "Practise under exam conditions." },
            { label: "Performance Reviews:", text: "Track progress and refine preparation." },
          ],
        },
      ],
    },
  ],
} as const;
