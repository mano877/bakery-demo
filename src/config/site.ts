/**
 * Brand settings for the Emberloaf demo. Emberloaf is fictional, and every contact
 * detail below is a placeholder. Replace them all before any real use.
 */
export const site = {
  name: 'Emberloaf',
  fullName: 'Emberloaf Bakehouse',
  email: 'hello@emberloaf.example',
  phone: '+1 555 010 0142',
  address: ['Emberloaf Bakehouse', '00 Example Street', 'Your City'],
  hours: [
    { days: 'Tuesday to Friday', time: '7:00 am – 6:00 pm' },
    { days: 'Saturday', time: '7:00 am – 4:00 pm' },
    { days: 'Sunday', time: '8:00 am – 2:00 pm' },
    { days: 'Monday', time: 'Closed' },
  ],
  socials: ['Instagram', 'Facebook', 'TikTok'],
} as const;

export const navLinks = [
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'Our story' },
  { to: '/contact', label: 'Contact' },
] as const;
