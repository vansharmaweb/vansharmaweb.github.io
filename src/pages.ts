export const pages = {
  work: 'Projects',
  'field-notes': 'Field Notes',
  blog: 'Blog',
  about: 'About',
  unreleased: 'Unreleased',
  contact: 'Contact',
  privacy: 'Privacy',
  'release-room': 'The Release Room',
  'vajranet-offline': 'VajraNet Backend — Offline',
} as const

export const pageDescriptions: Record<keyof typeof pages, string> = {
  work: 'Explore Vansh Sharma’s projects in campus communities, public transit tracking, offline messaging, and developer tools.',
  'field-notes': 'Behind the scenes of GatiGo’s live GPS demo and VajraNet’s competition build.',
  blog: 'Notes from Vansh Sharma on software projects, experiments, and lessons learned.',
  about: 'Get to know Vansh Sharma, a computer science student at PSIT Kanpur, and try a reconstruction of his first HTML page.',
  unreleased: 'A look at what Vansh Sharma is exploring next, and an invitation to collaborate.',
  contact: 'Contact Vansh Sharma about internships, software projects, and collaborations.',
  privacy: 'How Vansh Sharma’s portfolio handles email drafts, Classic visitor and heart counts, and third-party links.',
  'release-room': 'The Release Room: an editorial portfolio of projects, field notes, and experiments by Vansh Sharma.',
  'vajranet-offline': 'A fictional incident page about the VajraNet competition demo, not a live service status report.',
}

export const missingPages = {
  '404.html': 'Page not found',
  'classic/404.html': 'Quest not found',
  'release-room/404.html': 'Not in this issue',
} as const

export const pageTitle = (title: string) => `${title} | Vansh Sharma`
