import { getOrders } from '@/services/api';

export default async function Home() {
  const orders = await getOrders();

  return (
    <main className="p-10">
      <h1>Prueba de Conexión</h1>
      <pre>{JSON.stringify(orders, null, 2)}</pre>
    </main>
  );
}