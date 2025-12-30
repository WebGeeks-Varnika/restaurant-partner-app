import React, { useState, useEffect } from 'react';
import { View, FlatList, TextInput } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import OrderItem from '../components/OrderItem';
import StatusFilter from '../components/StatusFilter';
import {saveOrdersToStorage} from '../utils/storage'

export default function OrdersListScreen({ navigation }: any) {
  const orders = useSelector((state: RootState) => state.orders.orders);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');

  useEffect(() => {
    saveOrdersToStorage(orders);
  }, [orders]);

const filteredOrders = orders.filter((o: any) =>
  (status === 'All' || o?.status === status) &&
  (
    o?.customer?.toLowerCase().includes(search.toLowerCase()) ||
    o?.id?.toLowerCase().includes(search.toLowerCase())
  )
);


  return (
    <View>
      <TextInput placeholder="Search Order" onChangeText={setSearch} />
      <StatusFilter selected={status} onChange={setStatus} />
      <FlatList
        data={filteredOrders}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <OrderItem
            order={item}
            onPress={() => navigation.navigate('OrderDetail', { orderId: item.id })}
          />
        )}
      />
    </View>
  );
}
