export const COMPANY = {
  name: 'American Group of Companies, Inc.',
  shortName: 'American Group',
  subName: 'Of Companies, Inc.',
  slogan: 'Building Today. Investing Tomorrow.',
  location: 'Chicago, Illinois, USA',
  addressLine1: '3525 W Peterson Ave, Suite T-19',
  addressLine2: 'Chicago, IL 60659, USA',
  fullAddress: '3525 W Peterson Ave, Suite T-19, Chicago, IL 60659, USA',
  phone: '+1 (773) 858-2279',
  phoneHref: 'tel:+17738582279',
  fax: '+1 (224) 496-5575',
  email: 'info@americangroupofcompanies.com',
  emailHref: 'mailto:info@americangroupofcompanies.com',
  formSubmitKey: 'e69cf63880790765150365accf04f5b1',
  website: 'www.americangroupofcompanies.com',
  websiteHref: 'https://www.americangroupofcompanies.com',
}

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Our Divisions', path: '/divisions' },
  { label: 'Research & Innovation', path: '/research' },
  { label: 'Leadership', path: '/leadership' },
  { label: 'News & Insights', path: '/news' },
  { label: 'Careers & Collaborations', path: '/careers' },
  { label: 'Contact Us', path: '/contact' },
]

export const HERO = {
  eyebrow: 'CHICAGO, ILLINOIS • MULTIDISCIPLINARY ORGANIZATION',
  headline: 'Building Today. Investing Tomorrow.',
  subheadline: 'Advancing Research, Innovation, Technology, and Sustainable Business Growth.',
  description:
    'American Group of Companies, Inc. envisions a connected ecosystem of scientific research, technology development, and responsible business innovation across diverse industries.',
  ctas: [
    { label: 'Explore Our Divisions', path: '/divisions', variant: 'primary' },
    { label: 'Discover Our Research', path: '/research', variant: 'secondary' },
    { label: 'Contact Us', path: '/contact', variant: 'outline' },
  ],
  floatingHighlights: [
    {
      cls: 'float-rd',
      title: 'RESEARCH & DEVELOPMENT',
      text: 'AI, machine learning, cybersecurity & applied research',
      path: '/research',
    },
    {
      cls: 'float-finance',
      title: 'FINANCE & INVESTMENT',
      text: 'Financial analysis, strategy & financial technology',
      path: '/divisions/finance-investment',
    },
    {
      cls: 'float-health',
      title: 'HEALTHCARE & LIFE SCIENCES',
      text: 'Medical data analytics, digital health & research',
      path: '/divisions/healthcare-life-sciences',
    },
    {
      cls: 'float-software',
      title: 'SOFTWARE & TECHNOLOGY',
      text: 'Cloud computing, enterprise apps & digital transformation',
      path: '/divisions/software-technology',
    },
  ],
}

export const GUIDING_PRINCIPLES = [
  {
    title: 'Innovation',
    description: 'Advancing scientific discovery and practical emerging technologies.',
  },
  {
    title: 'Growth',
    description: 'Fostering sustainable business development and long-term economic value.',
  },
  {
    title: 'Global Impact',
    description: 'Addressing complex real-world challenges across diverse industries.',
  },
  {
    title: 'Excellence in Everything We Do',
    description: 'Upholding integrity, research rigor, and responsible business practices.',
  },
]

export const ABOUT = {
  eyebrow: 'ABOUT US',
  title: 'A Connected Ecosystem for Progress Across Industries',
  paragraphs: [
    'American Group of Companies, Inc. is a multidisciplinary organization based in Chicago, Illinois, USA, with a vision to advance innovation, scientific research, technology, business development, and sustainable economic growth.',
    'Our organization brings together diverse fields, including construction, finance, healthcare, e-commerce, economic development, software engineering, and research and development.',
    'We envision an integrated business ecosystem where scientific discovery, technological innovation, and strategic collaboration contribute to meaningful progress across industries.',
    'Through research-driven thinking, responsible business practices, and a commitment to excellence, we seek to develop innovative solutions that address emerging challenges and create long-term value.',
  ],
  guidingPrinciples: ['Innovation', 'Growth', 'Global Impact', 'Excellence in Everything We Do'],
}

