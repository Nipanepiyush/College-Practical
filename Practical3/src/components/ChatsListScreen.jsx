import React from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';

export default function ChatsListScreen({
  chats,
  searchQuery,
  onChangeSearch,
  activeFilter,
  onChangeFilter,
  onSelectChat,
  onOpenNewChat,
}) {
  const unreadTotal = chats.filter((c) => c.unreadCount > 0).length;
  const favoritesTotal = chats.filter((c) => c.isFavorite).length;

  const filteredChats = chats.filter((chat) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      chat.name.toLowerCase().includes(q) ||
      chat.messages.some((m) => m.text.toLowerCase().includes(q));

    if (!matchesSearch) return false;
    if (activeFilter === 'unread') return chat.unreadCount > 0;
    if (activeFilter === 'favorites') return chat.isFavorite;
    return true;
  });

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'unread', label: `Unread ${unreadTotal}` },
    { key: 'favorites', label: `Favorites ${favoritesTotal}` },
  ];

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chats</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={onOpenNewChat}
          activeOpacity={0.8}
          accessibilityLabel="Start new chat"
        >
          <Ionicons name="add" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color="#9CA3AF" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={onChangeSearch}
          clearButtonMode="while-editing"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => onChangeSearch('')}>
            <Ionicons name="close-circle" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filter Chips */}
      <View style={styles.chipsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {filters.map((chip) => {
            const isSelected = activeFilter === chip.key;
            return (
              <TouchableOpacity
                key={chip.key}
                style={[styles.chip, isSelected && styles.chipActive]}
                onPress={() => onChangeFilter(chip.key)}
                activeOpacity={0.75}
              >
                <Text
                  style={[styles.chipText, isSelected && styles.chipTextActive]}
                >
                  {chip.label}
                </Text>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            style={styles.chip}
            onPress={onOpenNewChat}
            accessibilityLabel="Add new conversation"
          >
            <Ionicons name="add" size={16} color="#4B5563" />
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Conversations List */}
      <FlatList
        data={filteredChats}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="chatbubbles-outline" size={42} color="#D1D5DB" />
            <Text style={styles.emptyText}>No chats match your filter</Text>
          </View>
        }
        renderItem={({ item }) => {
          const lastMsg = item.messages[item.messages.length - 1];
          const previewText = lastMsg ? lastMsg.text : 'No messages yet';

          return (
            <TouchableOpacity
              style={styles.chatRow}
              onPress={() => onSelectChat(item.id)}
              activeOpacity={0.7}
            >
              <Avatar uri={item.avatar} name={item.name} size={50} bgColor={item.color} />

              <View style={styles.rowCenter}>
                <Text style={styles.contactName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.lastMessage} numberOfLines={1}>
                  {lastMsg?.isMe ? `You: ${previewText}` : previewText}
                </Text>
              </View>

              <View style={styles.rowRight}>
                <Text style={styles.timeText}>{item.lastTime}</Text>
                {item.unreadCount > 0 ? (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unreadCount}</Text>
                  </View>
                ) : (
                  <View style={styles.badgeSpacer} />
                )}
              </View>
            </TouchableOpacity>
          );
        }}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  addBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#149E48',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    marginHorizontal: 18,
    paddingHorizontal: 14,
    height: 42,
    borderRadius: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
  },
  chipsWrapper: {
    marginTop: 14,
    marginBottom: 8,
  },
  chipsRow: {
    paddingHorizontal: 18,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: '#DCFCE7',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#4B5563',
  },
  chipTextActive: {
    color: '#15803D',
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 12,
  },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 13,
  },
  rowCenter: {
    flex: 1,
    gap: 3,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  lastMessage: {
    fontSize: 14,
    color: '#6B7280',
  },
  rowRight: {
    alignItems: 'flex-end',
    gap: 6,
  },
  timeText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#149E48',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  badgeSpacer: {
    height: 22,
  },
  emptyBox: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 10,
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: 15,
  },
});
