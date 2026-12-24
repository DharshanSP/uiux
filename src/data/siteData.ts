export type OpportunityType = "Internship" | "Fulltime" | "Freelance";

export type Opportunity = {
  id: string;
  initials: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  type: OpportunityType;
  mode: string;
  posted: string;
  compensation: string;
  skills: string[];
  tone: "teal" | "blue" | "sky" | "indigo";
};

export const opportunities: Opportunity[] = [
  {
    id: "frontend-finstack",
    initials: "FI",
    title: "Frontend Engineering Intern",
    company: "FinStack India",
    location: "Baner, Pune",
    duration: "6 months",
    type: "Internship",
    mode: "Hybrid",
    posted: "2 days ago",
    compensation: "₹10,000 / month",
    skills: ["React", "TypeScript", "Tailwind CSS"],
    tone: "blue",
  },
  {
    id: "analyst-infosys",
    initials: "IN",
    title: "Product Analyst",
    company: "Infosys",
    location: "Hinjewadi, Pune",
    duration: "Fresher",
    type: "Fulltime",
    mode: "On-site",
    posted: "3 days ago",
    compensation: "₹4.5 LPA",
    skills: ["SQL", "Product Metrics", "Excel"],
    tone: "teal",
  },
  {
    id: "uiux-kothrud",
    initials: "KL",
    title: "UI/UX Design Systems Specialist",
    company: "Kothrud Labs",
    location: "Baner, Pune",
    duration: "4 weeks",
    type: "Freelance",
    mode: "Remote",
    posted: "1 day ago",
    compensation: "₹35,000 fixed",
    skills: ["Figma", "Design Tokens", "Prototyping"],
    tone: "indigo",
  },
  {
    id: "backend-cloudpulse",
    initials: "CP",
    title: "Backend Node.js Intern",
    company: "CloudPulse Tech",
    location: "Bengaluru",
    duration: "3 months",
    type: "Internship",
    mode: "Remote",
    posted: "Today",
    compensation: "₹15,000 / month",
    skills: ["Node.js", "PostgreSQL", "REST APIs"],
    tone: "sky",
  },
  {
    id: "qa-indux",
    initials: "IT",
    title: "Junior QA Automation Engineer",
    company: "Indux Technology",
    location: "Wakad, Pune",
    duration: "0–1 yr exp",
    type: "Fulltime",
    mode: "Hybrid",
    posted: "4 days ago",
    compensation: "₹3.8 LPA",
    skills: ["Playwright", "JavaScript", "API Testing"],
    tone: "blue",
  },
  {
    id: "writer-scaleup",
    initials: "SU",
    title: "Technical Content & Growth Writer",
    company: "ScaleUp SaaS",
    location: "Mumbai",
    duration: "6 weeks",
    type: "Freelance",
    mode: "Remote",
    posted: "5 days ago",
    compensation: "₹20,000 fixed",
    skills: ["SEO", "B2B SaaS", "Copywriting"],
    tone: "teal",
  },
];

export const studentReviews = [
  {
    initials: "JK",
    name: "Jyoti Kolte",
    role: "Intern Alumni",
    meta: "3 reviews on Google",
    quote:
      "It was a good experience to have an internship with Internsland. Thanks to Mr. Laxman sir as a mentor—the query resolution and learning during meetings were very appreciable. It's a great platform for freshers to start their career.",
  },
  {
    initials: "PG",
    name: "Priyanka Ghosh",
    role: "Intern Alumni",
    meta: "1 review on Google",
    quote:
      "Working as an intern with the team was a great experience—I gained real-world exposure that helped me identify skill gaps and grow faster. If someone is searching for an internship, do join Internsland.",
  },
  {
    initials: "AD",
    name: "Aarav Deshmukh",
    role: "Frontend Intern",
    meta: "2 reviews on Google",
    quote:
      "Joining through my college invite code was effortless, and within a week I was shortlisted for a React internship. The real-time application tracker kept me updated at every stage instead of leaving me guessing.",
  },
  {
    initials: "SK",
    name: "Sneha Kulkarni",
    role: "Data Analyst Intern",
    meta: "4 reviews on Google",
    quote:
      "Unlike other portals filled with unverified listings, every opening I applied to on Internsland was genuine. Companies reviewed my resume directly and reached out for interviews within days.",
  },
  {
    initials: "RV",
    name: "Rohan Verma",
    role: "Backend Intern",
    meta: "2 reviews on Google",
    quote:
      "Working on live sprint tasks and getting weekly feedback helped me bridge the gap between college projects and industry expectations. I even converted my internship into a full-time offer.",
  },
  {
    initials: "AN",
    name: "Ananya Nair",
    role: "UI/UX Intern",
    meta: "5 reviews on Google",
    quote:
      "Internsland made campus placement prep stress-free. Building my verified profile took just a few minutes, and I landed both a UI/UX internship and a freelance project through the platform.",
  },
];

