import AsyncStorage from '@react-native-async-storage/async-storage';

const ORDERS_KEY = 'ORDERS_STORAGE_KEY';

/**
 * Save orders to local storage
 */
export const saveOrdersToStorage = async (orders: any[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (error) {
    console.error('Error saving orders to storage', error);
  }
};

/**
 * Load orders from local storage
 */
export const getOrdersFromStorage = async (): Promise<any[] | null> => {
  try {
    const data = await AsyncStorage.getItem(ORDERS_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading orders from storage', error);
    return null;
  }
};

/**
 * Clear orders (optional utility)
 * Useful for logout / debugging
 */
export const clearOrdersFromStorage = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(ORDERS_KEY);
  } catch (error) {
    console.error('Error clearing orders from storage', error);
  }
};
