// =============================================================================
// CURI - AI Learning Companion Configuration
// =============================================================================
// All site content is configured here. Components render nothing when their
// primary config fields are empty strings or empty arrays.
// =============================================================================

// -----------------------------------------------------------------------------
// Site Config
// -----------------------------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  keywords: string;
  ogImage: string;
  canonical: string;
}

export const siteConfig: SiteConfig = {
  title: "CURI - AI Learning Companion | Early Learning, Redefined",
  description: "CURI is an intelligent learning companion that actively nurtures, educates, and inspires little curious minds as they grow. Screen-free, EYFS-based, AI-powered.",
  language: "en",
  keywords: "AI companion, early learning, child development, EYFS, screen-free education, smart toy, learning companion",
  ogImage: "/images/curi-product-1.png",
  canonical: "https://curi.ai",
};

// -----------------------------------------------------------------------------
// Navigation Config
// -----------------------------------------------------------------------------
export interface NavDropdownItem {
  name: string;
  href: string;
}

export interface NavLink {
  name: string;
  href: string;
  icon: string;
  dropdown?: NavDropdownItem[];
}

export interface NavigationConfig {
  brandName: string;
  brandSubname: string;
  tagline: string;
  navLinks: NavLink[];
  ctaButtonText: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "CURI",
  brandSubname: "Where intelligence meets imagination",
  tagline: "Where intelligence meets imagination",
  navLinks: [
    { name: "Home", href: "#hero", icon: "Home" },
    { name: "Product", href: "#product", icon: "Sparkles" },
    { name: "Learning", href: "#learning", icon: "BookOpen" },
    { name: "EYFS", href: "#eyfs", icon: "Award" },
    { name: "Stories", href: "#stories", icon: "Users" },
    { name: "Contact", href: "#contact", icon: "Mail" },
  ],
  ctaButtonText: "Pre-Order Now",
};

// -----------------------------------------------------------------------------
// Preloader Config
// -----------------------------------------------------------------------------
export interface PreloaderConfig {
  brandName: string;
  brandSubname: string;
  yearText: string;
}

export const preloaderConfig: PreloaderConfig = {
  brandName: "CURI",
  brandSubname: "Intelligent Learning",
  yearText: "Est. 2026",
};

// -----------------------------------------------------------------------------
// Hero Config
// -----------------------------------------------------------------------------
export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

export interface HeroConfig {
  scriptText: string;
  mainTitle: string;
  ctaButtonText: string;
  ctaTarget: string;
  stats: HeroStat[];
  decorativeText: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  scriptText: "",
  mainTitle: "Reimagining Early Learning\nThrough Intelligent Companionship",
  ctaButtonText: "Explore",
  ctaTarget: "#product",
  stats: [
    { value: 3, suffix: "–8", label: "Ages" },
    { value: 1, suffix: "", label: "Child Experience (Active Learning)" },
    { value: 1, suffix: "", label: "Parent Intelligence (Actionable Insights)" },
  ],
  decorativeText: "",
  backgroundImage: "/images/hero-bg.png",
};

// -----------------------------------------------------------------------------
// Wine Showcase Config -> Product Showcase Config
// -----------------------------------------------------------------------------
export interface Wine {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  image: string;
  filter: string;
  glowColor: string;
  description: string;
  tastingNotes: string;
  alcohol: string;
  temperature: string;
  aging: string;
}

export interface WineFeature {
  icon: string;
  title: string;
  description: string;
}

export interface WineQuote {
  text: string;
  attribution: string;
  prefix: string;
}

export interface WineShowcaseConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  wines: Wine[];
  features: WineFeature[];
  quote: WineQuote;
}

