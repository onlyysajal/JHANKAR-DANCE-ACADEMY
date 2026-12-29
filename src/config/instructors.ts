export interface InstructorProfile {
  id: string;
  name: string;
  role: string;
  speciality: string;
  bio: string;
  /** Real portrait path (only set for real photos — empty shows crisp monogram card, zero AI portraits!). */
  image?: string;
  monogram: string;
  instagramHandle?: string;
  instagramUrl?: string;
  accentColor: string;
  isPlaceholder: boolean;
}

/**
 * OFFICIAL FOUNDER & FACULTY CONFIG
 * ---------------------------------
 * Founder avatar (`/images/founder-janhvi.png`) is extracted directly from
 * @miss_janhvi_'s public Instagram profile picture (zero AI face generation!).
 * Zumba & Gymnastics slots use clean typographic monogram cards until real
 * faculty photos and names are supplied.
 */
export const INSTRUCTORS: InstructorProfile[] = [
  {
    id: 'founder',
    name: 'Janhvi',
    role: 'Founder & Creative Lead',
    speciality: 'Dance • Expression • Academy Direction',
    bio: 'Founder of Jhankar Dance Academy, Kanpur (@miss_janhvi_). Real profile photo sourced directly from Instagram — swap a high-resolution studio portrait anytime.',
    image: '/images/founder-janhvi.png',
    monogram: 'J',
    instagramHandle: '@miss_janhvi_',
    instagramUrl: 'https://www.instagram.com/miss_janhvi_/',
    accentColor: '#22E58A',
    isPlaceholder: false,
  },
  {
    id: 'zumba-lead',
    name: 'Zumba Faculty Lead',
    role: 'Fitness & Rhythm Coach',
    speciality: 'Zumba • Group Fitness • Cardio Energy',
    bio: 'Editable studio slot for the Zumba instructor. Add real name, biography, and portrait in src/config/instructors.ts.',
    monogram: 'Z',
    instagramHandle: '@jhankar_danceacademy',
    instagramUrl: 'https://www.instagram.com/jhankar_danceacademy/',
    accentColor: '#F97316',
    isPlaceholder: true,
  },
  {
    id: 'gymnastics-lead',
    name: 'Gymnastics Faculty Lead',
    role: 'Athletic Movement Coach',
    speciality: 'Gymnastics • Flexibility • Balance',
    bio: 'Editable studio slot for the Gymnastics instructor. Add real name, biography, and portrait in src/config/instructors.ts.',
    monogram: 'G',
    instagramHandle: '@jhankar_danceacademy',
    instagramUrl: 'https://www.instagram.com/jhankar_danceacademy/',
    accentColor: '#C4B5FD',
    isPlaceholder: true,
  },
];
