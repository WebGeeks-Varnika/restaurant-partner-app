import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Order {
  id: string;
  customerName: string;
  total: number;
  status: string;
}

interface Props {
  order: Order;
  onPress: () => void;
}

const OrderItem: React.FC<Props> = ({ order, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View>
        <Text style={styles.orderId}>{order.id}</Text>
        <Text>{order.customerName}</Text>
      </View>

      <View style={styles.rightSection}>
        <Text style={styles.amount}>₹{order.total}</Text>
        <Text style={[styles.status, getStatusColor(order.status)]}>
          {order.status}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Pending':
      return { color: 'orange' };
    case 'In Progress':
      return { color: 'blue' };
    case 'Completed':
      return { color: 'green' };
    default:
      return { color: 'black' };
  }
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 14,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  orderId: {
    fontWeight: 'bold',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  amount: {
    fontWeight: '600',
  },
  status: {
    marginTop: 4,
    fontSize: 12,
  },
});

export default memo(OrderItem);
