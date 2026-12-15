// ============================================================================
// Ruta principal (/) - EJERCICIOS 3, 4, 5, 6 y 7:
// - EJERCICIO 6 (FASE 5): Usa el custom hook useUser() de la guía en 5 fases
//   para leer y actualizar el nombre del usuario en el contexto compartido.
// - EJERCICIO 7 (TIP C): Lee el tema ('dark' | 'light') con useStore.
// ============================================================================
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useStore } from '@tanstack/react-store'
import { ArrowRight, CheckCircle2, UserCheck } from 'lucide-react'
import { useUser } from '@/context/useUser'
import { appStore } from '@/store/appStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  // EJERCICIO 6 (FASE 5): Acceder al contexto mediante el hook seguro useUser()
  const { userName, setUserName } = useUser()

  // EJERCICIO 7 (TIP C): Acceder al tema de TanStack Store
  const theme = useStore(appStore, (state) => state.theme)
  const isDark = theme === 'dark'

  const [inputName, setInputName] = useState(userName)
  const [saved, setSaved] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const cleanName = inputName.trim()
    setUserName(cleanName || 'Invitado')
    setSaved(true)
  }

  const cardThemeClass = isDark
    ? 'border-slate-800 bg-slate-900 text-slate-100'
    : ''
  const descThemeClass = isDark ? 'text-slate-400' : ''
  const linkThemeClass = isDark
    ? 'inline-flex items-center gap-1 text-sm font-medium text-indigo-400 hover:underline'
    : 'inline-flex items-center gap-1 text-sm font-medium text-slate-900 hover:underline'

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Prácticas React Router, useContext, useState y TanStack Store
        </h1>
        <p className={isDark ? 'text-slate-300' : 'text-slate-600'}>
          Introduce tu nombre para compartirlo por toda la aplicación mediante{' '}
          <code>useContext</code> (Ejercicios 4 y 6) y explora las rutas y
          estados globales.
        </p>
      </div>

      {/* EJERCICIO 4 y EJERCICIO 6: Formulario que actualiza el contexto */}
      <Card className={cardThemeClass}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <UserCheck className="h-5 w-5" />
            Ejercicios 4 y 6: Formulario de Usuario (useContext en 5 Fases)
          </CardTitle>
          <CardDescription className={descThemeClass}>
            Usuario actual en contexto: <strong>{userName}</strong>. Al
            guardarlo, se actualizará en el menú lateral y en todas las rutas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-wrap gap-3">
            <div className="min-w-60 flex-1">
              <label htmlFor="userName" className="sr-only">
                Nombre de usuario
              </label>
              <Input
                id="userName"
                type="text"
                placeholder="Escribe tu nombre (ej. Carlos)..."
                value={inputName}
                onChange={(e) => {
                  setInputName(e.target.value)
                  setSaved(false)
                }}
                className={
                  isDark
                    ? 'border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-500'
                    : ''
                }
              />
            </div>
            <Button
              type="submit"
              variant={isDark ? 'secondary' : 'default'}
            >
              Guardar nombre en contexto
            </Button>
          </form>

          {saved && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-500">
              <CheckCircle2 className="h-4 w-4" />
              Nombre guardado en el contexto: <strong>{userName}</strong>
            </p>
          )}
        </CardContent>
      </Card>

      {/* Accesos rápidos a las rutas de los Ejercicios 5 y 7 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className={cardThemeClass}>
          <CardHeader>
            <CardTitle className="text-base">Ruta /Hola (Ej. 6 y 7)</CardTitle>
            <CardDescription className={descThemeClass}>
              Saluda al usuario del contexto y aplica el tema activo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/Hola" className={linkThemeClass}>
              Ir a /Hola <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>

        <Card className={cardThemeClass}>
          <CardHeader>
            <CardTitle className="text-base">Ruta /Adios (Ej. 6 y 7)</CardTitle>
            <CardDescription className={descThemeClass}>
              Despide al usuario del contexto aplicando el tema activo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/Adios" className={linkThemeClass}>
              Ir a /Adios <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>

        <Card className={cardThemeClass}>
          <CardHeader>
            <CardTitle className="text-base">Ruta /Settings (Ej. 7)</CardTitle>
            <CardDescription className={descThemeClass}>
              Configura el menú (Fijo / Dinámico) y el tema (Dark / Light).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/Settings" className={linkThemeClass}>
              Ir a /Settings <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>

        <Card className={cardThemeClass}>
          <CardHeader>
            <CardTitle className="text-base">Ruta /Tasks (Ej. 7)</CardTitle>
            <CardDescription className={descThemeClass}>
              Consulta y añade tareas usando TanStack Store e inmutabilidad.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/Tasks" className={linkThemeClass}>
              Ir a /Tasks <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>

        <Card className={cardThemeClass}>
          <CardHeader>
            <CardTitle className="text-base">Componentes H1, H2, H3 (Ej. 5)</CardTitle>
            <CardDescription className={descThemeClass}>
              Contador +1, cambio de color e interruptor ON / OFF con useState.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Link to="/h1" className={linkThemeClass}>
              H1 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/h2" className={linkThemeClass}>
              H2 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/h3" className={linkThemeClass}>
              H3 <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
