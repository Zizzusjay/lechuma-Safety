import { SITE_CONFIG } from '../config/site';
import { asset } from '../utils/asset';

export type CourseAccess = 'Free Online' | 'Paid';
export type CourseCategory = 'All' | 'Free' | 'Paid' | 'Bundle' | 'Auditing & Law' | 'Foundations';

export interface Course {
  id: string;
  title: string;
  summary: string;
  access: CourseAccess;
  categories: Exclude<CourseCategory, 'All'>[];
  image: string;
  imageAlt: string;
  imageFit?: 'contain' | 'cover';
  published?: string;
  payhipSlug?: string;
  bundleItems?: string[];
  ctaLabel: string;
  highlights: string[];
}

export const COURSES: Course[] = [
  {
    id: 'ohs-awareness-training',
    title: 'OHS Awareness Training',
    summary:
      'Essential occupational health and safety awareness for workers and supervisors, including rights, responsibilities, and hazard reporting.',
    access: 'Free Online',
    categories: ['Free', 'Foundations'],
    image: asset('/images/course-ohs-awareness.jpeg'),
    imageAlt: 'OHS Awareness Training',
    imageFit: 'contain',
    published: 'November 08, 2026',
    payhipSlug: 'zUfyC',
    ctaLabel: 'View & Enroll',
    highlights: [
      'Worker and supervisor OHS rights & responsibilities',
      'Practical hazard identification and reporting',
      'Self-paced online delivery via Payhip',
    ],
  },
  {
    id: 'intro-cor-ohs-auditing',
    title: 'Introduction to COR and OHS Auditing',
    summary:
      'An introduction to the Certificate of Recognition (COR) program and occupational health and safety auditing principles, evidence gathering, and system verification.',
    access: 'Free Online',
    categories: ['Free', 'Auditing & Law'],
    image: asset('/images/course-cor-auditing.jpeg'),
    imageAlt: 'Introduction to COR and OHS Auditing',
    imageFit: 'contain',
    ctaLabel: 'Ask About Training',
    highlights: [
      'Overview of Certificate of Recognition (COR) programs',
      'Core OHS auditing principles and evidence gathering',
      'System verification and safety performance evaluation',
    ],
  },
  {
    id: 'ohs-management-systems',
    title: 'OHS Management Systems Awareness Training',
    summary:
      'Understand how occupational health and safety management systems structure policy, hazard control, audits, and continuous improvement.',
    access: 'Paid',
    categories: ['Paid', 'Auditing & Law'],
    image: asset('/images/course-mgt-systems.jpeg'),
    imageAlt: 'OHS Management Systems Awareness Training',
    imageFit: 'contain',
    published: 'November 12, 2026',
    payhipSlug: 'Ie8KG',
    ctaLabel: 'View & Enroll',
    highlights: [
      'Policies, procedures, and organizational structure',
      'People, competency, and hazard control alignment',
      'Continual improvement through audits and review',
    ],
  },
  {
    id: 'ohs-law-canada',
    title: 'OHS Law in Canada',
    summary:
      'An overview of Canadian occupational health and safety legislation, employer and worker duties, and compliance responsibilities.',
    access: 'Paid',
    categories: ['Paid', 'Auditing & Law'],
    image: asset('/images/course-ohs-law.jpeg'),
    imageAlt: 'OHS Law in Canada',
    imageFit: 'contain',
    published: 'November 28, 2026',
    payhipSlug: 'hb0gU',
    ctaLabel: 'View & Enroll',
    highlights: [
      'Canadian occupational health and safety legislative framework',
      'Employer, supervisor, and worker legal duties',
      'Compliance responsibilities and workplace accountability',
    ],
  },
  {
    id: 'basic-workplace-safety-principles',
    title: 'Basic Workplace Safety Principles',
    summary:
      'Foundational workplace safety principles covering hazard recognition, safe work practices, and everyday injury prevention.',
    access: 'Paid',
    categories: ['Paid', 'Foundations'],
    image: asset('/images/course-basic-principles.jpeg'),
    imageAlt: 'Basic Workplace Safety Principles',
    imageFit: 'contain',
    published: 'December 01, 2026',
    payhipSlug: 'Q1yRN',
    ctaLabel: 'View & Enroll',
    highlights: [
      'Everyday hazard recognition across work environments',
      'Core safe work practices and controls',
      'Practical injury prevention mindset',
    ],
  },
  {
    id: 'crowd-management-fundamentals',
    title: 'Crowd Management Fundamentals',
    summary:
      'Practical principles for planning, monitoring, and safely managing crowds, ingress, egress, and emergency response at venues and events.',
    access: 'Paid',
    categories: ['Paid', 'Foundations'],
    image: asset('/images/course-crowd-management.jpeg'),
    imageAlt: 'Crowd Management Fundamentals',
    imageFit: 'contain',
    published: 'October 30, 2026',
    payhipSlug: '1leQi',
    ctaLabel: 'View & Enroll',
    highlights: [
      'Crowd planning, density monitoring, and risk controls',
      'Safe ingress, egress, and flow management',
      'Emergency preparedness and incident response at events',
    ],
  },
  {
    id: 'ohs-academy-101',
    title: 'OHS Academy 101',
    summary:
      'The complete OHS learning pathway. One bundled program covering all courses below, with Crowd Management Fundamentals excluded.',
    access: 'Paid',
    categories: ['Paid', 'Bundle'],
    image: asset('/images/course-ohs-academy.jpeg'),
    imageAlt: 'OHS Academy 101',
    imageFit: 'contain',
    published: 'December 08, 2026',
    ctaLabel: 'Ask About Training',
    bundleItems: [
      'OHS Awareness Training',
      'Introduction to COR and OHS Auditing',
      'OHS Management Systems Awareness Training',
      'OHS Law in Canada',
      'Basic Workplace Safety Principles',
    ],
    highlights: [
      'Comprehensive 5-course bundled pathway',
      'Ideal for aspiring and developing OHS professionals',
      'Excludes Crowd Management Fundamentals',
    ],
  },
];

export const COURSE_CATEGORIES: CourseCategory[] = [
  'All',
  'Free',
  'Paid',
  'Foundations',
  'Auditing & Law',
  'Bundle',
];

export function getCourseHref(course: Course): { href: string; external: boolean } {
  if (course.payhipSlug) {
    return { href: SITE_CONFIG.payhip.courseUrl(course.payhipSlug), external: true };
  }
  return { href: '/contact', external: false };
}