export const wineShowcaseConfig: WineShowcaseConfig = {
  scriptText: "The Product",
  subtitle: "MEET CURI",
  mainTitle: "A Dual-Layer Intelligence\nfor curious little minds\nChild Learning + Parent Insights",
  wines: [
    {
      id: "curi",
      name: "CURI",
      subtitle: "Built for how children develop. Designed for how parents understand.",
      year: "2026",
      image: "/images/curi-product-1.png",
      filter: "",
      glowColor: "bg-amber-500/20",
      description: "CURI is reimagining early years development with a dual-layer system: an AI-driven companion powered by a living learning intelligence system for children aged 3–8, paired with a connected parent app — designed to actively educate, nurture, and inspire the child while giving parents clear, meaningful insights into their development.\n\nOur goal is to move early development at home from fragmented content consumption and passive interaction to an intelligent, adaptive living system that grows with every child.\n\nTogether, CURI creates a closed-loop system that holistically develops the child while empowering the parent.",
      tastingNotes: "Screen-free interaction through natural voice and subtle light cues",
      alcohol: "Screen-free",
      temperature: "Adaptive, not Static",
      aging: "Guided, not passive",
    },
  ],
  features: [
    {
      icon: "Sparkles",
      title: "For Children's Development",
      description: "A screen-free, AI-powered learning companion that actively educates, nurtures, and inspires through play, conversation, and guided activities. It delivers a structured, EYFS-aligned journey across key developmental areas — continuously adapting to each child's age, stage, and pace to support holistic development.",
    },
    {
      icon: "Thermometer",
      title: "For Parent Intelligence",
      description: "It translates every interaction into meaningful insights, progress tracking, and developmental assessments — bridging the gap between what children experience and what parents understand.",
    },
    {
      icon: "Clock",
      title: "Adaptive and Personalised",
      description: "Unlike traditional apps or AI toys, which are either static or time-limited, CURI provides a continuous, adaptive, and personalised learning experience that supports holistic development.",
    },
  ],
  quote: {
    text: "Technology that feels like magic, wrapped in a design that feels like a friend.",
    attribution: "CURI Design Philosophy",
    prefix: "",
  },
};

// -----------------------------------------------------------------------------
// Winery Carousel Config -> Learning Areas Carousel Config
// -----------------------------------------------------------------------------
export interface CarouselSlide {
  image: string;
  title: string;
  subtitle: string;
  area: string;
  unit: string;
  description: string;
}

export interface WineryCarouselConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  locationTag: string;
  slides: CarouselSlide[];
}

export const wineryCarouselConfig: WineryCarouselConfig = {
  scriptText: "Learning Areas",
  subtitle: "10+ DISCIPLINES",
  mainTitle: "Multi-Disciplinary\nLearning Ecosystem",
  locationTag: "EYFS Framework, UK",
  slides: [
    {
      image: "/images/curi-lifestyle.png",
      title: "Communication & Language",
      subtitle: "Storytelling & Vocabulary",
      area: "01",
      unit: "Domain",
      description: "Expanding vocabulary through engaging stories, active listening exercises, and meaningful conversations that build language foundations.",
    },
    {
      image: "/images/curi-product-2.png",
      title: "Physical Development",
      subtitle: "Movement & Coordination",
      area: "02",
      unit: "Domain",
      description: "Encouraging gross and fine motor skills through guided movement activities, spatial awareness games, and coordination exercises.",
    },
    {
      image: "/images/curi-product-1.png",
      title: "Personal & Social",
      subtitle: "Emotional Intelligence",
      area: "03",
      unit: "Domain",
      description: "Building empathy, confidence, and emotional regulation through collaborative play and social skill development activities.",
    },
    {
      image: "/images/curi-lifestyle.png",
      title: "Literacy",
      subtitle: "Reading & Phonics",
      area: "04",
      unit: "Domain",
      description: "Fostering early reading readiness through phonological awareness, immersive storytelling, and phonics-based learning experiences.",
    },
    {
      image: "/images/curi-product-2.png",
      title: "Mathematics",
      subtitle: "Numbers & Patterns",
      area: "05",
      unit: "Domain",
      description: "Introducing number sense, pattern recognition, and logical thinking through hands-on exploration and play-based activities.",
    },
    {
      image: "/images/curi-product-1.png",
      title: "Understanding World",
      subtitle: "Science & Curiosity",
      area: "06",
      unit: "Domain",
      description: "Sparking scientific thinking and curiosity about nature, environment, and how the world works through discovery-based inquiry.",
    },
  ],
};

