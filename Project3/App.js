import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import ChatsListScreen from './src/components/ChatsListScreen';
import ChatDetailScreen from './src/components/ChatDetailScreen';
import NewChatModal from './src/components/NewChatModal';
import { INITIAL_CHATS, formatCurrentTime } from './src/data/mockChats';

const AVATAR_COLORS = ['#149E48', '#0EA5E9', '#8B5CF6', '#F59E0B', '#EC4899'];

export default function App() {
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [selectedChatId, setSelectedChatId] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [typingChatId, setTypingChatId] = useState(null);
  const [newChatVisible, setNewChatVisible] = useState(false);

  const activeChat = chats.find((c) => c.id === selectedChatId) || null;

  function handleSelectChat(chatId) {
    setSelectedChatId(chatId);
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c))
    );
  }

  function handleSendMessage(text) {
    if (!selectedChatId) return;
    const nowTime = formatCurrentTime();
    const targetChatId = selectedChatId;

    const newMessage = {
      id: `msg-${Date.now()}`,
      text,
      time: nowTime,
      isMe: true,
    };

    setChats((prev) =>
      prev.map((c) =>
        c.id === targetChatId
          ? {
              ...c,
              lastTime: nowTime,
              messages: [...c.messages, newMessage],
            }
          : c
      )
    );

    const targetChat = chats.find((c) => c.id === targetChatId);
    const pool = targetChat?.autoReplies || ['Got it! Thanks for the message.'];
    const replyText = pool[Math.floor(Math.random() * pool.length)];

    setTypingChatId(targetChatId);
    setTimeout(() => {
      const replyTime = formatCurrentTime();
      const replyMsg = {
        id: `msg-${Date.now() + 1}`,
        text: replyText,
        time: replyTime,
        isMe: false,
      };

      setChats((prev) =>
        prev.map((c) =>
          c.id === targetChatId
            ? {
                ...c,
                lastTime: replyTime,
                messages: [...c.messages, replyMsg],
              }
            : c
        )
      );
      setTypingChatId((curr) => (curr === targetChatId ? null : curr));
    }, 1050);
  }

  function handleDeleteMessage(messageId) {
    setChats((prev) =>
      prev.map((c) =>
        c.id === selectedChatId
          ? { ...c, messages: c.messages.filter((m) => m.id !== messageId) }
          : c
      )
    );
  }

  function handleToggleFavorite(chatId) {
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId ? { ...c, isFavorite: !c.isFavorite } : c
      )
    );
  }

  function handleClearMessages(chatId) {
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, messages: [] } : c))
    );
  }

  function handleCreateChat(name, firstMessage) {
    const nowTime = formatCurrentTime();
    const newId = `chat-${Date.now()}`;
    const color = AVATAR_COLORS[chats.length % AVATAR_COLORS.length];

    const newChat = {
      id: newId,
      name,
      avatar: null,
      color,
      online: true,
      lastSeen: 'Online',
      lastTime: nowTime,
      unreadCount: 0,
      isFavorite: false,
      messages: firstMessage
        ? [{ id: `msg-${Date.now()}`, text: firstMessage, time: nowTime, isMe: true }]
        : [],
      autoReplies: [
        'Hi! Nice to connect with you.',
        'Sure, sounds good!',
        'Let me know if you need anything else.',
      ],
    };

    setChats((prev) => [newChat, ...prev]);
    setNewChatVisible(false);
    setSelectedChatId(newId);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <StatusBar style="dark" />

        {activeChat ? (
          <ChatDetailScreen
            chat={activeChat}
            isTyping={typingChatId === activeChat.id}
            onBack={() => setSelectedChatId(null)}
            onSendMessage={handleSendMessage}
            onDeleteMessage={handleDeleteMessage}
            onToggleFavorite={handleToggleFavorite}
            onClearMessages={handleClearMessages}
          />
        ) : (
          <View style={styles.mainShell}>
            <ChatsListScreen
              chats={chats}
              searchQuery={searchQuery}
              onChangeSearch={setSearchQuery}
              activeFilter={activeFilter}
              onChangeFilter={setActiveFilter}
              onSelectChat={handleSelectChat}
              onOpenNewChat={() => setNewChatVisible(true)}
            />
          </View>
        )}

        <NewChatModal
          visible={newChatVisible}
          onClose={() => setNewChatVisible(false)}
          onCreateChat={handleCreateChat}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mainShell: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
