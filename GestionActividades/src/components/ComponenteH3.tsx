// ============================================================================
// EJERCICIO 5 - Componente H3 (Cambio de texto del botón ON >> OFF con useState)
// - Basado en StatusAlert y CustomButton de prácticas anteriores.
// - EJERCICIO 6 (FASE 5): Usa useUser() para mostrar el nombre del contexto.
// - EJERCICIO 7 (TIP C): Aplica el tema ('dark' | 'light') con useStore.
// ============================================================================
import { useState } from 'react'
import { useStore } from '@tanstack/react-store'
import { Power, User } from 'lucide-react'
import { useUser } from '@/context/useUser'
import { appStore } from '@/store/appStore'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from '@/components/ui/card'

export default function ComponenteH3() {
  // EJERCICIO 6 (FASE 5): Acceder al contexto mediante el custom hook useUser()
  const { userName } = useUser()

  // EJERCICIO 7 (TIP C): Leer el tema visual desde TanStack Store
  const theme = useStore(appStore, (state) => state.theme)
  const isDark = theme === 'dark'

  // EJERCICIO 5: Estado con useState para cambiar el texto del botón (ON >> OFF)
  const [isOn, setIsOn] = useState<boolean>(true)

  const toggleEstado = () => {
    setIsOn((prev) => !prev)
  }

  return (
    <Card
      className={`mx-auto max-w-xl ${
        isDark ? 'border-slate-800 bg-slate-900 text-slate-100' : ''
      }`}
    >
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-xl font-bold tracking-tight">
            Componente H3 — Interruptor ON / OFF
          </h3>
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
          . Pulsa el botón para cambiar su texto entre ON y OFF.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div
          className={`rounded-lg border p-4 transition-colors ${
            isOn
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          <p className="font-medium">
            {isOn
              ? 'Operación activa: el interruptor está en ON'
              : 'Sistema desactivado: el interruptor está en OFF'}
          </p>
        </div>

        <Button
          onClick={toggleEstado}
          size="lg"
          variant={isOn ? (isDark ? 'secondary' : 'default') : 'destructive'}
          className="min-w-36 text-base font-bold"
        >
          <Power className="h-4 w-4" />
          {isOn ? 'ON' : 'OFF'}
        </Button>
      </CardContent>
    </Card>
  )
}
