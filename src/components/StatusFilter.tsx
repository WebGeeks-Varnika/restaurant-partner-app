import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const STATUSES = ['All', 'Pending', 'In Progress', 'Completed'];

interface Props {
  selected: string;
  onChange: (status: string) => void;
}

const StatusFilter: React.FC<Props> = ({ selected, onChange }) => {
  return (
    <View style={styles.container}>
      {STATUSES.map(status => {
        const isActive = selected === status;

        return (
          <TouchableOpacity
            key={status}
            style={[
              styles.button,
              isActive && styles.activeButton,
            ]}
            onPress={() => onChange(status)}
          >
            <Text
              style={[
                styles.text,
                isActive && styles.activeText,
              ]}
            >
              {status}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#f2f2f2',
  },
  activeButton: {
    backgroundColor: '#007AFF',
  },
  text: {
    fontSize: 12,
  },
  activeText: {
    color: '#fff',
  },
});

export default StatusFilter;
