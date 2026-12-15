// ============================================================================
// EJERCICIO 7: Ruta /Settings
// Permite configurar en TanStack Store (/src/store/appStore.ts):
// 1. Si el menú lateral (renderizado en /src/components/Header.tsx) es Fijo o Dinámico.
// 2. El tema visual de la aplicación ('dark' | 'light').
// Además aplica el tema a su propio fondo y letra y muestra el usuario de useUser().
// ============================================================================
import { createFileRoute } from '@tanstack/react-router'
import { useStore } from '@tanstack/react-store'
import { Moon, Pin, PinOff, Settings as SettingsIcon, Sun } from 'lucide-react'
import { useUser } from '@/context/useUser'
import {
  appStore,
  setSidebarFixed,
  setTheme,
} from '@/store/appStore'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const Route = createFileRoute('/Settings')({
  component: SettingsPage,
})

function SettingsPage() {
  // EJERCICIO 6 (FASE 5): Nombre del usuario desde el contexto
  const { userName } = useUser()

  // EJERCICIO 7 (TIP C): Leer isSidebarFixed y theme mediante useStore
  const isSidebarFixed = useStore(appStore, (state) => state.isSidebarFixed)
  const theme = useStore(appStore, (state) => state.theme)
  const isDark = theme === 'dark'

  const cardClass = isDark
    ? 'border-slate-800 bg-slate-900 text-slate-100'
    : 'border-slate-200 bg-white text-slate-900'

  return (
    <div
      className={`space-y-6 rounded-2xl p-6 transition-colors ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-100/70 text-slate-900'
      }`}
    >
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <SettingsIcon className="h-6 w-6" />
          Configuración de la Aplicación (/Settings)
        </h1>
        <p className={`mt-1 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Preferencias de <strong>{userName}</strong> gestionadas globalmente
          con TanStack Store.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Control 1: Menú lateral fijo o dinámico */}
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle className="text-lg">
              Comportamiento del Menú Lateral (Header.tsx)
            </CardTitle>
            <CardDescription className={isDark ? 'text-slate-400' : ''}>
              Estado actual:{' '}
              <strong>
                {isSidebarFixed ? 'Menú Fijo (fixed)' : 'Menú Dinámico (desplegable)'}
              </strong>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant={isSidebarFixed ? 'default' : 'outline'}
              onClick={() => setSidebarFixed(true)}
            >
              <Pin className="h-4 w-4" />
              Menú Fijo
            </Button>
            <Button
              type="button"
              variant={!isSidebarFixed ? 'default' : 'outline'}
              onClick={() => setSidebarFixed(false)}
            >
              <PinOff className="h-4 w-4" />
              Menú Dinámico
            </Button>
          </CardContent>
        </Card>

        {/* Control 2: Tema Dark | Light */}
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle className="text-lg">Tema Visual de la App</CardTitle>
            <CardDescription className={isDark ? 'text-slate-400' : ''}>
              Tema activo: <strong className="uppercase">{theme}</strong>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant={theme === 'light' ? 'default' : 'outline'}
              onClick={() => setTheme('light')}
            >
              <Sun className="h-4 w-4" />
              Light
            </Button>
            <Button
              type="button"
              variant={theme === 'dark' ? 'default' : 'outline'}
              onClick={() => setTheme('dark')}
            >
              <Moon className="h-4 w-4" />
              Dark
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