export const MISSION_VISION_VALUES = {
  mission: {
    title: 'Our Mission',
    text: 'To advance interdisciplinary innovation through scientific research, technology development, strategic business initiatives, and responsible collaboration across industries.',
  },
  vision: {
    title: 'Our Vision',
    text: 'To become a globally recognized multidisciplinary organization connecting research, technology, investment, and enterprise development to create meaningful and lasting impact.',
  },
  valuesTitle: 'Our Core Values',
  valuesSummary:
    'Integrity, innovation, research excellence, collaboration, accountability, sustainability, and long-term growth.',
  values: [
    { name: 'Integrity', desc: 'Transparent, ethical, and principled conduct in every decision.' },
    { name: 'Innovation', desc: 'Continuous exploration of new ideas, methods, and technologies.' },
    { name: 'Research Excellence', desc: 'Rigorous scientific inquiry grounded in evidence and verification.' },
    { name: 'Collaboration', desc: 'Connecting researchers, engineers, institutions, and industry partners.' },
    { name: 'Accountability', desc: 'Responsible stewardship and clear ownership of our commitments.' },
    { name: 'Sustainability', desc: 'Building enduring solutions that serve communities and future generations.' },
    { name: 'Long-Term Growth', desc: 'Strategic development focused on lasting economic and societal value.' },
  ],
}

export const DIVISIONS_NOTE =
  'These divisions describe proposed areas of focus; initiatives not yet launched are designated as future or exploratory initiatives as the organization develops.'

export const DIVISIONS = [
  {
    slug: 'research-development',
    title: 'Research & Development',
    shortTitle: 'Research & Dev',
    status: 'Proposed Flagship Focus',
    summary: 'Artificial intelligence, machine learning, cybersecurity, data science, and applied research.',
    focusPoints: [
      'Artificial Intelligence & Machine Learning',
      'Cybersecurity & Digital Trust',
      'Data Science & Big Data Analytics',
      'Applied Interdisciplinary Research',
    ],
    overview:
      'As our flagship focus area, Research & Development explores scientific inquiry and practical applications of emerging computing technologies to support innovation across all other sectors.',
    relatedResearch: ['Artificial Intelligence & Machine Learning', 'Cybersecurity & Digital Trust', 'Data Science & Big Data Analytics'],
  },
  {
    slug: 'construction-infrastructure',
    title: 'Construction & Infrastructure',
    shortTitle: 'Construction',
    status: 'Future Initiative',
    summary: 'Construction innovation, infrastructure development, engineering, and project solutions.',
    focusPoints: [
      'Construction Innovation & Modern Methods',
      'Infrastructure Development & Planning',
      'Applied Engineering Solutions',
      'Integrated Project Solutions',
    ],
    overview:
      'Focused on modernizing physical infrastructure through engineering rigor, sustainable design, and research-informed construction practices.',
    relatedResearch: ['Applied Engineering & Emerging Technologies'],
  },
  {
    slug: 'finance-investment',
    title: 'Finance & Investment',
    shortTitle: 'Finance',
    status: 'Future Initiative',
    summary: 'Financial analysis, investment research, business strategy, and financial technology.',
    focusPoints: [
      'Financial Analysis & Modeling',
      'Investment Research & Due Diligence',
      'Strategic Business Advisory',
      'Financial Technology (FinTech)',
    ],
    overview:
      'Bringing analytical discipline and financial technology together to support sound business strategy, investment research, and sustainable capital stewardship.',
    relatedResearch: ['Financial Technology & Economic Research', 'Data Science & Big Data Analytics'],
  },
  {
    slug: 'healthcare-life-sciences',
    title: 'Healthcare & Life Sciences',
    shortTitle: 'Healthcare',
    status: 'Future Initiative',
    summary: 'Healthcare technology, medical data analytics, digital health, and health research.',
    focusPoints: [
      'Healthcare Technology & Systems',
      'Medical Data Analytics',
      'Digital Health Platforms',
      'Data-Driven Health Research',
    ],
    overview:
      'Exploring how AI-enabled informatics, secure medical data analytics, and digital health tools can improve care delivery and health outcomes.',
    relatedResearch: ['Healthcare Informatics', 'Artificial Intelligence & Machine Learning'],
  },
  {
    slug: 'ecommerce-digital-business',
    title: 'E-Commerce & Digital Business',
    shortTitle: 'E-Commerce',
    status: 'Future Initiative',
    summary: 'Digital commerce platforms, business automation, and technology-enabled retail.',
    focusPoints: [
      'Digital Commerce Platforms',
      'Business Process Automation',
      'Technology-Enabled Retail',
      'Customer Experience Engineering',
    ],
    overview:
      'Designing modern digital commerce architectures and automation workflows that help businesses operate efficiently in an increasingly connected marketplace.',
    relatedResearch: ['Cloud Computing & Software Engineering', 'Data Science & Big Data Analytics'],
  },
  {
    slug: 'economics-development',
    title: 'Economics & Development',
    shortTitle: 'Economics',
    status: 'Future Initiative',
    summary: 'Economic research, market intelligence, entrepreneurship, and sustainable growth.',
    focusPoints: [
      'Economic Research & Modeling',
      'Market Intelligence & Forecasting',
      'Entrepreneurship & Venture Development',
      'Sustainable Economic Growth',
    ],
    overview:
      'Studying economic trends, market structures, and entrepreneurial ecosystems to inform long-term strategic development and sustainable growth.',
    relatedResearch: ['Financial Technology & Economic Research'],
  },
  {
    slug: 'software-technology',
    title: 'Software & Technology',
    shortTitle: 'Software & Tech',
    status: 'Future Initiative',
    summary: 'Software engineering, cloud computing, enterprise applications, cybersecurity, and digital transformation.',
    focusPoints: [
      'Enterprise Software Engineering',
      'Cloud Computing & Scalable Architectures',
      'Cybersecurity & Information Protection',
      'End-to-End Digital Transformation',
    ],
    overview:
      'Building resilient, cloud-native, and security-first software systems that power modern enterprises and accelerate digital transformation.',
    relatedResearch: ['Cloud Computing & Software Engineering', 'Cybersecurity & Digital Trust'],
  },
]

