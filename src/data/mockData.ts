export interface Book {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  price: number;
  format: "Paperback" | "eBook";
  availableFormats: ("Paperback" | "eBook")[];
  pages: number;
  isbn: string;
  publishedYear: number;
  category: "Restoration" | "Ministry & Leadership" | "Devotional" | "Youth" | "Women's Ministry";
  featured?: boolean;
  bestseller?: boolean;
  synopsis: string;
  keyTakeaways: string[];
  accentFrom: string;
  accentTo: string;
  coverMotif: "rays" | "arch" | "horizon" | "botanical" | "compass" | "crown";
}

export interface MinistryEvent {
  id: string;
  title: string;
  category: "Women's Conferences" | "Speaking Engagements" | "Community Outreach";
  date: string;
  time: string;
  location: string;
  format: "In-Person" | "Hybrid (In-Person & Livestream)" | "In-Person & Workshops";
  spotsRemaining: number;
  featured?: boolean;
  description: string;
  highlights: string[];
  image: string;
}

export interface CoreValue {
  id: string;
  title: string;
  summary: string;
  detail: string;
  iconName: "Heart" | "Users" | "Sparkles" | "ShieldCheck" | "Handshake" | "HelpingHand";
}

export interface CoreBelief {
  title: string;
  description: string;
}

export interface EthosPillar {
  title: string;
  description: string;
}

export interface YouthResource {
  id: string;
  title: string;
  category:
    | "Career & Education"
    | "Mental & Emotional Well-being"
    | "Life Choices"
    | "Faith & Purpose";
  type: "PDF Guide" | "Workbook" | "Article" | "Checklist";
  readTime: string;
  summary: string;
  keyPoints: string[];
  previewExcerpt: string;
}

export interface TeachingItem {
  id: string;
  title: string;
  series: string;
  scripture: string;
  date: string;
  duration: string;
  topic: "Restoration" | "Faith in Action" | "Women of Purpose" | "Youth & Identity";
  summary: string;
  keyQuote: string;
}

export interface WorkshopItem {
  id: string;
  eventId: string;
  title: string;
  audience: string;
  schedule: string;
  location: string;
  facilitator: string;
  description: string;
  outcomes: string[];
}

export interface VolunteerRole {
  id: string;
  title: string;
  pillar: "Ministry & Church" | "Resource Centre" | "Events & Outreach";
  commitment: string;
  summary: string;
  skills: string[];
}

export const organizationInfo = {
  name: "The Remnant Resource Centre UK",
  shortName: "RRC UK",
  founder: "Dr. Beulah",
  founderTitles: "Ordained Minister · Speaker · Preacher · Teacher · Conference Host · Author",
  churchName: "Ministry All Christian Church",
  motto: "Transforming lives through action",
  mission:
    "Lifting the downtrodden, strengthening the weak, and restoring people whose dreams are shattered or hearts are broken.",
  vision:
    "To raise an upright generation empowered to make life-affirming choices, transcending borders and barriers, while fostering unity and understanding among individuals of all backgrounds.",
  email: "hello@remnantresourcecentre.org.uk",
  counsellingEmail: "support@remnantresourcecentre.org.uk",
  phone: "+44 (0) 20 7946 0821",
  address: "The Remnant Resource Centre, 42 Gracechurch Walk, London SE1 9RT, United Kingdom",
  serviceTime: "Sundays at 10:00 AM GMT",
  centreHours: "Tue – Fri: 10:00 AM – 6:00 PM · Sat: 10:00 AM – 3:00 PM",
  freeShippingThreshold: 30,
};

export const coreValues: CoreValue[] = [
  {
    id: "faith",
    title: "Faith",
    summary: "Christian principles reflecting love, hope, and compassion.",
    detail:
      "Everything we do flows from living Christian faith—expressed through practical love, steadfast hope, and gentle compassion toward every person who walks through our doors.",
    iconName: "Heart",
  },
  {
    id: "inclusivity",
    title: "Inclusivity",
    summary: "Welcoming individuals from all races, creeds, and backgrounds.",
    detail:
      "We create safe, respectful spaces where people of every race, background, story, and walk of life are welcomed with warmth and dignity.",
    iconName: "Users",
  },
  {
    id: "empowerment",
    title: "Empowerment",
    summary: "Fostering personal growth, resilience, and informed choices.",
    detail:
      "We equip young people and adults with practical tools, mentorship, and confidence so they can make life-affirming choices and step boldly into their future.",
    iconName: "Sparkles",
  },
  {
    id: "integrity",
    title: "Integrity",
    summary: "Honesty and transparency with beneficiaries, partners, and the community.",
    detail:
      "We uphold the highest standards of stewardship, honesty, safeguarding, and accountability with every beneficiary, donor, church partner, and community stakeholder.",
    iconName: "ShieldCheck",
  },
  {
    id: "community",
    title: "Community",
    summary: "Belonging, collaboration, and mutual aid.",
    detail:
      "Transformation flourishes in relationship. We cultivate belonging, collaboration with local churches and leaders, and shared care across generations.",
    iconName: "Handshake",
  },
  {
    id: "service",
    title: "Service",
    summary: "Selfless dedication to uplifting and supporting others.",
    detail:
      "Following the example of Christ, we serve with humility and perseverance—lifting the downtrodden, strengthening the weak, and walking beside those rebuilding their lives.",
    iconName: "HelpingHand",
  },
];

