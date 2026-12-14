import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, ChevronDown, Maximize2 } from 'lucide-react'

import { projects, site } from '@/content'
import type { Photograph } from '@/content'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export function BrandMark() {
  return (
    <svg aria-hidden="true" className="brand-mark" viewBox="0 0 32 32" fill="none">
      <rect x=".75" y=".75" width="30.5" height="30.5" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7.5 23.5h17m-14.75 0V14l6.25-5 6.25 5v9.5M14 23.5v-5h4v5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

type PageProps = {
  title: string
  eyebrow: string
  description: string
  active?: string
  children: ReactNode
}

export function ArchivePage({ title, eyebrow, description, active, children }: PageProps) {
  return (
    <div className="archive-shell">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="archive-hero">
        <div className="archive-container masthead">
          <Link to="/" className="brand"><BrandMark /><span>{site.name}</span></Link>
          <span className="masthead-label">Project Archive</span>
        </div>
        <div className="archive-container hero-copy">
          <p className="eyebrow hero-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-description">{description}</p>
        </div>
        <nav className="archive-nav" aria-label="Main navigation">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger className="nav-item" data-current={active?.startsWith('project') || undefined}>
              Project <ChevronDown size={15} aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="project-dropdown" align="center" sideOffset={8}>
              {projects.map((project) => (
                <DropdownMenuItem asChild key={project.id}>
                  <Link to="/$projectId" params={{ projectId: project.id }} aria-current={active === project.id ? 'page' : undefined}>
                    <span>{project.title}</span>
                    <span className="dropdown-subject">{project.subject}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <span className="nav-divider" aria-hidden="true" />
          <Link to="/about" className="nav-item" data-current={active === 'about' || undefined}>About</Link>
        </nav>
      </header>
      <main className="archive-container archive-main" id="main-content" tabIndex={-1}>{children}</main>
      <footer className="archive-footer">
        <div className="archive-container footer-inner">
          <Link to="/" className="brand"><BrandMark /><span>{site.name}</span></Link>
          <span>A project &amp; photo archive</span>
          <Link to="/about" className="footer-link">About <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </div>
      </footer>
    </div>
  )
}

function imageUrl(file: string, width: number) {
  return `/.netlify/images?url=${encodeURIComponent(`/img/${file}`)}&w=${width}&fm=webp`
}

function ImageCard({ photo, index, home }: { photo: Photograph; index: number; home: boolean }) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="photo-card" aria-label={`Enlarge ${photo.title}`}>
          <span className="photo-frame">
            <img
              src={imageUrl(photo.file, 720)}
              srcSet={[384, 560, 720, 960].map((width) => `${imageUrl(photo.file, width)} ${width}w`).join(', ')}
              sizes={`(max-width: 580px) calc(100vw - 36px), (max-width: 850px) 45vw, ${home ? '(max-width: 1216px) 30vw, 370px' : '(max-width: 1216px) 46vw, 564px'}`}
              alt={photo.alt}
              loading={index > 2 ? 'lazy' : undefined}
            />
            <span className="photo-enlarge" aria-hidden="true"><Maximize2 size={14} /></span>
          </span>
          <span className="photo-caption"><span className="photo-number">{number}</span>{photo.title}</span>
        </button>
      </DialogTrigger>
      <DialogContent className="photo-dialog" aria-describedby={undefined}>
        <DialogTitle>{photo.title}</DialogTitle>
        <img src={imageUrl(photo.file, 1100)} alt={photo.alt} />
      </DialogContent>
    </Dialog>
  )
}

export function PhotoGallery({ title, label, photos, home = false }: {
  title: string
  label: string
  photos: Photograph[]
  home?: boolean
}) {
  return (
    <section aria-labelledby="gallery-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow section-eyebrow">{label}</p>
          <h2 id="gallery-title">{title}</h2>
        </div>
        <span className="photo-count">{String(photos.length).padStart(2, '0')} Photographs</span>
      </div>
      <ul className={home ? 'photo-grid photo-grid-home' : 'photo-grid'}>
        {photos.map((photo, index) => (
          <li key={photo.file}><ImageCard photo={photo} index={index} home={home} /></li>
        ))}
      </ul>
    </section>
  )
}
