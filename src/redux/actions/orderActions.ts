export const updateOrderStatus = (id: string, status: string) => ({
  type: 'UPDATE_ORDER_STATUS',
  payload: { id, status },
});

export const loadOrders = (orders: any[]) => ({
  type: 'LOAD_ORDERS',
  payload: orders,
});