export const coreBeliefs: CoreBelief[] = [
  {
    title: "Inherent Human Dignity",
    description:
      "Every individual is created with intrinsic worth and purpose. No setback, trauma, or circumstance can erase a person's value or potential for renewal.",
  },
  {
    title: "Transformative Power of Love",
    description:
      "Unconditional, active love heals wounds that judgment never could. When compassion meets practical action, broken hearts are restored and trajectories change.",
  },
  {
    title: "Holistic Well-Being",
    description:
      "True flourishing addresses the whole person—emotional resilience, spiritual vitality, and physical well-being working together in harmony.",
  },
  {
    title: "Community Strength",
    description:
      "No one is meant to rebuild alone. Healthy communities, local churches, mentors, and families amplify resilience and carry hope across generations.",
  },
];

export const ethosPillars: EthosPillar[] = [
  {
    title: "Guided by Faith",
    description:
      "Christ-centred conviction anchors our counsel, shapes our compassion, and inspires courageous action for the common good.",
  },
  {
    title: "Commitment to Excellence",
    description:
      "We honour the people we serve by delivering thoughtful, well-prepared workshops, resources, teachings, and pastoral care.",
  },
  {
    title: "Adaptability and Growth",
    description:
      "We listen attentively to the evolving needs of young people and families in the UK, continually measuring impact and refining our programmes.",
  },
  {
    title: "Empathy and Compassion",
    description:
      "We listen without rush or condemnation—meeting people exactly where they are and walking patiently toward restoration.",
  },
];

export const objectives: string[] = [
  "Empower individuals—especially young people—through tailored guidance, mentoring, and confidential counselling.",
  "Promote inclusivity and bridge-building across cultures, generations, and communities throughout the United Kingdom.",
  "Enhance life-affirming choices through practical workshops, seminars, and accessible personal development resources.",
  "Build strong community connections in partnership with local churches, civic leaders, educators, and families.",
  "Continuously measure programme impact and listen to beneficiary voices to deepen real-world transformation.",
];

