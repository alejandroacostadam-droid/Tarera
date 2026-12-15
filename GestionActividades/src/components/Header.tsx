// ============================================================================
// EJERCICIO 7 + EJERCICIO 3 + EJERCICIO 6:
// Menú lateral renderizado en /src/components/Header.tsx
// - EJERCICIO 3: Enlaces <Link> a todas las rutas basadas en ficheros
// - EJERCICIO 6 (FASE 5): Muestra el nombre del usuario usando useUser()
// - EJERCICIO 7 (TIP C): Usa useStore(appStore, ...) para leer si el menú es
//   fijo o dinámico (isSidebarFixed) y el tema ('dark' | 'light')
// ============================================================================
import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useStore } from '@tanstack/react-store'
import {
  CheckSquare,
  Hand,
  Home,
  Layers,
  Menu,
  Moon,
  Palette,
  Pin,
  PinOff,
  Power,
  Settings,
  Sun,
  User,
  Wrench,
  X,
} from 'lucide-react'
import { useUser } from '@/context/useUser'
import { appStore } from '@/store/appStore'
import { Button } from '@/components/ui/button'

const NAV_ITEMS = [
  { to: '/', label: 'Inicio (Contexto)', icon: Home, exact: true },
  { to: '/Hola', label: 'Hola', icon: Hand, exact: false },
  { to: '/Adios', label: 'Adiós', icon: Hand, exact: false },
  { to: '/Settings', label: 'Settings', icon: Settings, exact: false },
  { to: '/Tasks', label: 'Tasks', icon: CheckSquare, exact: false },
  { to: '/h1', label: 'Componente H1', icon: Wrench, exact: false },
  { to: '/h2', label: 'Componente H2', icon: Palette, exact: false },
  { to: '/h3', label: 'Componente H3', icon: Power, exact: false },
  { to: '/practicas', label: 'Prácticas Anteriores', icon: Layers, exact: false },
] as const

export default function Header() {
  // EJERCICIO 6 (FASE 5): Acceso seguro al contexto de usuario mediante useUser()
  const { userName } = useUser()

  // EJERCICIO 7 (TIP C): Acceso reactivo a los estados de TanStack Store
  const isSidebarFixed = useStore(appStore, (state) => state.isSidebarFixed)
  const theme = useStore(appStore, (state) => state.theme)

  // Estado local para abrir/cerrar el menú cuando está en modo dinámico
  const [dynamicOpen, setDynamicOpen] = useState<boolean>(true)

  const isDark = theme === 'dark'

  const containerTheme = isDark
    ? 'border-slate-800 bg-slate-900 text-slate-100'
    : 'border-slate-200 bg-white text-slate-900'

  const linkBase = isDark
    ? 'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white'
    : 'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900'

  const linkActive = isDark
    ? 'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium bg-indigo-600 text-white'
    : 'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium bg-slate-900 text-white'

  // Cuando es fijo: permanece anclado a la izquierda en escritorio (md:fixed)
  // Cuando es dinámico: fluye como panel desplegable que el usuario puede ocultar/mostrar
  const sidebarPositionClass = isSidebarFixed
    ? 'w-full border-b md:fixed md:inset-y-0 md:left-0 md:z-30 md:w-64 md:border-r md:border-b-0'
    : 'w-full border-b'

  return (
    <aside className={`${sidebarPositionClass} ${containerTheme} transition-colors`}>
      <div className="flex h-full flex-col justify-between p-4">
        <div className="space-y-4">
          {/* Cabecera del menú lateral */}
          <div className="flex items-center justify-between gap-2">
            <Link to="/" className="text-base font-bold tracking-tight">
              Prácticas React
            </Link>

            {!isSidebarFixed && (
              <Button
                type="button"
                size="sm"
                variant={isDark ? 'secondary' : 'outline'}
                onClick={() => setDynamicOpen((prev) => !prev)}
                aria-label="Mostrar u ocultar menú dinámico"
              >
                {dynamicOpen ? (
                  <>
                    <X className="h-4 w-4" />
                    Ocultar
                  </>
                ) : (
                  <>
                    <Menu className="h-4 w-4" />
                    Menú
                  </>
                )}
              </Button>
            )}
          </div>

          {/* Indicadores de estado actual (Contexto + TanStack Store) */}
          <div className="flex flex-wrap gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium ${
                isDark
                  ? 'bg-slate-800 text-slate-200'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              <User className="h-3.5 w-3.5" />
              {userName}
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium ${
                isSidebarFixed
                  ? 'bg-emerald-600/15 text-emerald-500'
                  : 'bg-amber-500/15 text-amber-500'
              }`}
            >
              {isSidebarFixed ? (
                <>
                  <Pin className="h-3 w-3" />
                  Fijo
                </>
              ) : (
                <>
                  <PinOff className="h-3 w-3" />
                  Dinámico
                </>
              )}
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium ${
                isDark
                  ? 'bg-indigo-500/20 text-indigo-300'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {isDark ? (
                <>
                  <Moon className="h-3 w-3" />
                  Dark
                </>
              ) : (
                <>
                  <Sun className="h-3 w-3" />
                  Light
                </>
              )}
            </span>
          </div>

          {/* Enlaces de navegación: siempre visibles si es fijo; desplegables si es dinámico */}
          {(isSidebarFixed || dynamicOpen) && (
            <nav
              className={
                isSidebarFixed
                  ? 'grid grid-cols-2 gap-1 md:flex md:flex-col'
                  : 'grid gap-1 sm:grid-cols-3 md:grid-cols-5'
              }
            >
              {NAV_ITEMS.map(({ to, label, icon: Icon, exact }) => (
                <Link
                  key={to}
                  to={to}
                  className={linkBase}
                  activeProps={{ className: linkActive }}
                  activeOptions={{ exact }}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </Link>
              ))}
            </nav>
          )}
        </div>

        {isSidebarFixed && (
          <p
            className={`hidden text-xs md:block ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Menú lateral fijo activo (configúralo en /Settings).
          </p>
        )}
      </div>
    </aside>
  )
}