export const RESEARCH = {
  eyebrow: 'FLAGSHIP INITIATIVE • RESEARCH & INNOVATION',
  headline: 'Advancing Knowledge. Engineering the Future.',
  intro:
    'At American Group of Companies, Inc., we believe research and innovation are essential foundations for technological advancement, economic progress, and sustainable development. Our research vision emphasizes interdisciplinary collaboration, scientific inquiry, and the practical application of emerging technologies.',
  focusAreasTitle: 'Proposed Research Focus Areas',
  focusAreas: [
    {
      title: 'Artificial Intelligence & Machine Learning',
      description: 'Intelligent systems, predictive analytics, deep learning, and explainable AI.',
    },
    {
      title: 'Cybersecurity & Digital Trust',
      description: 'Threat detection, phishing prevention, secure computing, and information protection.',
    },
    {
      title: 'Data Science & Big Data Analytics',
      description: 'Advanced analytics, data engineering, and decision-support systems.',
    },
    {
      title: 'Cloud Computing & Software Engineering',
      description: 'Scalable architectures, cloud-native applications, and enterprise computing.',
    },
    {
      title: 'Healthcare Informatics',
      description: 'AI-enabled healthcare analytics and data-driven healthcare research.',
    },
    {
      title: 'Financial Technology & Economic Research',
      description: 'Computational finance, financial analytics, and economic modeling.',
    },
    {
      title: 'Applied Engineering & Emerging Technologies',
      description: 'Research-driven infrastructure, automation, and sustainable innovation.',
    },
  ],
  visionTitle: 'Research Vision',
  visionText:
    'To establish a collaborative research environment that connects researchers, engineers, academic institutions, and industry professionals in developing innovative solutions to real-world challenges.',
  publicationsTitle: 'Publications & Scholarly Contributions',
  publicationsText:
    'This section will highlight verified scientific publications, research projects, conference presentations, technical contributions, and academic collaborations associated with our researchers and authorized contributors.',
  publicationsNote:
    'Attribution Notice: Individual publications and scholarly contributions are attributed accurately to their respective authors and academic venues without implying corporate sponsorship unless formally documented.',
}

export const LEADERSHIP = {
  eyebrow: 'LEADERSHIP',
  title: 'Visionary & Responsible Leadership',
  intro:
    'American Group of Companies, Inc. is guided by a commitment to scientific rigor, technological innovation, entrepreneurship, and responsible stewardship.',
  founder: {
    name: 'Imran Ali Mohammed',
    role: 'Founder & President',
    bio: [
      'Imran Ali Mohammed is a technology professional, researcher, and entrepreneur with interests spanning artificial intelligence, machine learning, cybersecurity, data engineering, cloud computing, and enterprise technology.',
      'His academic background includes graduate studies in Information Systems, complemented by scholarly publications in IEEE-associated conference proceedings and research contributions across emerging computing disciplines.',
      'His vision for American Group of Companies, Inc. is to build a multidisciplinary organization that brings together scientific research, technological innovation, entrepreneurship, and strategic business development.',
      'Through an emphasis on research excellence, collaboration, and responsible leadership, he aims to support the development of solutions that address complex technological and industrial challenges.',
    ],
    interests: [
      'Artificial Intelligence',
      'Machine Learning',
      'Cybersecurity',
      'Data Engineering',
      'Cloud Computing',
      'Enterprise Technology',
    ],
    attributionNote:
      'Scholarly publications in IEEE-associated conference proceedings represent individual academic contributions and are cited accurately as part of the founder’s academic background.',
  },
  advisersNote:
    'Executive appointments and advisory board members will be announced here as our divisions and research collaborations expand.',
}