export const books: Book[] = [
  {
    id: "book-1",
    slug: "from-brokenness-to-purpose",
    title: "From Brokenness to Purpose",
    subtitle: "Rebuilding a Life of Meaning After Seasons of Loss",
    author: "Dr. Beulah",
    price: 14.99,
    format: "Paperback",
    availableFormats: ["Paperback", "eBook"],
    pages: 248,
    isbn: "978-1-914820-11-4",
    publishedYear: 2025,
    category: "Restoration",
    featured: true,
    bestseller: true,
    synopsis:
      "Drawing from decades of pastoral ministry and real stories of resilience, Dr. Beulah offers a compassionate roadmap for anyone navigating grief, disappointment, or seasons where life feels fractured. With biblical wisdom and reflective prompts, this flagship work guides readers gently from survival to renewed calling.",
    keyTakeaways: [
      "Naming grief honestly without surrendering your future",
      "Practical spiritual rhythms for emotional and mental renewal",
      "Turning past scars into compassionate leadership and service",
    ],
    accentFrom: "#1B2A4A",
    accentTo: "#2E4372",
    coverMotif: "rays",
  },
  {
    id: "book-2",
    slug: "transforming-lives-through-action",
    title: "Transforming Lives Through Action",
    subtitle: "Faith That Moves Beyond Words Into Community Renewal",
    author: "Dr. Beulah",
    price: 16.99,
    format: "Paperback",
    availableFormats: ["Paperback", "eBook"],
    pages: 276,
    isbn: "978-1-914820-14-5",
    publishedYear: 2024,
    category: "Ministry & Leadership",
    bestseller: true,
    synopsis:
      "Inspired by the founding vision of The Remnant Resource Centre UK, this handbook equips pastors, youth leaders, and everyday believers to bridge the gap between heartfelt conviction and measurable community care.",
    keyTakeaways: [
      "Building inclusive outreach ministries grounded in integrity",
      "Partnering across local churches and civic institutions",
      "Sustaining compassion without burnout",
    ],
    accentFrom: "#24375E",
    accentTo: "#15213B",
    coverMotif: "arch",
  },
  {
    id: "book-3",
    slug: "strengthening-the-weak",
    title: "Strengthening the Weak: A Devotional for Restoration",
    subtitle: "40 Daily Readings of Grace, Courage, and Steady Hope",
    author: "Dr. Beulah",
    price: 12.99,
    format: "eBook",
    availableFormats: ["eBook", "Paperback"],
    pages: 164,
    isbn: "978-1-914820-18-3",
    publishedYear: 2025,
    category: "Devotional",
    synopsis:
      "Designed for quiet mornings and weary evenings alike, each daily meditation combines a short Scripture passage, an encouraging pastoral reflection, a prayer for strength, and one small action step for the day.",
    keyTakeaways: [
      "40 approachable readings suited for busy or heavy seasons",
      "Guided prayers for peace, clarity, and resilience",
      "Ideal for personal study or small church fellowship groups",
    ],
    accentFrom: "#3D2E4F",
    accentTo: "#1B2A4A",
    coverMotif: "botanical",
  },
  {
    id: "book-4",
    slug: "when-dreams-are-shattered",
    title: "When Dreams Are Shattered",
    subtitle: "Finding God's Faithfulness in the Unplanned Chapters",
    author: "Dr. Beulah",
    price: 15.99,
    format: "Paperback",
    availableFormats: ["Paperback", "eBook"],
    pages: 224,
    isbn: "978-1-914820-21-3",
    publishedYear: 2023,
    category: "Restoration",
    synopsis:
      "What do you do when the door you prayed for closes or a lifelong dream unravels? Dr. Beulah speaks with warmth and candour to hearts carrying quiet disappointment, illuminating how God authors fresh beginnings from unexpected places.",
    keyTakeaways: [
      "Releasing shame and self-blame after unexpected setbacks",
      "Discerning new purpose when familiar plans fall apart",
      "Walking alongside friends and family through deep discouragement",
    ],
    accentFrom: "#1E3A5F",
    accentTo: "#0F1E36",
    coverMotif: "horizon",
  },
  {
    id: "book-5",
    slug: "choices-that-shape-a-generation",
    title: "Choices That Shape a Generation (Youth Edition)",
    subtitle: "Identity, Confidence, and Wise Decisions for Young Leaders",
    author: "Dr. Beulah",
    price: 11.99,
    format: "eBook",
    availableFormats: ["eBook", "Paperback"],
    pages: 188,
    isbn: "978-1-914820-25-1",
    publishedYear: 2026,
    category: "Youth",
    bestseller: true,
    synopsis:
      "Written directly for teens and young adults navigating peer pressure, career questions, digital noise, and identity, this engaging guide offers honest stories, practical frameworks, and faith-filled encouragement for building an upright life.",
    keyTakeaways: [
      "Developing quiet confidence rooted in personal dignity",
      "Navigating friendships, boundaries, and future goals wisely",
      "Interactive reflection worksheets at the end of every chapter",
    ],
    accentFrom: "#183B4E",
    accentTo: "#27548A",
    coverMotif: "compass",
  },
  {
    id: "book-6",
    slug: "women-who-stand",
    title: "Women Who Stand: Conference Workbook",
    subtitle: "Study Sessions, Prayers, and Leadership Reflections",
    author: "Dr. Beulah",
    price: 18.99,
    format: "Paperback",
    availableFormats: ["Paperback", "eBook"],
    pages: 210,
    isbn: "978-1-914820-29-9",
    publishedYear: 2026,
    category: "Women's Ministry",
    synopsis:
      "The official companion workbook from Dr. Beulah's acclaimed Women's Conferences. Includes six structured group sessions, journaling pages, Scripture studies, and community-building exercises for women's fellowships.",
    keyTakeaways: [
      "Six complete sessions ready for women's small groups and retreats",
      "Dedicated journaling margins and personal vision-mapping templates",
      "Leadership discussion questions for conference hosts and mentors",
    ],
    accentFrom: "#2B2240",
    accentTo: "#1B2A4A",
    coverMotif: "crown",
  },
];

