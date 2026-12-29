import { asset } from '../utils/asset';

export interface Service {
  id: string;
  title: string;
  shortTag: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageFit: 'contain' | 'cover';
  paragraphs: string[];
  listHeading?: string;
  checklist: string[];
  closingNote?: string;
  ctaLabel: string;
}

export const SERVICES: Service[] = [
  {
    id: 'cor-secor-safety-audit',
    title: 'COR & SECOR Certification, Maintenance & Recertification Audits',
    shortTag: 'Auditing & Certification',
    summary:
      'Support for companies preparing for certification, maintaining compliance, and strengthening safety systems.',
    image: asset('/images/service-cor-audit.jpeg'),
    imageAlt: 'COR certification and Energy Safety Canada audit badge',
    imageFit: 'contain',
    paragraphs: [
      'Lechuma Safety Consulting provides comprehensive support to companies seeking initial COR and SECOR certification, as well as those requiring maintenance and recertification audits.',
      'The Certificate of Recognition (COR) program enables organizations to demonstrate their commitment to workplace health and safety by establishing, implementing, maintaining, and continually improving an effective Health and Safety Management System (HSMS). Through comprehensive internal and external audits, organizations evaluate the effectiveness of their safety programs and demonstrate ongoing compliance with applicable COR program requirements.',
      "Whether your company is pursuing COR certification for the first time or maintaining an existing certification, Lechuma Safety Consulting provides professional audit services and guidance tailored to your organization's needs.",
      'We work with companies across various industries, supporting both established COR holders and organizations preparing to enter the COR program. Through our certifying partners Energy Safety Canada, we help businesses navigate the certification process and strengthen their health and safety management systems.',
    ],
    listHeading: 'Our COR & SECOR audit services include:',
    checklist: [
      'Initial COR and SECOR certification audits',
      'Annual maintenance audits',
      'Recertification audits',
      'Health and safety management system gap assessments',
      'Guidance and support for companies preparing to achieve COR or SECOR certification',
    ],
    closingNote:
      'At Lechuma Safety Consulting, our goal is to help organizations build stronger safety management systems, demonstrate their commitment to worker safety, and foster a culture where everyone goes home safely.',
    ctaLabel: 'Request More Information/Pricing',
  },
  {
    id: 'occupational-health-safety-consulting',
    title: 'Occupational Health and Safety Consulting Services',
    shortTag: 'Field Consulting',
    summary:
      'Practical safety support for businesses focused on reducing risk and improving worker well-being.',
    image: asset('/images/service-ohs-consulting.jpeg'),
    imageAlt: 'Occupational Health and Safety Consulting Services',
    imageFit: 'cover',
    paragraphs: [
      'We help organizations build safer workplaces through practical, tailored health and safety solutions that identify risks, prevent incidents, and strengthen safety systems.',
    ],
    checklist: [
      'Site Safety Management Services',
      'Contract Safety Professional',
      'Job Hazard Analysis',
      'Incident Investigation',
      'Safety Management Program Development',
    ],
    ctaLabel: 'Discuss Consulting',
  },
  {
    id: 'disability-management',
    title: 'Disability Management',
    shortTag: 'Recovery & Wellness',
    summary:
      'We empower organizations to navigate WCB claims, streamline claims management, and implement effective return-to-work programs for workers recovering from physical or psychological injuries. Through compassionate support and trauma-informed counselling services for trauma and PTSD, we promote recovery, successful workplace reintegration, and the overall well-being of workers.',
    image: asset('/images/service-disability-management.jpeg'),
    imageAlt: 'Disability Management and Return to Work Support',
    imageFit: 'cover',
    paragraphs: [
      'We support workers and employers with practical guidance through WCB claims, modified duties, and return-to-work planning.',
    ],
    checklist: [
      'WCB claims management',
      'Return to work program',
      'Trauma-informed counseling services for PTSD',
      'Wellness services',
    ],
    ctaLabel: 'Discuss Disability Management',
  },
  {
    id: 'safety-academy',
    title: 'Safety Academy',
    shortTag: 'Mentorship & Growth',
    summary: 'Safety Academy 101 — Building the Next Generation of Safety Professionals',
    image: asset('/images/service-safety-academy.jpeg'),
    imageAlt: 'Safety Academy training classroom',
    imageFit: 'cover',
    paragraphs: [
      'Take your safety career to the next level with practical mentorship designed to equip aspiring and current safety professionals with the knowledge, confidence, and skills to excel. We provide industry-focused guidance on understanding the roles and responsibilities of an HSE professional, navigating different industries, developing essential competencies, and building a clear pathway for long-term career growth and professional success.',
    ],
    checklist: [
      'Safety Academy - 101',
      'Safety Professional Mentoring & Career Development Program',
    ],
    ctaLabel: 'Explore the Academy',
  },
  {
    id: 'speaking-and-in-person-training',
    title: 'Speaking Engagement and In-Person Training Services',
    shortTag: 'Workshops & Keynotes',
    summary:
      'Practical, engaging training and presentations for teams that need actionable safety learning.',
    image: asset('/images/service-speaking-training.jpeg'),
    imageAlt: 'Speaking Engagement and In-Person Training Services',
    imageFit: 'cover',
    paragraphs: [
      'We deliver presentations and hands-on training tailored to your audience, workplace context, and learning objectives.',
    ],
    checklist: ['Speaking engagements', 'In-person safety training'],
    ctaLabel: 'Arrange Training',
  },
];
