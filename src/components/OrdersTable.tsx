import { Order } from '@/types';

interface Props {
    orders: Order[];
}

export default function OrdersTable({ orders }: Props) {
    return (
        <div className="overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th className="px-6 py-3">ID Pedido</th>
                        <th className="px-6 py-3">Cliente</th>
                        <th className="px-6 py-3">Total</th>
                        <th className="px-6 py-3">Estado</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order.orderId} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">
                                {order.orderId.slice(0, 8)}... {/* Mostramos solo el inicio del ID */}
                            </td>
                            <td className="px-6 py-4">{order.customerId}</td>
                            <td className="px-6 py-4">S/ {order.total}</td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-1 font-semibold rounded-full bg-blue-100 text-blue-800">
                                    {order.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}