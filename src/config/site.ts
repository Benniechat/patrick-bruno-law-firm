export interface NavItem {
  label: string;
  to: string;
}

export const SITE_CONFIG = {
  firmName: 'Patrick Bruno Law Firm',
  practiceFocus: 'Inheritance & Estate Claims Legal Services',
  tagline: 'Your Rights. Our Commitment.',
  primaryMessage: 'Your Inheritance Matters. Let Us Help You Claim What Is Rightfully Yours.',
  address: {
    street: '923 Lyn Rd',
    city: 'Bowling Green',
    state: 'OH',
    postalCode: '43402',
    country: 'United States',
    full: '923 Lyn Rd, Bowling Green, OH 43402, United States',
    short: '923 Lyn Rd, Bowling Green, OH 43402',
    mapsQuery: '923+Lyn+Rd,+Bowling+Green,+OH+43402,+United+States',
  },
  phoneDisplay: '+1 (971) 482-6718',
  phoneHref: 'tel:+19714826718',
  whatsappHref: 'https://wa.me/19714826718',
  email: 'Info@patrickbrunolawfirm.com',
  emailHref: 'mailto:Info@patrickbrunolawfirm.com',
  verifiedWhatsAppNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '+19714826718',
  copyright: '© 2026 Patrick Bruno Law Firm. All Rights Reserved.',
  disclaimer:
    'Information provided on this website is for general informational purposes only and does not constitute legal advice or establish an attorney-client relationship. Legal rights and procedures vary depending on the applicable jurisdiction and individual circumstances.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Contact', to: '/contact' },
];
