export interface ServiceItem {
  id: 'standard' | 'deep' | 'move'
  title: string
  badge: string
  description: string
  image: string
  imageAlt: string
  highlights: string[]
}

export interface ReviewItem {
  initials: string
  tag: string
  quote: string
}

export const PHONE_DISPLAY = '(404) 481-0538'
export const PHONE_HREF = 'tel:+14044810538'
export const SMS_BASE = 'sms:+14044810538'
export const INSTAGRAM_URL = 'https://www.instagram.com/premiumcleaningservicesga/'
export const FACEBOOK_URL =
  'https://www.facebook.com/110524008496846'

export const SERVICES: ServiceItem[] = [
  {
    id: 'standard',
    title: 'Standard Cleaning',
    badge: 'Most Popular',
    description:
      'Consistent, hotel-level residential upkeep tailored for busy Atlanta families — available weekly, bi-weekly, or monthly.',
    image: '/images/service-kitchen.jpg',
    imageAlt: 'Spotless sunlit luxury kitchen island after standard residential cleaning',
    highlights: [
      'Kitchen counters, sink, stovetop & appliance exteriors',
      'Bathrooms sanitized, mirrors & chrome polished',
      'Dusting of furniture, sills, fans & decor',
      'Thorough vacuuming & mopping of all floors',
    ],
  },
  {
    id: 'deep',
    title: 'Deep Cleaning',
    badge: 'Top-to-Bottom',
    description:
      'An intensive detail clean ideal for first-time visits, seasonal refreshes, or post-home-repair dust and foot traffic.',
    image: '/images/service-bath.jpg',
    imageAlt: 'Pristine spa-style master bathroom after a deep clean',
    highlights: [
      'Hand-wiped baseboards, doors, frames & trim',
      'Tub, shower glass, tile & grout deep scrubbing',
      'Detailed buildup removal in kitchens & baths',
      'High-touch switches, vents & hard-to-reach corners',
    ],
  },
  {
    id: 'move',
    title: 'Move-In / Move-Out',
    badge: 'Fresh Start',
    description:
      'Leave your previous residence immaculate or step into a freshly sanitized home ready for unpacking on day one.',
    image: '/images/service-moveout.jpg',
    imageAlt: 'Empty sunlit Atlanta home with gleaming hardwood floors ready for move-in',
    highlights: [
      'Inside & outside of cabinets, drawers & closets',
      'Interior windowsills, blinds & closet shelving',
      'Full kitchen & bathroom restoration',
      'Spotless hardwood, tile & carpet finish',
    ],
  },
]

export const EXTRA_SERVICES = [
  'Inside Oven Detailing',
  'Inside Refrigerator',
  'Post-Repair Cleanup',
  'Commercial Spaces',
  'Last-Minute Availability',
  'Recurring Plans',
]

export const REVIEWS: ReviewItem[] = [
  {
    initials: 'N. B.',
    tag: 'Deep Cleaning · Post-Repair',
    quote:
      'Kamila and her Team did an AWESOME job cleaning my house. I needed a deep cleaning after some house repair, and my floors really needed attention. They came in and got right to work cleaning everything with care and attention. Kind, professional, excellent price — I will definitely continue using them.',
  },
  {
    initials: 'A. H.',
    tag: 'Last-Minute Residential Clean',
    quote:
      'Kamila did such an amazing job! I needed a very last minute cleaning and they were able to make it happen and exceeded expectations. Very fair pricing and great quality of work. Will definitely use again.',
  },
  {
    initials: 'C. B.',
    tag: '3 Bed / 3.5 Bath Cleaning',
    quote:
      'Outstanding customer service and a fast quote when we needed a last-minute clean for our 3 bed, 3.5 bath home. Their attention to detail and consistent quality of work is what makes us repeat customers.',
  },
  {
    initials: 'H.',
    tag: 'Recurring Client · Metro Atlanta',
    quote:
      'The house looks wonderful. Thank you so much for sending such a good team. Everything feels fresh and cared for — ready to set up our time for the next cleaning!',
  },
]

export const SERVICE_AREAS = [
  'Atlanta',
  'Marietta',
  'Sandy Springs',
  'Buckhead',
  'Roswell',
  'Alpharetta',
  'Smyrna',
  'Vinings',
  'Brookhaven',
  'Dunwoody',
  'Decatur',
  'Kennesaw',
]
