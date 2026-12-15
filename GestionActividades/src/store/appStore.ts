// ============================================================================
// EJERCICIO 7 - Módulo de TanStack Store (/src/store/appStore.ts)
// TIPS A, B y D:
// - Tip A: Store exportable + funciones setters exportables para cada estado.
// - Tip B: Tipado fuerte con boolean (menú fijo), literal union ('dark' | 'light')
//          y string[] (lista de tareas).
// - Tip D: Actualizaciones inmutables copiando el estado previo con ...state.
// ============================================================================
import { Store } from '@tanstack/react-store'

// Tip B: Literal Union tipado fuerte para el tema visual
export type ThemeMode = 'dark' | 'light'

// Tip B: Estructura completa del estado global de la aplicación
export interface AppState {
  isSidebarFixed: boolean // true = menú lateral fijo, false = menú dinámico
  theme: ThemeMode // 'dark' | 'light'
  listaTareas: string[] // Array de tareas pendientes del sistema
}

// Estado inicial del Store
export const appStore = new Store<AppState>({
  isSidebarFixed: true,
  theme: 'light',
  listaTareas: [
    'Configurar rutas basadas en ficheros con TanStack Router',
    'Aplicar las 5 fases de useContext para el nombre de usuario',
    'Probar estados con useState en H1, H2 y H3',
  ],
})

// ============================================================================
// Tip A & Tip D: Setters exportables con INMUTABILIDAD
// ============================================================================

/** Establece explícitamente si el menú lateral queda fijo (true) o dinámico (false) */
export function setSidebarFixed(isFixed: boolean): void {
  appStore.setState((state) => ({
    ...state, // Copiamos el estado previo (mantiene theme y listaTareas)
    isSidebarFixed: isFixed,
  }))
}

/** Alterna entre menú lateral fijo y menú lateral dinámico */
export function toggleSidebarFixed(): void {
  appStore.setState((state) => ({
    ...state,
    isSidebarFixed: !state.isSidebarFixed,
  }))
}

/** Establece el tema visual de la aplicación ('dark' | 'light') */
export function setTheme(theme: ThemeMode): void {
  appStore.setState((state) => ({
    ...state,
    theme,
  }))
}

/** Alterna entre tema 'dark' y 'light' */
export function toggleTheme(): void {
  appStore.setState((state) => ({
    ...state,
    theme: state.theme === 'dark' ? 'light' : 'dark',
  }))
}

/** Añade una nueva tarea al array aplicando inmutabilidad ([...state.listaTareas, nuevaTarea]) */
export function addTask(nuevaTarea: string): void {
  const cleanTask = nuevaTarea.trim()
  if (!cleanTask) return

  appStore.setState((state) => ({
    ...state, // Mantiene isSidebarFixed y theme
    // Inmutabilidad: creamos un nuevo array con todas las tareas previas + la nueva
    listaTareas: [...state.listaTareas, cleanTask],
  }))
}

/** Elimina una tarea por su índice manteniendo la inmutabilidad con filter */
export function removeTask(indexToRemove: number): void {
  appStore.setState((state) => ({
    ...state,
    listaTareas: state.listaTareas.filter((_, index) => index !== indexToRemove),
  }))
}
