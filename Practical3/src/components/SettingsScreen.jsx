import React from 'react';
import {
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Avatar from './Avatar';

export default function SettingsScreen({
  autoReplyEnabled,
  onToggleAutoReply,
  onResetChats,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.profileCard}>
        <Avatar name="Piyush Nipane" size={56} bgColor="#149E48" />
        <View style={styles.profileMeta}>
          <Text style={styles.profileName}>Piyush Nipane</Text>
          <Text style={styles.profileSub}>Online · Expo SDK 58 Chat Module</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.settingRow}>
          <View>
            <Text style={styles.settingTitle}>Simulated Auto-Replies</Text>
            <Text style={styles.settingSub}>
              Automatically reply after sending a message
            </Text>
          </View>
          <Switch
            value={autoReplyEnabled}
            onValueChange={onToggleAutoReply}
            trackColor={{ false: '#D1D5DB', true: '#86EFAC' }}
            thumbColor={autoReplyEnabled ? '#149E48' : '#F3F4F6'}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.resetBtn} onPress={onResetChats}>
        <Text style={styles.resetText}>Reset Demo Conversations</Text>
      </TouchableOpacity>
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
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    margin: 18,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  profileMeta: {
    flex: 1,
  },
  profileName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  profileSub: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  section: {
    marginHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    gap: 12,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  settingSub: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  resetBtn: {
    margin: 18,
    paddingVertical: 13,
    borderRadius: 12,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    alignItems: 'center',
  },
  resetText: {
    color: '#DC2626',
    fontWeight: '600',
    fontSize: 14,
  },
});
