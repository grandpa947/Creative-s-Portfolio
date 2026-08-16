export interface Service {
  slug: string;
  name: string;
  tag: string;
  blurb: string;
  description: string;
  icon: "browser" | "code" | "ux" | "graphic";
  image: string;
  featured?: boolean;
}

export interface Feature {
  icon: "badge" | "chart" | "trophy" | "report";
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  label: string;
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  categories: string[];
  image: string;
  tags: string[];
  summary: string;
  /** Real client brand name, shown in the case-study snapshot. */
  client?: string;
  /** Additional design assets for the case-study gallery. */
  gallery?: string[];
}

export interface Award {
  category: string;
  name: string;
  year: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  image: string;
  date: string;
  isVideo?: boolean;
  excerpt: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Testimonial {
  rating: number;
  quote: string;
  name: string;
  role: string;
}

export const SERVICES: Service[] = [
  {
    slug: "website-design",
    name: "Website Design",
    tag: "Modern & Responsive",
    blurb:
      "We design modern, responsive websites that delight visitors on every device and turn first impressions into lasting relationships.",
    description:
      "Our website design service pairs striking visual identity with rock-solid usability. Every layout is engineered to be responsive, accessible and conversion-focused, so your brand looks flawless on mobile, tablet and desktop.",
    icon: "browser",
    image: "/images/clients/novara/marketing.jpg",
    featured: true,
  },
  {
    slug: "web-development",
    name: "Web Development",
    tag: "Fast & Secure",
    blurb:
      "We build fast, secure, scalable web applications and sites with clean code that performs under pressure and grows with you.",
    description:
      "From marketing sites to complex web applications, our development team writes clean, maintainable, secure code. We obsess over performance budgets, accessibility and stability so your product is quick, safe and dependable.",
    icon: "code",
    image: "/images/clients/mayven-scents/final-1.jpg",
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    tag: "User-Focused",
    blurb:
      "We craft user-focused interfaces and journeys backed by research, prototyping and testing — making complex products feel effortless.",
    description:
      "Great UX is invisible. We research your users, map their journeys, prototype interfaces and test relentlessly to remove friction. The result is a product that feels intuitive, on-brand and simply easy to use.",
    icon: "ux",
    image: "/images/clients/steadora/post-4.jpg",
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    tag: "Brand Visibility",
    blurb:
      "We create bold brand assets — logos, social kits and campaigns — that boost your visibility and keep your identity consistent.",
    description:
      "Brand visibility starts with standout visuals. We design logos, brochures, social media kits, packaging and campaign assets that are consistent, memorable and unmistakably yours across every touchpoint.",
    icon: "graphic",
    image: "/images/clients/sassie-nails/post-1.jpg",
  },
];

export const WHY_CHOOSE_FEATURES: Feature[] = [
  {
    icon: "badge",
    title: "Certified Experts",
    description:
      "Our designers and developers hold industry certifications and ship best-in-class work every single week.",
  },
  {
    icon: "chart",
    title: "Proven Results",
    description:
      "We measure what matters — traffic, conversions and revenue — and we have the case studies to back it up.",
  },
  {
    icon: "trophy",
    title: "Award Winning",
    description:
      "Our work has been recognised by leading industry awards for creativity, craft and measurable impact.",
  },
  {
    icon: "report",
    title: "Transparent Reporting",
    description:
      "You always know what we're doing with clear reporting, honest timelines and open, jargon-free communication.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    label: "STEP",
    title: "Discover & Strategize",
    description:
      "We dig into your goals, audience and competitors to build a clear, agreed roadmap before any pixel is produced.",
  },
  {
    number: "02",
    label: "STEP",
    title: "Execute & Optimize",
    description:
      "We design, build and iterate in fast cycles — testing, refining and optimising as we go to keep momentum high.",
  },
  {
    number: "03",
    label: "STEP",
    title: "Analyze & Grow",
    description:
      "After launch we measure real results, learn from the data and compound your wins to drive long-term growth.",
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "novara-brand-social-campaign",
    client: "Novara",
    title: "Brand & social campaign for Novara",
    categories: ["Social Media Marketing", "Graphic Design"],
    tags: ["Branding", "Social Media", "Flyers"],
    image: "/images/clients/novara/marketing.jpg",
    summary:
      "A full brand and social campaign for Novara — from launch announcements and carousel series to seasonal flyers that kept the feed consistent and unmistakably on-brand.",
    gallery: [
      "/images/clients/novara/carousel-01.jpg",
      "/images/clients/novara/carousel-02.jpg",
      "/images/clients/novara/carousel-03.jpg",
      "/images/clients/novara/holidays.jpg",
      "/images/clients/novara/follow-us.jpg",
      "/images/clients/novara/birthday.jpg",
      "/images/clients/novara/launching.jpg",
      "/images/clients/novara/did-you-know.jpg",
      "/images/clients/novara/fathers-day.jpg",
      "/images/clients/novara/hello-july.jpg",
      "/images/clients/novara/ceo-message.jpg",
      "/images/clients/novara/cbc-01.jpg",
      "/images/clients/novara/cbc-03.jpg",
      "/images/clients/novara/summer-flyer.jpg",
    ],
  },
  {
    slug: "mayven-scents-launch-branding",
    client: "Mayven Scents",
    title: "Launch branding & art direction for Mayven Scents",
    categories: ["Graphic Design", "Branding"],
    tags: ["Art Direction", "Branding"],
    image: "/images/clients/mayven-scents/final-1.jpg",
    summary:
      "Warm, editorial art direction for Mayven Scents’ debut — a cohesive launch set that made the brand feel as considered as the product itself.",
    gallery: [
      "/images/clients/mayven-scents/final-1.jpg",
      "/images/clients/mayven-scents/final-2.jpg",
    ],
  },
  {
    slug: "sassie-nails-retail-branding",
    client: "Sassie Nails",
    title: "Retail branding & flyers for Sassie Nails",
    categories: ["Graphic Design"],
    tags: ["Retail", "Flyers"],
    image: "/images/clients/sassie-nails/post-1.jpg",
    summary:
      "Bold, feminine retail branding for Sassie Nails — salon flyers and social posts that put the services front and centre.",
    gallery: [
      "/images/clients/sassie-nails/post-1.jpg",
      "/images/clients/sassie-nails/post-2.jpg",
    ],
  },
  {
    slug: "fairy-fingers-social-kit",
    client: "Fairy Fingers",
    title: "Social media kit for Fairy Fingers",
    categories: ["Social Media Marketing", "Graphic Design"],
    tags: ["Social Media", "Art Direction"],
    image: "/images/clients/fairy-fingers/post-1.jpg",
    summary:
      "A vibrant social media kit for Fairy Fingers — turning everyday nail art into scroll-stopping, on-brand content.",
  },
  {
    slug: "steadora-identity-social",
    client: "Steadora",
    title: "Identity & social posts for Steadora",
    categories: ["Branding", "Graphic Design"],
    tags: ["Identity", "Social Media"],
    image: "/images/clients/steadora/post-4.jpg",
    summary:
      "A clean visual identity and social post system for Steadora that kept every touchpoint consistent and professional.",
    gallery: [
      "/images/clients/steadora/post-4.jpg",
      "/images/clients/steadora/logo.jpg",
    ],
  },
  {
    slug: "hope-of-glory-event-flyers",
    client: "Hope of Glory Church",
    title: "Event series flyers for Hope of Glory Church",
    categories: ["Graphic Design"],
    tags: ["Events", "Flyers"],
    image: "/images/clients/hope-of-glory/day-1.jpg",
    summary:
      "An uplifting, two-part flyer series for Hope of Glory Church — the same bold visual language carried seamlessly across both days of the event.",
    gallery: [
      "/images/clients/hope-of-glory/day-1.jpg",
      "/images/clients/hope-of-glory/day-2.jpg",
    ],
  },
  {
    slug: "designed-by-touch-agency-brand",
    client: "Designed by Touch",
    title: "Our agency brand & social assets",
    categories: ["Branding", "Graphic Design"],
    tags: ["Branding", "Social Media"],
    image: "/images/clients/designed-by-touch/final.jpg",
    summary:
      "The Designed by Touch identity itself — the fingerprint mark, warm burnt-orange palette and a social system built to feel unmistakably ours.",
    gallery: [
      "/images/clients/designed-by-touch/final.jpg",
      "/images/clients/designed-by-touch/open-flyer.jpg",
    ],
  },
];


export const AWARDS: Award[] = [
  { category: "Digital Marketing", name: "Digital Impact Award", year: "2024" },
  { category: "PPC", name: "PPC Power Performer", year: "2023" },
  { category: "Digital Branding & Identity", name: "Brand Brilliance Award", year: "2022" },
  { category: "Content Marketing Strategy", name: "Content Genius Award", year: "2021" },
];

export const TEAM: TeamMember[] = [
  {
    name: "Amani Wanjiru",
    role: "Founder & Creative Director",
    image: "/images/clients/novara/hello-july.jpg",
  },
  {
    name: "Brian Otieno",
    role: "Lead Web Developer",
    image: "/images/clients/mayven-scents/final-1.jpg",
  },
  {
    name: "Zainab Ali",
    role: "UI/UX Designer",
    image: "/images/clients/steadora/post-4.jpg",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "beginner-guide-profitable-ad-campaigns",
    title: "A Beginner's Guide to Running Profitable Ad Campaigns",
    category: "Advertising",
    image: "/images/clients/novara/did-you-know.jpg",
    date: "Jan 12, 2025",
    excerpt:
      "New to paid ads? Here's a no-nonsense playbook to structure, launch and scale campaigns that actually turn a profit.",
  },
  {
    slug: "top-10-seo-strategies-2025",
    title: "Top 10 SEO Strategies That Still Work in 2025",
    category: "SEO",
    image: "/images/clients/novara/follow-us.jpg",
    date: "Feb 03, 2025",
    excerpt:
      "Search is always shifting. We break down the ten SEO tactics that are still moving the needle in 2025.",
  },
  {
    slug: "why-long-form-content-dominates-2025",
    title: "Why Long-Form Content Still Dominates in 2025",
    category: "Content",
    image: "/images/clients/novara/holidays.jpg",
    date: "Feb 21, 2025",
    isVideo: true,
    excerpt:
      "Despite shrinking attention spans, long-form wins. Here's the data and the strategy behind depth in 2025.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  // TODO: Replace/confirm these with real, approved client reviews before launch.
  {
    rating: 5,
    quote:
      "The team translated our brand into a social presence we're genuinely proud of. Every flyer, carousel and announcement felt unmistakably Novara from day one.",
    name: "Novara",
    role: "Brand & Social Client",
  },
  {
    rating: 5,
    quote:
      "From the very first concept, the art direction for our launch was warm, considered and completely on-brand. Our debut felt as polished as the product itself.",
    name: "Mayven Scents",
    role: "Founder",
  },
  {
    rating: 5,
    quote:
      "Our salon finally looks as good on social as it does in person. The flyers are bold, the branding is consistent, and booking enquiries have visibly grown.",
    name: "Sassie Nails",
    role: "Owner",
  },
  {
    rating: 5,
    quote:
      "They took a handful of ideas and turned them into a cohesive kit our clients actually remember. Communication was clear and the handover was effortless.",
    name: "Fairy Fingers",
    role: "Owner",
  },
];

export const FAQS: Faq[] = [
  {
    question: "What does a typical website design project include?",
    answer:
      "Every project starts with a discovery call to understand your goals and audience. We then deliver responsive website design, content structuring, brand-aligned visuals and launch support — all built on a mobile-first foundation.",
  },
  {
    question: "Do you build websites that are fast and secure?",
    answer:
      "Yes. Our web development service follows modern performance budgets and security best practices, including HTTPS, secure hosting setup, clean architecture and regular optimisation so your site loads quickly and stays safe.",
  },
  {
    question: "What does your UI/UX design service cover?",
    answer:
      "We cover user research, user flows, wireframes, interactive prototypes and polished visual design. We test with real users and iterate until the experience feels effortless and on-brand.",
  },
  {
    question: "Can you help with my brand's graphic design and visibility?",
    answer:
      "Absolutely. We design logos, brand identities, social media kits, brochures and campaign assets. Consistent, standout visuals are the fastest way to lift brand visibility across every channel.",
  },
  {
    question: "How much do your services cost, and how do quotes work?",
    answer:
      "Every project is scoped individually because requirements differ. We send a clear, itemised quote after a free consultation — no hidden fees — and we respond to every enquiry within 24 hours.",
  },
  {
    question: "Can I review work before it's published, and is there a minimum contract?",
    answer:
      "Yes, you'll review and approve work at every milestone before anything goes live. There is no long-term lock-in: most projects run on a fixed scope with optional ongoing support if you want it.",
  },
];

export const STATS = [
  { value: "3k+", label: "Successful Projects" },
  { value: "200+", label: "Expert Team" },
  { value: "350+", label: "Happy Customers" },
  { value: "16+", label: "Years of Experience" },
];

export const SKILL_BARS = [
  { label: "Marketing & Business Growth", percent: 89 },
  { label: "Creativity & Innovation", percent: 80 },
  { label: "Business & Financial Management", percent: 95 },
];



