import { createFileRoute, notFound } from '@tanstack/react-router'
import { ArchivePage, PhotoGallery } from '@/components/fieldwork'
import { projects, site } from '@/content'

export const Route = createFileRoute('/$projectId')({
  loader: ({ params }) => {
    const project = projects.find(({ id }) => id === params.projectId)
    if (!project) throw notFound()
    return project
  },
  head: ({ loaderData }) => loaderData ? {
    meta: [
      { title: `${loaderData.title} · ${site.name}` },
      { name: 'description', content: loaderData.description },
    ],
  } : {},
  component: ProjectPage,
})

function ProjectPage() {
  const project = Route.useLoaderData()

  return (
    <ArchivePage title={project.title} eyebrow="Project Collections" description={project.description} active={project.id}>
      <PhotoGallery title={project.subject} label="Photo Gallery" photos={project.photos} />
    </ArchivePage>
  )
}
