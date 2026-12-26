import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TABS = [
  { id: 'calls', label: 'Calls', icon: 'call', iconOutline: 'call-outline' },
  {
    id: 'chats',
    label: 'Chats',
    icon: 'chatbubble-ellipses',
    iconOutline: 'chatbubble-ellipses-outline',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'settings',
    iconOutline: 'settings-outline',
  },
];

export default function BottomTabs({ activeTab, onSelectTab }) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        const color = isActive ? '#149E48' : '#6B7280';

        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tabBtn}
            onPress={() => onSelectTab(tab.id)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
          >
            <Ionicons
              name={isActive ? tab.icon : tab.iconOutline}
              size={22}
              color={color}
            />
            <Text style={[styles.label, { color, fontWeight: isActive ? '600' : '400' }]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 8,
    paddingBottom: 8,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  label: {
    fontSize: 12,
  },
});
