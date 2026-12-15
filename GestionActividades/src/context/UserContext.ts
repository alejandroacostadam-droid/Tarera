// ============================================================================
// EJERCICIO 4 y EJERCICIO 6 - FASE 1: Definir y Crear el Contexto
// Basado en la "Guía en 5 Fases para aplicar useContext con TypeScript"
// ============================================================================
import { createContext } from 'react'
import type { Dispatch, SetStateAction } from 'react'

// 1. Tipado estricto del valor que compartirá el Contexto de Usuario
export interface UserContextType {
  userName: string
  setUserName: Dispatch<SetStateAction<string>>
}

// 2. Creación del Contexto con valor inicial 'null' para obligar a comprobar
//    que el consumidor está dentro del Provider
export const UserContext = createContext<UserContextType | null>(null)
