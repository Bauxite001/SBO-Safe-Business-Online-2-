import { useState, useEffect } from "react";
import {
  Search,
  Shield,
  CheckCircle,
  Star,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Phone,
  Globe,
  Mail,
  Lock,
  Info,
  BarChart2,
  Flag,
  ExternalLink,
  Calendar,
  ThumbsUp,
  CheckSquare,
  Hash,
  AlertTriangle,
  ArrowUpRight,
  Award,
  Bookmark,
  Download,
  FileText,
  UserCheck,
  ShieldAlert,
  Award as AwardIcon,
  Check,
  HelpCircle,
  HelpCircle as QuestionIcon,
  BookOpen,
  Briefcase,
  Tag,
  DollarSign,
  TrendingUp,
  Activity,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

// @ts-ignore
import logoSrc from "../imports/sbo-logo-official.png";

// ── Constants ────────────────────────────────────────────────────────────────

const SERIF = { fontFamily: "'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" };

// ── Types ────────────────────────────────────────────────────────────────────

type Page =
  | "home"
  | "directory"
  | "profile"
  | "scam"
  | "trust"
  | "report"
  | "about"
  | "contact"
  | "faq"
  | "services"
  | "blog"
  | "pricing"
  | "resources"
  | "glossary";

interface Business {
  id: number;
  name: string;
  category: string;
  trustScore: number;
  verificationLevel: 1 | 2 | 3; // 1 = Verified, 2 = Trusted, 3 = Certified
  reviews: number;
  rating: number;
  complaints: number;
  location: string;
  since: number;
  description: string;
  website: string;
  phone: string;
  email: string;
  responseRate: number;
  tags: string[];
}

interface ScamAlert {
  id: number;
  title: string;
  severity: "critical" | "high" | "medium" | "low";
  reports: number;
  date: string;
  category: string;
  description: string;
  targets: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────

const BUSINESSES: Business[] = [
  {
    id: 1,
    name: "Dangote Cement PLC",
    category: "Manufacturing & Construction",
    trustScore: 96,
    verificationLevel: 3,
    reviews: 2450,
    rating: 4.8,
    complaints: 4,
    location: "Lagos, Nigeria",
    since: 1981,
    description:
      "Nigeria's multinational cement manufacturer. Fully registered with CAC and SEC. Adheres to highest production quality and environmental regulatory standards.",
    website: "dangotecement.com",
    phone: "+234 (1) 2712200",
    email: "customercare@dangote.com",
    responseRate: 99,
    tags: ["CAC Registered", "SEC Listed", "SON Certified", "ISO 9001:2015"],
  },
  {
    id: 2,
    name: "Flutterwave Technology Solutions",
    category: "Financial Technology",
    trustScore: 92,
    verificationLevel: 2,
    reviews: 1845,
    rating: 4.5,
    complaints: 18,
    location: "Lagos, Nigeria",
    since: 2016,
    description:
      "Leading payment infrastructure provider in Africa. Licensed by Central Bank of Nigeria (CBN) as a Payment Service Provider and PCI-DSS certified.",
    website: "flutterwave.com",
    phone: "+234 (1) 8889500",
    email: "support@flutterwavego.com",
    responseRate: 95,
    tags: ["CBN Licensed", "PCI-DSS Level 1", "NDPR Compliant"],
  },
  {
    id: 3,
    name: "Paystack Payments Limited",
    category: "Financial Technology",
    trustScore: 95,
    verificationLevel: 3,
    reviews: 2100,
    rating: 4.7,
    complaints: 6,
    location: "Ikeja, Lagos",
    since: 2015,
    description:
      "High-growth payment gateway enabling businesses in Africa to accept online card, bank transfer, and mobile money payments securely. Regulated by CBN.",
    website: "paystack.com",
    phone: "+234 (1) 4405500",
    email: "support@paystack.com",
    responseRate: 98,
    tags: ["CBN Regulated", "PCI-DSS Compliant", "NDPR Audited"],
  },
  {
    id: 4,
    name: "Glo Healthcare & Diagnostics",
    category: "Medical Services",
    trustScore: 78,
    verificationLevel: 1,
    reviews: 142,
    rating: 4.0,
    complaints: 3,
    location: "Wuse II, Abuja",
    since: 2021,
    description:
      "Modern private diagnostic center providing laboratory, radiology, and occupational health services. Accredited by HEFAMAA and MLSCN.",
    website: "glohealthcarediagnostics.ng",
    phone: "+234 (9) 9042211",
    email: "info@glohealthcarediagnostics.ng",
    responseRate: 88,
    tags: ["HEFAMAA Accredited", "MLSCN Registered"],
  },
  {
    id: 5,
    name: "Leadway Assurance Company Limited",
    category: "Insurance",
    trustScore: 94,
    verificationLevel: 3,
    reviews: 954,
    rating: 4.6,
    complaints: 1,
    location: "Iponri, Lagos",
    since: 1970,
    description:
      "One of Nigeria's premier corporate insurers. Regulated by NAICOM. Known for prompt claim settlement, solid underwriting capacity, and transparency.",
    website: "leadway.com",
    phone: "+234 (1) 2800700",
    email: "insure@leadway.com",
    responseRate: 100,
    tags: ["NAICOM Registered", "A+ Financial Rating"],
  },
  {
    id: 6,
    name: "SureBet9ja Tech",
    category: "Entertainment & Gaming",
    trustScore: 54,
    verificationLevel: 1,
    reviews: 312,
    rating: 2.8,
    complaints: 48,
    location: "Port Harcourt, Rivers",
    since: 2022,
    description:
      "Online sports betting and gaming entertainment portal. Subject to multiple dispute reviews regarding withdrawal times and policy clarity.",
    website: "surebet9jatech.com.ng",
    phone: "+234 (84) 455210",
    email: "support@surebet9jatech.co",
    responseRate: 60,
    tags: ["NLRC Licensed"],
  },
];

const SCAM_ALERTS: ScamAlert[] = [
  {
    id: 1,
    title: "Fake BVN / NIN Verification Text Messages",
    severity: "critical",
    reports: 5124,
    date: "July 07, 2026",
    category: "SMS Phishing",
    description:
      "Fraudsters send SMS claiming the user's BVN or NIN is blocked. Victims are directed to call a fraudulent number where scammers impersonate bank staff to harvest OTPs and PINs.",
    targets: "Nigerian bank account holders",
  },
  {
    id: 2,
    title: "Ponzi Schemes Disguised as 'Naira Smart Investment'",
    severity: "critical",
    reports: 3410,
    date: "June 28, 2026",
    category: "Investment Fraud",
    description:
      "Online platforms promising 50% returns in 2 hours via Peer-to-Peer structures. They crash within days after receiving initial deposits, leaving members empty-handed.",
    targets: "Students & young professionals",
  },
  {
    id: 3,
    title: "Impersonation of Customs Officers on Social Media",
    severity: "high",
    reports: 2210,
    date: "June 19, 2026",
    category: "Social Media Scam",
    description:
      "Profiles mimicking Nigeria Customs Service (NCS) officers offering impounded cars or goods at ridiculously low auction rates. Victims are asked to pay shipping/duty fees to personal accounts.",
    targets: "Online shoppers",
  },
  {
    id: 4,
    title: "Fake POS Agent Cash-Back and Double Charge Scams",
    severity: "high",
    reports: 1845,
    date: "June 11, 2026",
    category: "POS Terminal Fraud",
    description:
      "POS agents telling customers their transactions failed and requesting a second card insertion or transfer, only for both to clear. Some use modified terminals to skim card details.",
    targets: "Card users at roadside POS terminals",
  },
  {
    id: 5,
    title: "Counterfeit E-Commerce Instagram Shops",
    severity: "high",
    reports: 1540,
    date: "June 05, 2026",
    category: "Instagram Retail Fraud",
    description:
      "Instagram boutiques displaying trending clothes or gadgets. They request bank transfer payment first, then block the buyer or deliver substandard items with no refund route.",
    targets: "Instagram buyers in Lagos & Abuja",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I avoided losing N350,000 on a fake customs auction car deal. SBO showed the profile page for the broker had zero verification and an active scam alert rating. I walked away.",
    author: "Chidi E.",
    location: "Surulere, Lagos",
    date: "June 2026",
  },
  {
    quote:
      "Displaying the SBO Certified Badge on our agency website transformed our business onboarding process. Nigerian clients trust us instantly because SBO verifies our physical address and legal status.",
    author: "Folake O.",
    role: "CEO, LeadWeb Media Agency",
    location: "Lekki, Lagos",
    date: "May 2026",
  },
  {
    quote:
      "SBO mediated our dispute with an online retail shop when they sent the wrong furniture. Once SBO stepped in, they responded and refunded my money in 48 hours.",
    author: "Bello A.",
    location: "Wuse, Abuja",
    date: "April 2026",
  },
];

const ARTICLES = [
  {
    id: 1,
    category: "Scam Alerts",
    title: "How to Spot a Fake Instagram Retail Page",
    summary:
      "The 4 red flags of Nigerian retail fraud, from locked comments to dynamic name changes and refusal of Pay on Delivery.",
    date: "July 01, 2026",
    readTime: "5 min",
  },
  {
    id: 2,
    category: "Consumer Rights",
    title:
      "Understanding Federal Competition and Consumer Protection Commission (FCCPC) Guidelines",
    summary:
      "A practical guide to your rights as a Nigerian consumer when buying goods online and how to escalate unresolved disputes.",
    date: "June 24, 2026",
    readTime: "8 min",
  },
  {
    id: 3,
    category: "Business Trust",
    title: "Why CAC Registration is Only the First Step in Business Trust",
    summary:
      "How modern businesses in Nigeria build absolute transparency by verifying physical operations, tax compliance, and client service metrics.",
    date: "June 15, 2026",
    readTime: "6 min",
  },
];

const TRUST_STATS = [
  { value: "45K+", label: "Nigerian verified businesses" },
  { value: "120K+", label: "Validated consumer reports" },
  { value: "94%", label: "Mediated dispute resolution rate" },
  { value: "₦1.8B", label: "Estimated citizen losses prevented" },
];

const FAQ_ITEMS = [
  {
    category: "Consumers",
    q: "How does SBO verify a business?",
    a: "SBO performs a thorough multi-stage verification. First, we confirm registration with the Corporate Affairs Commission (CAC). Second, we conduct physical site visits to verify real office locations. Third, we verify officer identities via BVN/NIN checks and cross-reference licenses with regulatory bodies like CBN, NAICOM, HEFAMAA, or NAFDAC where applicable.",
  },
  {
    category: "Consumers",
    q: "Is SBO a government agency?",
    a: "No. SBO is an independent consumer protection and digital trust authority. We work to complement the efforts of regulators like the FCCPC, CAC, and CBN by providing a transparent, publicly accessible database of business trust scores and scam alerts.",
  },
  {
    category: "Businesses",
    q: "How can my business upgrade to SBO Trusted or SBO Certified?",
    a: "Every business starts at Level 1 (SBO Verified) after basic CAC & identity verification. To achieve Level 2 (SBO Trusted), you must submit tax clearance documents, provide customer service response guarantees, and maintain a Trust Score of 80+. Level 3 (SBO Certified) requires an in-person physical audit, a minimum of 12 months on the platform with a Trust Score of 90+, and zero unresolved customer complaints.",
  },
  {
    category: "Verification",
    q: "What is the cost of SBO Business Verification?",
    a: "Level 1 (SBO Verified) is priced at ₦25,000 annually to cover CAC validation and ID check costs. Level 2 (SBO Trusted) is ₦75,000 annually. Level 3 (SBO Certified) is ₦150,000 annually, which covers the expenses of our physical field agent audit and advanced background checks.",
  },
  {
    category: "Complaints",
    q: "What happens if a customer files a complaint against my business?",
    a: "When a complaint is filed, SBO alerts your business immediately. You have 7 business days to submit an initial response or offer a resolution. If the complaint is resolved to the customer's satisfaction, it is marked as 'Resolved' and supports your trust score. Unresolved or ignored complaints negatively affect your score and can lead to verification downgrade.",
  },
  {
    category: "Security",
    q: "How does SBO prevent fake reviews and scam reports?",
    a: "We utilize multi-factor verification. To submit a review or scam report, users must verify their phone number via OTP and upload proof of transaction (receipts, chat history, or payment alerts). Submissions are verified by automated flags and human review before going live.",
  },
];

const SERVICES = [
  {
    id: "verification",
    title: "Business Verification",
    for: "Nigerian SMEs & Large Corporates",
    problem:
      "Customers are skeptical of online brands due to rising internet fraud.",
    benefits:
      "Increase sales conversions, secure faster customer onboarding, and build a verified profile page.",
    process:
      "Submit CAC status, officer details, and pay verification fee. Our agents validate the documents in 3–5 days.",
    price: "From ₦25,000/yr",
  },
  {
    id: "accreditation",
    title: "SBO Trust Accreditation",
    for: "Established Brands & FinTechs",
    problem:
      "Differentiating your business in a highly competitive digital market.",
    benefits:
      "High-trust SBO badges for your website, priority dispute resolution, and premium profile ranking.",
    process:
      "Maintain a Trust Score of 85+ for 6 months, verify compliance structures, and complete a digital security check.",
    price: "₦75,000/yr",
  },
  {
    id: "complaints",
    title: "Dispute Resolution & Mediation",
    for: "Consumers & Merchant Services",
    problem:
      "Unresolved merchant transactions causing chargebacks and brand damage.",
    benefits:
      "Avoid legal escalation, restore trust with customers, and keep your business directory status clean.",
    process:
      "Consumers file transaction disputes. SBO agents mediate between merchant and client to secure refunds/replacements.",
    price: "Free for verified consumers",
  },
  {
    id: "scams",
    title: "Live Scam Reporting & Alerting",
    for: "General Nigerian Public",
    problem:
      "Fast-evolving digital bank scams, identity theft, and imposter retail brands.",
    benefits:
      "Alert others immediately to trending numbers/accounts, helping to freeze fraudulent merchant systems.",
    process:
      "Upload phone numbers, bank details, and screenshots of scammers. We broadcast validated reports within hours.",
    price: "100% Free",
  },
  {
    id: "consulting",
    title: "Digital Trust Consulting",
    for: "Corporate Organizations",
    problem: "Data protection alignment and customer trust policy frameworks.",
    benefits:
      "Complete NDPR (Nigeria Data Protection Regulation) compliance audits and secure transaction pipelines.",
    process:
      "Engage our compliance team for full threat assessment, data map reviews, and customer trust design.",
    price: "Custom Pricing",
  },
];

const GLOSSARY_TERMS = [
  {
    term: "Business Verification",
    definition:
      "The formal process of validating a business's legal existence, physical coordinates, and executive officers' identities to ensure the entity is not a shell setup or clone.",
    why: "Prevents internet buyers from paying fraudulent merchants who disappear after bank transfer.",
    related: "CAC Registry, Physical Audit, BVN Verification",
  },
  {
    term: "Accreditation",
    definition:
      "An elite recognition awarded to verified Nigerian businesses who meet advanced security, compliance, customer relationship, and dispute resolution standards set by SBO.",
    why: "Signifies to customers and payment gateways that the business is highly reliable.",
    related: "Trust Score, Level 3 Certification, FCCPC Compliance",
  },
  {
    term: "Trust Score",
    definition:
      "A dynamic rating scale from 0 to 100 calculated by SBO using factors like age of business, physical checks, review ratings, complaint resolution ratios, and verification state.",
    why: "Provides immediate trust insight so consumers don't have to guess.",
    related: "Verification Level, Dispute Mediation",
  },
  {
    term: "Advance Fee Fraud (419)",
    definition:
      "A scam technique where victims are persuaded to pay an upfront fee to secure a large payout, auction purchase, employment letter, or logistics delivery that doesn't exist.",
    why: "One of the most persistent fraud types affecting digital retail and shipping pipelines.",
    related: "Impersonation Scams, Live Alerts",
  },
  {
    term: "Identity Theft",
    definition:
      "The unauthorized usage of a citizen's BVN, NIN, card PIN, or phone details to open bank accounts, obtain credit, or register fraudulent business credentials.",
    why: "Scammers use stolen identities to distance themselves from fraudulent money trails.",
    related: "SMS Phishing, OTP Harvesting",
  },
  {
    term: "Dispute Mediation",
    definition:
      "An independent review pathway managed by SBO to assist consumers and registered merchants in resolving delivery and service quality issues amicably.",
    why: "Saves high legal fees and preserves merchant reputations.",
    related: "Complaints Portal, Resolution Rate",
  },
];

const PRICING_PLANS: Array<{
  name: string;
  price: string;
  period: string;
  desc?: string;
  features: string[];
  cta: string;
  level: 1 | 2 | 3;
  recommended: boolean;
}> = [
  {
    name: "SBO Verified (Level 1)",
    price: "₦25,000",
    period: "per year",
    desc: "Confirm legal existence and basic registration details.",
    features: [
      "CAC Status Verification",
      "Executive Identity Checks",
      "SBO Level 1 Verified Badge",
      "Standard Profile Listing",
      "Public Review Board",
      "Email Customer Support",
    ],
    cta: "Verify Business",
    level: 1,
    recommended: false,
  },
  {
    name: "SBO Trusted (Level 2)",
    price: "₦75,000",
    period: "per year",
    desc: "For brands seeking to showcase deep reliability and tax alignment.",
    features: [
      "All Level 1 Features Included",
      "Tax Compliance Validation",
      "SBO Level 2 Trusted Badge",
      "Priority Search Placement",
      "Interactive Review Response Tools",
      "7-Day Mediation SLA",
      "WhatsApp & Phone Support",
    ],
    cta: "Upgrade to Trusted",
    level: 2,
    recommended: true,
  },
  {
    name: "SBO Certified (Level 3)",
    price: "₦150,000",
    period: "per year",
    desc: "The absolute gold standard of trust. Best for top e-commerce and FinTech brands.",
    features: [
      "All Level 2 Features Included",
      "In-Person Physical Audit & Verification",
      "SBO Level 3 Certified Gold Badge",
      "Premium Featured Homepage Listing",
      "Dedicated Trust Account Manager",
      "Custom Verification Embeds for Website",
      "Priority API Integration Checkups",
    ],
    cta: "Apply for Certification",
    level: 3,
    recommended: false,
  },
];

const RESOURCES = [
  {
    title: "Nigerian Consumer Scam Prevention Handbook 2026",
    desc: "An exhaustive guide detailing active retail, banking, and real estate scams in Lagos, Abuja, and Port Harcourt.",
    type: "Guide PDF",
    tag: "Scam Prevention",
  },
  {
    title: "SME Trust Architecture Checklist",
    desc: "Actionable items for small businesses to configure payment gateways, security policy pages, and return policies.",
    type: "Checklist Template",
    tag: "Business Trust",
  },
  {
    title: "Digital Safety Tips for Roadside POS Agents",
    desc: "A brief card checklist on maintaining terminal integrity and protecting cash-out points from local fraud syndicates.",
    type: "Printable Guide",
    tag: "Online Safety",
  },
  {
    title: "Q1 2026 Nigeria Digital Trust & Security Report",
    desc: "Quarterly statistics on consumer dispute mediation rates, average recovery times, and active SMS scam channels.",
    type: "Whitepaper Report",
    tag: "Research",
  },
];

// ── Utilities ────────────────────────────────────────────────────────────────

function trustScoreColor(score: number) {
  if (score >= 90) return "#00B800"; // Brand Green
  if (score >= 75) return "#0420BF"; // Brand Blue
  if (score >= 55) return "#D4A017"; // Gold / Amber
  return "#B91C1C"; // Destructive Red
}

function trustScoreLabel(score: number) {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Trusted";
  if (score >= 55) return "Fair";
  return "High Risk";
}

function severityColor(severity: ScamAlert["severity"]) {
  return {
    critical: "#B91C1C",
    high: "#D4A017",
    medium: "#0420BF",
    low: "#00B800",
  }[severity];
}

function severityLabel(severity: ScamAlert["severity"]) {
  return severity.charAt(0).toUpperCase() + severity.slice(1);
}

// ── Badge Renderer ───────────────────────────────────────────────────────────

function SBOVerifiedBadge({
  level,
  size = "sm",
}: {
  level: 1 | 2 | 3;
  size?: "sm" | "md" | "lg";
}) {
  const styles = {
    1: {
      bg: "bg-[#E8ECFA] text-[#0420BF] border-[#0420BF]/20",
      text: "SBO Verified",
      color: "#0420BF",
    },
    2: {
      bg: "bg-[#E6F9E6] text-[#00B800] border-[#00B800]/20",
      text: "SBO Trusted",
      color: "#00B800",
    },
    3: {
      bg: "bg-gradient-to-r from-[#FFF9E6] to-[#FFF1CC] text-[#D4A017] border-[#D4A017]/35 shadow-sm font-bold",
      text: "SBO Certified",
      color: "#D4A017",
    },
  }[level];

  const sizeClasses = {
    sm: "px-2 py-0.5 text-[10px] tracking-wider font-bold gap-1 border",
    md: "px-3 py-1.5 text-xs font-bold gap-1.5 border shadow-sm",
    lg: "px-4 py-2.5 text-sm font-extrabold gap-2 border-2 shadow",
  }[size];

  return (
    <span
      className={`inline-flex items-center rounded uppercase ${styles.bg} ${sizeClasses}`}
    >
      <Shield
        size={size === "sm" ? 10 : size === "md" ? 14 : 18}
        fill={styles.color}
        fillOpacity={0.15}
      />
      <span>{styles.text}</span>
    </span>
  );
}

// ── Shared Components ────────────────────────────────────────────────────────

function StarRating({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={
            n <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "fill-gray-200 text-gray-200"
          }
        />
      ))}
    </span>
  );
}