// -----------------------------------------------------------------------------
// Museum Config -> EYFS Framework Config
// -----------------------------------------------------------------------------
export interface TimelineEvent {
  year: string;
  event: string;
}

export interface MuseumTabContent {
  title: string;
  description: string;
  highlight: string;
}

export interface MuseumTab {
  id: string;
  name: string;
  icon: string;
  image: string;
  content: MuseumTabContent;
}

export interface MuseumQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface MuseumConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  timeline: TimelineEvent[];
  tabs: MuseumTab[];
  openingHours: string;
  openingHoursLabel: string;
  ctaButtonText: string;
  yearBadge: string;
  yearBadgeLabel: string;
  quote: MuseumQuote;
  founderPhotoAlt: string;
  founderPhoto: string;
}

export const museumConfig: MuseumConfig = {
  scriptText: "Our Approach",
  subtitle: "THE EYFS FRAMEWORK",
  mainTitle: "Scientific Assessment,\nAdaptive Learning",
  introText: "CURI's AI is built on the Early Years Foundation Stage (EYFS) framework, assessing and nurturing development through natural, screen-free play. Every interaction is designed to support holistic child development.",
  timeline: [
    { year: "Week 1", event: "Baseline assessment across all 7 EYFS areas" },
    { year: "Week 2-4", event: "Personalized curriculum based on assessment" },
    { year: "Week 5+", event: "Continuous adaptation based on performance" },
    { year: "Ongoing", event: "Real-time adjustment and progress tracking" },
  ],
  tabs: [
    {
      id: "assessment",
      name: "Assessment",
      icon: "History",
      image: "/images/curi-product-1.png",
      content: {
        title: "7-Domain Scoring System",
        description: "Unlike vague progress reports, CURI provides precise, science-backed developmental assessments across all 7 EYFS domains with 0-100 scoring. Parents see exactly where their child stands developmentally.",
        highlight: "Precise 0-100 scoring across all domains",
      },
    },
    {
      id: "adaptation",
      name: "Adaptation",
      icon: "BookOpen",
      image: "/images/curi-product-2.png",
      content: {
        title: "Adaptive Learning Engine",
        description: "CURI doesn't just track development—it responds to it in real-time. Assessment data continuously feeds the learning algorithm, automatically adjusting difficulty and content to match each child's unique pace.",
        highlight: "Real-time curriculum adjustment",
      },
    },
    {
      id: "age-adapted",
      name: "Age-Adapted",
      icon: "Award",
      image: "/images/curi-lifestyle.png",
      content: {
        title: "Developmental Appropriateness",
        description: "The same question receives completely different answers based on the child's age and developmental stage. From sensory focus for 3-year-olds to scientific accuracy for 8-year-olds.",
        highlight: "Intelligent age-appropriate responses",
      },
    },
  ],
  openingHours: "Daily Learning Sessions",
  openingHoursLabel: "Availability",
  ctaButtonText: "Learn More About EYFS",
  yearBadge: "5+",
  yearBadgeLabel: "Years Proven",
  quote: {
    prefix: "Our Philosophy",
    text: "We don't theorize about child development—we live it. Every week, in our classrooms, we guide hundreds of children through carefully designed learning experiences.",
    attribution: "Curiouser Education Team",
  },
  founderPhotoAlt: "CURI AI Learning Companion",
  founderPhoto: "/images/curi-product-2.png",
};

// -----------------------------------------------------------------------------
// News Config -> Stories & Testimonials Config
// -----------------------------------------------------------------------------
export interface NewsArticle {
  id: number;
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface StoryQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface StoryTimelineItem {
  value: string;
  label: string;
}

export interface NewsConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  viewAllText: string;
  readMoreText: string;
  articles: NewsArticle[];
  testimonialsScriptText: string;
  testimonialsSubtitle: string;
  testimonialsMainTitle: string;
  testimonials: Testimonial[];
  storyScriptText: string;
  storySubtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  storyTimeline: StoryTimelineItem[];
  storyQuote: StoryQuote;
  storyImage: string;
  storyImageCaption: string;
}

