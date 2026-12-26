import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';

export default function CallsScreen({ calls, onCallBack }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Calls</Text>
      </View>

      <FlatList
        data={calls}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Avatar uri={item.avatar} name={item.name} size={46} bgColor={item.color} />

            <View style={styles.center}>
              <Text style={[styles.name, item.missed && styles.missedName]}>
                {item.name}
              </Text>
              <View style={styles.subRow}>
                <Ionicons
                  name={
                    item.type === 'incoming'
                      ? 'arrow-down-outline'
                      : 'arrow-up-outline'
                  }
                  size={14}
                  color={item.missed ? '#DC2626' : '#149E48'}
                />
                <Text style={styles.time}>{item.time}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.callBtn}
              onPress={() => onCallBack(item)}
              accessibilityLabel={`Call ${item.name}`}
            >
              <Ionicons name="call-outline" size={20} color="#149E48" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  listContent: {
    paddingHorizontal: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 12,
  },
  center: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  missedName: {
    color: '#DC2626',
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  time: {
    fontSize: 13,
    color: '#6B7280',
  },
  callBtn: {
    padding: 8,
  },
});