function TrustScoreRing({
  score,
  size = 80,
}: {
  score: number;
  size?: number;
}) {
  const sw = Math.max(5, size * 0.075);
  const r = (size - sw * 2) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (score / 100) * c;
  const col = trustScoreColor(score);
  const mid = size / 2;
  return (
    <div
      className="relative inline-flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0"
        style={{ transform: "rotate(-90deg)" }}
      >
        <circle
          cx={mid}
          cy={mid}
          r={r}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth={sw}
        />
        <circle
          cx={mid}
          cy={mid}
          r={r}
          fill="none"
          stroke={col}
          strokeWidth={sw}
          strokeDasharray={c}
          strokeDashoffset={off}
          strokeLinecap="round"
        />
      </svg>
      <div className="text-center relative z-10">
        <div
          className="font-bold leading-none tabular-nums"
          style={{ fontSize: size * 0.29, color: col }}
        >
          {score}
        </div>
        <div
          className="uppercase tracking-widest mt-0.5"
          style={{
            fontSize: Math.max(6, size * 0.09),
            color: col,
            letterSpacing: "0.08em",
          }}
        >
          {trustScoreLabel(score)}
        </div>
      </div>
    </div>
  );
}

function BusinessCard({
  business,
  setPage,
}: {
  business: Business;
  setPage: (p: Page) => void;
}) {
  return (
    <div
      className="bg-card border border-border rounded-lg p-5 hover:border-primary/50 hover:shadow-md transition-all duration-300 cursor-pointer group flex flex-col justify-between"
      onClick={() => setPage("profile")}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0420BF] mb-1">
              {business.category}
            </div>
            <h3
              className="font-bold text-foreground group-hover:text-primary transition-colors text-base leading-snug mb-1 line-clamp-1"
              style={SERIF}
            >
              {business.name}
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin
                size={10}
                className="flex-shrink-0 text-muted-foreground"
              />
              {business.location}
            </div>
          </div>
          <TrustScoreRing score={business.trustScore} size={54} />
        </div>

        <div className="flex items-center gap-2 mb-3">
          <SBOVerifiedBadge level={business.verificationLevel} size="sm" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border/60 text-center">
        <div>
          <div className="text-sm font-bold text-foreground tabular-nums">
            {business.rating.toFixed(1)}
          </div>
          <div className="text-[10px] text-muted-foreground">Rating</div>
        </div>
        <div className="border-x border-border/60">
          <div className="text-sm font-bold text-foreground tabular-nums">
            {business.reviews.toLocaleString()}
          </div>
          <div className="text-[10px] text-muted-foreground">Reviews</div>
        </div>
        <div>
          <div
            className={`text-sm font-bold tabular-nums ${business.complaints > 10 ? "text-red-600" : business.complaints > 0 ? "text-amber-600" : "text-green-700"}`}
          >
            {business.complaints}
          </div>
          <div className="text-[10px] text-muted-foreground">Complaints</div>
        </div>
      </div>
    </div>
  );
}