export const newsConfig: NewsConfig = {
  scriptText: "Latest Updates",
  subtitle: "NEWS & INSIGHTS",
  mainTitle: "Stories From\nThe CURI Community",
  viewAllText: "View All Stories",
  readMoreText: "Read More",
  articles: [
    {
      id: 1,
      image: "/images/curi-lifestyle.png",
      title: "The Science Behind Screen-Free Learning",
      excerpt: "Research shows that voice-based interaction promotes better language development and imaginative thinking in early childhood.",
      date: "April 2026",
      category: "Research",
    },
    {
      id: 2,
      image: "/images/curi-product-1.png",
      title: "CURI Launches Pre-Order Campaign",
      excerpt: "Join thousands of parents who are redefining early education with the world's first intelligent learning companion.",
      date: "March 2026",
      category: "Product",
    },
    {
      id: 3,
      image: "/images/curi-product-2.png",
      title: "Understanding the EYFS Framework",
      excerpt: "A comprehensive guide to the 7 areas of learning that form the foundation of CURI's curriculum design.",
      date: "February 2026",
      category: "Education",
    },
    {
      id: 4,
      image: "/images/curi-lifestyle.png",
      title: "Parent Dashboard Features Revealed",
      excerpt: "Complete transparency and control—see exactly what your child learns and how they progress every day.",
      date: "January 2026",
      category: "Features",
    },
  ],
  testimonialsScriptText: "Testimonials",
  testimonialsSubtitle: "PARENT STORIES",
  testimonialsMainTitle: "What Families\nAre Saying",
  testimonials: [
    {
      name: "Sarah Mitchell",
      role: "Mother of 4-year-old",
      text: "CURI has transformed our daily routine. My daughter actually looks forward to learning time, and I can see real progress in her vocabulary and confidence.",
      rating: 5,
    },
    {
      name: "David Chen",
      role: "Father of 6-year-old",
      text: "The parent dashboard gives me insights I never had before. I know exactly where my son excels and where he needs more support.",
      rating: 5,
    },
    {
      name: "Emma Thompson",
      role: "Mother of twins",
      text: "Finally, a screen-free option that actually educates. My twins each get personalized content adapted to their different learning paces.",
      rating: 5,
    },
  ],
  storyScriptText: "Our Story",
  storySubtitle: "THE CURIOUSER JOURNEY",
  storyTitle: "From Classroom\nTo Living Room",
  storyParagraphs: [
    "Curiouser, our founding organization, has spent the last 5 years building and refining the most comprehensive early education curriculum in the UK. We don't theorize about child development—we live it.",
    "Every week, in our classrooms, we guide hundreds of children through carefully designed, multi-disciplinary learning experiences. CURI is the physical embodiment of this proven expertise, now available to every family.",
  ],
  storyTimeline: [
    { value: "2021", label: "Curiouser Founded" },
    { value: "2023", label: "Curriculum Refined" },
    { value: "2025", label: "CURI Concept" },
    { value: "2026", label: "Launch" },
  ],
  storyQuote: {
    prefix: "Our Mission",
    text: "To make world-class early education accessible to every family—through an AI companion that grows with your child.",
    attribution: "CURI Vision Statement",
  },
  storyImage: "/images/curi-lifestyle.png",
  storyImageCaption: "A child learning with CURI in the garden",
};

// -----------------------------------------------------------------------------
// Contact Form Config
// -----------------------------------------------------------------------------
export interface ContactInfoItem {
  icon: string;
  label: string;
  value: string;
  subtext: string;
}

export interface ContactFormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  visitDateLabel: string;
  visitorsLabel: string;
  visitorsOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  submittingText: string;
  successMessage: string;
  errorMessage: string;
}

export interface ContactFormConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  contactInfoTitle: string;
  contactInfo: ContactInfoItem[];
  form: ContactFormFields;
  privacyNotice: string;
  formEndpoint: string;
}

