// ============================================================================
// EJERCICIO 5 - Componente H2 (Cambio de color con useState)
// - Basado en UserCard / Tarjeta de prácticas anteriores.
// - EJERCICIO 6 (FASE 5): Usa useUser() para mostrar el nombre del contexto.
// - EJERCICIO 7 (TIP C): Aplica el tema ('dark' | 'light') con useStore.
// ============================================================================
import { useState } from 'react'
import { useStore } from '@tanstack/react-store'
import { Palette, User } from 'lucide-react'
import { useUser } from '@/context/useUser'
import { appStore } from '@/store/appStore'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from '@/components/ui/card'

const COLOR_THEMES = [
  {
    name: 'Azul',
    boxClass: 'border-blue-300 bg-blue-100 text-blue-900',
    badgeClass: 'bg-blue-600 text-white',
  },
  {
    name: 'Esmeralda',
    boxClass: 'border-emerald-300 bg-emerald-100 text-emerald-900',
    badgeClass: 'bg-emerald-600 text-white',
  },
  {
    name: 'Violeta',
    boxClass: 'border-violet-300 bg-violet-100 text-violet-900',
    badgeClass: 'bg-violet-600 text-white',
  },
  {
    name: 'Ámbar',
    boxClass: 'border-amber-300 bg-amber-100 text-amber-900',
    badgeClass: 'bg-amber-600 text-white',
  },
  {
    name: 'Rosa',
    boxClass: 'border-rose-300 bg-rose-100 text-rose-900',
    badgeClass: 'bg-rose-600 text-white',
  },
] as const

export default function ComponenteH2() {
  // EJERCICIO 6 (FASE 5): Acceder al contexto mediante el custom hook useUser()
  const { userName } = useUser()

  // EJERCICIO 7 (TIP C): Leer el tema visual desde TanStack Store
  const theme = useStore(appStore, (state) => state.theme)
  const isDark = theme === 'dark'

  // EJERCICIO 5: Estado con useState para cambiar de color al pulsar el botón
  const [colorIndex, setColorIndex] = useState<number>(0)
  const currentTheme = COLOR_THEMES[colorIndex]

  const cambiarColor = () => {
    setColorIndex((prev) => (prev + 1) % COLOR_THEMES.length)
  }

  return (
    <Card
      className={`mx-auto max-w-xl ${
        isDark ? 'border-slate-800 bg-slate-900 text-slate-100' : ''
      }`}
    >
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight">
            Componente H2 — Cambio de color
          </h2>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              isDark
                ? 'bg-slate-800 text-slate-200'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            <User className="h-3.5 w-3.5" />
            {userName}
          </span>
        </div>
        <CardDescription className={isDark ? 'text-slate-400' : ''}>
          Hola,{' '}
          <strong className={isDark ? 'text-white' : 'text-slate-900'}>
            {userName}
          </strong>
          . Pulsa el botón para cambiar el color de la tarjeta.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div
          className={`rounded-lg border-2 p-6 transition-colors duration-300 ${currentTheme.boxClass}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold">Perfil de {userName}</p>
              <p className="mt-1 text-sm opacity-85">
                Desarrollador React · Color activo: {currentTheme.name}
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${currentTheme.badgeClass}`}
            >
              {currentTheme.name}
            </span>
          </div>
        </div>

        <Button
          onClick={cambiarColor}
          size="lg"
          variant={isDark ? 'secondary' : 'default'}
        >
          <Palette className="h-4 w-4" />
          Cambiar de color
        </Button>
      </CardContent>
    </Card>
  )
}
