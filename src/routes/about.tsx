import { createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight, Mail } from 'lucide-react'
import { ArchivePage } from '@/components/fieldwork'
import { site } from '@/content'

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [{ title: `About · ${site.name}` }] }),
  component: About,
})

function About() {
  return (
    <ArchivePage title="About" eyebrow="The Archive" description="The purpose of this site and how to get in touch." active="about">
      <div className="about-grid">
        <section className="about-panel" aria-labelledby="objective-title">
          <p className="eyebrow section-eyebrow">01 / Purpose</p>
          <h2 id="objective-title">Website Objective</h2>
          <p>{site.objective}</p>
        </section>
        <section className="about-panel" aria-labelledby="contact-title">
          <p className="eyebrow section-eyebrow">02 / Get in Touch</p>
          <h2 id="contact-title">Admin Contact</h2>
          <a className="contact-link" href={`mailto:${site.adminEmail}`}>
            <Mail size={18} aria-hidden="true" /> {site.adminEmail} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          {site.adminEmail === 'admin@example.com' && <p className="contact-note">Sample email address</p>}
        </section>
      </div>
    </ArchivePage>
  )
}
