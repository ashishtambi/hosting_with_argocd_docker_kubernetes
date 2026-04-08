const services = [
  {
    key: "shared",
    icon: "SH",
    title: "Shared Hosting",
    subtitle: "Affordable hosting for startups and small websites",
    startingPrice: 149,
    features: [
      "NVMe storage with LiteSpeed stack",
      "Free SSL + daily backup",
      "One-click WordPress and CMS installs",
      "India-first CDN acceleration"
    ],
    benefits: [
      "Launch quickly with low monthly cost",
      "Automatic patching and malware protection",
      "Ideal for portfolios, blogs, and business websites"
    ],
    useCases: ["Personal websites", "Landing pages", "Local business sites"]
  },
  {
    key: "vps",
    icon: "VP",
    title: "VPS Hosting",
    subtitle: "Dedicated resources for scaling products",
    startingPrice: 899,
    features: [
      "Guaranteed vCPU and RAM",
      "Root access with managed options",
      "Server monitoring and auto-healing",
      "Choice of Mumbai and Bengaluru regions"
    ],
    benefits: [
      "Consistent performance under traffic spikes",
      "Flexibility for custom stacks",
      "Secure isolation for production workloads"
    ],
    useCases: ["SaaS products", "E-commerce stores", "API backends"]
  },
  {
    key: "dedicated",
    icon: "DS",
    title: "Dedicated Servers",
    subtitle: "Bare-metal power for mission-critical applications",
    startingPrice: 4999,
    features: [
      "Enterprise-grade AMD/Intel hardware",
      "RAID storage and DDoS protection",
      "Managed OS hardening",
      "99.99% uptime SLA"
    ],
    benefits: [
      "Maximum control and predictable throughput",
      "Built for heavy databases and ERP systems",
      "High-compliance infrastructure support"
    ],
    useCases: ["Large portals", "Financial apps", "High-traffic enterprise platforms"]
  },
  {
    key: "cloud",
    icon: "CL",
    title: "Cloud Hosting & Management",
    subtitle: "Managed multi-cloud architecture on AWS, Azure, and GCP",
    startingPrice: 3999,
    features: [
      "Cost optimization and cloud governance",
      "Infrastructure as Code setup",
      "Security baselines and IAM controls",
      "24/7 incident response"
    ],
    benefits: [
      "Lower cloud spend with right-sized resources",
      "Reliable, auditable infrastructure",
      "Faster deployment cycles for engineering teams"
    ],
    useCases: ["Multi-region apps", "Enterprise migrations", "DR and backup strategy"]
  },
  {
    key: "devops",
    icon: "DO",
    title: "DevOps & Infrastructure Management",
    subtitle: "CI/CD, Docker, Kubernetes, observability, and SRE support",
    startingPrice: 7999,
    features: [
      "Pipeline setup (GitHub Actions/GitLab/Jenkins)",
      "Docker and Kubernetes orchestration",
      "Monitoring with Grafana, Prometheus, ELK",
      "Runbook-based support and on-call setup"
    ],
    benefits: [
      "Ship updates faster with fewer outages",
      "Improve release confidence and rollback speed",
      "Reduce manual operational overhead"
    ],
    useCases: ["Product engineering teams", "SME modernization", "Enterprise platform ops"]
  }
];

const pricingPlans = [
  {
    name: "Starter",
    bestFor: "New websites and side projects",
    monthly: 149,
    yearly: 1499,
    storage: "25 GB NVMe",
    bandwidth: "Unlimited",
    websites: "1 website",
    support: "24/7 ticket support",
    ssl: true,
    backups: "Weekly",
    migration: "Free basic migration"
  },
  {
    name: "Business",
    bestFor: "Growing startups and SMEs",
    monthly: 499,
    yearly: 4999,
    storage: "100 GB NVMe",
    bandwidth: "Unlimited",
    websites: "Up to 10 websites",
    support: "Priority support",
    ssl: true,
    backups: "Daily",
    migration: "Free managed migration",
    featured: true
  },
  {
    name: "Scale",
    bestFor: "High-traffic workloads",
    monthly: 1499,
    yearly: 14999,
    storage: "300 GB NVMe",
    bandwidth: "Unlimited + burst",
    websites: "Unlimited websites",
    support: "Dedicated success engineer",
    ssl: true,
    backups: "Daily + instant restore",
    migration: "Complex migration support"
  }
];

const testimonials = [
  {
    name: "Amit Sharma",
    city: "Jaipur",
    company: "PinkCity Furnishings",
    rating: 5,
    review: "Best hosting service I've used, very fast and affordable. Our WooCommerce site now loads in under 2 seconds."
  },
  {
    name: "Priya Verma",
    city: "Delhi",
    company: "Verma Legal Associates",
    rating: 5,
    review: "Their support team is amazing and helped me migrate my website easily without downtime."
  },
  {
    name: "Rahul Mehta",
    city: "Mumbai",
    company: "Mehta Realty Hub",
    rating: 5,
    review: "Excellent uptime and performance for my business website. I also appreciate their transparent pricing."
  },
  {
    name: "Sneha Iyer",
    city: "Bengaluru",
    company: "Craftly Labs",
    rating: 5,
    review: "The DevOps team set up our CI/CD in days. Deployments are now smooth and predictable."
  },
  {
    name: "Arjun Nair",
    city: "Kochi",
    company: "Nair Healthcare",
    rating: 4,
    review: "Reliable VPS with strong security hardening. Their Linux admin support is very responsive."
  },
  {
    name: "Neha Kulkarni",
    city: "Pune",
    company: "Kulkarni EduTech",
    rating: 5,
    review: "We switched from an international host and cut monthly costs while improving speed for Indian users."
  },
  {
    name: "Vikram Sethi",
    city: "Chandigarh",
    company: "Sethi Auto Components",
    rating: 5,
    review: "Great dedicated server performance with near-perfect uptime over the last year."
  },
  {
    name: "Farah Khan",
    city: "Hyderabad",
    company: "Khan Media House",
    rating: 5,
    review: "Their team proactively handled server tuning and SEO performance improvements for our portal."
  },
  {
    name: "Karan Gupta",
    city: "Noida",
    company: "FinCloud India",
    rating: 4,
    review: "Cloud cost optimization recommendations were practical and saved us a meaningful monthly amount."
  },
  {
    name: "Divya Reddy",
    city: "Chennai",
    company: "Reddy Textiles",
    rating: 5,
    review: "Fast support, fair pricing, and professional onboarding. Highly recommended for growing SMEs."
  }
];

const faqs = [
  {
    question: "Do you offer migration from my current hosting provider?",
    answer: "Yes. We offer free migration for most websites and managed migration support for complex stacks."
  },
  {
    question: "Can I host applications in India for lower latency?",
    answer: "Absolutely. We provide infrastructure options in Indian regions and optimize routing for local traffic."
  },
  {
    question: "Do you support AWS, Azure, and GCP together?",
    answer: "Yes, our cloud team manages single-cloud and multi-cloud architectures with governance and monitoring."
  },
  {
    question: "Is 24/7 support included in all plans?",
    answer: "Every plan includes 24/7 support. Higher plans include priority queues and dedicated account managers."
  }
];

module.exports = {
  services,
  pricingPlans,
  testimonials,
  faqs
};
