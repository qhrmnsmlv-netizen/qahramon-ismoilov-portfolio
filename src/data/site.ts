/**
 * SITE IDENTITY — REAL DETAILS ONLY
 * Name, links and location are used across all languages.
 * Translatable text lives in src/data/i18n.ts.
 */

export type SocialIcon = 'github' | 'telegram' | 'instagram' | 'mail'

type SocialLink = {
  label: string
  handle: string
  href: string
  icon: SocialIcon
  external: boolean
}

export const site = {
  name: 'Qahramon Ismoilov',
  displayName: ['Qahramon', 'Ismoilov'] as const,
  initials: 'QI',
  portrait: '/images/profile.png',

  title: 'IT Developer & Technology Enthusiast',
  email: 'qhrmnsmlv@gmail.com',
  emailHref: 'mailto:qhrmnsmlv@gmail.com',
  location: 'Fergana, Uzbekistan',

  education: {
    university: 'Fergana State Technical University',
    field: 'Telecommunication Technologies',
  },

  socials: [
    {
      label: 'GitHub',
      handle: 'qhrmnsmlv-netizen',
      href: 'https://github.com/qhrmnsmlv-netizen',
      icon: 'github',
      external: true,
    },
    {
      label: 'Telegram',
      handle: '@calmvl',
      href: 'https://t.me/calmvl',
      icon: 'telegram',
      external: true,
    },
    {
      label: 'Instagram',
      handle: 'calmvl',
      href: 'https://instagram.com/calmvl',
      icon: 'instagram',
      external: true,
    },
  ] as const satisfies readonly SocialLink[],
}
