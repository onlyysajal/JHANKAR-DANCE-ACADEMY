export interface EditableStat {
  id: string;
  value: string;
  suffix?: string;
  label: string;
  note?: string;
}

export const SITE_CONFIG = {
  brandName: 'JHANKAR DANCE ACADEMY',
  shortName: 'JHANKAR',
  city: 'Kanpur',
  tagline: 'Dance • Zumba • Gymnastics',
  locationShort: 'Sankh Chauraaha, Kanpur',
  locationFull: 'Sankh Chauraaha, Kanpur, Uttar Pradesh, India',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://jhankardanceacademy.in',
  social: {
    instagramHandle: '@jhankar_danceacademy',
    instagramUrl: 'https://www.instagram.com/jhankar_danceacademy/',
    facebookName: 'Jhankar dance academy',
    // Editable: replace with the exact Facebook page URL when ready
    facebookUrl: 'https://www.facebook.com/search/top?q=Jhankar%20dance%20academy%20Kanpur',
    founderHandle: '@miss_janhvi_',
    founderUrl: 'https://www.instagram.com/miss_janhvi_/',
    managedByHandle: '@krishpal65',
    managedByUrl: 'https://www.instagram.com/krishpal65/',
  },
  // Editable Google Maps embed URL (centered on Sankh Chauraaha, Kanpur — replace with exact pinned share URL anytime)
  maps: {
    embedUrl:
      'https://maps.google.com/maps?q=Sankh+Chauraha,+Kanpur,+Uttar+Pradesh,+India&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sankh+Chauraaha+Kanpur+Uttar+Pradesh+India',
  },
  // Optional editable contact phone (kept blank until the academy provides an official number)
  contactPhoneDisplay: '',
  contactNote: 'For instant batch updates and enquiries, submit the admission form below or DM us on Instagram.',
  // Transparent, factual/editable highlights — zero invented achievements or fake numbers
  stats: [
    {
      id: 'disciplines',
      value: '03',
      label: 'Core Disciplines',
      note: 'Dance, Zumba & Gymnastics',
    },
    {
      id: 'posts',
      value: '35',
      suffix: '+',
      label: 'Official Posts',
      note: 'As shown on @jhankar_danceacademy',
    },
    {
      id: 'community',
      value: '159',
      suffix: '+',
      label: 'Instagram Community',
      note: 'Editable live count',
    },
    {
      id: 'location',
      value: 'KNP',
      label: 'Sankh Chauraaha',
      note: 'Kanpur, Uttar Pradesh',
    },
  ] satisfies EditableStat[],
  navItems: [
    { label: 'Home', href: '/#home' },
    { label: 'About', href: '/#about' },
    { label: 'Classes', href: '/#classes' },
    { label: 'Gallery', href: '/#gallery' },
    { label: 'Instructors', href: '/#instructors' },
    { label: 'Contact', href: '/#contact' },
  ],
  preferredTimings: [
    'Morning Batch',
    'Afternoon Batch',
    'Evening Batch',
    'Weekend Session',
    'Flexible / Call to Discuss',
  ],
} as const;
