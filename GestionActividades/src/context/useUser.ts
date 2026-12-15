// ============================================================================
// EJERCICIO 4 y EJERCICIO 6 - FASE 3: Crear el Hook para Acceso Seguro
// Centraliza useContext(UserContext) y verifica que no sea null
// ============================================================================
import { useContext } from 'react'
import { UserContext } from './UserContext'
import type { UserContextType } from './UserContext'

export function useUser(): UserContextType {
  const context = useContext(UserContext)

  if (!context) {
    // Lanza un error claro si se intenta usar fuera de <UserProvider>
    throw new Error('useUser debe usarse dentro de un UserProvider')
  }

  // TypeScript ya garantiza que context es de tipo UserContextType
  return context
}
