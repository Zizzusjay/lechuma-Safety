import { asset } from '../utils/asset';

export const SITE_CONFIG = {
  brandName: 'Lechuma Safety Consulting',
  tagline: 'Practical Safety Solutions. Experienced Professionals. Safer Workplaces.',
  domain: 'https://lechumasafety.com',
  logo: asset('/images/logo.png'),

  payhip: {
    baseUrl: 'https://payhip.com/LechumaSafetyConsulting',
    loginUrl: 'https://payhip.com/LechumaSafetyConsulting/users/login',
    signupUrl: 'https://payhip.com/LechumaSafetyConsulting/users/register',
    dashboardUrl: 'https://payhip.com/LechumaSafetyConsulting/b-account',
    courseUrl: (slug: string) =>
      `https://payhip.com/LechumaSafetyConsulting/b-account/course/${slug}`,
  },

  emailjs: {
    publicKey: 'sekTusRkurEJwcUsN',
    serviceId: 'service_2ahgvx4',
    templateId: 'template_ds1xopf',
  },

  contact: {
    email: 'info@lechumasafety.com',
    phoneDisplay: '+1 306 501 9821',
    phoneCompact: '+1 3065019821',
    phoneHref: 'tel:+13065019821',
    address: 'Regina, Saskatchewan, Canada',
  },

  socials: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/your-payhip-link',
      icon: 'linkedin' as const,
    },
    {
      name: 'X',
      href: 'https://x.com/yourpayhiplink',
      icon: 'x' as const,
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/yourpayhiplink',
      icon: 'facebook' as const,
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/@yourpayhiplink',
      icon: 'youtube' as const,
    },
  ],

  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Courses', to: '/courses' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact Us', to: '/contact' },
  ],
} as const;
