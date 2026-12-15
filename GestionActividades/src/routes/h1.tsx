import { createFileRoute } from '@tanstack/react-router'
import ComponenteH1 from '@/components/ComponenteH1'

export const Route = createFileRoute('/h1')({
  component: H1Page,
})

function H1Page() {
  return <ComponenteH1 />
}
