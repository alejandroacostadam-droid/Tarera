// ============================================================================
// EJERCICIO 3 + EJERCICIO 7:
// Ruta raíz (__root.tsx) del FileRouter.
// Renderiza el menú lateral en <Header /> (/src/components/Header.tsx),
// aplica el Tema ('dark' | 'light') de TanStack Store a toda la App y
// ajusta el layout según si el menú lateral está fijo o dinámico.
// ============================================================================
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { useStore } from '@tanstack/react-store'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import Header from '@/components/Header'
import { appStore } from '@/store/appStore'

import '../styles.css'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  // EJERCICIO 7 (TIP C): Leer tema y si el menú lateral es fijo desde TanStack Store
  const theme = useStore(appStore, (state) => state.theme)
  const isSidebarFixed = useStore(appStore, (state) => state.isSidebarFixed)

  const isDark = theme === 'dark'

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Menú lateral (fijo o dinámico según /Settings) */}
      <Header />

      {/* Contenedor principal: deja margen izquierdo (md:pl-64) cuando el menú está fijo */}
      <div
        className={`flex min-h-screen flex-col transition-all ${
          isSidebarFixed ? 'md:pl-64' : ''
        }`}
      >
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
          <Outlet />
        </main>

        {/* Footer adaptado de OptativaGS/Componente/Footer.tsx */}
        <footer
          className={`border-t py-4 text-center text-sm ${
            isDark
              ? 'border-slate-800 bg-slate-900 text-slate-400'
              : 'border-slate-200 bg-white text-slate-500'
          }`}
        >
          © {new Date().getFullYear()} Mi Empresa. Todos los derechos
          reservados.
        </footer>
      </div>

      <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'TanStack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </div>
  )
}
