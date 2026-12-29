export interface Pillar {
  title: string;
  description: string;
  icon: 'certificate' | 'tools' | 'clock' | 'target' | 'trending' | 'heart';
}

export const WHY_CHOOSE_US: Pillar[] = [
  {
    title: 'Experienced Professionals',
    description:
      'We bring professional knowledge and practical safety experience to help organizations address real-world workplace challenges.',
    icon: 'certificate',
  },
  {
    title: 'Tailored Safety Solutions',
    description:
      'We recognize that every business is different. Our services are customized to your operations, workforce, industry, and safety objectives.',
    icon: 'tools',
  },
  {
    title: 'Practical, Results-Driven Approach',
    description:
      'We focus on solutions that work in the field, not just policies and paperwork. Our goal is to help translate safety requirements into effective workplace practices.',
    icon: 'clock',
  },
  {
    title: 'Comprehensive Safety Services',
    description:
      'From safety audits and consulting to incident investigation, safety program development, disability management, and professional mentoring, we provide support across multiple aspects of workplace safety.',
    icon: 'target',
  },
  {
    title: 'Commitment to Continuous Improvement',
    description:
      'We help businesses identify gaps, manage risks, strengthen safety culture, and continually improve their health and safety performance.',
    icon: 'trending',
  },
  {
    title: 'People-Centred Safety Philosophy',
    description:
      'We believe every worker matters. Our commitment is to help organizations create safer workplaces where people are protected, supported, and empowered to work safely.',
    icon: 'heart',
  },
];

export interface ApproachStep {
  step: string;
  title: string;
  homeDesc: string;
  servicesDesc: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: '01',
    title: 'Understand the workplace',
    homeDesc: 'Learn how work is done and what matters to the people doing it.',
    servicesDesc: 'We learn about your workplace, operations, people, and safety needs.',
  },
  {
    step: '02',
    title: 'Identify the risks',
    homeDesc: 'Identify hazards and understand the challenges facing the organization.',
    servicesDesc:
      'We work with your team to understand risks and identify opportunities to improve safety.',
  },
  {
    step: '03',
    title: 'Build practical solutions',
    homeDesc: 'Develop practical controls and systems that work in the real world.',
    servicesDesc:
      'We design practical controls, procedures, and action plans that fit your workplace and support safe day-to-day operations.',
  },
  {
    step: '04',
    title: 'Develop people and improve safety',
    homeDesc: 'Build competence and support continuous improvement over time.',
    servicesDesc:
      'We strengthen leadership, worker engagement, and safety capability so teams can sustain improvements and build a safer culture.',
  },
];

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Professionalism',
    description:
      'We bring professional expertise and field experience to every workplace and engagement.',
  },
  {
    index: '02',
    title: 'Excellence',
    description: 'We pursue excellence in the quality and practical value of our work.',
  },
  {
    index: '03',
    title: 'Integrity',
    description:
      'We act with integrity and work openly with clients, workers, and leadership teams.',
  },
  {
    index: '04',
    title: 'Continuous Learning',
    description: 'We support continuous improvement in safety culture, systems, and controls.',
  },
  {
    index: '05',
    title: 'Professional Development',
    description:
      'We develop practical, sustainable solutions that help people work safely and thrive.',
  },
];

export const INDUSTRIES = [
  'Oil & Gas',
  'Construction',
  'Mining',
  'Industrial Operations',
  'Events & Venues',
  'Workplace Wellness',
];

export interface ToolboxTopic {
  id: string;
  title: string;
  duration: string;
  category: string;
  summary: string;
  talkingPoints: string[];
  discussionPrompt: string;
}