export const pricingPlans = [
  {
    id: "college",
    badge: "For Campuses",
    name: "College Annual Plan",
    summary: "Campus placement cell portal with unlimited verified student seats.",
    price: "₹9,999",
    period: "/ year",
    footnote: "Includes free student invite codes",
    ctaLabel: "Register College",
    ctaHref: "/signin/company",
    featured: false,
    features: [
      "Unlimited student onboarding",
      "Bulk CSV/Excel roster import",
      "Placement analytics & reports",
      "Campus announcements & drive alerts",
      "Direct recruiter network access",
    ],
  },
  {
    id: "company",
    badge: "Most Popular",
    name: "Company Annual Plan",
    summary: "Full hiring suite with instant matching, resume previews & contact unlocks.",
    price: "₹999",
    period: "/ year",
    footnote: "Unlimited resume previews & contact unlocks",
    ctaLabel: "Start Hiring Now",
    ctaHref: "/signin/company",
    featured: true,
    features: [
      "Unlimited active job & internship posts",
      "100-point candidate match scoring",
      "Direct resume preview & PDF download",
      "DPDP-compliant contact unlocking",
      "Fast shortlisting pipeline",
    ],
  },
  {
    id: "student-college",
    badge: "100% Free",
    name: "College-Sponsored Student",
    summary: "100% free access for students verified with an active college invite code.",
    price: "Free",
    period: "with invite code",
    footnote: "Requires partner college invite code",
    ctaLabel: "Join with Invite Code",
    ctaHref: "/signin",
    featured: false,
    features: [
      "Verified student badge",
      "Instant 5-second internship & job matching",
      "Resume builder & PDF export",
      "Real-time application status tracker",
    ],
  },
  {
    id: "student",
    badge: "For Individuals",
    name: "Student Individual Plan",
    summary: "Complete career discovery plan for independent student applicants.",
    price: "₹99",
    period: "/ 2 years",
    footnote: "Free with partner college invite code",
    ctaLabel: "Start as Student",
    ctaHref: "/signin",
    featured: false,
    features: [
      "Unlimited internship & job applications",
      "Priority 5-second skill matching",
      "Resume builder & analytics",
      "DPDP contact protection",
    ],
  },
];

export const pricingFaqs = [
  {
    q: "Is Internsland free for students?",
    a: "Yes! Students from participating colleges can join completely free using their college invite code. Independent students can access all features with the Student Individual Plan at ₹99 for 2 years (+ 18% GST).",
  },
  {
    q: "Can companies see my phone number or email?",
    a: "Student phone numbers and emails stay private by default. Verified companies can preview matched resumes upfront and unlock contact details through our DPDP-compliant workflow.",
  },
  {
    q: "How much does a company plan cost?",
    a: "The Company Annual Plan is ₹999/year (+ 18% GST). It includes unlimited active job and internship listings, 100-point match scoring, direct resume previews, and unlimited contact unlocks.",
  },
  {
    q: "How do colleges onboard students?",
    a: "Placement officers can bulk-import their entire batch via CSV or Excel in minutes and share a unique college invite code so verified students activate their free accounts instantly.",
  },
  {
    q: "What happens if my college plan expires?",
    a: "Your historical placement records remain safely preserved, and renewal restores bulk onboarding, drive alerts, and new student invite codes immediately without losing data.",
  },
];

export const aboutFaqs = [
  {
    q: "What is Internsland?",
    a: "Internsland is a three-sided hiring and internship platform that connects verified students, companies, and college placement cells in one trusted ecosystem built for India.",
  },
  {
    q: "How does Internsland work?",
    a: "Choose your role (Student, College, or Company), complete quick verification, and either apply to verified opportunities, onboard your campus roster, or preview matched resumes directly.",
  },
  {
    q: "How can I get support?",
    a: "Reach our support team anytime at internslandofficial@gmail.com or call +91 084215 38753 during business hours.",
  },
  {
    q: "Are listings and profiles verified?",
    a: "Yes. Both college partnerships and company registrations go through verification checks to keep every opening authentic and protect student privacy.",
  },
];