export const events: MinistryEvent[] = [
  {
    id: "evt-women-restoration",
    title: "Women of Restoration Conference 2027",
    category: "Women's Conferences",
    date: "Saturday, 20 March 2027",
    time: "09:30 AM – 04:30 PM GMT",
    location: "Westminster Central Hall & Livestream, London",
    format: "Hybrid (In-Person & Livestream)",
    spotsRemaining: 42,
    featured: true,
    description:
      "Our flagship annual gathering hosted by Dr. Beulah—a day of uplifting worship, keynote preaching, interactive restoration panels, and sisterhood designed to renew weary hearts and ignite fresh vision.",
    highlights: [
      "Keynote address by Dr. Beulah: 'Arise From the Ashes'",
      "Breakout sessions on leadership, emotional wholeness, and calling",
      "Complimentary morning tea, resource pack, and book signing",
    ],
    image: "/images/womens-conference.jpg",
  },
  {
    id: "evt-youth-life-choices",
    title: "Youth Life Choices & Future Pathways Workshop",
    category: "Community Outreach",
    date: "Saturday, 10 April 2027",
    time: "11:00 AM – 03:00 PM BST",
    location: "The Remnant Resource Centre, Southwark, London",
    format: "In-Person & Workshops",
    spotsRemaining: 18,
    featured: true,
    description:
      "An interactive, practical workshop for ages 16–25 covering career planning, personal resilience, healthy boundaries, and confidence. Includes 1-to-1 mentor check-ins and lunch.",
    highlights: [
      "CV, interview, and university/apprenticeship guidance clinics",
      "Open Q&A on mental well-being, purpose, and navigating pressure",
      "Free copy of the RRC UK Youth Action Toolkit",
    ],
    image: "/images/youth-hub.jpg",
  },
  {
    id: "evt-sunday-worship",
    title: "Sunday Worship Service — Ministry All Christian Church",
    category: "Speaking Engagements",
    date: "Every Sunday (Next: 27 December 2026)",
    time: "10:00 AM – 12:00 PM GMT",
    location: "Ministry All Christian Church, 42 Gracechurch Walk, London",
    format: "Hybrid (In-Person & Livestream)",
    spotsRemaining: 85,
    featured: true,
    description:
      "Join Dr. Beulah and our vibrant, welcoming church family for Christ-centred worship, practical biblical teaching, children's & youth sessions, and warm community fellowship afterwards.",
    highlights: [
      "Warm welcome team and family-friendly atmosphere",
      "Biblical teaching focused on everyday hope and restoration",
      "Tea, coffee, and community fellowship after every service",
    ],
    image: "/images/church-community.jpg",
  },
  {
    id: "evt-she-rises-breakfast",
    title: "Women in Leadership & Ministry Prayer Breakfast",
    category: "Women's Conferences",
    date: "Saturday, 8 May 2027",
    time: "08:30 AM – 11:30 AM BST",
    location: "The Remnant Resource Centre Conservatory, London",
    format: "In-Person",
    spotsRemaining: 24,
    description:
      "An intimate morning of fellowship, mentorship, and prayer for women serving in churches, workplaces, education, and community initiatives across the UK.",
    highlights: [
      "Fireside conversation with Dr. Beulah on sustainable leadership",
      "Guided prayer circles and peer networking",
      "Seasonal artisan breakfast provided",
    ],
    image: "/images/womens-conference.jpg",
  },
  {
    id: "evt-uk-churches-summit",
    title: "Bridges of Hope: UK Churches & Community Leaders Forum",
    category: "Speaking Engagements",
    date: "Thursday, 27 May 2027",
    time: "06:30 PM – 09:00 PM BST",
    location: "Birmingham Civic Fellowship Centre & Online",
    format: "Hybrid (In-Person & Livestream)",
    spotsRemaining: 50,
    description:
      "Dr. Beulah joins regional pastors, educators, and charity directors to explore practical collaboration for youth mentoring and family support across diverse British communities.",
    highlights: [
      "Panel on cross-community partnership and safeguarding excellence",
      "Case studies from The Remnant Resource Centre UK",
      "Open networking for local church and civic partners",
    ],
    image: "/images/church-community.jpg",
  },
  {
    id: "evt-summer-outreach",
    title: "Community Family Fun & Resource Fair",
    category: "Community Outreach",
    date: "Saturday, 19 June 2027",
    time: "12:00 PM – 05:00 PM BST",
    location: "Burgess Park Community Pavilion, London",
    format: "In-Person",
    spotsRemaining: 120,
    description:
      "A joyful, open-door community celebration bringing together local families, young people, advisers, food stalls, music, and free signposting to RRC UK workshops and counselling.",
    highlights: [
      "Free family activities, live acoustic music, and refreshments",
      "On-site career, education, and well-being advice desks",
      "Open to neighbours of all backgrounds and faiths",
    ],
    image: "/images/youth-hub.jpg",
  },
];

