import React from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { updateOrderStatus } from '../redux/actions/orderActions';

export default function OrderDetailScreen({ route }: any) {
  const { orderId } = route.params;
  const dispatch = useDispatch();

  const order = useSelector((state: RootState) =>
    state.orders.orders.find((o:any) => o.id === orderId)
  );

  if (!order) return null;

  const nextStatus =
    order.status === 'Pending'
      ? 'In Progress'
      : order.status === 'In Progress'
      ? 'Completed'
      : 'Completed';

  return (
    <View style={{ padding: 20 }}>
      <Text>Order ID: {order.id}</Text>
      <Text>Customer: {order.customerName}</Text>
      <Text>Status: {order.status}</Text>

      {order.items.map((item: string) => (
        <Text key={item}>• {item}</Text>
      ))}

      <Button
        title={`Mark as ${nextStatus}`}
        onPress={() => {
          dispatch(updateOrderStatus(order.id, nextStatus));
          Alert.alert('Order updated');
        }}
      />
    </View>
  );
}