export const NEWS_INSIGHTS = {
  eyebrow: 'NEWS & INSIGHTS',
  title: 'Company Updates, Research Articles & Events',
  intro:
    'Follow announcements from American Group of Companies, Inc., including corporate milestones, interdisciplinary research perspectives, and upcoming academic or industry events.',
  items: [
    {
      category: 'CORPORATE UPDATE',
      date: 'November 2026',
      title: 'Introducing the Multidisciplinary Vision of American Group of Companies, Inc.',
      excerpt:
        'Based in Chicago, Illinois, American Group of Companies, Inc. outlines its connected ecosystem spanning seven proposed core divisions and a flagship Research & Innovation agenda.',
      link: '/about',
      linkLabel: 'Read About Us',
    },
    {
      category: 'RESEARCH & INNOVATION',
      date: 'November 2026',
      title: 'Seven Proposed Research Focus Areas Driving Interdisciplinary Inquiry',
      excerpt:
        'From explainable AI and cybersecurity to healthcare informatics and computational finance, explore how our proposed research agenda connects scientific inquiry with practical solutions.',
      link: '/research',
      linkLabel: 'Explore Research',
    },
    {
      category: 'COLLABORATIONS',
      date: 'November 2026',
      title: 'Open Call for Academic & Industry Research Partnerships',
      excerpt:
        'We welcome inquiries from researchers, engineers, academic institutions, and industry professionals interested in collaborative problem-solving across emerging technologies.',
      link: '/careers',
      linkLabel: 'Explore Collaborations',
    },
  ],
  archiveNote:
    'Verified publications, conference presentations, formal partnerships, and official company announcements will be added here as they are confirmed.',
}

export const CAREERS = {
  eyebrow: 'CAREERS & COLLABORATIONS',
  title: 'Build the Future With Us',
  intro:
    'American Group of Companies, Inc. seeks to connect forward-thinking researchers, engineers, students, and industry professionals who share a commitment to integrity, research excellence, and sustainable growth.',
  pathways: [
    {
      title: 'Employment Opportunities',
      badge: 'Future Roles',
      description:
        'As our proposed business and technology divisions develop, we welcome expressions of interest from professionals in software engineering, data science, cybersecurity, finance, healthcare technology, and engineering.',
      inquiryType: 'Careers & Employment',
    },
    {
      title: 'Internships & Emerging Talent',
      badge: 'Academic & Graduate',
      description:
        'We encourage graduate and undergraduate students passionate about applied research, AI/ML, information systems, economics, and digital business to connect regarding future internship programs.',
      inquiryType: 'Internships',
    },
    {
      title: 'Research Partnerships & Collaborations',
      badge: 'Open for Inquiries',
      description:
        'We invite academic institutions, independent researchers, technical contributors, and industry leaders to explore joint research projects, publications, and interdisciplinary collaborations.',
      inquiryType: 'Research Partnership',
    },
  ],
}

export const SITE_STRUCTURE = [
  {
    page: 'Home',
    path: '/',
    description: 'Corporate introduction, highlights, vision, and primary calls to action.',
  },
  {
    page: 'About Us',
    path: '/about',
    description: 'Company background, mission, vision, and values.',
  },
  {
    page: 'Our Divisions',
    path: '/divisions',
    description: 'Seven business and research areas with individual pages.',
  },
  {
    page: 'Research & Innovation',
    path: '/research',
    description: 'Research focus areas, verified publications, and projects.',
  },
  {
    page: 'Leadership',
    path: '/leadership',
    description: 'Founder, executives, and advisers where applicable.',
  },
  {
    page: 'News & Insights',
    path: '/news',
    description: 'Company updates, research articles, and events.',
  },
  {
    page: 'Careers & Collaborations',
    path: '/careers',
    description: 'Employment, internships, and research partnership inquiries.',
  },
  {
    page: 'Contact Us',
    path: '/contact',
    description: 'Office information, phone, email, and inquiry form.',
  },
]
