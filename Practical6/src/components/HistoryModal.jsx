import React from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HistoryModal({
  visible,
  history,
  onClose,
  onSelectEntry,
  onClearHistory,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Calculation History</Text>
            <View style={styles.headerActions}>
              {history.length > 0 && (
                <TouchableOpacity onPress={onClearHistory} style={styles.clearBtn}>
                  <Text style={styles.clearText}>Clear</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={onClose} accessibilityLabel="Close history">
                <Ionicons name="close" size={24} color="#E2E8F0" />
              </TouchableOpacity>
            </View>
          </View>

          {history.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="time-outline" size={38} color="#475569" />
              <Text style={styles.emptyText}>No calculations yet</Text>
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {history.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.historyRow}
                  onPress={() => onSelectEntry(item)}
                  activeOpacity={0.75}
                >
                  <Text style={styles.exprText}>{item.expression}</Text>
                  <Text style={styles.resText}>= {item.result}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#0C181D',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '65%',
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  clearBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
  },
  clearText: {
    color: '#F87171',
    fontSize: 13,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 10,
  },
  emptyText: {
    color: '#64748B',
    fontSize: 15,
  },
  historyRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
    alignItems: 'flex-end',
  },
  exprText: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 4,
  },
  resText: {
    color: '#22D366',
    fontSize: 22,
    fontWeight: '600',
  },
});
