import { Order, DashboardResponse } from '../types';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getOrders = async (): Promise<Order[]> => {
  try {
    const response = await fetch(`${API_URL}/dashboard/pedidos`, {
      cache: 'no-store' // Evitamos caché para ver datos en tiempo real
    });
    
    if (!response.ok) throw new Error('Error fetching orders');
    
    const data: DashboardResponse = await response.json();
    // Devolvemos solo el array de pedidos para facilitar la vida al frontend
    return data.pedidos || []; 
  } catch (error) {
    console.error(error);
    return [];
  }
};