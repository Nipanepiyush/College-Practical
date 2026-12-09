import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TABS = [
  { key: 'home', icon: 'home', iconOutline: 'home-outline', label: 'Home' },
  { key: 'search', icon: 'search', iconOutline: 'search-outline', label: 'Search' },
  { key: 'forecast', icon: 'notifications', iconOutline: 'notifications-outline', label: 'Forecast' },
  { key: 'details', icon: 'map', iconOutline: 'map-outline', label: 'Details' },
];

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.pill}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabButton}
              onPress={() => onSelectTab(tab.key)}
              accessibilityRole="button"
              accessibilityLabel={tab.label}
              activeOpacity={0.75}
            >
              <Ionicons
                name={isActive ? tab.icon : tab.iconOutline}
                size={22}
                color={isActive ? '#FFFFFF' : '#7C8499'}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    paddingTop: 6,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderRadius: 28,
    height: 62,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  tabButton: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
