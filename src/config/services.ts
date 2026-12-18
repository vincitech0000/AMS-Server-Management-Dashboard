export type ServiceIconName =
  | 'phone' | 'globe' | 'server' | 'message' | 'dollar' | 'database' | 'users' | 'trending';

export interface ServiceAccessPoint {
  name: string;
  url: string;
}

export interface Service {
  name: string;
  category: string;
  type: string;
  icon: ServiceIconName;
  /** Key into src/app/lib/placeholder-images.json for the brand logo. */
  logoKey?: 'viciboxLogo' | 'vos3000Logo' | 'fusionpbxLogo' | 'astppLogo' | 'magnusLogo';
  /** Internal page for "special" services (rendered as a Deploy button). */
  href?: string;
  accessPoints?: ServiceAccessPoint[];
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    name: 'VICIBOX Dialers',
    category: 'Dialer',
    type: 'Call Center',
    icon: 'phone',
    logoKey: 'viciboxLogo',
    href: '/vicibox',
    description: 'Elite predictive dialing for high-concurrency campaigns.',
    features: ['Predictive Dialer', 'Press One', 'Real-time Stats'],
  },
  {
    name: 'VOS3000',
    category: 'Switch',
    type: 'Wholesale',
    icon: 'globe',
    logoKey: 'vos3000Logo',
    accessPoints: [{ name: 'CDR LOGIN', url: 'http://173.208.201.150:7948' }],
    description: 'Carrier-grade routing switch for enterprise wholesale.',
    features: ['LCR Engine', 'Wholesale Billing', 'SIP Control'],
  },
  {
    name: 'FusionPBX',
    category: 'PBX',
    type: 'Multi-tenant',
    icon: 'server',
    logoKey: 'fusionpbxLogo',
    description: 'Industrial FreeSWITCH-based multi-tenant PBX.',
    features: ['Multi-tenant', 'Call Recording', 'DID Manager'],
  },
  {
    name: 'Bulk SMS',
    category: 'Messaging',
    type: 'Gateway',
    icon: 'message',
    description: 'Scalable SMS gateway with white-label reseller tools.',
    features: ['API Access', 'Bulk Campaign', 'White-label'],
  },
  {
    name: 'ASTPP',
    category: 'Billing',
    type: 'Smart Billing',
    icon: 'dollar',
    logoKey: 'astppLogo',
    description: 'Open-source carrier billing for class 4/5 operations.',
    features: ['Calling Cards', 'DID Mapping', 'Provisioning'],
  },
  {
    name: 'Magnus Billing',
    category: 'Billing',
    type: 'Retail',
    icon: 'database',
    logoKey: 'magnusLogo',
    accessPoints: [{ name: 'Login', url: 'http://192.187.123.195/mbilling/' }],
    description: 'Comprehensive management solution for retail VoIP.',
    features: ['CDR Analysis', 'Rate Deck', 'Agent Panel'],
  },
  {
    name: 'Marketing Pro',
    category: 'Growth',
    type: 'SEO & Ads',
    icon: 'trending',
    href: '/digital-media-marketing',
    description: 'Full-spectrum growth via SEO, GMB, and Google Ads.',
    features: ['GMB SEO', 'Lead Gen', 'Social Growth'],
  },
  {
    name: 'Reseller',
    category: 'Business',
    type: 'White-label',
    icon: 'users',
    href: '/reseller-program',
    description: 'Launch your VoIP brand with zero infrastructure cost.',
    features: ['Price Control', 'NOC Support', 'Admin Panel'],
  },
];