export const youthResources: YouthResource[] = [
  {
    id: "res-1",
    title: "UK Career & University Pathways Starter Guide",
    category: "Career & Education",
    type: "PDF Guide",
    readTime: "12 min read",
    summary:
      "Step-by-step advice on UCAS applications, degree apprenticeships, writing a standout CV, and finding mentors who champion your ambitions.",
    keyPoints: [
      "Comparing university, apprenticeships, and vocational routes in the UK",
      "CV template tailored for students with limited formal work history",
      "10 strong interview questions to practise with a mentor",
    ],
    previewExcerpt:
      "Your starting point does not define your ceiling. Whether you are applying to university, exploring a paid degree apprenticeship, or entering your first workplace, clarity begins with mapping your strengths alongside practical next steps...",
  },
  {
    id: "res-2",
    title: "Steady Ground: Managing Anxiety & Academic Pressure",
    category: "Mental & Emotional Well-being",
    type: "Workbook",
    readTime: "10 min read",
    summary:
      "Gentle, evidence-informed grounding techniques, rest habits, and knowing when and how to ask for trusted emotional support.",
    keyPoints: [
      "5-minute daily reset routines for exam seasons and busy weeks",
      "Recognising early signs of burnout and emotional overwhelm",
      "How to book a confidential RRC UK guidance conversation",
    ],
    previewExcerpt:
      "Feeling overwhelmed does not mean you are failing—it means you are carrying more than one person should carry alone. Holistic well-being honours your mind, body, and spirit together...",
  },
  {
    id: "res-3",
    title: "Wise Choices: Boundaries, Friendships & Digital Life",
    category: "Life Choices",
    type: "Article",
    readTime: "8 min read",
    summary:
      "Practical tools for navigating peer pressure, building healthy friendships, and protecting your focus and dignity online.",
    keyPoints: [
      "Three questions to test any major decision before you say yes",
      "Setting kind, firm boundaries without losing compassion",
      "Creating healthy social media habits that lift rather than drain you",
    ],
    previewExcerpt:
      "Every big life direction is built out of ordinary daily choices. Learning to pause, seek wise counsel, and stay aligned with your values empowers you to shape your future rather than merely react to pressure...",
  },
  {
    id: "res-4",
    title: "Discovering Purpose: Faith, Identity & Calling",
    category: "Faith & Purpose",
    type: "PDF Guide",
    readTime: "9 min read",
    summary:
      "An accessible reflection guide exploring human dignity, Christian hope, and how your unique gifts can serve your community.",
    keyPoints: [
      "Understanding your inherent worth beyond grades, likes, or status",
      "Scripture reflections on courage, service, and belonging",
      "A 30-day personal action plan for turning faith into kindness",
    ],
    previewExcerpt:
      "Purpose is rarely discovered in isolation; it awakens when your God-given strengths meet a real need around you. You do not need to have every decade mapped out to take one faithful step today...",
  },
  {
    id: "res-5",
    title: "First-Time Budgeting & Independent Living Checklist",
    category: "Life Choices",
    type: "Checklist",
    readTime: "6 min read",
    summary:
      "Clear UK financial literacy basics for 16–25 year olds—covering student finance, saving habits, tenancy essentials, and avoiding debt traps.",
    keyPoints: [
      "Simple 50/30/20 starter budget adapted for UK students and apprentices",
      "Understanding payslips, National Insurance, and ISA savings",
      "Where to access free, trustworthy advice if money feels tight",
    ],
    previewExcerpt:
      "Stewardship and financial confidence reduce everyday stress and open doors to generosity. Start small, track consistently, and never hesitate to ask questions before signing any contract...",
  },
  {
    id: "res-6",
    title: "Mentorship & Networking Without the Awkwardness",
    category: "Career & Education",
    type: "Article",
    readTime: "7 min read",
    summary:
      "How to reach out to professionals, prepare meaningful questions, and build supportive community relationships that last.",
    keyPoints: [
      "Two polite email templates for requesting a 15-minute career chat",
      "How to follow up thoughtfully and express gratitude",
      "Connecting with the RRC UK Youth Mentorship Network",
    ],
    previewExcerpt:
      "Most people who are further along in their journey remember someone who gave them a chance. Asking thoughtful questions with humility is one of the fastest ways to grow...",
  },
];

