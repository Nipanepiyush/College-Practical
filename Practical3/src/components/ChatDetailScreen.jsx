import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';

const QUICK_EXTRAS = ['👍', '🎉', '❤️', '☕', '🚀'];

export default function ChatDetailScreen({
  chat,
  isTyping,
  onBack,
  onSendMessage,
  onDeleteMessage,
  onToggleFavorite,
  onClearMessages,
  onStartCall,
}) {
  const [draft, setDraft] = useState('');
  const [showExtras, setShowExtras] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const flatListRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 80);
    return () => clearTimeout(timer);
  }, [chat.messages.length, isTyping]);

  function handleSend() {
    const clean = draft.trim();
    if (!clean) return;
    onSendMessage(clean);
    setDraft('');
    setShowExtras(false);
  }

  function handleLongPressMessage(msg) {
    Alert.alert('Message Options', msg.text, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => onDeleteMessage(msg.id),
      },
    ]);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}
    >
      {/* Top Chat Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={onBack}
            accessibilityLabel="Back to chats"
          >
            <Ionicons name="chevron-back" size={24} color="#111827" />
          </TouchableOpacity>

          <Avatar uri={chat.avatar} name={chat.name} size={38} bgColor={chat.color} />

          <View style={styles.headerMeta}>
            <Text style={styles.contactName} numberOfLines={1}>
              {chat.name}
            </Text>
            <Text
              style={[
                styles.statusText,
                (isTyping || chat.online) && styles.statusOnline,
              ]}
            >
              {isTyping ? 'typing...' : chat.online ? 'Online' : chat.lastSeen}
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.headerIconBtn}
            onPress={() => onStartCall(chat)}
            accessibilityLabel="Call contact"
          >
            <Ionicons name="call-outline" size={21} color="#111827" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.headerIconBtn}
            onPress={() => setShowMenu((prev) => !prev)}
            accessibilityLabel="More options"
          >
            <Ionicons name="ellipsis-vertical" size={20} color="#111827" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Dropdown Menu */}
      {showMenu && (
        <View style={styles.dropdownMenu}>
          <TouchableOpacity
            style={styles.dropdownItem}
            onPress={() => {
              onToggleFavorite(chat.id);
              setShowMenu(false);
            }}
          >
            <Text style={styles.dropdownText}>
              {chat.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.dropdownItem}
            onPress={() => {
              onClearMessages(chat.id);
              setShowMenu(false);
            }}
          >
            <Text style={[styles.dropdownText, { color: '#DC2626' }]}>
              Clear Chat
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Messages Stream */}
      <FlatList
        ref={flatListRef}
        data={chat.messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.datePillWrap}>
            <View style={styles.datePill}>
              <Text style={styles.datePillText}>Today</Text>
            </View>
          </View>
        }
        ListFooterComponent={
          isTyping ? (
            <View style={[styles.bubbleGroup, styles.bubbleGroupLeft]}>
              <View style={[styles.bubble, styles.incomingBubble]}>
                <Text style={styles.typingDots}>•••</Text>
              </View>
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubbleGroup,
              item.isMe ? styles.bubbleGroupRight : styles.bubbleGroupLeft,
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.85}
              onLongPress={() => handleLongPressMessage(item)}
              style={[
                styles.bubble,
                item.isMe ? styles.outgoingBubble : styles.incomingBubble,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  item.isMe ? styles.outgoingText : styles.incomingText,
                ]}
              >
                {item.text}
              </Text>
            </TouchableOpacity>
            <Text
              style={[
                styles.msgTime,
                item.isMe ? styles.msgTimeRight : styles.msgTimeLeft,
              ]}
            >
              {item.time}
            </Text>
          </View>
        )}
      />

      {/* Quick Emoji / Attachment Tray */}
      {showExtras && (
        <View style={styles.extrasTray}>
          {QUICK_EXTRAS.map((emoji) => (
            <TouchableOpacity
              key={emoji}
              style={styles.extraBtn}
              onPress={() => setDraft((prev) => prev + emoji)}
            >
              <Text style={styles.extraEmoji}>{emoji}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={styles.attachPill}
            onPress={() => {
              onSendMessage('📎 Project_Notes.pdf');
              setShowExtras(false);
            }}
          >
            <Ionicons name="document-attach-outline" size={16} color="#15803D" />
            <Text style={styles.attachText}>Send File</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Bottom Input Bar */}
      <View style={styles.inputBar}>
        <TouchableOpacity
          style={styles.plusBtn}
          onPress={() => setShowExtras((prev) => !prev)}
          accessibilityLabel="Add attachment or emoji"
        >
          <Ionicons
            name={showExtras ? 'close' : 'add'}
            size={24}
            color="#374151"
          />
        </TouchableOpacity>

        <View style={styles.inputPill}>
          <TextInput
            style={styles.textInput}
            placeholder="Message"
            placeholderTextColor="#9CA3AF"
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={handleSend}
            returnKeyType="send"
          />
          <TouchableOpacity
            onPress={() => setDraft((prev) => prev + ' 🎤')}
            accessibilityLabel="Voice note"
          >
            <Ionicons name="mic-outline" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {draft.trim().length > 0 ? (
          <TouchableOpacity
            style={styles.sendBtn}
            onPress={handleSend}
            accessibilityLabel="Send message"
          >
            <Ionicons name="send" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.cameraBtn}
            onPress={() => onSendMessage('📷 Photo shared')}
            accessibilityLabel="Send photo"
          >
            <Ionicons name="camera-outline" size={23} color="#374151" />
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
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
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  backBtn: {
    padding: 4,
  },
  headerMeta: {
    flex: 1,
    marginLeft: 2,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  statusText: {
    fontSize: 12,
    color: '#6B7280',
  },
  statusOnline: {
    color: '#149E48',
    fontWeight: '500',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerIconBtn: {
    padding: 8,
  },
  dropdownMenu: {
    position: 'absolute',
    top: 56,
    right: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 4,
    zIndex: 20,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  dropdownText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  messagesContent: {
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  datePillWrap: {
    alignItems: 'center',
    marginVertical: 14,
  },
  datePill: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 12,
  },
  datePillText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  bubbleGroup: {
    marginBottom: 12,
    maxWidth: '78%',
  },
  bubbleGroupLeft: {
    alignSelf: 'flex-start',
  },
  bubbleGroupRight: {
    alignSelf: 'flex-end',
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },
  incomingBubble: {
    backgroundColor: '#EFF1F5',
    borderTopLeftRadius: 4,
  },
  outgoingBubble: {
    backgroundColor: '#149E48',
    borderTopRightRadius: 4,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
  },
  incomingText: {
    color: '#111827',
  },
  outgoingText: {
    color: '#FFFFFF',
  },
  typingDots: {
    color: '#6B7280',
    fontSize: 16,
    letterSpacing: 2,
  },
  msgTime: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 4,
  },
  msgTimeLeft: {
    alignSelf: 'flex-start',
  },
  msgTimeRight: {
    alignSelf: 'flex-end',
  },
  extrasTray: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#F9FAFB',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    gap: 8,
  },
  extraBtn: {
    padding: 4,
  },
  extraEmoji: {
    fontSize: 20,
  },
  attachPill: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },
  attachText: {
    color: '#15803D',
    fontSize: 12,
    fontWeight: '600',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
    gap: 8,
  },
  plusBtn: {
    padding: 4,
  },
  inputPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 22,
    paddingHorizontal: 14,
    height: 42,
    gap: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
  },
  cameraBtn: {
    padding: 6,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#149E48',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