export const TOOLBOX_TOPICS: ToolboxTopic[] = [
  {
    id: 'hazard-reporting',
    title: 'Spot It, Report It: Near-Miss & Hazard Reporting',
    duration: '10 min',
    category: 'Safety Culture',
    summary:
      'Help crews recognize early warning signs before an incident happens and build trust in reporting hazards openly.',
    talkingPoints: [
      'Every near-miss is a free lesson — reporting it protects the next worker on shift.',
      'Look beyond obvious physical hazards to lighting, fatigue, rushing, and housekeeping.',
      'Escalate unresolved hazards immediately and verify controls before resuming the task.',
    ],
    discussionPrompt:
      'What small hazard or near-miss have we noticed this week that we can fix right now?',
  },
  {
    id: 'task-hazard-assessment',
    title: 'Pre-Task Hazard Assessments (FLHA / JHA)',
    duration: '12 min',
    category: 'Risk Control',
    summary:
      'Practical steps to keep pre-job hazard checks meaningful instead of a checkbox routine.',
    talkingPoints: [
      'Pause whenever conditions change — weather, new crew members, or non-routine tasks.',
      'Walk the actual work area before signing off so controls match real site conditions.',
      'Verify the hierarchy of controls: eliminate or engineer out risks before relying on PPE.',
    ],
    discussionPrompt:
      'Which task today has the biggest chance of changing mid-shift, and what is our stop-work trigger?',
  },
  {
    id: 'psych-safety',
    title: 'Psychological Safety & Speaking Up on Site',
    duration: '10 min',
    category: 'Wellness & Culture',
    summary:
      'Protecting mental well-being alongside physical safety by making it safe to ask questions and stop unsafe work.',
    talkingPoints: [
      'Fatigue, stress, and distraction affect focus just as directly as mechanical hazards.',
      'Supervisors set the tone by thanking workers who pause work to verify a safe plan.',
      'Know the wellness and return-to-work support resources available to your team.',
    ],
    discussionPrompt:
      'How can we make it easier for newer workers on our crew to speak up when something feels off?',
  },
  {
    id: 'housekeeping',
    title: 'Slips, Trips & Active Site Housekeeping',
    duration: '8 min',
    category: 'Field Basics',
    summary:
      'Preventing the most common everyday workplace injuries through clear walkways, storage, and end-of-shift resets.',
    talkingPoints: [
      'Keep cords, hoses, and materials routed out of primary walkways and egress paths.',
      'Clean up spills and loose debris immediately rather than stepping around them.',
      'Build a 5-minute reset into the end of every shift so the next crew starts safely.',
    ],
    discussionPrompt:
      'Where is the most cluttered pinch point in our work area today?',
  },
];

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'collect',
    heading: 'Information we collect',
    paragraphs: [
      'We collect information you choose to give us. When you use the contact form we receive your name, email address, any phone number you provide, your organisation and the content of your message.',
      'We do not collect payment card details. Course payments, order confirmations and learner accounts are handled by our connected learning platform provider, and we only receive the course and learner records needed to deliver your training and support you.',
      'Our hosting provider may record technical information such as IP address, browser type and pages visited for security and performance purposes.',
    ],
  },
  {
    id: 'use',
    heading: 'How we use your information',
    paragraphs: [
      'To respond to your enquiries and provide the course or service you have asked for.',
      'To manage your learner account, track course completion and issue certificates.',
      'To keep our records accurate and meet our legal and professional obligations.',
      'To send service messages about your training. We do not sell your data and we do not send marketing email unless you have asked us to.',
    ],
  },
  {
    id: 'share',
    heading: 'Who we share it with',
    paragraphs: [
      'We share the minimum necessary information with our learning platform provider so that courses, materials, payments and certificates work as described, and with professional advisers where the law requires it.',
      'We do not disclose personal information to third parties for their own marketing.',
    ],
  },
  {
    id: 'retention',
    heading: 'How long we keep it',
    paragraphs: [
      'Enquiry records are kept for as long as needed to deal with the enquiry and support the resulting relationship. Training completion records are retained for the period required to evidence statutory training, and are then archived or deleted.',
    ],
  },
  {
    id: 'rights',
    heading: 'Your rights',
    paragraphs: [
      'Depending on where you live, you may have the right to access, correct, delete or restrict your personal information, or to object to how we use it. Contact us using the details on the contact page and we will respond within a reasonable timeframe.',
      'You can also ask for a copy of the information we hold about you, and you can withdraw consent at any time where our use of your data relies on consent.',
    ],
  },
  {
    id: 'cookies',
    heading: 'Cookies and analytics',
    paragraphs: [
      'We use a small number of cookies that are required for the site and the learning platform to function, such as keeping you signed in. If we introduce optional analytics cookies we will ask for your consent first.',
    ],
  },
  {
    id: 'security',
    heading: 'Security',
    paragraphs: [
      'All traffic to this site is encrypted in transit. Access to learner accounts is controlled by the learning platform, and personal information is only accessed by people who need it to do their job.',
    ],
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    paragraphs: [
      'We update this policy when our practices change. The current version always appears on this page, with the date above showing when it was last reviewed.',
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'about',
    heading: 'About these terms',
    paragraphs: [
      'These terms apply to your use of the Lechuma Safety Consulting website and to any course you enrol in through it. By using the website or enrolling in a course you agree to them, alongside our privacy policy.',
      'Course enrolment, payment and account management are handled by our connected learning platform. Using that platform is also subject to its terms, which are shown during checkout and account creation.',
    ],
  },
  {
    id: 'enrolment',
    heading: 'Course enrolment and payment',
    paragraphs: [
      'Courses are purchased individually. Prices and any applicable taxes are shown on the product page at the point of purchase.',
      'Access to a course begins once payment has been confirmed. We may decline or refund an order where a course has been mispriced, unavailable, or listed in error, and we will tell you as soon as possible if that happens.',
      'Unless the course page states otherwise, a completed purchase is non-refundable once the course content has been accessed. If something has gone wrong with your course, contact us and we will put it right.',
    ],
  },
  {
    id: 'account',
    heading: 'Your account',
    paragraphs: [
      'You are responsible for keeping your login details secure and for all activity that happens under your account. Tell us straight away if you think someone else has access to it.',
      'Accounts are for the named learner. Do not share your login or resell access to course content.',
    ],
  },
  {
    id: 'certificates',
    heading: 'Certificates and assessment',
    paragraphs: [
      'A certificate of completion is issued when you finish every lesson and any required assessment in a course. It records that you completed the training; it is not a licence, qualification or approval to carry out regulated work.',
      'Where a course requires an assessment to pass, the pass mark and the number of attempts allowed are stated in the course.',
    ],
  },
  {
    id: 'acceptable-use',
    heading: 'Acceptable use',
    paragraphs: [
      'Do not attempt to download, copy, redistribute or resell course videos, PDFs or other materials except where we expressly permit it in writing.',
      "Do not interfere with the operation of the website or the learning platform, or attempt to gain access to other people's accounts.",
      'We may suspend an account that breaches these terms, and in that case no refund will be given for misuse.',
    ],
  },
  {
    id: 'ip',
    heading: 'Intellectual property',
    paragraphs: [
      'All course content, branding and website materials belong to Lechuma Safety Consulting or are used with permission. Nothing on this site grants you a licence to reuse that content beyond personal, internal learning use.',
    ],
  },
  {
    id: 'liability',
    heading: 'Liability',
    paragraphs: [
      'The training is provided for general safety education. It does not take the place of your own site-specific risk assessment, legal advice, or the judgement of a competent safety professional, and it does not remove any duty you have under the law.',
      'To the extent permitted by law, we are not liable for loss arising from decisions you take or fail to take in reliance on the general educational content of a course. Nothing in these terms limits liability for fraud, death or personal injury caused by negligence, or for anything else that cannot lawfully be limited.',
    ],
  },
  {
    id: 'availability',
    heading: 'Availability and changes',
    paragraphs: [
      'We review our course material on a schedule and update it as standards, guidance and law change. Small edits may be made at any time; if a substantial change affects what you have already paid for, we will tell you.',
      'We aim to keep the website and learning platform available but do not guarantee uninterrupted access. Planned maintenance is announced in advance where we can.',
    ],
  },
  {
    id: 'law',
    heading: 'Governing law',
    paragraphs: [
      'These terms are governed by the laws of the jurisdiction in which our business is registered, and the courts of that jurisdiction have exclusive authority over any dispute, without affecting any mandatory consumer protections available to you.',
    ],
  },
];
