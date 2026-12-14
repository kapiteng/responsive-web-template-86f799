import { createFileRoute } from '@tanstack/react-router'
import { ArchivePage, PhotoGallery } from '@/components/fieldwork'
import { homes, site } from '@/content'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <ArchivePage title="Welcome" eyebrow={`${site.name} / 01`} description="A collection of projects and photographs.">
      <PhotoGallery title="Suburban Homes" label="Featured Gallery" photos={homes} home />
    </ArchivePage>
  )
}
