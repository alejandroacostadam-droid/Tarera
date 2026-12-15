import { createFileRoute } from '@tanstack/react-router'
import ComponenteH2 from '@/components/ComponenteH2'

export const Route = createFileRoute('/h2')({
  component: H2Page,
})

function H2Page() {
  return <ComponenteH2 />
}