export const teachings: TeachingItem[] = [
  {
    id: "tch-1",
    title: "When God Rebuilds What Seemed Lost",
    series: "Restoration & Renewal",
    scripture: "Isaiah 61:1–4",
    date: "13 December 2026",
    duration: "38 min",
    topic: "Restoration",
    summary:
      "Dr. Beulah unpacks the promise of beauty for ashes—showing how God meets broken hearts with tenderness and equips restored people to rebuild whole communities.",
    keyQuote:
      "Your season of heartbreak is not the final sentence of your story; in Christ, it becomes the very soil where compassion and courage grow.",
  },
  {
    id: "tch-2",
    title: "Faith With Its Sleeves Rolled Up",
    series: "Transforming Lives Through Action",
    scripture: "James 2:14–18",
    date: "6 December 2026",
    duration: "34 min",
    topic: "Faith in Action",
    summary:
      "A rallying message on bridging worship and service—how everyday kindness, generosity, and justice reveal the heart of Christ in our neighbourhoods.",
    keyQuote:
      "Compassion is never merely a feeling; it is love that crosses the street, listens deeply, and stays until hope returns.",
  },
  {
    id: "tch-3",
    title: "Standing Firm in a Noisy Generation",
    series: "Women of Purpose",
    scripture: "Proverbs 31:25–26",
    date: "22 November 2026",
    duration: "42 min",
    topic: "Women of Purpose",
    summary:
      "Recorded live at our Autumn Women's Fellowship, exploring how women can lead with strength, dignity, wisdom, and unhurried grace.",
    keyQuote:
      "Strength and kindness are not opposites—true spiritual dignity carries both steel and gentleness in the same hand.",
  },
  {
    id: "tch-4",
    title: "Choosing Your Future Before Pressure Chooses It for You",
    series: "An Upright Generation",
    scripture: "1 Timothy 4:12",
    date: "8 November 2026",
    duration: "31 min",
    topic: "Youth & Identity",
    summary:
      "An energetic, grounded talk for young adults on resisting comparison, owning your God-given voice, and making life-affirming choices.",
    keyQuote:
      "You are not waiting to become valuable someday—your voice, integrity, and choices matter right now.",
  },
];

export const workshops: WorkshopItem[] = [
  {
    id: "wk-1",
    eventId: "evt-youth-life-choices",
    title: "Life Choices & Personal Resilience Lab",
    audience: "Young People (Ages 16–25)",
    schedule: "Monthly · Next: 10 April 2027, 11:00 AM",
    location: "RRC UK Centre, Southwark, London",
    facilitator: "Dr. Beulah & RRC UK Youth Mentors",
    description:
      "Interactive group coaching focused on decision-making, healthy identity, emotional resilience, and overcoming setbacks.",
    outcomes: [
      "Personal 90-day goal and well-being roadmap",
      "Practical strategies for navigating peer and social pressure",
      "Optional pairing with an accredited RRC UK mentor",
    ],
  },
  {
    id: "wk-2",
    eventId: "evt-women-restoration",
    title: "Healing & New Beginnings Seminar",
    audience: "Adults & Women's Community",
    schedule: "Quarterly · Next: 20 March 2027",
    location: "Westminster Central Hall & Online",
    facilitator: "Dr. Beulah & Pastoral Care Team",
    description:
      "A safe, restorative seminar addressing disappointment, grief, self-worth, and stepping forward with renewed spiritual confidence.",
    outcomes: [
      "Guided reflection workbook and prayer resources",
      "Tools for building supportive community circles",
      "Signposting to confidential 1-to-1 counselling",
    ],
  },
  {
    id: "wk-3",
    eventId: "evt-uk-churches-summit",
    title: "Career, Study & Interview Readiness Clinic",
    audience: "Students, Graduates & Job Seekers",
    schedule: "Bi-Monthly · Next: 27 May 2027",
    location: "RRC UK Centre & Online",
    facilitator: "RRC UK Careers & Community Volunteers",
    description:
      "Hands-on CV reviews, mock interviews, apprenticeship insights, and confidence-building exercises led by volunteer professionals.",
    outcomes: [
      "Polished CV and LinkedIn or UCAS personal statement review",
      "Individual interview feedback in a supportive setting",
      "Follow-up resource pack and networking introductions",
    ],
  },
];

