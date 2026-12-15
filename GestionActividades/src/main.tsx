// ============================================================================
// Punto de entrada de la App:
// - EJERCICIO 3: QueryClientProvider (TanStack Query) + RouterProvider (TanStack Router)
// - EJERCICIO 4 y EJERCICIO 6 (FASE 4): Envolver la aplicación con <UserProvider>
// ============================================================================
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { UserProvider } from './context/UserProvider'
import { getRouter } from './router'

const router = getRouter()
const queryClient = new QueryClient()

const rootElement = document.getElementById('app')!

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <QueryClientProvider client={queryClient}>
      {/* FASE 4 (Guía useContext): UserProvider envuelve toda la aplicación */}
      <UserProvider>
        <RouterProvider router={router} />
      </UserProvider>
    </QueryClientProvider>,
  )
}
