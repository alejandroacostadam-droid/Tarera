import { createFileRoute } from '@tanstack/react-router'
import PracticasAnteriores from '@/components/PracticasAnteriores'

export const Route = createFileRoute('/practicas')({
  component: PracticasPage,
})

function PracticasPage() {
  return <PracticasAnteriores />
}
