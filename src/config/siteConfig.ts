export type GradeBand =
  | "all"
  | "elementary"
  | "middle"
  | "high"
  | "advanced";

export interface TutorProfile {
  id: string;
  name: string;
  role: string;
  subjects: string[];
  gradeFocus: string;
  bio: string;
  avatarInitials: string;
}

export interface SubjectItem {
  id: string;
  name: string;
  tagline: string;
  topics: string[];
  gradeBands: Exclude<GradeBand, "all">[];
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  id: "email" | "whatsapp";
  label: string;
  href: string;
  handle: string;
}

export const siteConfig = {
  brand: {
    name: "Zaki",
    tagline: "Live 1-on-1 Tutoring • Any Subject, Any Class",
    domain: "https://zaki-tutoring.vercel.app",
    email: "zakimohammad9819@gmail.com",
    replyPromise: "We reply as quickly as we can.",
  },

  seo: {
    title: "Zaki | Live 1-on-1 Tutoring for Any Subject & Any Class",
    description:
      "Learn any subject with Zaki. Live 1-on-1 classes on Google Meet for students worldwide across K-12, college, and any class level. Flexible USD pricing.",
    keywords: [
      "online tutoring",
      "1-on-1 tutoring",
      "Google Meet tutor",
      "K-12 tutoring",
      "college tutoring",
      "math tutor",
      "physics tutor",
      "computer science tutor",
      "homework help",
      "Zaki",
    ],
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Subjects", href: "#subjects" },
    { label: "3D Learning", href: "#interactive-3d" },
    { label: "Learners", href: "#learners" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],

  hero: {
    badge: "Live 1-on-1 Classes on Google Meet • Open Worldwide",
    headline: "Learn any subject with Zaki",
    subheadline:
      "Live 1-on-1 tutoring on Google Meet for students everywhere—across K–12, college, and any class you want to master.",
    primaryCta: "Book a class",
    secondaryCta: "Message us",
    highlights: [
      "1-on-1 live on Google Meet",
      "All grades, college & any class",
      "Flexible USD pricing",
      "Guided homework & practice",
    ],
  },

  about: {
    eyebrow: "About",
    title: "Zaki & our tutor community",
    description:
      "Dedicated tutors focused on clarity, patience, and steady progress—whether you are catching up or pushing ahead.",
    tutors: [
      {
        id: "zaki",
        name: "Mohammad Zaki",
        role: "Founder & Lead Tutor",
        subjects: ["Mathematics", "Physics", "Computer Science"],
        gradeFocus: "K–12, College & Any Class",
        bio: "Guides students 1-on-1 through math, physics, and computer science with a focus on clear concepts and independent problem-solving.",
        avatarInitials: "MZ",
      },
      {
        id: "community-stem",
        name: "STEM Tutor Team",
        role: "Math & Science Tutors",
        subjects: ["Chemistry", "Biology", "Mathematics"],
        gradeFocus: "Middle School, High School & College",
        bio: "Supports learners across chemistry, biology, and mathematics—from foundational skills to advanced coursework.",
        avatarInitials: "ST",
      },
      {
        id: "community-humanities",
        name: "Humanities Tutor Team",
        role: "English & Humanities Tutors",
        subjects: ["English", "History", "Social Studies", "Geography"],
        gradeFocus: "All Grades & Writing",
        bio: "Helps students strengthen reading comprehension, structured essays, history, and social studies.",
        avatarInitials: "HT",
      },
    ] satisfies TutorProfile[],
  },

  subjectsSection: {
    eyebrow: "Subjects",
    title: "K–12, college, and any class",
    description:
      "Filter by grade band below. Need a specific syllabus or course not listed? Message us—we are ready for any class.",
    gradeBands: [
      { id: "all" as const, label: "All Levels" },
      { id: "elementary" as const, label: "Elementary (K–5)" },
      { id: "middle" as const, label: "Middle School (6–8)" },
      { id: "high" as const, label: "High School (9–12)" },
      { id: "advanced" as const, label: "College & Any Class" },
    ],
    subjects: [
      {
        id: "math",
        name: "Mathematics",
        tagline: "Pre-Algebra to Calculus & beyond",
        topics: ["Arithmetic & Pre-Algebra", "Algebra I & II", "Geometry & Trig", "Calculus & Linear Algebra"],
        gradeBands: ["elementary", "middle", "high", "advanced"],
      },
      {
        id: "physics",
        name: "Physics",
        tagline: "Mechanics, electricity & waves",
        topics: ["Forces & Motion", "Energy & Waves", "Electricity & Magnetism", "AP & College Physics"],
        gradeBands: ["middle", "high", "advanced"],
      },
      {
        id: "chemistry",
        name: "Chemistry",
        tagline: "Reactions, bonding & stoichiometry",
        topics: ["Atomic Structure", "Stoichiometry", "Acids & Equilibrium", "AP & Intro College Chem"],
        gradeBands: ["middle", "high", "advanced"],
      },
      {
        id: "biology",
        name: "Biology",
        tagline: "Cells, genetics & living systems",
        topics: ["Cell Biology", "Genetics & Evolution", "Anatomy & Physiology", "Exam Prep"],
        gradeBands: ["elementary", "middle", "high", "advanced"],
      },
      {
        id: "english",
        name: "English",
        tagline: "Reading, grammar & essay writing",
        topics: ["Reading & Vocabulary", "Grammar & Structure", "Literary Analysis", "Academic Writing"],
        gradeBands: ["elementary", "middle", "high", "advanced"],
      },
      {
        id: "social-studies",
        name: "Social Studies",
        tagline: "Civics, government & society",
        topics: ["Foundational Civics", "Government & Economics", "Primary Sources", "Projects & Presentations"],
        gradeBands: ["elementary", "middle", "high"],
      },
      {
        id: "history",
        name: "History",
        tagline: "World history & historical writing",
        topics: ["Ancient & Modern History", "Regional Histories", "Document Analysis", "Historical Essays"],
        gradeBands: ["elementary", "middle", "high", "advanced"],
      },
      {
        id: "geography",
        name: "Geography",
        tagline: "Physical & human geography",
        topics: ["Map Skills", "Physical Geography", "Human & Cultural", "Global Regions"],
        gradeBands: ["elementary", "middle", "high"],
      },
      {
        id: "computer-science",
        name: "Computer Science",
        tagline: "Coding, logic & algorithms",
        topics: ["Python & Fundamentals", "Web Dev (HTML/CSS/JS)", "Data Structures", "AP CS & College Coursework"],
        gradeBands: ["elementary", "middle", "high", "advanced"],
      },
    ] satisfies SubjectItem[],
    customClassBanner: {
      title: "Need another class or exam?",
      description:
        "We teach students worldwide across any grade or university level.",
      cta: "Ask about your class",
    },
  },

  interactive3D: {
    eyebrow: "3D Visual Learning",
    title: "See concepts in 3D, not just flat textbooks",
    description:
      "Students understand faster when they can rotate, inspect, and visualize what they are learning. In live classes, we use interactive 3D models—like atoms, the human heart, and 3D geometry—so tough topics click immediately.",
    dragHint: "Drag or swipe to rotate in 3D",
    models: [
      {
        id: "atom" as const,
        label: "3D Atom",
        subject: "Chemistry & Physics",
        summary:
          "Rotate electron shells around the nucleus to visualize orbitals, energy levels, and bonding.",
      },
      {
        id: "heart" as const,
        label: "3D Human Heart",
        subject: "Biology & Anatomy",
        summary:
          "Explore the beating 3D heart structure to see chambers, blood flow, and valves in motion.",
      },
      {
        id: "geometry" as const,
        label: "3D Geometry",
        subject: "Math & Spatial Reasoning",
        summary:
          "Inspect 3D solids, vertices, and cross-sections from every angle instead of guessing on paper.",
      },
    ],
  },

  forEveryLearner: {
    eyebrow: "For Every Learner",
    title: "Built for your pace",
    description:
      "Every session adapts to the student—whether rebuilding fundamentals or going beyond the syllabus.",
    tracks: [
      {
        id: "struggling",
        badge: "Foundations",
        title: "Support for struggling students",
        description:
          "Patient, judgment-free pacing that finds missing foundations and builds real confidence step by step.",
        points: [
          "Clear explanations at your pace",
          "Fix gaps from earlier grades",
          "Step-by-step guided practice",
        ],
      },
      {
        id: "advanced",
        badge: "Enrichment",
        title: "Challenges for high achievers",
        description:
          "Deeper problem-solving, honors/AP/college material, and non-routine challenges for curious students.",
        points: [
          "Conceptual depth beyond rote steps",
          "Multi-step & competition-style problems",
          "Honors, AP & university-level prep",
        ],
      },
    ],
  },

  assignments: {
    eyebrow: "Assignment Support",
    title: "Guided help that teaches independence",
    description:
      "We never just hand over answers. Students learn how to approach and solve problems on their own.",
    pillars: [
      {
        title: "Guided Homework Help",
        description:
          "Work through tough questions together using targeted hints so the student understands the method.",
      },
      {
        title: "Personalized Practice",
        description:
          "Custom practice sets matched to the student's level to reinforce weak areas or stretch new skills.",
      },
      {
        title: "Independent Habits",
        description:
          "Learn how to break down prompts, check work, and tackle unfamiliar exam problems calmly.",
      },
    ],
  },

  howItWorks: {
    eyebrow: "How It Works",
    title: "Four simple steps",
    description: "No complex portals—just message us and start learning.",
    steps: [
      {
        step: 1,
        title: "Message us",
        description: "Send a note via the form or WhatsApp.",
      },
      {
        step: 2,
        title: "Share your needs",
        description: "Tell us your grade/class, subject, and time zone.",
      },
      {
        step: 3,
        title: "Agree on a price",
        description: "Get a clear, flexible custom quote in USD.",
      },
      {
        step: 4,
        title: "Join on Google Meet",
        description: "Start your live 1-on-1 classes from anywhere.",
      },
    ] satisfies HowItWorksStep[],
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Flexible pricing in USD",
    description:
      "Rates are quoted in USD based on your subject level, session frequency, and learning goals.",
    factors: [
      "Subject & class level (K–12, advanced, or college)",
      "Session length and weekly frequency",
      "Ongoing tutoring, exam prep, or custom practice",
    ],
    cta: "Get a custom quote",
    note: "Always agreed transparently before classes start.",
  },

  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        question: "Who can take classes with Zaki?",
        answer:
          "Students worldwide across any grade or class—K–12, college/university, or independent learners.",
      },
      {
        question: "Where do classes happen?",
        answer:
          "All sessions are live 1-on-1 classes on Google Meet.",
      },
      {
        question: "How does pricing work?",
        answer:
          "Pricing is flexible, based on your requirements, and quoted in USD. Message us for a custom quote.",
      },
      {
        question: "Do you do homework for students?",
        answer:
          "No. We guide students step by step and create personalized practice so they learn to solve problems independently.",
      },
      {
        question: "What if the student is under 18?",
        answer:
          "Our form asks for a parent or guardian's email so an adult is included in scheduling and communication.",
      },
      {
        question: "Which time zones do you support?",
        answer:
          "We work across international time zones. Share your preferred time and time zone in the form.",
      },
    ] satisfies FaqItem[],
  },

  contactForm: {
    eyebrow: "Contact",
    title: "Want classes? Message us",
    description:
      "Share your details below and we'll reply with next steps and a custom USD quote.",
    replyNote: "We reply as quickly as we can.",
    subjectOptions: [
      "Mathematics (Pre-Algebra to Calculus & beyond)",
      "Physics",
      "Chemistry",
      "Biology",
      "English",
      "Social Studies",
      "History",
      "Geography",
      "Computer Science",
      "Other / Multiple Subjects",
    ],
    gradeOptions: [
      "Elementary (Grades K–5)",
      "Middle School (Grades 6–8)",
      "High School (Grades 9–12)",
      "College / University",
      "Adult Learner / Other Class",
    ],
    timeZones: [
      "America/New_York (EST/EDT)",
      "America/Chicago (CST/CDT)",
      "America/Denver (MST/MDT)",
      "America/Los_Angeles (PST/PDT)",
      "Europe/London (GMT/BST)",
      "Europe/Berlin (CET/CEST)",
      "Asia/Dubai (GST)",
      "Asia/Kolkata (IST)",
      "Asia/Singapore (SGT)",
      "Australia/Sydney (AEST/AEDT)",
      "Other (specify in message)",
    ],
  },

  socials: [
    {
      id: "email",
      label: "Email",
      href: "mailto:zakimohammad9819@gmail.com",
      handle: "zakimohammad9819@gmail.com",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/916281751198",
      handle: "+91 62817 51198",
    },
  ] satisfies SocialLink[],
} as const;
