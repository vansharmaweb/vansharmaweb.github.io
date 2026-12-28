import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { pageTitle } from './pages'
import TemplateHome from './TemplateHome'
import NotFound, { type ErrorTheme } from './NotFound'
import './styles.css'

const base = import.meta.env.BASE_URL
const resume = `${base}Vansh-Sharma.pdf`
const email = 'mailto:vansharmaweb@gmail.com'
const github = 'https://github.com/vansharmaweb'
const linkedin = 'https://www.linkedin.com/in/vansharmaweb/'
const socials = [
  ['GitHub', github],
  ['LinkedIn', linkedin],
  ['X', 'https://x.com/vansharmaweb'],
  ['Instagram', 'https://instagram.com/vansharmaweb'],
  ['Buy Me a Coffee', 'https://buymeacoffee.com/vansharmaweb'],
] as const

const projects = [
  {
    id: 'campus', name: 'CampusConfessions', category: 'Social platform',
    description: 'An anonymous campus community where students can publish text and voice posts, run polls, and react to each other’s stories.',
    stack: ['Flask', 'MySQL', 'Firebase FCM', 'AI moderation'], url: 'https://campusconfessions.in',
  },
  {
    id: 'gatigo', name: 'GatiGo', category: 'Mobility / IoT',
    description: 'A multimodal public transit platform with live vehicle tracking, estimated arrivals, QR tickets, and the ability to compare transport options.',
    stack: ['ESP32', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'Next.js'],
    url: 'https://gatigo.onrender.com', source: 'https://github.com/bitsbynilesh/GatiGo',
  },
  {
    id: 'vajra', name: 'VajraNet', category: 'Offline communication',
    description: 'An emergency communications project designed to bring citizens, government teams, and NGOs and other private organizations into one system.',
    stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Nearby Connections'],
    url: 'https://vajranet.vercel.app', source: 'https://github.com/VajraNet',
  },
  {
    id: 'gitgrind', name: 'GitGrind', category: 'Developer tools',
    description: 'A developer habit tracker that turns GitHub activity into contribution patterns, commit history, and coding streaks.',
    stack: ['Python', 'GitHub API', 'Data visualization'], source: 'https://github.com/GitGrindHQ/gitgrind',
  },
  {
    id: 'portgen', name: 'Portfolio Generator', category: 'AI-powered web tool',
    description: 'Enter your details, skills, and projects to generate a styled, responsive portfolio you can deploy.',
    stack: ['Python', 'Templating', 'AI'],
    url: 'https://portgen.vanshonweb.workers.dev/', source: 'https://github.com/vansharmaweb/Portfolio-Generator',
  },
]

const milestones = [
  { when: 'Grades 7–8', title: 'Engineering crossed my mind.', copy: 'I’d already spent hours exploring phones and smartwatches. Computer science at school gave me a first glimpse of what was happening behind the screen.' },
  { when: 'Grade 10', title: 'It started in Notepad.', copy: 'Our HTML assignment was simple: make an About Me page with a form. I wrote it in Notepad, opened it in the browser, and couldn’t get over how those lines turned into a colorful page.' },
  { when: 'Grades 11–12', title: 'Python made it stick.', copy: 'Learning Python made programming something I wanted to keep doing. That’s when I knew I wanted to study computer science.' },
  { when: 'Now', title: 'Still figuring out how things work.', copy: 'I’m in my second year of Computer Science Engineering with an AI & ML specialization at PSIT Kanpur, and I’m having a great time building and learning.' },
] as const

function App() {
  const prefix = new URL(base, window.location.origin).pathname
  const pathname = window.location.pathname
  const route = (pathname.startsWith(prefix) ? pathname.slice(prefix.length) : pathname).replace(/^\/|\/?(?:index\.html)?$/, '')
  const isHome = route === ''
  const theme: ErrorTheme = route.split('/')[0] === 'classic' ? 'classic' : 'main'

  useEffect(() => {
    const anchor = window.location.hash.slice(1)
    if (anchor) document.getElementById(anchor)?.scrollIntoView()
  }, [])

  useEffect(() => {
    if (!isHome) {
      document.title = pageTitle(theme === 'classic' ? 'Quest not found' : 'Page not found')
    }
  }, [isHome, theme])

  if (isHome) {
    return <TemplateHome
      work={projects}
      milestones={milestones}
      socials={socials}
      email={email}
      resume={resume}
      base={base}
    />
  }

  return <NotFound theme={theme} base={base}/>
}

createRoot(document.getElementById('root')!).render(<App/>)
