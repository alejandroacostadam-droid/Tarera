// ============================================================================
// EJERCICIO 4 y EJERCICIO 6 - FASE 2: Crear el Componente Provider
// Aloja el estado con useState y lo suministra a toda la aplicación
// ============================================================================
import { useState } from 'react'
import type { JSX, ReactNode } from 'react'
import { UserContext } from './UserContext'
import type { UserContextType } from './UserContext'

interface UserProviderProps {
  children: ReactNode // Tipo para los componentes hijos envueltos por el Provider
}

export function UserProvider({ children }: UserProviderProps): JSX.Element {
  // Estado compartido del nombre de usuario (valor inicial 'Invitado' según el manual)
  const [userName, setUserName] = useState<string>('Invitado')

  const contextValue: UserContextType = {
    userName,
    setUserName,
  }

  return (
    // Sintaxis de Provider en React 19 (<UserContext value={...}>)
    <UserContext value={contextValue}>{children}</UserContext>
  )
}
