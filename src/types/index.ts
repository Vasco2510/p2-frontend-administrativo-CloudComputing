export type StepStatus = 'PENDING' | 'IN_PROGRESS' | 'DONE';

export interface OrderStep {
  stepName: string; // Ejs: COOKING, DELIVERED
  status: StepStatus;
  startedAt: string | null;
  finishedAt: string | null;
}

export interface Order {
  orderId: string;
  customerId: string;
  status: string; // El status global del pedido
  createdAt: string;
  total?: string | number; // Puede venir como string o number según tu JSON
  etapas: OrderStep[]; // Aquí está la clave para el futuro dashboard
}

// Tipo para la respuesta completa de la API
export interface DashboardResponse {
  pedidos: Order[];
  total: number;
  message: string;
}