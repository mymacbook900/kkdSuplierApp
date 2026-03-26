import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { MessageSquare } from 'lucide-react-native';

import colors from '../../constants/colors';
import fonts from '../../constants/fonts';
import { markThreadRead } from '../../redux/slices/chatSlice';

const ChatScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const threads = useSelector((state) => state.chat.threads);

  const sortedThreads = [...threads].sort(
    (a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()
  );

  const onOpenThread = (thread) => {
    dispatch(markThreadRead(thread.id));
    navigation.navigate('ChatThread', { threadId: thread.id, name: thread.name });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={sortedThreads}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.threadCard} onPress={() => onOpenThread(item)}>
            <View style={styles.avatarBubble}>
              <MessageSquare size={18} color={colors.primary} />
            </View>
            <View style={styles.threadContent}>
              <View style={styles.rowBetween}>
                <Text style={styles.nameText}>{item.name}</Text>
                <Text style={styles.timeText}>{new Date(item.lastMessageAt).toLocaleDateString()}</Text>
              </View>
              <Text style={styles.roleText}>{item.role}</Text>
              <Text numberOfLines={1} style={styles.messageText}>
                {item.lastMessage}
              </Text>
            </View>
            {item.unreadCount > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>No chats yet</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: 14,
  },
  threadCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.secondary,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarBubble: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: `${colors.primary}14`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  threadContent: {
    flex: 1,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nameText: {
    color: colors.text,
    fontWeight: '800',
    fontSize: fonts.sizes.base,
  },
  roleText: {
    marginTop: 2,
    color: colors.textSecondary,
    fontSize: 11,
  },
  messageText: {
    marginTop: 5,
    color: colors.textSecondary,
    fontSize: fonts.sizes.small,
  },
  timeText: {
    color: colors.textSecondary,
    fontSize: 11,
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginLeft: 8,
  },
  unreadText: {
    color: colors.textLight,
    fontWeight: '700',
    fontSize: 11,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 90,
  },
  emptyText: {
    color: colors.textSecondary,
  },
});

export default ChatScreen;
