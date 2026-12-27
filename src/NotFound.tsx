import { PortfolioThemeNav } from './TemplateHome'

const themes = {
  main: {
    surface: 'bg-[#f5f3ef] text-[#2e355d]',
    accent: 'text-[#a63c2b]',
    border: 'border-[#b9b3a8]',
    button: 'bg-[#2e355d] text-white hover:bg-[#a63c2b]',
    label: 'Portfolio / Page not found',
    title: 'This page took a detour.',
    description: 'The link may have moved, or the address might be off. You can head back to the main portfolio or browse the projects.',
    link: 'Back to the portfolio',
    path: '',
    art: 'M14 100C41 100 34 37 67 37s20 67 53 67 21-44 49-44M169 60l-9-9m9 9-9 9',
  },
  classic: {
    surface: 'bg-[#050a15] text-[#f6f7fb]',
    accent: 'text-[#ffbf26]',
    border: 'border-[#786234]',
    button: 'bg-[#ffbf26] text-[#050a15] hover:bg-[#ffda77]',
    label: 'Classic / Quest log',
    title: 'Quest not found.',
    description: 'This path doesn’t lead to an active quest. Return to Classic to pick up where you left off.',
    link: 'Return to Classic',
    path: 'classic/index.html',
    art: 'm92 18 44 17v36c0 27-25 45-44 54-19-9-44-27-44-54V35l44-17Zm-16 37 32 32m0-32L76 87M30 47h10m104 0h10M26 82h12m108 0h12',
  },
  'release-room': {
    surface: 'bg-room text-cream',
    accent: 'text-roseprint',
    border: 'border-rule',
    button: 'bg-roseprint text-room hover:bg-cream',
    label: 'Release Room / Missing from the archive',
    title: 'Not in this issue.',
    description: 'There’s no release at this address. The latest issue and the project index are still on the shelf.',
    link: 'Back to the Release Room',
    path: 'release-room/index.html',
    art: 'M44 26h91v93H44zM55 42h70M55 53h70M55 70h30v32H55zm43 0h27m-27 11h27m-27 11h27M39 36H28v88h96m20-72 12-10m-12 0 12 10',
  },
} as const

export type ErrorTheme = keyof typeof themes

export default function NotFound({ theme, base }: { theme: ErrorTheme; base: string }) {
  const page = themes[theme]
  const link = 'inline-flex min-h-11 items-center px-2 text-sm font-semibold hover:underline underline-offset-4'
  return <div className={`flex min-h-svh flex-col ${page.surface}`}>
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-12 sm:px-10 sm:py-20">
      <div className={`grid w-full items-center gap-8 border-y py-9 sm:py-14 md:grid-cols-[1.35fr_.65fr] ${page.border}`}>
        <div>
          <p className={`font-mono text-sm font-medium tracking-widest uppercase ${page.accent}`}>{page.label}</p>
          <p aria-hidden="true" className={`mt-3 font-mono text-[clamp(4.5rem,15vw,11rem)] leading-none tracking-[-.09em] ${page.accent}`}>404</p>
          <h1 className="mt-3 font-display text-[clamp(2rem,5.7vw,4rem)] leading-tight font-bold tracking-tight"><span className="sr-only">404: </span>{page.title}</h1>
          <p className="mt-4 max-w-[47ch] text-base leading-relaxed">{page.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
            <a className={`inline-flex min-h-12 items-center rounded px-4 text-sm font-bold ${page.button}`} href={`${base}${page.path}`}>{page.link}</a>
            <a className={link} href={`${base}work/`}>Browse projects <span aria-hidden="true" className="ml-2">→</span></a>
          </div>
        </div>
        <svg aria-hidden="true" viewBox="0 0 184 140" className={`w-full max-w-64 justify-self-center ${page.accent}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19V5h14m148 0h14v14m0 102v14h-14m-148 0H4v-14" opacity=".45"/>
          <path d={page.art}/>
        </svg>
      </div>
    </main>
    <footer className={`mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-5 border-t px-6 py-3 sm:px-10 ${page.border}`}>
      <PortfolioThemeNav base={base} linkClass={link}/>
      <a className={link} href={`${base}contact/`}>Contact</a>
    </footer>
  </div>
}
