// ============================================================================
// EJERCICIOS 1, 2, 3, 6 y 7:
// Reúne componentes de OptativaGS/Componente y OptativaGS/Componente2
// integrando TanStack Query (Ej. 3), useUser() (Ej. 6) y Tema (Ej. 7).
// ============================================================================
import { useQuery } from '@tanstack/react-query'
import { useStore } from '@tanstack/react-store'
import { Check, ShoppingBag, User } from 'lucide-react'
import { useUser } from '@/context/useUser'
import { appStore } from '@/store/appStore'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const shoppingItems = ['Leche', 'Pan', 'Huevos', 'Manzanas', 'Arroz']

const products = [
  { id: 1, name: 'Teclado', price: 49.9 },
  { id: 2, name: 'Ratón', price: 24.5 },
  { id: 3, name: 'Monitor', price: 189 },
  { id: 4, name: 'Webcam', price: 39.99 },
  { id: 5, name: 'Auriculares', price: 59 },
]

const plans = [
  { name: 'Básico', price: 9, features: ['1 proyecto', 'Soporte por email'] },
  {
    name: 'Pro',
    price: 29,
    features: ['10 proyectos', 'Soporte prioritario', 'Estadísticas'],
    isFeatured: true,
  },
  { name: 'Empresa', price: 99, features: ['Ilimitado', 'Soporte 24/7', 'API'] },
]

const timelineEvents = [
  { id: 1, date: '2024', title: 'Fundación', description: 'Nace el proyecto.' },
  {
    id: 2,
    date: '2025',
    title: 'Primer cliente',
    description: 'Llega la primera venta.',
  },
  {
    id: 3,
    date: '2026',
    title: 'Expansión',
    description: 'Abrimos nuevas oficinas.',
  },
]

export default function PracticasAnteriores() {
  // EJERCICIO 6 (FASE 5): Consumir el nombre del usuario del contexto con useUser()
  const { userName } = useUser()

  // EJERCICIO 7 (TIP C): Leer el tema visual desde TanStack Store
  const theme = useStore(appStore, (state) => state.theme)
  const isDark = theme === 'dark'

  // EJERCICIO 3: Uso de TanStack Query
  const { data: loadedProducts, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: async () => products,
  })

  const cardClass = isDark
    ? 'border-slate-800 bg-slate-900 text-slate-100'
    : ''
  const descClass = isDark ? 'text-slate-400' : ''

  return (
    <div className="space-y-8">
      <div
        className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border p-6 shadow-sm ${
          isDark
            ? 'border-slate-800 bg-slate-900 text-slate-100'
            : 'border-slate-200 bg-white text-slate-900'
        }`}
      >
        <div>
          <h1 className="text-2xl font-bold">
            Componentes de Prácticas Anteriores
          </h1>
          <p className={`mt-1 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Integración de los componentes de <code>Componente</code> y{' '}
            <code>Componente2</code> con Tailwind, Shadcn, TanStack Query,{' '}
            <code>useContext</code> y TanStack Store.
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ${
            isDark ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'
          }`}
        >
          <User className="h-4 w-4" />
          Usuario en contexto: {userName}
        </span>
      </div>

      {/* ProductGrid */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          Catálogo de productos (ProductGrid + TanStack Query)
        </h2>
        {isLoading ? (
          <p className="text-sm opacity-70">Cargando productos...</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {loadedProducts?.map((product) => (
              <Card key={product.id} className={cardClass}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{product.name}</CardTitle>
                  <CardDescription className={descClass}>
                    {product.price.toFixed(2)} €
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    size="sm"
                    variant={isDark ? 'secondary' : 'outline'}
                    className="w-full"
                    onClick={() =>
                      alert(`${userName} añadió "${product.name}" al carrito`)
                    }
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Añadir
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* PricingTable */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          Planes disponibles (PricingTable)
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`${cardClass} ${
                plan.isFeatured
                  ? isDark
                    ? 'border-2 border-indigo-500 shadow-md'
                    : 'border-2 border-slate-900 shadow-md'
                  : ''
              }`}
            >
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription
                  className={`text-xl font-bold ${
                    isDark ? 'text-slate-100' : 'text-slate-900'
                  }`}
                >
                  {plan.price} €/mes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul
                  className={`space-y-1.5 text-sm ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={
                    plan.isFeatured
                      ? isDark
                        ? 'secondary'
                        : 'default'
                      : 'outline'
                  }
                >
                  Elegir
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ShoppingList + TimeLine */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle>Lista de la compra (ShoppingList)</CardTitle>
            <CardDescription className={descClass}>
              Lista personal de {userName}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul
              className={`list-inside list-disc space-y-1 text-sm ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              {shoppingItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className={cardClass}>
          <CardHeader>
            <CardTitle>Línea temporal (TimeLine)</CardTitle>
            <CardDescription className={descClass}>
              Hitos del proyecto
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {timelineEvents.map((event) => (
              <div
                key={event.id}
                className="border-l-2 border-slate-500 pl-4"
              >
                <span
                  className={`text-xs font-semibold ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {event.date}
                </span>
                <h3 className="text-sm font-semibold">{event.title}</h3>
                <p
                  className={`text-sm ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {event.description}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
