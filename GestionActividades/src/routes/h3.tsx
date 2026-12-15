import { createFileRoute } from '@tanstack/react-router'
import ComponenteH3 from '@/components/ComponenteH3'

export const Route = createFileRoute('/h3')({
  component: H3Page,
})

function H3Page() {
  return <ComponenteH3 />
}
