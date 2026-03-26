import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Send } from 'lucide-react-native';

import colors from '../../constants/colors';
import fonts from '../../constants/fonts';
import { sendMessage } from '../../redux/slices/chatSlice';

const ChatThreadScreen = ({ route }) => {
  const dispatch = useDispatch();
  const [input, setInput] = useState('');
  const { threadId } = route.params || {};

  const thread = useSelector((state) => state.chat.threads.find((item) => item.id === threadId));

  const messages = useMemo(() => {
    if (!thread) {
      return [];
    }
    return [...thread.messages].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  }, [thread]);

  const onSend = () => {
    if (!input.trim() || !thread) {
      return;
    }
    dispatch(sendMessage({ threadId: thread.id, text: input }));
    setInput('');
  };

  if (!thread) {
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyText}>Conversation not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesContent}
        renderItem={({ item }) => (
          <View style={[styles.messageBubble, item.isMine ? styles.myBubble : styles.theirBubble]}>
            <Text style={[styles.messageText, item.isMine && styles.myMessageText]}>{item.text}</Text>
            <Text style={[styles.timeText, item.isMine && styles.myTimeText]}>
              {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>
        )}
      />

      <View style={styles.inputWrap}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Type a message"
          placeholderTextColor={colors.textSecondary}
          style={styles.input}
        />
        <TouchableOpacity style={styles.sendButton} onPress={onSend}>
          <Send size={16} color={colors.textLight} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  messagesContent: {
    padding: 14,
  },
  messageBubble: {
    maxWidth: '82%',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
  },
  myBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
  },
  theirBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  messageText: {
    color: colors.text,
    fontSize: fonts.sizes.base,
    lineHeight: 18,
  },
  myMessageText: {
    color: colors.textLight,
  },
  timeText: {
    marginTop: 4,
    fontSize: 10,
    color: colors.textSecondary,
  },
  myTimeText: {
    color: '#e9f5e9',
  },
  inputWrap: {
    borderTopWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.secondary,
    paddingHorizontal: 10,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.text,
    fontSize: fonts.sizes.base,
    backgroundColor: colors.card,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  emptyText: {
    color: colors.textSecondary,
  },
});

export default ChatThreadScreen;