// ── Navigation ────────────────────────────────────────────────────────────────

function Nav({
  currentPage,
  setPage,
}: {
  currentPage: Page;
  setPage: (p: Page) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links: { label: string; page: Page }[] = [
    { label: "Verify Directory", page: "directory" },
    { label: "Scam alerts", page: "scam" },
    { label: "Services", page: "services" },
    { label: "Pricing", page: "pricing" },
    { label: "Resources Hub", page: "resources" },
    { label: "FAQ Center", page: "faq" },
    { label: "About Us", page: "about" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-white border-b border-border transition-all duration-300 ${scrolled ? "shadow-md h-[96px]" : "h-[106px]"}`}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between gap-4">
        <button
          onClick={() => setPage("home")}
          className="flex-shrink-0 flex items-center py-2"
        >
          <img
            src={logoSrc}
            alt="SBO — Safe Business Online"
            className="h-[84px] w-auto object-contain transition-all duration-300"
          />
        </button>

        <nav className="hidden lg:flex items-center gap-0.5">
          {links.map((l) => (
            <button
              key={l.page}
              onClick={() => setPage(l.page)}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${currentPage === l.page ? "text-[#0420BF] border-b-2 border-[#0420BF] font-extrabold" : "text-muted-foreground hover:text-[#0420BF]"}`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
          <button
            onClick={() => setPage("report")}
            className="text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700 transition-colors flex items-center gap-1.5"
          >
            <Flag size={14} className="animate-pulse" /> Report Scam
          </button>
          <div className="w-px h-5 bg-border" />
          <button
            onClick={() => setPage("directory")}
            className="px-5 py-2.5 bg-[#0420BF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#03189c] hover:shadow-md transition-all"
          >
            Get Verified
          </button>
        </div>

        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-border shadow-xl absolute top-full inset-x-0 z-40 max-h-[85vh] overflow-y-auto">
          <div className="px-6 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.page}
                onClick={() => {
                  setPage(l.page);
                  setMenuOpen(false);
                }}
                className={`py-3 text-sm font-semibold uppercase tracking-wider text-left border-b border-border/40 last:border-0 ${currentPage === l.page ? "text-[#0420BF]" : "text-muted-foreground"}`}
              >
                {l.label}
              </button>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-border mt-2">
              <button
                onClick={() => {
                  setPage("report");
                  setMenuOpen(false);
                }}
                className="py-3 text-sm font-bold text-red-600 text-left flex items-center gap-2"
              >
                <Flag size={14} /> Report Scam
              </button>
              <button
                onClick={() => {
                  setPage("pricing");
                  setMenuOpen(false);
                }}
                className="w-full py-3 bg-[#0420BF] text-white text-center text-xs font-bold uppercase tracking-wider rounded"
              >
                Get Verified
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer({ setPage }: { setPage: (p: Page) => void }) {
  const cols: { title: string; links: [string, Page][] }[] = [
    {
      title: "For Consumers",
      links: [
        ["Verify Business", "directory"],
        ["Live Scam Alerts", "scam"],
        ["Report a Scam", "report"],
        ["File a Dispute", "contact"],
        ["Glossary Page", "glossary"],
      ],
    },
    {
      title: "For Businesses",
      links: [
        ["Accreditation Programs", "services"],
        ["SBO Verification", "pricing"],
        ["Business Solutions", "services"],
        ["Verify Pricing", "pricing"],
        ["Consulting & Audits", "services"],
      ],
    },
    {
      title: "Resources Hub",
      links: [
        ["Trust Center", "trust"],
        ["FAQ Base", "faq"],
        ["SBO Educational Blog", "blog"],
        ["Transparency Documents", "resources"],
        ["Media Kit", "about"],
      ],
    },
    {
      title: "Legal & Entity",
      links: [
        ["About SBO Nigeria", "about"],
        ["Connect/Contact", "contact"],
        ["Privacy Protocol", "about"],
        ["Terms of Usage", "about"],
        ["Anti-Fraud Policy", "trust"],
      ],
    },
  ];

  return (
    <footer
      className="bg-[#0F1A2E] text-white border-t-4 border-[#0420BF]"
      style={SANS}
    >
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-1 flex flex-col justify-start">
            <img
              src={logoSrc}
              alt="SBO"
              className="h-16 w-auto object-contain mb-5 brightness-0 invert self-start"
            />
            <p className="text-xs text-white/50 leading-relaxed max-w-[220px] mb-4">
              Safe Business Online Nigeria — Independent authority for merchant
              authentication, transaction confidence, and fraud defense.
            </p>
            <div className="flex items-center gap-1.5 text-[10px] text-white/40">
              <Lock size={11} className="text-[#00B800]" />{" "}
              <span>ISO 27001 & NDPR Certified</span>
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/30 mb-4">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map(([label, page]) => (
                  <li key={label}>
                    <button
                      onClick={() => setPage(page)}
                      className="text-xs text-white/55 hover:text-white transition-colors text-left"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/30">
          <span>
            © 2026 Safe Business Online Nigeria. All rights reserved. Registered
            SBO Digital Trust initiative.
          </span>
          <span>
            Official Trust Partner · Nigeria Consumer Security Coalition
          </span>
        </div>
      </div>
    </footer>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────────────────────

function HomePage({ setPage }: { setPage: (p: Page) => void }) {
  const [query, setQuery] = useState("");

  return (
    <main className="pt-[106px]">
      {/* HERO SECTION ──────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-border/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Messaging & Search */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <span className="px-2.5 py-1 bg-[#E8ECFA] text-[#0420BF] text-[10px] font-extrabold uppercase tracking-[0.15em] rounded">
                  Nigerian Merchant Registry
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#00B800] animate-pulse" />
                <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                  Live & Monitored
                </span>
              </div>

              <h1
                className="text-[3.2rem] lg:text-[4rem] font-black leading-[1.08] tracking-tight text-[#0F1A2E] mb-6"
                style={SERIF}
              >
                Securing{" "}
                <span className="text-[#0420BF]">Nigerian Commerce</span> with
                Digital Trust.
              </h1>

              <p className="text-base text-muted-foreground max-w-[540px] mb-8 leading-relaxed">
                Verify incorporation records, confirm local physical
                coordinates, check verified consumer reviews, and report
                advance-fee scams to protect citizen wallets.
              </p>

              <div className="flex items-stretch max-w-[560px] mb-6 shadow-sm border border-border hover:border-primary/40 rounded overflow-hidden transition-all bg-white">
                <div className="flex-1 flex items-center gap-3 px-4 py-3.5">
                  <Search
                    size={16}
                    className="text-muted-foreground flex-shrink-0"
                  />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && setPage("directory")}
                    type="text"
                    placeholder="Search company name, CAC number, phone or website..."
                    className="flex-1 text-sm bg-transparent outline-none placeholder:text-muted-foreground/60 text-foreground font-medium"
                  />
                </div>
                <button
                  onClick={() => setPage("directory")}
                  className="px-6 bg-[#0420BF] text-white text-xs font-extrabold uppercase tracking-wider hover:bg-[#03189c] transition-colors whitespace-nowrap"
                >
                  Search Directory
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  onClick={() => setPage("report")}
                  className="text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-700 transition-colors flex items-center gap-1.5"
                >
                  <Flag size={14} /> Report a Nigerian Scam Alert
                </button>
                <span className="text-muted-foreground/40 hidden sm:inline">
                  |
                </span>
                <button
                  onClick={() => setPage("services")}
                  className="text-xs font-bold uppercase tracking-wider text-[#0420BF] hover:text-[#03189c] transition-colors flex items-center gap-1"
                >
                  How we verify <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Right Column: Custom Generated Imagery */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-muted">
                <img
                  src="/hero.png"
                  alt="Nigerian Businesswoman"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-[#0F1A2E]/95 backdrop-blur-sm border border-white/10 p-4 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AwardIcon className="text-[#00B800]" size={28} />
                    <div>
                      <div className="text-[10px] uppercase font-bold text-white/50 tracking-wider">
                        Independent Audit
                      </div>
                      <div className="text-xs font-bold text-white leading-tight">
                        Accredited Local Commerce
                      </div>
                    </div>
                  </div>
                  <SBOVerifiedBadge level={3} size="sm" />
                </div>
              </div>
              {/* Floating accent ring */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#0420BF]/10 rounded-full blur-xl -z-10" />
            </div>
          </div>

          {/* Stats Bar */}
          <div className="border-t border-border/80 mt-16 pt-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_STATS.map((s) => (
              <div
                key={s.label}
                className="bg-[#F8F9FC] border border-border/50 p-5 rounded-lg flex flex-col justify-center"
              >
                <div className="text-2xl font-black text-[#0420BF] tabular-nums">
                  {s.value}
                </div>
                <div className="text-xs text-muted-foreground font-semibold mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFICATION LEVEL EXPLAINER SECTION ────────────────────────────── */}
      <section className="py-16 bg-[#F8F9FC] border-b border-border/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
              Verification Standard
            </span>
            <h2
              className="text-3xl font-black text-[#0F1A2E] mt-3 mb-4"
              style={SERIF}
            >
              SBO Verified Business Badge System
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We operate three clear trust verification tiers for Nigerian
              entities. Each tier requires additional validation layers to
              confirm real-world accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Level 1 */}
            <div className="bg-white border border-border/80 p-8 rounded-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4">
                  <SBOVerifiedBadge level={1} size="md" />
                </div>
                <h3 className="text-lg font-bold text-[#0F1A2E] mb-3">
                  Legal Identity Confirmed
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  Confirms matching Corporate Affairs Commission (CAC) database
                  registration status, verified founders' identities, and active
                  email contact status.
                </p>
                <div className="border-t border-border/60 pt-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    Key Criteria:
                  </div>
                  <ul className="text-xs text-muted-foreground flex flex-col gap-2">
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-[#0420BF]" /> Verified
                      CAC RC / BN Number
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-[#0420BF]" /> Founder
                      BVN/NIN Verification
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-[#0420BF]" /> Basic
                      Dispute Resolution Commitment
                    </li>
                  </ul>
                </div>
              </div>
              <button
                onClick={() => setPage("pricing")}
                className="mt-8 w-full py-2.5 bg-[#F8F9FC] text-xs font-bold uppercase tracking-wider border border-border hover:bg-[#EEF0F7] transition-all text-[#0420BF]"
              >
                Get Verified Now
              </button>
            </div>

            {/* Level 2 */}
            <div className="bg-white border-2 border-[#00B800] p-8 rounded-lg shadow-md hover:shadow-lg transition-all flex flex-col justify-between relative">
              <span className="absolute -top-3 right-6 px-3 py-1 bg-[#00B800] text-white text-[9px] font-black uppercase tracking-wider rounded-full">
                Highly Popular
              </span>
              <div>
                <div className="mb-4">
                  <SBOVerifiedBadge level={2} size="md" />
                </div>
                <h3 className="text-lg font-bold text-[#0F1A2E] mb-3">
                  Certified Transparency
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  Requires proof of professional integrity, local operations
                  history, verified tax registry, and strict service Level
                  Agreements for customer dispute responses.
                </p>
                <div className="border-t border-border/60 pt-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                    Key Criteria:
                  </div>
                  <ul className="text-xs text-muted-foreground flex flex-col gap-2">
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-[#00B800]" /> Level 1
                      Standard + Tax Clearance
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-[#00B800]" /> Verified
                      Physical Office Location
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-[#00B800]" /> 7-Day
                      Dispute Resolution SLA
                    </li>
                  </ul>
                </div>
              </div>
              <button
                onClick={() => setPage("pricing")}
                className="mt-8 w-full py-2.5 bg-[#00B800] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#009b00] hover:shadow-md transition-all"
              >
                Get SBO Trusted Badge
              </button>
            </div>

            {/* Level 3 */}
            <div className="bg-[#0F1A2E] border border-white/10 text-white p-8 rounded-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4">
                  <SBOVerifiedBadge level={3} size="md" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">
                  The Gold Standard
                </h3>
                <p className="text-xs text-white/70 leading-relaxed mb-6">
                  Highest tier. Denotes organizations completing an on-site
                  facility audit by SBO agents, maintaining a Trust Score above
                  90, and passing annual anti-fraud screenings.
                </p>
                <div className="border-t border-white/10 pt-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-white/50 mb-2">
                    Key Criteria:
                  </div>
                  <ul className="text-xs text-white/70 flex flex-col gap-2">
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-[#D4A017]" /> Level 2
                      Standard + In-Person Audit
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-[#D4A017]" /> Trust Score
                      &gt; 90 For 12 Months
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={12} className="text-[#D4A017]" /> 0
                      Unresolved Customer Disputes
                    </li>
                  </ul>
                </div>
              </div>
              <button
                onClick={() => setPage("pricing")}
                className="mt-8 w-full py-2.5 bg-[#D4A017] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#b88910] hover:shadow-md transition-all"
              >
                Apply for Gold Standard
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC RECENTLY VERIFIED MERCHANTS ────────────────────────────── */}
      <section className="bg-white py-16 border-b border-border/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
                Verified Records
              </span>
              <h2
                className="text-3xl font-black text-[#0F1A2E] mt-3"
                style={SERIF}
              >
                Recently verified and audited merchants
              </h2>
            </div>
            <button
              onClick={() => setPage("directory")}
              className="text-xs font-bold uppercase tracking-wider text-[#0420BF] hover:text-[#03189c] mt-4 md:mt-0 flex items-center gap-1"
            >
              Browse Full Nigeria Directory <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Highlighted Leadway Assurance (Full Spanning Grid Card) */}
            <div className="lg:col-span-2 bg-[#F8F9FC] border border-border p-8 rounded-lg flex flex-col justify-between hover:shadow-md transition-all group">
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#0420BF] block mb-2">
                      {BUSINESSES[4].category}
                    </span>
                    <h3
                      className="text-2xl font-black text-[#0F1A2E] group-hover:text-primary transition-colors leading-tight"
                      style={SERIF}
                    >
                      {BUSINESSES[4].name}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                      <MapPin size={12} className="text-[#0420BF]" />
                      <span>{BUSINESSES[4].location}</span>
                    </div>
                  </div>
                  <TrustScoreRing score={BUSINESSES[4].trustScore} size={76} />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-xl">
                  {BUSINESSES[4].description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <SBOVerifiedBadge
                    level={BUSINESSES[4].verificationLevel}
                    size="md"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/80">
                <div>
                  <div className="text-lg font-black text-[#0F1A2E] tabular-nums">
                    {BUSINESSES[4].rating}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    Rating
                  </div>
                  <div className="mt-1">
                    <StarRating rating={BUSINESSES[4].rating} size={10} />
                  </div>
                </div>
                <div className="border-x border-border/80 px-4">
                  <div className="text-lg font-black text-[#0F1A2E] tabular-nums">
                    {BUSINESSES[4].reviews.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    Reviews
                  </div>
                </div>
                <div>
                  <div className="text-lg font-black text-[#00B800] tabular-nums">
                    {BUSINESSES[4].complaints}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    Complaints
                  </div>
                </div>
              </div>
            </div>

            {/* Side Listing Column */}
            <div className="flex flex-col gap-6">
              <BusinessCard business={BUSINESSES[0]} setPage={setPage} />
              <BusinessCard business={BUSINESSES[1]} setPage={setPage} />
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVE SCAM CENTER PANEL ────────────────────────────────────────── */}
      <section className="bg-[#0F1A2E] text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#00B800]">
                Defensive Intelligence
              </span>
              <h2 className="text-3xl font-black text-white mt-3" style={SERIF}>
                Active Citizen Scam & Fraud Feeds
              </h2>
            </div>
            <button
              onClick={() => setPage("scam")}
              className="text-xs font-bold uppercase tracking-wider text-[#00B800] hover:text-[#009b00] mt-4 md:mt-0 flex items-center gap-1"
            >
              View Threat Database <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/10 rounded-lg overflow-hidden">
            {SCAM_ALERTS.slice(0, 3).map((alert) => (
              <div
                key={alert.id}
                className="bg-[#0F1A2E] p-8 flex flex-col justify-between hover:bg-[#15233c] transition-all"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <span
                      className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: severityColor(alert.severity) + "25",
                        color: severityColor(alert.severity),
                      }}
                    >
                      {severityLabel(alert.severity)}
                    </span>
                    <span className="text-[10px] text-white/50 font-semibold">
                      {alert.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-3 leading-snug">
                    {alert.title}
                  </h3>
                  <p className="text-xs text-white/60 leading-relaxed mb-6">
                    {alert.description}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-4">
                  <span className="text-xs font-bold text-red-500 tabular-nums">
                    {alert.reports.toLocaleString()} reports
                  </span>
                  <span className="text-[10px] text-white/40 font-semibold">
                    {alert.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW SBO DEPLOYS TRUST IN NIGERIA ───────────────────────────────── */}
      <section className="bg-white py-16 border-b border-border/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Col: Explainer text */}
            <div className="lg:col-span-5">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
                Transparency Pipeline
              </span>
              <h2
                className="text-3xl font-black text-[#0F1A2E] mt-3 mb-5"
                style={SERIF}
              >
                How SBO audits and monitors trust levels
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Unlike sponsored directory listing companies, SBO maintains
                strict compliance procedures. No Nigerian business can pay to
                elevate their organic scoring.
              </p>
              <button
                onClick={() => setPage("trust")}
                className="text-xs font-bold uppercase tracking-wider text-[#0420BF] hover:text-[#03189c] flex items-center gap-1.5"
              >
                Review Our Complete Methodology <ArrowRight size={14} />
              </button>
            </div>

            {/* Right Col: 3-step vertical process layout */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {[
                {
                  n: "01",
                  title: "Corporate & Director Background Screening",
                  desc: "We pull legal validation records directly from the Corporate Affairs Commission (CAC) and crosscheck management identities via executive authentication databases.",
                },
                {
                  n: "02",
                  title: "Physical Operation Audits",
                  desc: "Our field agents conduct local physical visits to listed shop, restaurant, or office coordinates in primary economic zones to ensure real operational presence.",
                },
                {
                  n: "03",
                  title: "Continuous Dispute Mediation & Reporting",
                  desc: "We track online reviews, POS double charges, customer disputes, and bank transfer compliance. Score cards adapt in real-time if complaints are ignored.",
                },
              ].map((step, i) => (
                <div
                  key={step.n}
                  className="flex gap-5 bg-[#F8F9FC] border border-border/70 p-6 rounded-lg"
                >
                  <div className="text-lg font-black text-[#0420BF] tabular-nums">
                    {step.n}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0F1A2E] mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DUAL CTA PATHWAY ────────────────────────────────────────────────── */}
      <section className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Panel: Consumer Protection */}
          <div className="bg-[#0420BF] text-white px-8 lg:px-16 py-20 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/50">
                For Citizens
              </span>
              <h2
                className="text-3xl font-black text-white mt-4 mb-6 leading-tight"
                style={SERIF}
              >
                Protect your bank accounts before you buy online.
              </h2>
              <p className="text-sm text-white/70 leading-relaxed mb-8 max-w-md">
                Don't guess if an Instagram shop, property broker, or investment
                broker is legitimate. Check our public directory database first.
              </p>
              <ul className="flex flex-col gap-3 mb-10">
                <li className="flex items-start gap-2.5 text-xs text-white/90">
                  <CheckCircle
                    size={14}
                    className="mt-0.5 flex-shrink-0 text-[#00B800]"
                  />
                  <span>Verify CAC status and registration</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-white/90">
                  <CheckCircle
                    size={14}
                    className="mt-0.5 flex-shrink-0 text-[#00B800]"
                  />
                  <span>Scan active consumer complaint logs</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-white/90">
                  <CheckCircle
                    size={14}
                    className="mt-0.5 flex-shrink-0 text-[#00B800]"
                  />
                  <span>Report scam bank accounts and numbers</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setPage("directory")}
              className="px-6 py-3.5 bg-white text-[#0420BF] text-xs font-bold uppercase tracking-wider hover:bg-white/90 hover:shadow-md transition-all self-start"
            >
              Search Business Directory
            </button>
          </div>

          {/* Right Panel: Business Accreditation */}
          <div className="bg-[#F8F9FC] text-[#0F1A2E] px-8 lg:px-16 py-20 border-t md:border-t-0 md:border-l border-border/80 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
                For Corporations
              </span>
              <h2
                className="text-3xl font-black text-[#0F1A2E] mt-4 mb-6 leading-tight"
                style={SERIF}
              >
                Showcase your business trust verification.
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-md">
                Gain verified authority badges to display on your web pages. 84%
                of Nigerian customers feel secure buying from verified
                merchants.
              </p>
              <ul className="flex flex-col gap-3 mb-10">
                <li className="flex items-start gap-2.5 text-xs text-muted-foreground">
                  <CheckCircle
                    size={14}
                    className="mt-0.5 flex-shrink-0 text-[#00B800]"
                  />
                  <span>Earn Level 1, 2, or 3 SBO trust badges</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-muted-foreground">
                  <CheckCircle
                    size={14}
                    className="mt-0.5 flex-shrink-0 text-[#00B800]"
                  />
                  <span>Publish response answers to user reviews</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-muted-foreground">
                  <CheckCircle
                    size={14}
                    className="mt-0.5 flex-shrink-0 text-[#00B800]"
                  />
                  <span>Access interactive mediation dashboards</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setPage("pricing")}
              className="px-6 py-3.5 bg-[#0420BF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#03189c] hover:shadow-md transition-all self-start"
            >
              Apply for SBO Badge
            </button>
          </div>
        </div>
      </section>

      {/* CITIZEN FEEDBACK & TESTIMONIALS ────────────────────────────────── */}
      <section className="bg-white py-16 border-b border-border/85">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
              Impact Stories
            </span>
            <h2
              className="text-3xl font-black text-[#0F1A2E] mt-3"
              style={SERIF}
            >
              Real experiences from Nigerian consumers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="bg-[#F8F9FC] border border-border/70 p-8 rounded-lg flex flex-col justify-between"
              >
                <p
                  className="text-sm text-foreground italic leading-relaxed mb-6"
                  style={SERIF}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="border-t border-border/60 pt-4">
                  <div className="text-xs font-bold text-[#0F1A2E]">
                    {t.author}
                  </div>
                  {"role" in t && t.role && (
                    <div className="text-[10px] text-muted-foreground font-semibold mt-0.5">
                      {t.role}
                    </div>
                  )}
                  <div className="text-[10px] text-muted-foreground mt-0.5">
                    {t.location} · {t.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATIONAL KNOWLEDGE CARDS ────────────────────────────────────── */}
      <section className="bg-[#F8F9FC] py-16 border-b border-border/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
                Consumer Education
              </span>
              <h2
                className="text-3xl font-black text-[#0F1A2E] mt-3"
                style={SERIF}
              >
                Latest scam advisories & guides
              </h2>
            </div>
            <button
              onClick={() => setPage("blog")}
              className="text-xs font-bold uppercase tracking-wider text-[#0420BF] hover:text-[#03189c] mt-4 md:mt-0 flex items-center gap-1"
            >
              Read All Articles <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ARTICLES.map((a) => (
              <div
                key={a.id}
                className="bg-white border border-border/70 p-6 rounded-lg hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                onClick={() => setPage("blog")}
              >
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#0420BF] block mb-2">
                    {a.category}
                  </span>
                  <h3
                    className="text-base font-bold text-[#0F1A2E] group-hover:text-primary transition-colors leading-snug mb-3"
                    style={SERIF}
                  >
                    {a.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {a.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-border/40 pt-3 mt-4 text-[10px] text-muted-foreground font-semibold">
                  <span>{a.date}</span>
                  <span>{a.readTime} read</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER FORM ────────────────────────────────────────────────── */}
      <section className="bg-[#0F1A2E] text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-black mb-2 text-white" style={SERIF}>
                Weekly scam alert updates directly to your device.
              </h2>
              <p className="text-xs text-white/50">
                Zero marketing spam. Pure intelligence regarding active
                fraudulent bank accounts and numbers.
              </p>
            </div>
            <div className="lg:col-span-5 flex items-stretch gap-0 w-full rounded overflow-hidden border border-white/20">
              <input
                type="email"
                placeholder="Enter your email address..."
                className="flex-1 px-4 py-3 bg-white/10 text-white placeholder:text-white/30 text-xs outline-none focus:bg-white/15 transition-colors"
              />
              <button className="px-5 py-3 bg-[#0420BF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#03189c] transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// ── DIRECTORY PAGE ────────────────────────────────────────────────────────────

function DirectoryPage({ setPage }: { setPage: (p: Page) => void }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [verifiedOnly, setVerified] = useState(false);
  const [minScore, setMinScore] = useState(0);

  const categories = [
    "All",
    "Manufacturing & Construction",
    "Financial Technology",
    "Medical Services",
    "Insurance",
    "Entertainment & Gaming",
  ];

  const filtered = BUSINESSES.filter((b) => {
    if (
      query &&
      !b.name.toLowerCase().includes(query.toLowerCase()) &&
      !b.category.toLowerCase().includes(query.toLowerCase())
    )
      return false;
    if (category !== "All" && b.category !== category) return false;
    if (verifiedOnly && b.verificationLevel < 2) return false;
    if (b.trustScore < minScore) return false;
    return true;
  });

  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            Search Registry
          </span>
          <h1
            className="text-3xl font-black text-[#0F1A2E] mt-2 mb-6"
            style={SERIF}
          >
            Find and verify registered Nigerian entities
          </h1>
          <div className="flex items-stretch max-w-2xl border border-border hover:border-primary/45 rounded overflow-hidden transition-all shadow-sm bg-white">
            <div className="flex-1 flex items-center gap-3 px-4 py-3.5">
              <Search
                size={16}
                className="text-muted-foreground flex-shrink-0"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="Enter company name, CAC status, phone, website or category..."
                className="flex-1 text-sm bg-transparent outline-none text-foreground font-medium"
              />
              {query && (
                <button onClick={() => setQuery("")}>
                  <X size={14} className="text-muted-foreground" />
                </button>
              )}
            </div>
            <button className="px-6 bg-[#0420BF] text-white text-xs font-extrabold uppercase tracking-wider hover:bg-[#03189c] transition-all">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:sticky lg:top-[122px] h-fit bg-white border border-border p-6 rounded-lg shadow-sm">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#0420BF] mb-4">
              Filter Registry
            </div>

            <div className="mb-6">
              <div className="text-xs font-bold text-[#0F1A2E] mb-2">
                Category
              </div>
              <div className="flex flex-col gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`text-left text-xs py-2 px-2.5 rounded transition-all leading-tight ${category === cat ? "bg-[#E8ECFA] text-[#0420BF] font-bold" : "text-muted-foreground hover:bg-[#F8F9FC] hover:text-foreground"}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6 border-t border-border/60 pt-5">
              <div className="text-xs font-bold text-[#0F1A2E] mb-3">
                Status
              </div>
              <label
                className="flex items-center gap-2.5 cursor-pointer"
                onClick={() => setVerified(!verifiedOnly)}
              >
                <div
                  className={`w-8 h-4 rounded-full relative transition-colors ${verifiedOnly ? "bg-[#0420BF]" : "bg-muted-foreground/30"}`}
                >
                  <div
                    className="absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all shadow-sm"
                    style={{ left: verifiedOnly ? "18px" : "2px" }}
                  />
                </div>
                <span className="text-xs text-foreground font-semibold">
                  SBO Trusted &amp; Certified only
                </span>
              </label>
            </div>

            <div className="border-t border-border/60 pt-5">
              <div className="text-xs font-bold text-[#0F1A2E] mb-2">
                Min Trust Score: {minScore}+
              </div>
              <input
                type="range"
                min={0}
                max={90}
                step={10}
                value={minScore}
                onChange={(e) => setMinScore(Number(e.target.value))}
                className="w-full accent-[#0420BF]"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground mt-1 font-semibold">
                <span>Any</span>
                <span>90+</span>
              </div>
            </div>
          </aside>

          {/* Results Area */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="text-xs text-muted-foreground font-semibold">
                <span className="text-[#0F1A2E] font-black">
                  {filtered.length}
                </span>{" "}
                {filtered.length === 1 ? "merchant" : "merchants"} found in
                Nigeria
              </p>
              <select className="text-xs font-semibold border border-border bg-white px-3 py-2 rounded text-foreground outline-none shadow-sm cursor-pointer">
                <option>Sort: Trust Score</option>
                <option>Sort: Most Reviews</option>
                <option>Sort: Newest</option>
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20 border border-border bg-white rounded-lg shadow-sm">
                <Search
                  size={32}
                  className="mx-auto text-muted-foreground/20 mb-4"
                />
                <p className="text-sm font-bold text-foreground">
                  No matches found in SBO Directory
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Try adapting your search keyword or clearing filters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((biz) => (
                  <BusinessCard key={biz.id} business={biz} setPage={setPage} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

// ── BUSINESS PROFILE PAGE ─────────────────────────────────────────────────────

function BusinessProfilePage({ setPage }: { setPage: (p: Page) => void }) {
  const biz = BUSINESSES[0];
  const [activeTab, setActiveTab] = useState<
    "overview" | "reviews" | "complaints"
  >("overview");

  const reviews = [
    {
      author: "Tunde A.",
      rating: 5,
      date: "May 28, 2026",
      title: "Top-tier delivery speed and packaging reliability",
      body: "Dangote Cement has maintained prompt response times for bulk orders. Our trucks were loaded and dispatched within the exact timeline requested. Fully satisfied with their customer care system.",
      verified: true,
      helpful: 42,
    },
    {
      author: "Nkechi O.",
      rating: 4,
      date: "April 15, 2026",
      title: "Excellent quality control, slow digital invoicing feedback",
      body: "The quality of cement batches is unmatched. Our only point of feedback is that email invoices sometimes take extra time. SBO rating is fully justified.",
      verified: true,
      helpful: 18,
    },
    {
      author: "Idris K.",
      rating: 5,
      date: "March 03, 2026",
      title: "Absolute standard of corporate transparency",
      body: "We've audited four bulk acquisitions and SBO verification status corresponds with corporate performance.",
      verified: true,
      helpful: 24,
    },
  ];

  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      {/* Profile Header */}
      <div className="border-b border-border/80 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <button
            onClick={() => setPage("directory")}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-[#0420BF] mb-6 transition-colors"
          >
            <ChevronRight size={12} className="rotate-180" /> Back to Directory
          </button>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-start">
            <div>
              <div className="flex items-center gap-3 flex-wrap mb-4">
                <SBOVerifiedBadge level={biz.verificationLevel} size="md" />
                <span className="text-xs text-[#0420BF] font-extrabold uppercase tracking-wider bg-[#E8ECFA] px-2.5 py-1 rounded">
                  {biz.category}
                </span>
              </div>
              <h1
                className="text-4xl font-black text-[#0F1A2E] mb-3 leading-tight"
                style={SERIF}
              >
                {biz.name}
              </h1>
              <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground font-semibold">
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#0420BF]" />
                  {biz.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe size={13} className="text-[#0420BF]" />
                  {biz.website}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-[#0420BF]" />
                  In business since {biz.since}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <TrustScoreRing score={biz.trustScore} size={90} />
              <div className="flex flex-col gap-2.5">
                <button
                  onClick={() => setPage("report")}
                  className="px-4 py-2 bg-red-600 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-red-700 transition-colors shadow-sm"
                >
                  <Flag size={13} /> File Dispute
                </button>
                <button className="px-4 py-2 border border-border text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-[#F8F9FC] transition-colors text-foreground">
                  <ExternalLink size={13} className="text-[#0420BF]" /> Visit
                  Website
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          {/* Main profile contents */}
          <div className="bg-white border border-border p-8 rounded-lg shadow-sm">
            {/* Tab links */}
            <div className="flex items-center border-b border-border/80 mb-8">
              {(["overview", "reviews", "complaints"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-3.5 text-xs font-bold uppercase tracking-wider border-b-2 -mb-px transition-colors ${activeTab === tab ? "border-[#0420BF] text-[#0420BF]" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                >
                  {tab}
                  {tab === "reviews"
                    ? ` (${biz.reviews.toLocaleString()})`
                    : tab === "complaints"
                      ? ` (${biz.complaints})`
                      : ""}
                </button>
              ))}
            </div>

            {/* Overview tab */}
            {activeTab === "overview" && (
              <div>
                <h2
                  className="text-xl font-bold text-[#0F1A2E] mb-4"
                  style={SERIF}
                >
                  Corporate Overview
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-prose">
                  {biz.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                  {[
                    {
                      label: "Trust Score Rating",
                      value: String(biz.trustScore),
                      sub: trustScoreLabel(biz.trustScore),
                      col: trustScoreColor(biz.trustScore),
                    },
                    {
                      label: "Verified Reviews",
                      value: String(biz.rating),
                      sub: `${biz.reviews.toLocaleString()} users`,
                      col: "",
                    },
                    {
                      label: "Response Rate",
                      value: `${biz.responseRate}%`,
                      sub: "Mediated SLA response",
                      col: "",
                    },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="bg-[#F8F9FC] border border-border p-5 rounded-lg"
                    >
                      <div
                        className="text-2xl font-black tabular-nums"
                        style={s.col ? { color: s.col } : { color: "#0F1A2E" }}
                      >
                        {s.value}
                      </div>
                      <div className="text-xs font-bold text-[#0F1A2E] mt-1">
                        {s.label}
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-0.5 font-semibold">
                        {s.sub}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F1A2E] mb-3">
                    SBO Authenticated Credentials
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {biz.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#F8F9FC] text-xs font-bold text-foreground border border-border rounded"
                      >
                        <CheckSquare size={12} className="text-[#00B800]" />{" "}
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Reviews tab */}
            {activeTab === "reviews" && (
              <div className="flex flex-col">
                {reviews.map((r, i) => (
                  <div
                    key={i}
                    className={`py-6 ${i < reviews.length - 1 ? "border-b border-border/80" : ""}`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <StarRating rating={r.rating} size={12} />
                          {r.verified && (
                            <span className="text-[10px] text-[#00B800] bg-[#E6F9E6] px-2 py-0.5 font-extrabold uppercase rounded">
                              Verified Citizen Reviewer
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-bold text-[#0F1A2E]">
                          {r.title}
                        </h3>
                      </div>
                      <div className="text-xs text-muted-foreground whitespace-nowrap flex-shrink-0 font-semibold">
                        {r.date}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      {r.body}
                    </p>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-[#0F1A2E]">
                        {r.author}
                      </span>
                      <button className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground font-semibold">
                        <ThumbsUp size={11} /> Helpful ({r.helpful})
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Complaints tab */}
            {activeTab === "complaints" && (
              <div>
                {biz.complaints === 0 ? (
                  <div className="text-center py-16 border border-border rounded-lg bg-[#F8F9FC]">
                    <CheckCircle2
                      size={32}
                      className="mx-auto text-[#00B800] mb-3"
                    />
                    <p className="text-sm font-bold text-foreground">
                      Clean Complaint History
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      This merchant has maintained a zero active complaint log
                      over 12 months.
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 p-4 border border-amber-200 rounded mb-6">
                      <AlertCircle size={16} />
                      <span>
                        {biz.complaints} dispute report(s) filed. 100% resolved
                        under mediation pipeline.
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      All consumer disputes filed against Dangote Cement PLC
                      were successfully closed with active verification status
                      intact.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="flex flex-col gap-6">
            <div className="bg-white border border-border p-6 rounded-lg shadow-sm">
              <h3 className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#0420BF] mb-4">
                Official Channels
              </h3>
              <div className="flex flex-col gap-3.5">
                <a
                  href={`tel:${biz.phone}`}
                  className="flex items-center gap-2.5 text-xs text-foreground hover:text-primary transition-colors font-semibold"
                >
                  <Phone
                    size={14}
                    className="text-muted-foreground flex-shrink-0"
                  />
                  {biz.phone}
                </a>
                <a
                  href={`mailto:${biz.email}`}
                  className="flex items-center gap-2.5 text-xs text-foreground hover:text-primary transition-colors font-semibold"
                >
                  <Mail
                    size={14}
                    className="text-muted-foreground flex-shrink-0"
                  />
                  {biz.email}
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2.5 text-xs text-foreground hover:text-primary transition-colors font-semibold"
                >
                  <Globe
                    size={14}
                    className="text-muted-foreground flex-shrink-0"
                  />
                  {biz.website}
                </a>
              </div>
            </div>

            <div className="bg-white border border-border p-6 rounded-lg shadow-sm">
              <h3 className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#0420BF] mb-4">
                Registry Coordinates
              </h3>
              <div className="flex flex-col">
                {[
                  ["Registration ID", "RC-XXXXX"],
                  ["Operational Zone", biz.location],
                  ["SBO Registry Year", "2022"],
                  ["SLA Resolution Speed", "48 Hours"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-4 py-2.5 border-b border-border/50 last:border-0 text-xs"
                  >
                    <span className="text-muted-foreground font-semibold">
                      {label}
                    </span>
                    <span className="font-bold text-[#0F1A2E] text-right">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-muted border border-border/70 p-4 rounded-lg">
              <div className="flex items-start gap-2.5 text-[11px] text-muted-foreground leading-relaxed">
                <Info
                  size={14}
                  className="mt-0.5 flex-shrink-0 text-[#0420BF]"
                />
                <p>
                  This SBO directory card is monitored for consumer protection.
                  Ratings and verified badges cannot be altered or removed by
                  private request.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

// ── SCAM CENTER PAGE ──────────────────────────────────────────────────────────

function ScamCenterPage({ setPage }: { setPage: (p: Page) => void }) {
  const [search, setSearch] = useState("");

  const filtered = SCAM_ALERTS.filter(
    (a) =>
      !search ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.category.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-[#0F1A2E] text-white">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#00B800]">
            Citizen Security Center
          </span>
          <h1
            className="text-4xl font-black text-white mt-2 mb-3"
            style={SERIF}
          >
            Active Nigerian Scam &amp; Threat Database
          </h1>
          <p className="text-xs text-white/60 max-w-lg mb-8 leading-relaxed">
            Protecting consumer financial details. Real-time updates from
            monitored reports across various commercial channels.
          </p>
          <div className="flex items-stretch max-w-lg border border-white/20 rounded overflow-hidden shadow">
            <div className="flex-1 flex items-center gap-3 bg-white/10 px-4 py-3">
              <Search size={16} className="text-white/40" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Search phone number, bank name, platform or category..."
                className="flex-1 text-sm bg-transparent outline-none text-white placeholder:text-white/30"
              />
            </div>
            <button
              onClick={() => setPage("report")}
              className="px-6 bg-red-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-colors whitespace-nowrap"
            >
              Submit Report
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Scam Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            {
              label: "Active alerts this month",
              value: "38",
              Icon: AlertTriangle,
              col: "text-red-500",
            },
            {
              label: "Citizen warning tickets",
              value: "8,945",
              Icon: Flag,
              col: "text-amber-500",
            },
            {
              label: "Monitored fraud channels",
              value: "82",
              Icon: Hash,
              col: "text-[#0420BF]",
            },
            {
              label: "Prevented losses",
              value: "₦1.8B",
              Icon: BarChart2,
              col: "text-[#00B800]",
            },
          ].map(({ label, value, Icon, col }) => (
            <div
              key={label}
              className="bg-white border border-border p-6 rounded-lg shadow-sm"
            >
              <Icon size={18} className={`mb-3.5 ${col}`} />
              <div className="text-2xl font-black text-[#0F1A2E] mb-0.5">
                {value}
              </div>
              <div className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                {label}
              </div>
            </div>
          ))}
        </div>

        <div className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#0420BF] mb-4">
          {filtered.length} active warning{filtered.length !== 1 ? "s" : ""} on
          record
        </div>

        <div className="flex flex-col border border-border bg-white rounded-lg shadow-sm divide-y divide-border/60">
          {filtered.map((alert) => (
            <div
              key={alert.id}
              className="p-6 hover:bg-[#F8F9FC] transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap mb-3">
                    <span
                      className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: severityColor(alert.severity) + "18",
                        color: severityColor(alert.severity),
                      }}
                    >
                      {severityLabel(alert.severity)}
                    </span>
                    <span className="text-xs text-[#0420BF] font-bold">
                      {alert.category}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">
                      &middot; Targeted users: {alert.targets}
                    </span>
                  </div>
                  <h3
                    className="text-base font-bold text-[#0F1A2E] mb-2 font-serif"
                    style={SERIF}
                  >
                    {alert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed max-w-4xl">
                    {alert.description}
                  </p>
                </div>
                <div className="flex lg:flex-col items-start lg:items-end justify-between lg:justify-between gap-4 flex-shrink-0 border-t lg:border-t-0 border-border/40 pt-4 lg:pt-0">
                  <div className="lg:text-right">
                    <div
                      className="text-xl font-black tabular-nums"
                      style={{ color: severityColor(alert.severity) }}
                    >
                      {alert.reports.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-muted-foreground font-bold uppercase">
                      Report Tickets
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground font-semibold">
                    {alert.date}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// ── REPORT SCAM PAGE ──────────────────────────────────────────────────────────

function ReportScamPage() {
  const [step, setStep] = useState(1);
  const [scamType, setScamType] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const scamTypes = [
    "Bank Transfer / P2P Fraud",
    "Instagram Retail Fraud",
    "SMS BVN / NIN Phishing",
    "Fake Customs Auction",
    "POS Merchant double charge",
    "Cryptocurrency Ponzi Schemes",
    "Fake Job Recruitment",
    "Other Channels",
  ];

  if (submitted) {
    return (
      <main className="pt-[106px] min-h-screen bg-[#F8F9FC] flex items-center justify-center">
        <div className="text-center max-w-md px-6 py-20 bg-white border border-border shadow-md rounded-lg">
          <div className="w-14 h-14 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={28} className="text-[#00B800]" />
          </div>
          <h2 className="text-2xl font-black text-[#0F1A2E] mb-3" style={SERIF}>
            Dispute Alert Logged
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed mb-4">
            Thank you. Your report has been validated and assigned alert
            tracking ID:{" "}
            <strong className="text-foreground">#SBO-NG-2026-9904</strong>.
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Our audit agents will process the submitted details. Verified bank
            accounts or phone channels will be blacklisted across our partners
            in 24 hours.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-3xl mx-auto px-6 py-10">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            Citizen Protection Portal
          </span>
          <h1
            className="text-3xl font-black text-[#0F1A2E] mt-2 font-serif"
            style={SERIF}
          >
            Report online transaction fraud
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Progress Bar */}
        <div className="flex items-center gap-0 mb-10">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="flex items-center gap-0 flex-1 last:flex-none"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors ${step >= n ? "bg-[#0420BF] text-white" : "bg-white border-2 border-border text-muted-foreground"}`}
              >
                {step > n ? <CheckCircle size={16} /> : n}
              </div>
              {n < 3 && (
                <div
                  className={`h-1 flex-1 transition-all duration-300 ${step > n ? "bg-[#0420BF]" : "bg-border"}`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="bg-white border border-border p-8 rounded-lg shadow-sm">
          {step === 1 && (
            <div>
              <h2 className="text-base font-bold text-[#0F1A2E] mb-1">
                What type of fraud did you experience?
              </h2>
              <p className="text-xs text-muted-foreground mb-6">
                Select the appropriate category below to route your ticket.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {scamTypes.map((t) => (
                  <button
                    key={t}
                    onClick={() => setScamType(t)}
                    className={`px-4 py-3.5 text-xs text-left border rounded transition-all font-semibold ${scamType === t ? "border-[#0420BF] bg-[#E8ECFA] text-[#0420BF]" : "border-border hover:border-primary/30 text-foreground"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button
                onClick={() => scamType && setStep(2)}
                disabled={!scamType}
                className="px-6 py-3 bg-[#0420BF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#03189c] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                Continue Setup
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-base font-bold text-[#0F1A2E] mb-1">
                Provide incident details
              </h2>
              <p className="text-xs text-muted-foreground mb-6 font-medium">
                Please include bank account details or social handles of the
                scammer.
              </p>
              <div className="flex flex-col gap-4 mb-8">
                <div>
                  <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                    Scammer handle, bank account, or phone number
                  </label>
                  <input
                    type="text"
                    className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-primary rounded bg-[#F8F9FC]"
                    placeholder="e.g. @ShopEasy_Lagos, BankName, AccountNo, 080XXXXXXXX"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                      Approximate loss amount (₦)
                    </label>
                    <input
                      type="text"
                      className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-primary rounded bg-[#F8F9FC]"
                      placeholder="e.g. 50,000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                      Date of transaction
                    </label>
                    <input
                      type="date"
                      className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-primary rounded bg-[#F8F9FC]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                    Describe the incident chronologically
                  </label>
                  <textarea
                    rows={5}
                    className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-primary rounded resize-none bg-[#F8F9FC]"
                    placeholder="Details regarding transfer methods, failure to ship, or locked phone calls help our agents."
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="px-5 py-3 border border-border text-xs font-bold uppercase tracking-wider hover:bg-[#F8F9FC] transition-colors rounded"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-3 bg-[#0420BF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#03189c] transition-colors"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-base font-bold text-[#0F1A2E] mb-1">
                Your details (Confidential)
              </h2>
              <p className="text-xs text-muted-foreground mb-6">
                Your personal data is encrypted and never shared with the
                reported party.
              </p>
              <div className="flex flex-col gap-4 mb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                      First name
                    </label>
                    <input
                      type="text"
                      className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-primary rounded bg-[#F8F9FC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                      Last name
                    </label>
                    <input
                      type="text"
                      className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-primary rounded bg-[#F8F9FC]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                    Mobile phone (For OTP validation)
                  </label>
                  <input
                    type="tel"
                    className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-primary rounded bg-[#F8F9FC]"
                    placeholder="e.g. 080XXXXXXXX"
                  />
                </div>
                <div className="bg-[#F8F9FC] border border-border/80 p-4 rounded flex items-start gap-3">
                  <Lock
                    size={14}
                    className="text-muted-foreground mt-0.5 flex-shrink-0 text-[#0420BF]"
                  />
                  <p className="text-[11px] text-muted-foreground leading-relaxed font-semibold">
                    Safe Business Online operates under Nigeria Data Protection
                    Regulation (NDPR) structures. Your report is encrypted at
                    rest.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="px-5 py-3 border border-border text-xs font-bold uppercase tracking-wider hover:bg-[#F8F9FC] transition-colors rounded"
                >
                  Back
                </button>
                <button
                  onClick={() => setSubmitted(true)}
                  className="px-6 py-3 bg-red-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-colors"
                >
                  Submit Alert Ticket
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

// ── TRUST CENTER PAGE ─────────────────────────────────────────────────────────

function TrustCenterPage() {
  const sections = [
    {
      title: "Verification methodology",
      body: "Our verification process begins with legal identification mapping. SBO validates Corporate Affairs Commission (CAC) status, verifies physical coordinates using local audit agents in major Nigerian cities, checks director NIN/BVN identifiers, and matches active licenses with regional regulators.",
    },
    {
      title: "Trust Score calculations",
      body: "The SBO Trust Score is a weight-calculated value (0–100) combining CAC status validation (35%), physical coordinate verification (25%), active dispute ticket resolution times (20%), verified consumer ratings (10%), and tax compliance status (10%). Updated every 24 hours.",
    },
    {
      title: "Dispute mediation",
      body: "When a customer logs a transaction ticket, SBO acts as an independent intermediary. The merchant receives an automated notification and must respond within our SLA window. Ignored disputes reduce trust scores and can lead to badge downgrades.",
    },
    {
      title: "Review verification",
      body: "SBO filters reviews to prevent fake testimonies. Review submissions require local mobile OTP validation and transaction evidence uploads (bank transfer slips, invoice screenshots, or receipt records).",
    },
    {
      title: "Security and data protocol",
      body: "All credentials and bank records uploaded during verification are secured under ISO 27001 parameters and fully compliant with Nigeria Data Protection Regulation (NDPR) structures.",
    },
  ];

  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            Methodology
          </span>
          <h1
            className="text-4xl font-black text-[#0F1A2E] mt-2 mb-3"
            style={SERIF}
          >
            How SBO manages trust systems
          </h1>
          <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
            Independent, verifiable parameters define our ranking database. We
            publish our scoring principles below.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12">
          <nav className="hidden lg:block sticky top-[122px] h-fit">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#0420BF] mb-4">
              Quick Links
            </div>
            <ul className="flex flex-col gap-1.5">
              {sections.map((s) => (
                <li key={s.title}>
                  <a
                    href={`#${s.title.replace(/\s+/g, "-").toLowerCase()}`}
                    className="text-xs font-bold text-muted-foreground hover:text-[#0420BF] transition-colors py-1 block leading-tight"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="bg-white border border-border p-8 rounded-lg shadow-sm">
            {sections.map((s, i) => (
              <div
                key={s.title}
                id={s.title.replace(/\s+/g, "-").toLowerCase()}
                className={`py-8 first:pt-0 last:pb-0 ${i < sections.length - 1 ? "border-b border-border/60" : ""}`}
              >
                <h2
                  className="text-lg font-bold text-[#0F1A2E] mb-3"
                  style={SERIF}
                >
                  {s.title}
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-prose">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

// ── FAQ PAGE ──────────────────────────────────────────────────────────────────

function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = [
    "All",
    "Consumers",
    "Businesses",
    "Verification",
    "Complaints",
    "Security",
  ];

  const filteredFaqs = FAQ_ITEMS.filter((faq) => {
    const matchesSearch =
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            Support Base
          </span>
          <h1
            className="text-4xl font-black text-[#0F1A2E] mt-2 mb-6 font-serif"
            style={SERIF}
          >
            Frequently Asked Questions
          </h1>

          <div className="flex items-stretch max-w-xl border border-border hover:border-primary/45 rounded overflow-hidden transition-all shadow-sm bg-white">
            <div className="flex-1 flex items-center gap-3 px-4 py-3">
              <Search
                size={16}
                className="text-muted-foreground flex-shrink-0"
              />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                type="text"
                placeholder="Search specific questions or topics..."
                className="flex-1 text-xs bg-transparent outline-none text-foreground font-semibold"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8">
          {/* Categories Sidebar */}
          <aside className="lg:sticky lg:top-[122px] h-fit">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#0420BF] mb-3">
              Filter Topics
            </div>
            <div className="flex flex-col gap-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setOpenIndex(null);
                  }}
                  className={`text-left text-xs py-2 px-3 rounded font-bold transition-all ${activeCategory === cat ? "bg-[#E8ECFA] text-[#0420BF]" : "text-muted-foreground hover:bg-white hover:text-foreground"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>

          {/* Accordion Questions */}
          <div className="flex flex-col gap-3">
            {filteredFaqs.length === 0 ? (
              <div className="bg-white border border-border p-12 text-center rounded-lg shadow-sm">
                <HelpCircle
                  size={28}
                  className="mx-auto text-muted-foreground/30 mb-3"
                />
                <p className="text-sm font-bold text-foreground">
                  No matches found in SBO FAQs
                </p>
              </div>
            ) : (
              filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={index}
                    className="bg-white border border-border rounded-lg overflow-hidden shadow-sm"
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-sm text-[#0F1A2E] hover:text-[#0420BF] transition-all"
                    >
                      <span className="pr-4">{faq.q}</span>
                      <span className="text-xs text-muted-foreground font-semibold">
                        {isOpen ? "Hide" : "Show"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 border-t border-border/40 pt-4 bg-[#F8F9FC]">
                        <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

// ── SERVICES PAGE ─────────────────────────────────────────────────────────────

function ServicesPage() {
  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            Platform Services
          </span>
          <h1
            className="text-4xl font-black text-[#0F1A2E] mt-2 mb-3"
            style={SERIF}
          >
            SBO Offerings &amp; Digital Solutions
          </h1>
          <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
            We provide specialized programs to audit digital credentials,
            mediate merchant disputes, and secure citizen bank pipelines.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((s) => (
            <div
              key={s.id}
              className="bg-white border border-border p-8 rounded-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border/50 pb-4 mb-4">
                  <h2
                    className="text-lg font-bold text-[#0F1A2E] font-serif"
                    style={SERIF}
                  >
                    {s.title}
                  </h2>
                  <span className="text-[9px] font-extrabold uppercase tracking-wider bg-[#E8ECFA] text-[#0420BF] px-2 py-0.5 rounded">
                    {s.price}
                  </span>
                </div>
                <div className="flex flex-col gap-3 text-xs text-muted-foreground">
                  <div>
                    <span className="font-bold text-[#0F1A2E] block">
                      Target Audience:
                    </span>
                    <span>{s.for}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#0F1A2E] block">
                      Addressed Problem:
                    </span>
                    <span>{s.problem}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#0F1A2E] block">
                      Strategic Benefits:
                    </span>
                    <span>{s.benefits}</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#0F1A2E] block">
                      Onboarding Process:
                    </span>
                    <span>{s.process}</span>
                  </div>
                </div>
              </div>
              <button className="mt-8 w-full py-2.5 bg-[#0420BF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#03189c] transition-all rounded">
                Initiate Onboarding
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// ── BLOG PAGE ─────────────────────────────────────────────────────────────────

function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = [
    "All",
    "Scam Alerts",
    "Consumer Rights",
    "Business Trust",
  ];

  const filteredArticles =
    selectedCategory === "All"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            SBO Library
          </span>
          <h1
            className="text-4xl font-black text-[#0F1A2E] mt-2 mb-3 font-serif"
            style={SERIF}
          >
            Consumer Education &amp; Insights
          </h1>
          <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
            Educational documentation, security reports, and small business
            trust guidelines prepared by our audit agents.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Categories Bar */}
        <div className="flex items-center gap-2 border-b border-border/60 pb-4 mb-8 overflow-x-auto">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-4 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap ${selectedCategory === c ? "bg-[#0420BF] text-white" : "bg-white text-muted-foreground border border-border/80 hover:text-foreground"}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredArticles.map((a) => (
            <div
              key={a.id}
              className="bg-white border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="p-6">
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#0420BF] block mb-2">
                  {a.category}
                </span>
                <h3
                  className="text-base font-bold text-[#0F1A2E] font-serif mb-3 leading-snug"
                  style={SERIF}
                >
                  {a.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {a.summary}
                </p>
              </div>
              <div className="p-6 border-t border-border/40 bg-[#F8F9FC] flex items-center justify-between text-[10px] text-muted-foreground font-semibold">
                <span>{a.date}</span>
                <span>{a.readTime} read</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// ── PRICING PAGE ──────────────────────────────────────────────────────────────

function PricingPage() {
  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            Registry Pricing
          </span>
          <h1
            className="text-4xl font-black text-[#0F1A2E] mt-2 mb-3"
            style={SERIF}
          >
            Annual Verification Pricing Plans
          </h1>
          <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
            Select the appropriate validation program to confirm legal identity,
            operations, or lock down Level 3 Certified status.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white border p-8 rounded-lg shadow-sm flex flex-col justify-between transition-all ${plan.recommended ? "border-2 border-[#00B800] relative md:-translate-y-2 shadow-md" : "border-border"}`}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#00B800] text-white text-[9px] font-black uppercase tracking-wider rounded-full">
                  Recommended Plan
                </span>
              )}
              <div>
                <div className="border-b border-border/50 pb-5 mb-5 text-center">
                  <div className="mb-2">
                    <SBOVerifiedBadge level={plan.level} size="sm" />
                  </div>
                  <h2 className="text-base font-bold text-[#0F1A2E]">
                    {plan.name}
                  </h2>
                  <div className="mt-4">
                    <span className="text-3xl font-black text-[#0F1A2E]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-muted-foreground font-semibold ml-1">
                      / {plan.period}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-3 font-medium">
                    {plan.desc}
                  </p>
                </div>
                <ul className="flex flex-col gap-3 text-xs text-muted-foreground mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 font-medium">
                      <Check size={12} className="text-[#00B800]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                className={`w-full py-3 text-xs font-bold uppercase tracking-wider rounded hover:shadow-md transition-all ${plan.recommended ? "bg-[#00B800] text-white hover:bg-[#009b00]" : "bg-[#0420BF] text-white hover:bg-[#03189c]"}`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// ── RESOURCES PAGE ────────────────────────────────────────────────────────────

function ResourcesPage() {
  const [search, setSearch] = useState("");
  const filtered = RESOURCES.filter(
    (r) =>
      !search ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.tag.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            Downloads Center
          </span>
          <h1
            className="text-4xl font-black text-[#0F1A2E] mt-2 mb-6 font-serif"
            style={SERIF}
          >
            Security Resources &amp; Checklists
          </h1>

          <div className="flex items-stretch max-w-xl border border-border hover:border-primary/45 rounded overflow-hidden transition-all shadow-sm bg-white">
            <div className="flex-1 flex items-center gap-3 px-4 py-3">
              <Search
                size={16}
                className="text-muted-foreground flex-shrink-0"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Search safety guides, reports or checklists..."
                className="flex-1 text-xs bg-transparent outline-none text-foreground font-semibold"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((r) => (
            <div
              key={r.title}
              className="bg-white border border-border p-6 rounded-lg shadow-sm flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3 border-b border-border/50 pb-3">
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#0420BF] bg-[#E8ECFA] px-2 py-0.5 rounded">
                    {r.tag}
                  </span>
                  <span className="text-[10px] font-semibold text-muted-foreground uppercase">
                    {r.type}
                  </span>
                </div>
                <h3
                  className="text-sm font-bold text-[#0F1A2E] font-serif mb-2"
                  style={SERIF}
                >
                  {r.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  {r.desc}
                </p>
              </div>
              <button className="py-2.5 bg-[#F8F9FC] border border-border text-xs font-bold uppercase tracking-wider hover:bg-[#EEF0F7] transition-all text-[#0420BF] flex items-center justify-center gap-2 rounded">
                <Download size={12} /> Download PDF File
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// ── GLOSSARY PAGE ─────────────────────────────────────────────────────────────

function GlossaryPage() {
  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            Knowledge Base
          </span>
          <h1
            className="text-4xl font-black text-[#0F1A2E] mt-2 mb-3 font-serif"
            style={SERIF}
          >
            Digital Trust &amp; Safety Glossary
          </h1>
          <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
            Essential concepts and terminology mapping consumer security
            pipelines, legal audits, and online merchant validation in Nigeria.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {GLOSSARY_TERMS.map((g) => (
            <div
              key={g.term}
              className="bg-white border border-border p-8 rounded-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <h2
                  className="text-base font-bold text-[#0F1A2E] font-serif border-b border-border/50 pb-3 mb-3"
                  style={SERIF}
                >
                  {g.term}
                </h2>
                <div className="flex flex-col gap-3 text-xs text-muted-foreground">
                  <div>
                    <span className="font-bold text-[#0F1A2E] block mb-1">
                      Definition:
                    </span>
                    <p className="leading-relaxed font-medium">
                      {g.definition}
                    </p>
                  </div>
                  <div>
                    <span className="font-bold text-[#0F1A2E] block mb-1">
                      Why It Matters:
                    </span>
                    <p className="leading-relaxed font-medium">{g.why}</p>
                  </div>
                </div>
              </div>
              <div className="border-t border-border/40 pt-4 mt-6 flex items-center justify-between text-[10px] text-muted-foreground font-semibold uppercase">
                <span>See Also:</span>
                <span>{g.related}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// ── ABOUT PAGE ────────────────────────────────────────────────────────────────

function AboutPage() {
  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            About SBO Nigeria
          </span>
          <h1
            className="text-4xl font-black text-[#0F1A2E] mt-2 mb-3 font-serif"
            style={SERIF}
          >
            Restoring online trust in Nigeria.
          </h1>
          <p className="text-xs text-muted-foreground max-w-xl leading-relaxed">
            Safe Business Online operates as an independent authority providing
            merchant status monitoring, citizen warnings, and consumer dispute
            mediation.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex flex-col gap-6 text-sm text-muted-foreground leading-relaxed">
          <p>
            SBO Nigeria was founded following a significant increase in
            Instagram transaction fraud and fake bank transfer receipts, which
            exposed the complete absence of a neutral repository for verifying
            local merchant credibility. Neither registration databases nor
            payment channels were designed to answer:{" "}
            <em className="text-foreground font-semibold">
              is this shop or supplier real?
            </em>
          </p>
          <p>
            Our verification procedures draw directly from Corporate Affairs
            Commission (CAC) legal files, physical location coordinate checks by
            regional audit teams, and live dispute resolution feeds. We maintain
            absolute independence — businesses cannot alter complaint files or
            remove negative reviews by payment.
          </p>
        </div>

        <div className="border-t border-border/80 mt-12 pt-12">
          <h2
            className="text-2xl font-black text-[#0F1A2E] mb-8 font-serif"
            style={SERIF}
          >
            Operational Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Complete Independence",
                desc: "No financial interest exists with directory members. Audited fees cover administration and physical verification agent visits.",
              },
              {
                title: "SLA Accountability",
                desc: "Monitored merchants must resolve dispute tickets within documented windows to preserve verified trust badges.",
              },
              {
                title: "Verified Consumer Data",
                desc: "Reviews and scam alerts require OTP validation and transaction evidence uploads (receipts or screenshots) to guarantee authenticity.",
              },
              {
                title: "Local Market Focus",
                desc: "Tailored to Nigerian banking channels (bank transfers, P2P networks, POS terminals) where consumer risk is highly concentrated.",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="bg-white border border-border p-6 rounded-lg shadow-sm"
              >
                <h3 className="text-xs font-bold text-[#0F1A2E] uppercase mb-2">
                  {p.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-semibold">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

// ── CONTACT PAGE ──────────────────────────────────────────────────────────────

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="pt-[106px] min-h-screen bg-[#F8F9FC]">
      <div className="border-b border-border/80 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0420BF]">
            Get In Touch
          </span>
          <h1
            className="text-4xl font-black text-[#0F1A2E] mt-2 font-serif"
            style={SERIF}
          >
            Contact our operational teams
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          {/* Form */}
          <div className="bg-white border border-border p-8 rounded-lg shadow-sm">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle
                  size={32}
                  className="mx-auto text-[#00B800] mb-4"
                />
                <h2
                  className="text-xl font-bold text-[#0F1A2E] mb-2"
                  style={SERIF}
                >
                  Message Dispatched
                </h2>
                <p className="text-xs text-muted-foreground font-semibold">
                  Our operational office typically responds within one business
                  day.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                      First name
                    </label>
                    <input
                      type="text"
                      className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-[#0420BF] rounded bg-[#F8F9FC]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                      Last name
                    </label>
                    <input
                      type="text"
                      className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-[#0420BF] rounded bg-[#F8F9FC]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                    Email address
                  </label>
                  <input
                    type="email"
                    className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-[#0420BF] rounded bg-[#F8F9FC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                    Category
                  </label>
                  <select className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-[#0420BF] rounded bg-[#F8F9FC] font-semibold text-foreground cursor-pointer">
                    <option>Business verification inquiries</option>
                    <option>Report transaction dispute</option>
                    <option>Accreditation details</option>
                    <option>Corporate partners</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F1A2E] mb-1.5">
                    Message details
                  </label>
                  <textarea
                    rows={6}
                    className="w-full border border-border px-3 py-2.5 text-xs outline-none focus:border-[#0420BF] rounded resize-none bg-[#F8F9FC]"
                  />
                </div>
                <button
                  onClick={() => setSubmitted(true)}
                  className="px-6 py-3.5 bg-[#0420BF] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#03189c] transition-all rounded self-start shadow-sm"
                >
                  Send Message
                </button>
              </div>
            )}
          </div>

          {/* Details Sidebar */}
          <div className="flex flex-col gap-6">
            {[
              {
                title: "Verification Ops",
                detail: "verify@safebusinessonline.com.ng",
                sub: "CAC lookup and Physical coordination",
              },
              {
                title: "Corporate Partnerships",
                detail: "partners@safebusinessonline.com.ng",
                sub: "Payment channels and Security coalitions",
              },
              {
                title: "Support Office",
                detail: "contact@safebusinessonline.com.ng",
                sub: "Response times under 24 business hours",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="bg-white border border-border p-5 rounded-lg shadow-sm"
              >
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-muted-foreground block mb-2">
                  {c.title}
                </span>
                <span className="text-xs font-bold text-[#0420BF] block mb-1">
                  {c.detail}
                </span>
                <span className="text-[10px] text-muted-foreground font-semibold leading-tight block">
                  {c.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

// ── APP CONTAINER ─────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div
      className="min-h-screen bg-[#F8F9FC] text-foreground flex flex-col justify-between"
      style={SANS}
    >
      <Nav currentPage={page} setPage={navigate} />

      <div className="flex-1">
        {page === "home" && <HomePage setPage={navigate} />}
        {page === "directory" && <DirectoryPage setPage={navigate} />}
        {page === "profile" && <BusinessProfilePage setPage={navigate} />}
        {page === "scam" && <ScamCenterPage setPage={navigate} />}
        {page === "trust" && <TrustCenterPage />}
        {page === "report" && <ReportScamPage />}
        {page === "faq" && <FAQPage />}
        {page === "services" && <ServicesPage />}
        {page === "blog" && <BlogPage />}
        {page === "pricing" && <PricingPage />}
        {page === "resources" && <ResourcesPage />}
        {page === "glossary" && <GlossaryPage />}
        {page === "about" && <AboutPage />}
        {page === "contact" && <ContactPage />}
      </div>

      <Footer setPage={navigate} />
    </div>
  );
}
