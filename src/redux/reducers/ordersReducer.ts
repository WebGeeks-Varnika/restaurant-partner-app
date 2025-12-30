import { ORDERS } from "../../data/orders";

const UPDATE_ORDER_STATUS = 'UPDATE_ORDER_STATUS';
const LOAD_ORDERS = 'LOAD_ORDERS';

const initialState = {
  orders: ORDERS,
};

export default function ordersReducer(state = initialState, action: any) {
  switch (action.type) {
    case LOAD_ORDERS:
      return { orders: action.payload };
    case UPDATE_ORDER_STATUS:
      return {
        orders: state.orders.map(order =>
          order.id === action.payload.id
            ? { ...order, status: action.payload.status }
            : order
        ),
      };
    default:
      return state;
  }
}
