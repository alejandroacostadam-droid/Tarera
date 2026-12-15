// ============================================================================
// EJERCICIO 5 - Componente H1 (Contador +1 con useState)
// - Basado en Tarjeta_Presentación_Básica / ProfileCard de prácticas anteriores.
// - EJERCICIO 6 (FASE 5): Usa useUser() para mostrar el nombre del contexto.
// - EJERCICIO 7 (TIP C): Aplica el tema ('dark' | 'light') con useStore.
// ============================================================================
import { useState } from 'react'
import { useStore } from '@tanstack/react-store'
import { Plus, RotateCcw, User } from 'lucide-react'
import { useUser } from '@/context/useUser'
import { appStore } from '@/store/appStore'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from '@/components/ui/card'

export default function ComponenteH1() {
  // EJERCICIO 6 (FASE 5): Acceder al contexto mediante el custom hook useUser()
  const { userName } = useUser()

  // EJERCICIO 7 (TIP C): Leer el tema visual desde TanStack Store
  const theme = useStore(appStore, (state) => state.theme)
  const isDark = theme === 'dark'

  // EJERCICIO 5: Estado con useState para ir sumando 1, 2, 3, 4...
  const [contador, setContador] = useState<number>(0)

  const incrementar = () => {
    setContador((prev) => prev + 1)
  }

  return (
    <Card
      className={`mx-auto max-w-xl ${
        isDark ? 'border-slate-800 bg-slate-900 text-slate-100' : ''
      }`}
    >
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight">
            Componente H1 — Contador
          </h1>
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
          . Pulsa el botón para ir sumando de 1 en 1 (1, 2, 3, 4...).
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div
          className={`rounded-lg border p-6 text-center ${
            isDark
              ? 'border-slate-800 bg-slate-950 text-slate-100'
              : 'border-slate-200 bg-slate-50 text-slate-900'
          }`}
        >
          <p
            className={`text-sm font-medium ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Valor actual
          </p>
          <p className="mt-2 text-5xl font-extrabold tabular-nums">
            {contador}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            onClick={incrementar}
            size="lg"
            variant={isDark ? 'secondary' : 'default'}
          >
            <Plus className="h-4 w-4" />
            Sumar +1 (actual: {contador})
          </Button>
          <Button
            variant="outline"
            onClick={() => setContador(0)}
            disabled={contador === 0}
            className={
              isDark ? 'border-slate-700 bg-slate-950 text-slate-100 hover:bg-slate-800 hover:text-white' : ''
            }
          >
            <RotateCcw className="h-4 w-4" />
            Reiniciar
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
