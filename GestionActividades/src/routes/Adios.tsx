// ============================================================================
// EJERCICIO 7 + EJERCICIO 6: Ruta /Adios
// - EJERCICIO 6 (FASE 5): Muestra el nombre del usuario desde useUser().
// - EJERCICIO 7 (TIP C): Aplica el tema ('dark' | 'light') con useStore(),
//   variando el color de fondo y el color de letra.
// ============================================================================
import { Link, createFileRoute } from '@tanstack/react-router'
import { useStore } from '@tanstack/react-store'
import { LogOut } from 'lucide-react'
import { useUser } from '@/context/useUser'
import { appStore } from '@/store/appStore'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const Route = createFileRoute('/Adios')({
  component: AdiosPage,
})

function AdiosPage() {
  // EJERCICIO 6 (FASE 5): Obtener userName desde el contexto compartido
  const { userName } = useUser()

  // EJERCICIO 7 (TIP C): Suscribirse al tema visual desde TanStack Store
  const theme = useStore(appStore, (state) => state.theme)
  const isDark = theme === 'dark'

  return (
    <div
      className={`rounded-2xl p-6 transition-colors ${
        isDark
          ? 'bg-slate-900 text-slate-100'
          : 'bg-white text-slate-900 shadow-sm'
      }`}
    >
      <Card
        className={
          isDark
            ? 'border-slate-800 bg-slate-950 text-slate-100'
            : 'border-slate-200 bg-slate-50 text-slate-900'
        }
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <LogOut className="h-6 w-6 text-amber-500" />
            ¡Adiós, {userName}! Hasta la próxima
          </CardTitle>
          <CardDescription className={isDark ? 'text-slate-400' : ''}>
            Ruta <code>/Adios</code> con tema activo:{' '}
            <strong className="uppercase">{theme}</strong>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className={isDark ? 'text-slate-300' : 'text-slate-700'}>
            Igual que el resto de rutas, esta pantalla consulta el nombre del
            contexto y el tema global almacenado en TanStack Store.
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <Link
              to="/Hola"
              className={isDark ? 'text-indigo-400 underline' : 'text-slate-900 underline'}
            >
              Volver a /Hola
            </Link>
            <Link
              to="/Tasks"
              className={isDark ? 'text-indigo-400 underline' : 'text-slate-900 underline'}
            >
              Ver tareas en /Tasks
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
