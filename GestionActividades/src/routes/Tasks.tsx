// ============================================================================
// EJERCICIO 7: Ruta /Tasks
// - Consulta la lista de tareas del sistema almacenada en appStore (string[]).
// - Permite crear una nueva tarea (texto) usando addTask(), que aplica
//   inmutabilidad: listaTareas: [...state.listaTareas, nuevaTarea].
// - Aplica el tema ('dark' | 'light') de TanStack Store y muestra el usuario
//   de useUser() (Ejercicio 6).
// ============================================================================
import { useState } from 'react'
import type { FormEvent } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useStore } from '@tanstack/react-store'
import { CheckSquare, Plus, Trash2 } from 'lucide-react'
import { useUser } from '@/context/useUser'
import { addTask, appStore, removeTask } from '@/store/appStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const Route = createFileRoute('/Tasks')({
  component: TasksPage,
})

function TasksPage() {
  // EJERCICIO 6 (FASE 5): Usuario conectado desde Context
  const { userName } = useUser()

  // EJERCICIO 7 (TIP C): Leer listaTareas y theme desde TanStack Store
  const listaTareas = useStore(appStore, (state) => state.listaTareas)
  const theme = useStore(appStore, (state) => state.theme)
  const isDark = theme === 'dark'

  const [nuevaTarea, setNuevaTarea] = useState('')

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault()
    if (!nuevaTarea.trim()) return

    // EJERCICIO 7 (TIP D): Llama al setter inmutable de /src/store/appStore.ts
    addTask(nuevaTarea)
    setNuevaTarea('')
  }

  return (
    <div
      className={`space-y-6 rounded-2xl p-6 transition-colors ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-100/70 text-slate-900'
      }`}
    >
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <CheckSquare className="h-6 w-6" />
          Gestión de Tareas del Sistema (/Tasks)
        </h1>
        <p className={`mt-1 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Lista de tareas de <strong>{userName}</strong> almacenada en TanStack
          Store ({listaTareas.length} tareas).
        </p>
      </div>

      {/* Formulario para crear una nueva tarea */}
      <Card
        className={
          isDark
            ? 'border-slate-800 bg-slate-900 text-slate-100'
            : 'border-slate-200 bg-white text-slate-900'
        }
      >
        <CardHeader>
          <CardTitle className="text-lg">Nueva Tarea</CardTitle>
          <CardDescription className={isDark ? 'text-slate-400' : ''}>
            Al añadir una tarea se crea un nuevo array inmutable con el operador
            spread.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddTask} className="flex flex-wrap gap-3">
            <div className="min-w-60 flex-1">
              <label htmlFor="taskInput" className="sr-only">
                Texto de la tarea
              </label>
              <Input
                id="taskInput"
                type="text"
                placeholder="Escribe una nueva tarea..."
                value={nuevaTarea}
                onChange={(e) => setNuevaTarea(e.target.value)}
                className={
                  isDark
                    ? 'border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-500'
                    : ''
                }
              />
            </div>
            <Button type="submit" variant={isDark ? 'secondary' : 'default'}>
              <Plus className="h-4 w-4" />
              Añadir tarea
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Listado de tareas del sistema */}
      <Card
        className={
          isDark
            ? 'border-slate-800 bg-slate-900 text-slate-100'
            : 'border-slate-200 bg-white text-slate-900'
        }
      >
        <CardHeader>
          <CardTitle className="text-lg">Tareas pendientes</CardTitle>
        </CardHeader>
        <CardContent>
          {listaTareas.length === 0 ? (
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              No hay tareas pendientes en el sistema.
            </p>
          ) : (
            <ul className="space-y-2">
              {listaTareas.map((tarea, index) => (
                <li
                  key={`${tarea}-${index}`}
                  className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-sm ${
                    isDark
                      ? 'border-slate-800 bg-slate-950 text-slate-100'
                      : 'border-slate-200 bg-slate-50 text-slate-800'
                  }`}
                >
                  <span>
                    <strong className="mr-2 text-xs opacity-60">
                      #{index + 1}
                    </strong>
                    {tarea}
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => removeTask(index)}
                    aria-label={`Eliminar tarea ${tarea}`}
                    className={isDark ? 'text-slate-400 hover:bg-slate-800 hover:text-red-400' : 'text-slate-500 hover:text-red-600'}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