export const contactFormConfig: ContactFormConfig = {
  scriptText: "Get In Touch",
  subtitle: "CONTACT US",
  mainTitle: "Join The\nCURI Community",
  introText: "Be among the first to experience the future of early education. Pre-order now and receive exclusive updates on CURI's development.",
  contactInfoTitle: "Connect With Us",
  contactInfo: [
    {
      icon: "MapPin",
      label: "Headquarters",
      value: "London, United Kingdom",
      subtext: "Home of Curiouser Education",
    },
    {
      icon: "Mail",
      label: "Email",
      value: "hello@curi.ai",
      subtext: "We respond within 24 hours",
    },
    {
      icon: "Clock",
      label: "Support Hours",
      value: "Mon - Fri, 9AM - 6PM GMT",
      subtext: "Dedicated parent support",
    },
  ],
  form: {
    nameLabel: "Your Name",
    namePlaceholder: "Enter your full name",
    emailLabel: "Email Address",
    emailPlaceholder: "your@email.com",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+44 (optional)",
    visitDateLabel: "Preferred Contact Date",
    visitorsLabel: "Child's Age Group",
    visitorsOptions: ["2-3 years", "3-4 years", "4-5 years", "5-6 years", "6+ years"],
    messageLabel: "Message",
    messagePlaceholder: "Tell us about your child and your learning goals...",
    submitText: "Join Waitlist",
    submittingText: "Submitting...",
    successMessage: "Thank you! You've been added to our waitlist. We'll be in touch soon.",
    errorMessage: "Something went wrong. Please try again or email us directly at hello@curi.ai.",
  },
  privacyNotice: "By submitting this form, you agree to receive updates about CURI. We respect your privacy and will never share your information.",
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
};

// -----------------------------------------------------------------------------
// Footer Config
// -----------------------------------------------------------------------------
export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterContactItem {
  icon: string;
  text: string;
}

export interface FooterConfig {
  brandName: string;
  tagline: string;
  description: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactItems: FooterContactItem[];
  newsletterLabel: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  newsletterErrorText: string;
  newsletterEndpoint: string;
  copyrightText: string;
  legalLinks: string[];
  icpText: string;
  backToTopText: string;
  ageVerificationText: string;
}

export const footerConfig: FooterConfig = {
  brandName: "CURI",
  tagline: "Early Learning, Redefined",
  description: "An intelligent learning companion that actively nurtures, educates, and inspires little curious minds as they grow.",
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "#" },
    { icon: "Facebook", label: "Facebook", href: "#" },
    { icon: "Twitter", label: "Twitter", href: "#" },
    { icon: "Youtube", label: "YouTube", href: "#" },
  ],
  linkGroups: [
    {
      title: "Product",
      links: [
        { name: "Features", href: "#product" },
        { name: "Learning Areas", href: "#learning" },
        { name: "EYFS Framework", href: "#eyfs" },
        { name: "Pre-Order", href: "#contact" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "#" },
        { name: "Our Story", href: "#stories" },
        { name: "Research", href: "#" },
        { name: "Careers", href: "#" },
      ],
    },
  ],
  contactItems: [
    { icon: "Mail", text: "hello@curi.ai" },
    { icon: "MapPin", text: "London, UK" },
  ],
  newsletterLabel: "Subscribe for updates",
  newsletterPlaceholder: "Enter your email",
  newsletterButtonText: "Subscribe",
  newsletterSuccessText: "Thank you for subscribing!",
  newsletterErrorText: "Please try again.",
  newsletterEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
  copyrightText: "© 2026 CURI by Curiouser. All rights reserved.",
  legalLinks: ["Privacy Policy", "Terms of Use", "Cookie Policy"],
  icpText: "",
  backToTopText: "Back to top",
  ageVerificationText: "CURI is designed for children ages 2-8 with parental supervision.",
};

// -----------------------------------------------------------------------------
// Scroll To Top Config
// -----------------------------------------------------------------------------
export interface ScrollToTopConfig {
  ariaLabel: string;
}

export const scrollToTopConfig: ScrollToTopConfig = {
  ariaLabel: "Back to top",
};
