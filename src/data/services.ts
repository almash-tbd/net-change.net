import {
  Code, Smartphone, Layout, Cloud, Shield,
  Cpu, Database, Link, Briefcase, Search,
  CheckCircle, Globe, Zap, Settings, Share2,
  Repeat, Users, BarChart3, TestTube, ShoppingCart, Rocket, RefreshCw
} from "lucide-react";

export interface FAQ {
  q: string;
  a: string;
}

export interface ProcessStep {
  title: string;
  desc: string;
}

export interface WhyChoosePoint {
  title: string;
  desc: string;
  icon: any;
}

export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  content: string;
}

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  icon: any;
  image: string;
  features: string[];
  process: ProcessStep[];
  benefits: string[];
  useCases: string[];
  faqs: FAQ[];
  whyChooseUs: WhyChoosePoint[];
  testimonials: Testimonial[];
}

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    tagline: "High-Performance Digital Architecture For Modern Enterprises",
    shortDescription: "End-to-end full-stack development using cutting-edge frameworks like Next.js and React.",
    overview: "Our web development services focus on building robust, scalable, and visually compelling digital experiences. We bridge the gap between complex backend logic and intuitive frontend interfaces to ensure your business remains agile in an ever-changing digital landscape. By prioritizing performance, accessibility, and SEO, we deliver platforms that don't just exist—they excel.",
    icon: Code,
    image: "/images/services/web_dev.png",
    features: [
      "Custom Full-Stack Development",
      "Progressive Web Apps (PWA)",
      "Headless CMS Integration",
      "Real-time Data Fetching & Sync"
    ],
    process: [
      { title: "Requirement Discovery", desc: "In-depth analysis of your business goals and technical constraints." },
      { title: "Architecture & Prototyping", desc: "Defining the tech stack and creating high-fidelity wireframes." },
      { title: "Agile Development", desc: "Iterative coding with regular sprint reviews and feedback loops." },
      { title: "Deployment & Scaling", desc: "Automated CI/CD deployment to cloud-native environments." }
    ],
    whyChooseUs: [
      {
        title: "Speed-First Mentality",
        desc: "We optimize for Core Web Vitals from day one, ensuring your site is lightning-fast and SEO-ready.",
        icon: Zap
      },
      {
        title: "Security by Design",
        desc: "We implement multi-layered protection and sanitize every input to keep your data safe.",
        icon: Shield
      },
      {
        title: "Future-Proof Tech",
        desc: "Using Next.js and React ensures your platform is scalable and easy to maintain for years.",
        icon: Code
      },
      {
        title: "Enterprise Reliability",
        desc: "Our code handles high-volume traffic through advanced caching and serverless logic.",
        icon: Globe
      }
    ],
    testimonials: [
      {
        name: "Sanya Malhotra",
        role: "CTO, TechVision",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&h=400",
        content: "The web platform Net-Change built for us handled a 500% traffic spike during our product launch without a single hitch."
      },
      {
        name: "Devansh Gupta",
        role: "Marketing Director, GlobalReach",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400",
        content: "Our search rankings improved by 300% in just three months after migrating to the high-performance site they developed."
      }
    ],
    benefits: [
      "Accelerated Time-to-Market",
      "Optimized Core Web Vitals",
      "Enhanced Search Engine Visibility",
      "Unmatched Scalability"
    ],
    useCases: [
      "Enterprise Portals",
      "High-Conversion SaaS Platforms",
      "Interactive Consumer Apps"
    ],
    faqs: [
      { q: "What technologies do you use?", a: "We primarily work with Next.js, React, Node.js, and TypeScript for modern, type-safe web applications." },
      { q: "Do you handle mobile responsiveness?", a: "Yes, every platform we build is designed with a mobile-first philosophy for perfect display across all devices." }
    ]
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    tagline: "User-Centric Mobile Experiences on iOS & Android",
    shortDescription: "Strategic native and cross-platform mobile solutions designed to boost engagement and retention.",
    overview: "We transform your vision into intuitive, high-performing mobile applications. Whether native (Swift/Kotlin) or cross-platform (Flutter/React Native), we prioritize smooth animations, secure data handling, and local-first performance to ensure your users stay connected regardless of their platform or connectivity.",
    icon: Smartphone,
    image: "/images/services/mobile_dev.png",
    features: [
      "Native iOS & Android Apps",
      "Cross-Platform Hybrid Solutions",
      "Offline Synchronization",
      "In-App Purchase Integration"
    ],
    process: [
      { title: "User Persona Research", desc: "Understanding the target audience and their mobile habits." },
      { title: "UI/UX Design", desc: "Crafting pixel-perfect interfaces focused on touch interaction." },
      { title: "Core Dev & Integration", desc: "Building the app logic and integrating with your backend APIs." },
      { title: "Store Submission", desc: "Navigating App Store and Google Play guidelines for successful launch." }
    ],
    benefits: [
      "Increased Customer Loyalty",
      "Direct Communication via Push",
      "Enhanced Brand Recall",
      "Seamless Integration with Device APIs"
    ],
    useCases: [
      "On-Demand Delivery Apps",
      "FinTech Wallets",
      "Health & Fitness Trackers"
    ],
    faqs: [
      { q: "Native vs Cross-Platform?", a: "We help you choose between Native for performance-heavy tasks or Flutter/RN for faster, unified development cycles." },
      { q: "Do you provide post-launch support?", a: "Yes, we handle OS updates, performance monitoring, and ongoing feature enhancements." }
    ],
    whyChooseUs: [
      { title: "Native Excellence", desc: "Pixel-perfect apps built for the specific strengths of iOS and Android platforms.", icon: Smartphone },
      { title: "Agile Iteration", desc: "Rapid prototyping and weekly builds to keep you involved in every step.", icon: Zap },
      { title: "Secure by Design", desc: "End-to-end encryption and biometric auth integration for user safety.", icon: Shield },
      { title: "Omnichannel Reach", desc: "Seamlessly connect your mobile experience with your web and legacy systems.", icon: Globe }
    ],
    testimonials: [
      {
        name: "Manish Malhotra",
        role: "Head of Operations, LogisticsPro",
        avatar: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&h=400",
        content: "The mobile app Net-Change built has become our #1 revenue generator within 6 months."
      }
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    tagline: "Intuitive Interfaces Built On Human Psychology",
    shortDescription: "Strategic design that reduces friction and drives user conversions through meaningful interactions.",
    overview: "Design is more than just aesthetics—it's about behavior. Our UI/UX team uses data-driven research to map out user journeys that feel natural and engaging. We focus on visual hierarchy, accessibility, and micro-interactions to create a 'flow' that guides users toward your desired business outcomes.",
    icon: Layout,
    image: "/images/blog/hero_ux.png",
    features: [
      "User Journey Mapping",
      "Interactive High-Fi Prototypes",
      "Design Systems & Component Libraries",
      "Usability & A/B Testing"
    ],
    process: [
      { title: "Empathy & Research", desc: "Interviewing users to find real pain points." },
      { title: "Ideation & Wireframing", desc: "Sketching solutions and testing layout logic." },
      { title: "Visual Design", desc: "Applying brand identity, color theory, and typography." },
      { title: "Validation", desc: "Testing prototypes with real users to refine the UX." }
    ],
    whyChooseUs: [
      { title: "Pixel Perfection", desc: "Every design is audited for visual balance and aesthetic excellence.", icon: Layout },
      { title: "User Behavior Insights", desc: "We use eye-tracking and heatmaps to drive your UI architecture.", icon: Search },
      { title: "Design System Experts", desc: "Get a scalable UI library that grows with your multi-product ecosystem.", icon: Settings },
      { title: "Accessible to All", desc: "Inclusive designs that strictly follow WCAG 2.1 global standards.", icon: Users }
    ],
    testimonials: [
      {
        name: "Esha Deol",
        role: "Creative Director, BrandFlow",
        avatar: "https://images.unsplash.com/photo-1531123897727-8f129e16fdad?auto=format&fit=crop&w=400&h=400",
        content: "Net-Change didn't just design an app; they designed a feeling. Our NPS score has doubled."
      }
    ],
    benefits: [
      "Lower Bounce Rates",
      "Higher User Satisfaction",
      "Reduced Development Refactoring",
      "Clear Visual Hierarchy"
    ],
    useCases: [
      "Dashboard Revamps",
      "E-commerce Flow Optimization",
      "New Product MVP Design"
    ],
    faqs: [
      { q: "Do you follow accessibility standards?", a: "We strictly adhere to WCAG 2.1 guidelines to ensure inclusive design for all users." },
      { q: "Can you build a design system for us?", a: "Absolutely. We specialize in creating scalable systems that maintain consistency across all products." }
    ]
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    tagline: "Scalable Infrastructure For Infinite Business Growth",
    shortDescription: "Cloud architecture, migration, and management for AWS, Azure, and Google Cloud platforms.",
    overview: "Move beyond the limitations of physical hardware. Our cloud services empower your business with elastic, secure, and cost-effective infrastructure. From initial cloud-readiness assessments to multi-region orchestration, we ensure your data is always accessible and your applications are always fast.",
    icon: Cloud,
    image: "/images/blog/hero_cloud.webp",
    features: [
      "Public & Hybrid Cloud Setup",
      "Cloud Cost Optimization",
      "Serverless Architecture (Lambda/Functions)",
      "Zero-Downtime Migration"
    ],
    process: [
      { title: "Infrastructure Audit", desc: "Analyzing current technical debt and cloud readiness." },
      { title: "Cloud Strategy Design", desc: "Architecting the move (Lift-and-Shift vs. Refactoring)." },
      { title: "Migration Execution", desc: "Securely transferring data and traffic with zero downtime." },
      { title: "FinOps & Management", desc: "Ongoing monitoring to ensure cost efficiency and reliability." }
    ],
    whyChooseUs: [
      { title: "Elastic Architecture", desc: "Scale instantly to handle 1 user or 1 million without manual intervention.", icon: Cloud },
      { title: "Cost Efficiency", desc: "Optimizing your cloud spend to eliminate waste and hidden fees.", icon: BarChart3 },
      { title: "Hybrid Connectivity", desc: "Bridging your on-premise data with the power of the public cloud.", icon: Link },
      { title: "Disaster Recovery", desc: "Zero-loss data replication across 3+ global regions for peace of mind.", icon: Shield }
    ],
    testimonials: [
      {
        name: "Rohan Sharma",
        role: "Supply Chain Manager, RetailHub",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&h=400",
        content: "Migrating to the cloud with Net-Change reduced our hosting costs by 35% in the first quarter."
      }
    ],
    benefits: [
      "99.999% Fault Tolerance",
      "Pay-per-use Cost Savings",
      "Global Data Replication",
      "Instant Resource Provisioning"
    ],
    useCases: [
      "Big Data Hosting",
      "Legacy to Cloud Migration",
      "Global Content Delivery Networks"
    ],
    faqs: [
      { q: "Which cloud provider is best?", a: "It depends on your stack. AWS is great for deep service catalogs, while Azure leads in enterprise integration." },
      { q: "Is the cloud secure?", a: "We implement multi-layered encryption and VPC isolation to exceed on-premise security." }
    ]
  },
  {
    slug: "devops",
    title: "DevOps",
    tagline: "Shorten The Cycle Between Code & Customer Value",
    shortDescription: "Automating the software delivery lifecycle for maximum speed, stability, and security.",
    overview: "DevOps is the engine of modern software delivery. We break down the silos between development and operations through automation and shared accountability. By implementing CI/CD pipelines, containerization, and infrastructure-as-code, we help your team ship updates faster and with fewer errors.",
    icon: Settings,
    image: "/images/services/devops_alt.webp",
    features: [
      "CI/CD Pipeline Automation",
      "Containerization (Docker & K8s)",
      "Infrastructure-as-Code (Terraform)",
      "Observability & Monitoring"
    ],
    process: [
      { title: "Workflow Analysis", desc: "Mapping the current path from dev to production." },
      { title: "Pipeline Construction", desc: "Automating builds, tests, and security scans." },
      { title: "Containerization", desc: "Ensuring parity across local, staging, and production." },
      { title: "Feedback Loops", desc: "Implementing real-time logs and performance alerts." }
    ],
    whyChooseUs: [
      { title: "Automated Velocity", desc: "Release code daily with confidence through fully automated CI/CD pipelines.", icon: Zap },
      { title: "Self-Healing Infra", desc: "Infrastructure that monitors itself and auto-recovers from failures.", icon: Shield },
      { title: "Container Mastery", desc: "Expert Docker and Kubernetes orchestration for complex microservices.", icon: Settings },
      { title: "Zero Wait-Time", desc: "Eliminate environment bottlenecks through automated provisioning.", icon: Repeat }
    ],
    testimonials: [
      {
        name: "Lakshmi Nair",
        role: "Project Manager, BuildIt",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400",
        content: "Net-Change transformed our deployment cycle from months to minutes. Truly life-changing for our engineers."
      }
    ],
    benefits: [
      "Daily Production Releases",
      "Self-Healing Infrastructure",
      "Consistent Dev Environments",
      "Reduced Mean Time To Recovery (MTTR)"
    ],
    useCases: [
      "Microservices Orchestration",
      "Auto-Scaling Web Applications",
      "Security-First CI/CD (DevSecOps)"
    ],
    faqs: [
      { q: "Why do we need DevOps?", a: "It eliminates manual errors and dramatically increases the speed at which you can respond to market changes." },
      { q: "Do you use Kubernetes?", a: "Yes, we specialize in K8s orchestration for complex, scalable application clusters." }
    ]
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    tagline: "Zero-Trust Security For Peace Of Digital Mind",
    shortDescription: "Multi-layered defense strategies to protect your systems, data, and digital reputation.",
    overview: "In a world of evolving threats, static security is no longer enough. We implement dynamic, zero-trust architectures that assume every network is compromised and every user must be verified. Our approach combines military-grade encryption with proactive threat hunting to ensure your business remains resilient against ransomware and data breaches.",
    icon: Shield,
    image: "/images/blog/sub_security.webp",
    features: [
      "Penetration Testing & Red Teaming",
      "Managed Detection & Response (MDR)",
      "Identity & Access Management (IAM)",
      "Compliance Auditing (GDPR/HIPAA)"
    ],
    process: [
      { title: "Risk Assessment", desc: "Identifying vulnerabilities and potential threat vectors." },
      { title: "Defense Implementation", desc: "Deploying firewalls, IDS, and encryption protocols." },
      { title: "Incident Response Plan", desc: "Defining what to do in case of a breach attempt." },
      { title: "24/7 SOC Monitoring", desc: "Continuous surveillance of your digital perimeter." }
    ],
    whyChooseUs: [
      { title: "Iron-Clad Security", desc: "Multi-layered defense that proactively hunts for potential threats.", icon: Shield },
      { title: "Strategic Precision", desc: "Aligning your tech stack exactly with your business ROI goals.", icon: Briefcase },
      { title: "Data-Driven Wins", desc: "Turning your raw metrics into actual revenue-driving decisions.", icon: Database },
      { title: "Quality Guarantee", desc: "Zero-bug production releases through high-coverage automation.", icon: CheckCircle }
    ],
    testimonials: [
      {
        name: "James Wilson",
        role: "CEO, Innovate Corp",
        avatar: "https://i.pravatar.cc/150?u=james",
        content: "Working with Net-Change has been the best strategic decision our company made this year."
      }
    ],
    benefits: [
      "Minimized Legal & Financial Risk",
      "Enhanced Client Trust",
      "Regulatory Compliance",
      "Protection of IP and Core Assets"
    ],
    useCases: [
      "Safe Customer Data Storage",
      "Cloud Security Hardening",
      "Anti-Fraud Systems for FinTech"
    ],
    faqs: [
      { q: "What is Zero-Trust?", a: "It's a security concept 'never trust, always verify', requiring strict verification for every person and device." },
      { q: "How often should we test?", a: "We recommend deep penetration tests at least once a quarter OR after every major system update." }
    ]
  },
  {
    slug: "ai-ml",
    title: "AI & Machine Learning",
    tagline: "Turn Raw Data Into Actionable Predictive Intelligence",
    shortDescription: "Custom AI models and automation engines that learn from your data to drive decisions.",
    overview: "Artificial Intelligence is no longer science fiction—it's a competitive necessity. We build custom machine learning models that help your business automate complex tasks, recognize patterns at scale, and predict future trends with high accuracy. From LLMs to computer vision, we help you leverage AI to redefine operational excellence.",
    icon: Cpu,
    image: "/images/services/ai_ml_alt.webp",
    features: [
      "Natural Language Processing (NLP)",
      "Predictive Trend Analysis",
      "Computer Vision Systems",
      "Custom Generative AI Agents"
    ],
    process: [
      { title: "Data Preparation", desc: "Cleaning and labeling datasets for model training." },
      { title: "Model Selection", desc: "Choosing the right algorithm for the specific business problem." },
      { title: "Training & Fine-Tuning", desc: "Iteratively improving model accuracy and removing bias." },
      { title: "Integration", desc: "Deploying the AI model into your live application workflow." }
    ],
    whyChooseUs: [
      { title: "Iron-Clad Security", desc: "Multi-layered defense that proactively hunts for potential threats.", icon: Shield },
      { title: "Strategic Precision", desc: "Aligning your tech stack exactly with your business ROI goals.", icon: Briefcase },
      { title: "Data-Driven Wins", desc: "Turning your raw metrics into actual revenue-driving decisions.", icon: Database },
      { title: "Quality Guarantee", desc: "Zero-bug production releases through high-coverage automation.", icon: CheckCircle }
    ],
    testimonials: [
      {
        name: "James Wilson",
        role: "CEO, Innovate Corp",
        avatar: "https://i.pravatar.cc/150?u=james",
        content: "Working with Net-Change has been the best strategic decision our company made this year."
      }
    ],
    benefits: [
      "Automated Routine Decisioning",
      "Deep Customer Insights",
      "Enhanced Fraud Prevention",
      "Hyper-Personalized Content"
    ],
    useCases: [
      "AI Customer Support Chatbots",
      "Stock Inventory Forecasting",
      "Automatic Medical Image Analysis"
    ],
    faqs: [
      { q: "How much data do I need?", a: "While 'more is better', we can use techniques like transfer learning to build powerful models with smaller datasets." },
      { q: "Can AI work with our old data?", a: "Yes, provided the data is clean and relevant to the patterns we are trying to predict." }
    ]
  },
  {
    slug: "blockchain",
    title: "Blockchain Solutions",
    tagline: "Decentralized Trust For A Transparent Global Economy",
    shortDescription: "Smart contracts, dApps, and private ledger systems for high-integrity transactions.",
    overview: "Blockchain technology provides a single, tamper-proof source of truth for complex ecosystems. We design decentralized applications (dApps) and supply chain tracking systems that eliminate middle-men and reduce friction in high-value transactions. Our focus is on utility, security, and interoperability across global networks.",
    icon: Link,
    image: "/images/blog/hero_blockchain.webp",
    features: [
      "Smart Contract Auditing",
      "Decentralized Apps (dApps)",
      "Private Enterprise Blockchains",
      "Crypto Tokenization (ERC20/NFT)"
    ],
    process: [
      { title: "Network Selection", desc: "Choosing between Public (Ethereum/Solana) vs. Private ledgers." },
      { title: "Smart Contract Design", desc: "Writing self-executing code for automated trust." },
      { title: "Node Setup & Testing", desc: "Testing consensus mechanisms and latency." },
      { title: "Ecosystem Integration", desc: "Connecting the blockchain to existing web interfaces/APIs." }
    ],
    whyChooseUs: [
      { title: "Iron-Clad Security", desc: "Multi-layered defense that proactively hunts for potential threats.", icon: Shield },
      { title: "Strategic Precision", desc: "Aligning your tech stack exactly with your business ROI goals.", icon: Briefcase },
      { title: "Data-Driven Wins", desc: "Turning your raw metrics into actual revenue-driving decisions.", icon: Database },
      { title: "Quality Guarantee", desc: "Zero-bug production releases through high-coverage automation.", icon: CheckCircle }
    ],
    testimonials: [
      {
        name: "James Wilson",
        role: "CEO, Innovate Corp",
        avatar: "https://i.pravatar.cc/150?u=james",
        content: "Working with Net-Change has been the best strategic decision our company made this year."
      }
    ],
    benefits: [
      "Immutable Audit Trails",
      "Elimination of Intermediary Costs",
      "Instant Settlement Times",
      "Unmatched Transparency"
    ],
    useCases: [
      "Supply Chain Provenance",
      "Real Estate Fractional Ownership",
      "Safe Global Voting Systems"
    ],
    faqs: [
      { q: "Is blockchain only for crypto?", a: "No, its primary value is a secure, distributed ledger for tracking ANY high-value asset or data point." },
      { q: "Are smart contracts legally binding?", a: "They are technically binding. We ensure they align with legal frameworks in your jurisdiction." }
    ]
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
    tagline: "Scale Your Vision Through Multi-Tenant Cloud Software",
    shortDescription: "From MVP to enterprise-grade subscription platforms with robust billing systems.",
    overview: "Building a SaaS product requires a deep understanding of multi-tenancy, security, and recurring revenue logic. We specialize in launching subscription-based software that scales gracefully as your user base grows. We handle the complex plumbing—auth, billing, sub-accounts—so you can focus on the core value of your platform.",
    icon: Cloud,
    image: "/images/services/saas_dev.png",
    features: [
      "Multi-Tenant Microservices",
      "Stripe/Subscription Integration",
      "Granular RBAC Security",
      "Whitelabeling & Custom Domains"
    ],
    process: [
      { title: "Market Fit Analysis", desc: "Refining the feature set for your target niche." },
      { title: "SaaS Architecture", desc: "Designing isolated data layers for multiple customers." },
      { title: "Stripe/Revenue Integration", desc: "Setting up recursive billing and plan logic." },
      { title: "Onboarding Automation", desc: "Building seamless flows for new user signups." }
    ],
    whyChooseUs: [
      { title: "Iron-Clad Security", desc: "Multi-layered defense that proactively hunts for potential threats.", icon: Shield },
      { title: "Strategic Precision", desc: "Aligning your tech stack exactly with your business ROI goals.", icon: Briefcase },
      { title: "Data-Driven Wins", desc: "Turning your raw metrics into actual revenue-driving decisions.", icon: Database },
      { title: "Quality Guarantee", desc: "Zero-bug production releases through high-coverage automation.", icon: CheckCircle }
    ],
    testimonials: [
      {
        name: "James Wilson",
        role: "CEO, Innovate Corp",
        avatar: "https://i.pravatar.cc/150?u=james",
        content: "Working with Net-Change has been the best strategic decision our company made this year."
      }
    ],
    benefits: [
      "Zero-Touch Scaling",
      "Predictable Monthly Revenue",
      "Rapid Feature Deployment",
      "Global Accessibility"
    ],
    useCases: [
      "CRM & Sales Platforms",
      "Project Management Tools",
      "Educational LMS Systems"
    ],
    faqs: [
      { q: "How do you handle data isolation?", a: "We use strictly partitioned databases or schemas to ensure one tenant's data can NEVER be seen by another." },
      { q: "Is it difficult to scale?", a: "By using cloud-native microservices, our SaaS builds scale horizontally to support millions of users." }
    ]
  },
  {
    slug: "api-development",
    title: "API Development",
    tagline: "The Digital Glue That Connects Disparate Systems",
    shortDescription: "Robust, secure, and well-documented REST & GraphQL APIs for seamless integration.",
    overview: "An application is only as good as its ability to talk to other systems. We build high-performance APIs that act as the circulatory system for your data. By following industry standards like OpenAPI/Swagger and implementing advanced caching, we ensure your internal and third-party integrations are fast, reliable, and secure.",
    icon: Share2,
    image: "/images/blog/hero_edge.webp",
    features: [
      "REST & GraphQL Architecture",
      "OAuth2 & JWT Security",
      "API Documentation (Swagger)",
      "Rate Limiting & Throttling"
    ],
    process: [
      { title: "Endpoint Modeling", desc: "Mapping out data resources and methods (CRUD)." },
      { title: "Logic & Database Dev", desc: "Building the engine that handles requests." },
      { title: "Security Layering", desc: "Applying authentication and data sanitization." },
      { title: "Load Testing", desc: "Ensuring the API handles high-volume traffic bursts." }
    ],
    whyChooseUs: [
      { title: "Iron-Clad Security", desc: "Multi-layered defense that proactively hunts for potential threats.", icon: Shield },
      { title: "Strategic Precision", desc: "Aligning your tech stack exactly with your business ROI goals.", icon: Briefcase },
      { title: "Data-Driven Wins", desc: "Turning your raw metrics into actual revenue-driving decisions.", icon: Database },
      { title: "Quality Guarantee", desc: "Zero-bug production releases through high-coverage automation.", icon: CheckCircle }
    ],
    testimonials: [
      {
        name: "James Wilson",
        role: "CEO, Innovate Corp",
        avatar: "https://i.pravatar.cc/150?u=james",
        content: "Working with Net-Change has been the best strategic decision our company made this year."
      }
    ],
    benefits: [
      "Faster Third-Party Onboarding",
      "Consistent Internal Data Flow",
      "Mobile/Web Unified Backend",
      "Scalable Microservices Communication"
    ],
    useCases: [
      "Mobile App Backends",
      "Payment Gateway Wrappers",
      "Internal Legacy System Bridges"
    ],
    faqs: [
      { q: "REST vs GraphQL?", a: "REST is best for simplicity and caching; GraphQL is best for complex data relationships and frontend efficiency." },
      { q: "Do you provide public documentation?", a: "Always. We provide interactive Swagger/Postman docs for easy dev integration." }
    ]
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    tagline: "Strategic Technology Advice For A Competitive Advantage",
    shortDescription: "Aligning your technological infrastructure with your core business objectives.",
    overview: "Technology should never be 'just an expense'—it should be a lever for growth. Our consultants work at the intersection of business strategy and technical possibility. We help you navigate complex decisions like cloud migration, legacy modernization, and digital transformation roadmaps to ensure every dollar spent on IT drives real ROI.",
    icon: Briefcase,
    image: "/images/services/consulting.webp",
    features: [
      "IT ROI & Audit Analysis",
      "Digital Transformation Roadmaps",
      "Technical Debt Assessment",
      "Vendor & Stack Selection"
    ],
    process: [
      { title: "Deep-Dive Discovery", desc: "Understanding the financial and operational goals." },
      { title: "Gap Analysis", desc: "Finding the distance between today and the vision." },
      { title: "Strategic Roadmap", desc: "Defining a multi-phase implementation plan." },
      { title: "Implementation Oversight", desc: "Guiding the transition to ensure project success." }
    ],
    whyChooseUs: [
      { title: "Iron-Clad Security", desc: "Multi-layered defense that proactively hunts for potential threats.", icon: Shield },
      { title: "Strategic Precision", desc: "Aligning your tech stack exactly with your business ROI goals.", icon: Briefcase },
      { title: "Data-Driven Wins", desc: "Turning your raw metrics into actual revenue-driving decisions.", icon: Database },
      { title: "Quality Guarantee", desc: "Zero-bug production releases through high-coverage automation.", icon: CheckCircle }
    ],
    testimonials: [
      {
        name: "James Wilson",
        role: "CEO, Innovate Corp",
        avatar: "https://i.pravatar.cc/150?u=james",
        content: "Working with Net-Change has been the best strategic decision our company made this year."
      }
    ],
    benefits: [
      "Avoided Technology Missteps",
      "Clear Long-Term IT Visibility",
      "Optimized Budget Allocation",
      "Alignment with High-Level Goals"
    ],
    useCases: [
      "Cloud Readiness Audits",
      "Post-Merger IT Integration",
      "Security Policy Overhauls"
    ],
    faqs: [
      { q: "Why do we need a consultant?", a: "To get an unbiased, expert perspective that prevents costly mistakes and speeds up project timelines." },
      { q: "Do you implement the changes too?", a: "Yes, we often stay on as lead architects or project managers to ensure successful delivery." }
    ]
  },
  {
    slug: "data-analytics",
    title: "Data Analytics",
    tagline: "Predictive Insights For Data-Driven Decision Making",
    shortDescription: "Transforming raw data lakes into strategic intelligence and visual dashboards.",
    overview: "Data is the new oil, but only if it's refined. We help your business tap into its vast reservoirs of information to find meaningful patterns. By using advanced statistical modeling and BI tools, we turn historical data into predictive insights that allow you to act ahead of the market, not just react to it.",
    icon: Database,
    image: "/images/services/saas_dev.webp",
    features: [
      "Business Intelligence Dashboards",
      "Real-time Data Processing",
      "Predictive Trend Forecasting",
      "Data Governance & Quality"
    ],
    process: [
      { title: "Data Ingestion", desc: "Connecting to silos, databases, and external APIs." },
      { title: "ETL & Cleaning", desc: "Removing noise and standardizing data formats." },
      { title: "Analytical Processing", desc: "Applying ML algorithms to find correlations." },
      { title: "Visualization", desc: "Creating intuitive charts for decision-makers." }
    ],
    whyChooseUs: [
      { title: "Iron-Clad Security", desc: "Multi-layered defense that proactively hunts for potential threats.", icon: Shield },
      { title: "Strategic Precision", desc: "Aligning your tech stack exactly with your business ROI goals.", icon: Briefcase },
      { title: "Data-Driven Wins", desc: "Turning your raw metrics into actual revenue-driving decisions.", icon: Database },
      { title: "Quality Guarantee", desc: "Zero-bug production releases through high-coverage automation.", icon: CheckCircle }
    ],
    testimonials: [
      {
        name: "James Wilson",
        role: "CEO, Innovate Corp",
        avatar: "https://i.pravatar.cc/150?u=james",
        content: "Working with Net-Change has been the best strategic decision our company made this year."
      }
    ],
    benefits: [
      "Reduced Operational Waste",
      "Accurate Demand Forecasting",
      "Quantifiable Marketing ROI",
      "Proactive Risk Identification"
    ],
    useCases: [
      "Sales Performance Tracking",
      "Operational Logistics Optimization",
      "Real-time Fraud Alerts"
    ],
    faqs: [
      { q: "What tools do you use?", a: "We specialize in Power BI, Tableau, and custom Python/R data stacks." },
      { q: "Is our data safe during analysis?", a: "Absolutely. We work within your secure environment or use anonymized datasets." }
    ]
  },
  {
    slug: "qa-testing",
    title: "QA & Testing",
    tagline: "Digital Integrity Through Rigorous Quality Assurance",
    shortDescription: "Manual and automated testing to ensure your software is bug-free and resilient.",
    overview: "A single bug can cost millions and destroy brand trust. Our QA team ensures your software performs perfectly under every condition—high traffic, low connectivity, and edge-case inputs. We use a combination of automated regression tests and manual exploratory testing to find the gaps before your users do.",
    icon: TestTube,
    image: "/images/services/qa_testing.webp",
    features: [
      "Automated Regression Suites",
      "Performance & Load Testing",
      "UAT (User Acceptance) Facilitation",
      "Security Vulnerability Scans"
    ],
    process: [
      { title: "Test Strategy Planning", desc: "Defining what needs testing and how (unit vs. e2e)." },
      { title: "Script Writing", desc: "Creating automated tests for core user paths." },
      { title: "Functional Execution", desc: "Running the gauntlet of edge cases and device tests." },
      { title: "Bug Tracking & Verif", desc: "Reporting issues and verifying the fixes." }
    ],
    whyChooseUs: [
      { title: "Iron-Clad Security", desc: "Multi-layered defense that proactively hunts for potential threats.", icon: Shield },
      { title: "Strategic Precision", desc: "Aligning your tech stack exactly with your business ROI goals.", icon: Briefcase },
      { title: "Data-Driven Wins", desc: "Turning your raw metrics into actual revenue-driving decisions.", icon: Database },
      { title: "Quality Guarantee", desc: "Zero-bug production releases through high-coverage automation.", icon: CheckCircle }
    ],
    testimonials: [
      {
        name: "James Wilson",
        role: "CEO, Innovate Corp",
        avatar: "https://i.pravatar.cc/150?u=james",
        content: "Working with Net-Change has been the best strategic decision our company made this year."
      }
    ],
    benefits: [
      "Lower Post-Release Maintenance",
      "Stable User Experience",
      "Faster Release Confidence",
      "Verified Security Integrity"
    ],
    useCases: [
      "Launching a New Mobile App",
      "Major Feature Regression",
      "Compliance Testing for Finance"
    ],
    faqs: [
      { q: "Manual vs Automated?", a: "We recommend Automated for repetitive regressions and Manual for UX/Exploratory tasks." },
      { q: "Can you test for speed?", a: "Yes, we perform stress tests to see exactly when your server will break under load." }
    ]
  },
  {
    slug: "ecommerce-solutions",
    title: "E-commerce Solutions",
    tagline: "High-Conversion Shopfronts For A Global Marketplace",
    shortDescription: "Scalable online stores with secure checkout, inventory sync, and SEO optimization.",
    overview: "E-commerce is more than a shopping cart—it's a customer journey. We build online stores that load in milliseconds, rank on page one, and convert visitors into loyal customers. Whether you need a custom headless solution or a Shopify/WooCommerce powerhouse, we ensure your store is secure, scalable, and easy to manage.",
    icon: ShoppingCart,
    image: "/images/services/ecommerce.webp",
    features: [
      "Headless E-comm Architecture",
      "Payment Gateway Multi-Currency",
      "Inventory & ERP Sync",
      "Omni-channel Integration"
    ],
    process: [
      { title: "Shopping Flow Audit", desc: "Optimizing the path from product to purchase." },
      { title: "Platform Architecture", desc: "Setting up the engine (Shopify, Custom, etc.)." },
      { title: "Integration & Testing", desc: "Connecting shipping, taxes, and payment systems." },
      { title: "Launch & SEO", desc: "Getting the store indexed and taking first orders." }
    ],
    whyChooseUs: [
      { title: "Conversion Optimized", desc: "Every flow is tested for maximum checkout completion and minimal friction.", icon: ShoppingCart },
      { title: "Global Scale", desc: "Stores designed to handle peak traffic during Black Friday and flash sales.", icon: Zap },
      { title: "Seamless Sync", desc: "Real-time integration with your ERP, warehouse, and shipping providers.", icon: RefreshCw },
      { title: "Trusted Security", desc: "PCI-DSS compliant architectures to ensure customer trust and safety.", icon: Shield }
    ],
    testimonials: [
      {
        name: "Sunita Rao",
        role: "VP of Engineering, CloudCore",
        avatar: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=400&h=400",
        content: "Our site speed improved by 60%, leading to a direct 25% increase in mobile conversions."
      }
    ],
    benefits: [
      "Reduced Cart Abandonment",
      "Effortless Inventory Ops",
      "Increased Average Order Value",
      "Seamless Mobile Experience"
    ],
    useCases: [
      "Global Apparel Stores",
      "Digital Product Marketplaces",
      "B2B Wholesale Portals"
    ],
    faqs: [
      { q: "Custom or Shopify?", a: "Shopify is great for quick launches; Custom is better for unique brand experiences or complex logic." },
      { q: "Do you handle payment security?", a: "Yes, all our builds are PCI-DSS compliant to ensure customer safety." }
    ]
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    tagline: "Reimagining Your Business For The Silicon Century",
    shortDescription: "Complete modernization of your culture, processes, and technology stack.",
    overview: "Digital transformation is not about buying software—it's about rethinking how you deliver value. We guide traditional enterprises through the difficult transition to a cloud-first, data-driven, and agile culture. We help you replace legacy friction with digital velocity, ensuring your business stays relevant in a software-eaten world.",
    icon: Rocket,
    image: "/images/projects/hero_custom_crm.webp",
    features: [
      "Paper-to-Digital Automation",
      "Legacy System Modernization",
      "Agile Cultural Training",
      "Automated Customer Journeys"
    ],
    process: [
      { title: "Cultural Assessment", desc: "Understanding the human barriers to tech change." },
      { title: "Legacy Modernization", desc: "Phased replacement of old COBOL/Server systems." },
      { title: "Process Automation", desc: "Replacing manual work with smart software robots (RPA)." },
      { title: "Scale & Adapt", desc: "Building a culture of continuous digital experiments." }
    ],
    whyChooseUs: [
      { title: "Future-Ready Strategy", desc: "We don't just fix today's problems; we build the foundation for tomorrow's wins.", icon: Rocket },
      { title: "Velocity Over Friction", desc: "Replacing manual bottlenecks with automated digital workflows.", icon: Zap },
      { title: "Talent Empowerment", desc: "Giving your team the modern tools they need to stay motivated and productive.", icon: Users },
      { title: "Data-First Culture", desc: "Moving from 'gut feelings' to data-verified strategic moves.", icon: Database }
    ],
    testimonials: [
      {
        name: "Tarun Khanna",
        role: "Digital Transformation Lead, FutureOps",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&h=400",
        content: "Digital transformation with Net-Change helped us scale our operations without doubling our headcount."
      }
    ],
    benefits: [
      "Significant OPEX Reductions",
      "Faster Market Resilience",
      "Improved Talent Retention",
      "Superior Customer Experience"
    ],
    useCases: [
      "Automating Mortgage Approvals",
      "Paperless Logistics Hubs",
      "Modernizing Government Bureaus"
    ],
    faqs: [
      { q: "Where do we start?", a: "With the 'low hanging fruit'—the process that is costing you the most time/money for the least value." },
      { q: "Will it disrupt my business?", a: "We use a 'Strangle-Pattern' implementation to replace systems piece-by-piece with zero interruption." }
    ]
  }
];
