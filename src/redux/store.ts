import { createStore, combineReducers } from 'redux';
import authReducer from './reducers/authReducer';
import ordersReducer from './reducers/ordersReducer';

const rootReducer = combineReducers({
  auth: authReducer,
  orders: ordersReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export const store = createStore(rootReducer);