export const volunteerRoles: VolunteerRole[] = [
  {
    id: "vol-mentor",
    title: "Youth Mentor & Workshop Helper",
    pillar: "Resource Centre",
    commitment: "4 hours / month",
    summary:
      "Walk alongside young people aged 16–25 during workshops, offering encouragement, career insights, and steady guidance.",
    skills: ["Active listening", "Empathy", "DBS check supported by RRC UK"],
  },
  {
    id: "vol-welcome",
    title: "Church Welcome & Hospitality Team",
    pillar: "Ministry & Church",
    commitment: "2 Sundays / month",
    summary:
      "Ensure every first-time guest and returning member at Ministry All Christian Church feels warmly greeted and cared for.",
    skills: ["Warmth", "Teamwork", "Community spirit"],
  },
  {
    id: "vol-events",
    title: "Conference & Outreach Steward",
    pillar: "Events & Outreach",
    commitment: "Event-based",
    summary:
      "Support registration, hospitality, bookstore tables, and guest care at Women's Conferences and community fairs.",
    skills: ["Organisation", "Calm under pressure", "Friendly communication"],
  },
  {
    id: "vol-care",
    title: "Accredited Counsellor / Pastoral Listener",
    pillar: "Resource Centre",
    commitment: "Flexible weekly slots",
    summary:
      "Contribute accredited counselling or trained pastoral listening hours to strengthen our holistic support offering.",
    skills: ["BACP/ACC accreditation or pastoral training", "Confidentiality", "Compassion"],
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category:
    | "Ministry & Church"
    | "Women's Conferences"
    | "Youth & Workshops"
    | "Community & Books";
  location: string;
  date: string;
  caption: string;
  image: string;
  featured?: boolean;
}

export interface VideoScene {
  chapterTitle: string;
  image: string;
  lowerThird: string;
  subtitle: string;
  motion: "zoom-in" | "zoom-out" | "pan-left" | "pan-right";
}

export interface VideoReel {
  id: string;
  title: string;
  category: "Documentary" | "Keynote Highlights" | "Youth Hub" | "Church Life";
  durationLabel: string;
  durationSeconds: number;
  date: string;
  speaker: string;
  thumbnail: string;
  featured?: boolean;
  summary: string;
  scenes: VideoScene[];
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "gal-1",
    title: "Women of Restoration Fellowship",
    category: "Women's Conferences",
    location: "Westminster, London",
    date: "Spring 2026",
    caption:
      "Women from across the UK gathering in warm fellowship, prayer, and encouragement during Dr. Beulah's annual Women's Conference.",
    image: "/images/womens-conference.jpg",
    featured: true,
  },
  {
    id: "gal-2",
    title: "Dr. Beulah — Founder & Minister",
    category: "Ministry & Church",
    location: "Southwark, London",
    date: "Autumn 2026",
    caption:
      "Ordained minister, conference host, preacher, and author dedicated to lifting the downtrodden and restoring shattered dreams.",
    image: "/images/dr-beulah-portrait.jpg",
  },
  {
    id: "gal-3",
    title: "Life Choices Youth Seminar",
    category: "Youth & Workshops",
    location: "The Remnant Resource Centre, London",
    date: "October 2026",
    caption:
      "Young adults exploring career pathways, resilience, and wise decision-making during an interactive RRC UK Saturday seminar.",
    image: "/images/youth-seminar.jpg",
  },
  {
    id: "gal-4",
    title: "Community Relief & Care Hampers",
    category: "Community & Books",
    location: "Burgess Park Pavilion, London",
    date: "September 2026",
    caption:
      "Volunteers preparing thoughtfully packed care hampers and fresh groceries for local families—putting love into practical action.",
    image: "/images/community-outreach.jpg",
    featured: true,
  },
  {
    id: "gal-5",
    title: "Sunday Morning Welcome",
    category: "Ministry & Church",
    location: "Ministry All Christian Church, London",
    date: "November 2026",
    caption:
      "Multigenerational families and first-time guests sharing conversation and hospitality ahead of our 10:00 AM Sunday worship service.",
    image: "/images/church-community.jpg",
  },
  {
    id: "gal-6",
    title: "1-to-1 Youth Mentorship Circle",
    category: "Youth & Workshops",
    location: "RRC UK Youth Hub, Southwark",
    date: "November 2026",
    caption:
      "Mentors and young leaders collaborating around the Youth Hub table on university applications, CVs, and personal goals.",
    image: "/images/youth-hub.jpg",
  },
  {
    id: "gal-7",
    title: "Evening Readers' Salon & Book Launch",
    category: "Community & Books",
    location: "Central London Gallery",
    date: "December 2026",
    caption:
      "Readers and fellowship leaders discussing Dr. Beulah's latest restoration edition over tea and guided study conversations.",
    image: "/images/book-launch.jpg",
  },
];

