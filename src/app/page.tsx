import { getOrders, getDashboardSummary } from '@/services/api';
import OrdersTable from '@/components/OrdersTable';
import StatCard from '@/components/StatCard';



export default async function DashboardPage() {
  // Disparamos las peticiones en paralelo para que cargue más rápido
  const [orders, summary] = await Promise.all([
    getOrders(),
    getDashboardSummary()
  ]);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Encabezado */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Monitor de Pardos</h1>
          <p className="text-gray-500">Vista general en tiempo real</p>
        </div>

        {/* Sección de KPIs (Tarjetas) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Pedidos Hoy" value={summary?.pedidosHoy ?? 0} />
          <StatCard title="Activos Ahora" value={summary?.pedidosActivos ?? 0} />
          <StatCard title="Tiempo Promedio" value={`${summary?.tiempoPromedioEntrega ?? 0} min`} />
          <StatCard title="Total Histórico" value={summary?.totalPedidos ?? 0} />
        </div>

        {/* Sección de Tabla Detallada */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Últimos Pedidos
            </h3>
          </div>
          <OrdersTable orders={orders} />
        </div>

      </div>
    </main>
  );
}