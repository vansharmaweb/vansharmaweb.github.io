export const pages: Record<string, string> = {}

export const pageDescriptions: Record<string, string> = {}

export const missingPages = {
  '404.html': 'Page not found',
  'classic/404.html': 'Quest not found',
} as const

export const pageTitle = (title: string) => `${title} | Vansh Sharma`