export const videoReels: VideoReel[] = [
  {
    id: "vid-mission-film",
    title: "Transforming Lives Through Action — The RRC UK Story",
    category: "Documentary",
    durationLabel: "02:40",
    durationSeconds: 32,
    date: "December 2026",
    speaker: "Dr. Beulah & Community Voices",
    thumbnail: "/images/community-outreach.jpg",
    featured: true,
    summary:
      "A short documentary reel tracing how The Remnant Resource Centre UK unites faith, youth guidance, community care, and welcoming church life across London.",
    scenes: [
      {
        chapterTitle: "01 · The Mandate",
        image: "/images/dr-beulah-portrait.jpg",
        lowerThird: "Dr. Beulah · Founder, RRC UK",
        subtitle:
          "\"Faith becomes unforgettable when compassion steps out of the sanctuary and into everyday lives.\"",
        motion: "zoom-in",
      },
      {
        chapterTitle: "02 · Empowering Youth",
        image: "/images/youth-hub.jpg",
        lowerThird: "RRC UK Youth Hub · Southwark",
        subtitle:
          "Every week, young people aged 16–25 gather for honest mentorship, career clarity, and confidential support.",
        motion: "pan-right",
      },
      {
        chapterTitle: "03 · Community Relief",
        image: "/images/community-outreach.jpg",
        lowerThird: "Community Outreach · London",
        subtitle:
          "Working alongside local churches and volunteers, we pack hampers, host fairs, and stand beside neighbours in need.",
        motion: "zoom-out",
      },
      {
        chapterTitle: "04 · One Welcome Home",
        image: "/images/church-community.jpg",
        lowerThird: "Ministry All Christian Church",
        subtitle:
          "Transforming lives through action—lifting the downtrodden, strengthening the weak, and restoring broken dreams.",
        motion: "pan-left",
      },
    ],
  },
  {
    id: "vid-womens-conference",
    title: "Arise From the Ashes — Women's Conference Highlights",
    category: "Keynote Highlights",
    durationLabel: "03:15",
    durationSeconds: 24,
    date: "November 2026",
    speaker: "Dr. Beulah",
    thumbnail: "/images/womens-conference.jpg",
    summary:
      "Inspiring moments of sisterhood, keynote teaching, and book fellowship from our annual Women of Restoration gathering in London.",
    scenes: [
      {
        chapterTitle: "01 · Sisterhood & Grace",
        image: "/images/womens-conference.jpg",
        lowerThird: "Women of Restoration Conference",
        subtitle:
          "\"You were never meant to carry silent heartbreak alone—in community, weary hearts begin to breathe again.\"",
        motion: "zoom-in",
      },
      {
        chapterTitle: "02 · Word & Calling",
        image: "/images/dr-beulah-portrait.jpg",
        lowerThird: "Keynote · Dr. Beulah",
        subtitle:
          "\"Strength and gentleness are not opposites; spiritual dignity carries both courage and tenderness.\"",
        motion: "pan-left",
      },
      {
        chapterTitle: "03 · Study & Fellowship",
        image: "/images/book-launch.jpg",
        lowerThird: "Women Who Stand Workbook Salon",
        subtitle:
          "Delegates sharing reflections from the Women Who Stand conference workbook across small church groups.",
        motion: "zoom-out",
      },
    ],
  },
  {
    id: "vid-youth-choices",
    title: "Choices That Shape a Generation — Youth Hub Reel",
    category: "Youth Hub",
    durationLabel: "02:10",
    durationSeconds: 24,
    date: "October 2026",
    speaker: "RRC UK Youth Mentors",
    thumbnail: "/images/youth-seminar.jpg",
    summary:
      "Inside our Saturday Life Choices workshops—equipping teens and young adults with confidence, career tools, and supportive mentorship.",
    scenes: [
      {
        chapterTitle: "01 · Life Choices Lab",
        image: "/images/youth-seminar.jpg",
        lowerThird: "Youth Life Choices Seminar · London",
        subtitle:
          "\"Every great future is built from ordinary daily choices made with clarity and wise counsel.\"",
        motion: "pan-right",
      },
      {
        chapterTitle: "02 · Career & Study Clinics",
        image: "/images/youth-hub.jpg",
        lowerThird: "Mentorship & Pathways",
        subtitle:
          "Practical 1-to-1 guidance on university applications, degree apprenticeships, CVs, and emotional well-being.",
        motion: "zoom-in",
      },
      {
        chapterTitle: "03 · Youth Edition Book",
        image: "/images/book-launch.jpg",
        lowerThird: "Choices That Shape a Generation",
        subtitle:
          "Free starter guides and workshops helping raise an upright, hopeful generation across the UK.",
        motion: "zoom-out",
      },
    ],
  },
  {
    id: "vid-sunday-worship",
    title: "Sundays at 10:00 AM — Ministry All Christian Church",
    category: "Church Life",
    durationLabel: "01:55",
    durationSeconds: 24,
    date: "December 2026",
    speaker: "Ministry All Christian Church",
    thumbnail: "/images/church-community.jpg",
    summary:
      "Experience the warmth of Sunday mornings in Southwark—vibrant worship, practical biblical teaching, and hospitality for every generation.",
    scenes: [
      {
        chapterTitle: "01 · Doors Open at 9:30 AM",
        image: "/images/church-community.jpg",
        lowerThird: "42 Gracechurch Walk, London",
        subtitle:
          "From your very first step through the doors, you are welcomed with warmth, tea, and genuine community.",
        motion: "zoom-in",
      },
      {
        chapterTitle: "02 · Teaching & Prayer",
        image: "/images/dr-beulah-portrait.jpg",
        lowerThird: "Sunday Word · Dr. Beulah",
        subtitle:
          "Practical, Christ-centred messages speaking hope into everyday work, family life, and seasons of renewal.",
        motion: "pan-right",
      },
      {
        chapterTitle: "03 · Serving Our City",
        image: "/images/community-outreach.jpg",
        lowerThird: "Faith in Action · RRC UK",
        subtitle:
          "Worship continues beyond Sunday as our church family serves young people and neighbours throughout the week.",
        motion: "zoom-out",
      },
    ],
  },
];
