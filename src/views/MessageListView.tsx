import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  SafeAreaView, StatusBar, StyleSheet,
} from 'react-native';
import { Directory } from '../models/DirectoryModel';
import { getMessages } from '../controllers/DirectoryController';

interface Props {
  directory: Directory;
  onBack: () => void;
}

export default function MessageListView({ directory, onBack }: Props) {
  const messages = getMessages(directory.id);

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="dark-content" />
      <View style={s.header}>
        <TouchableOpacity onPress={onBack} style={s.backBtn}>
          <Text style={[s.backText, { color: directory.color }]}>← Back</Text>
        </TouchableOpacity>
        <View style={[s.iconCircle, { backgroundColor: directory.color }]}>
          <Text style={{ fontSize: 20 }}>{directory.icon}</Text>
        </View>
        <View>
          <Text style={s.dirName}>{directory.name}</Text>
          <Text style={s.dirCount}>{messages.length} messages</Text>
        </View>
      </View>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={s.list}
        ListEmptyComponent={<Text style={s.empty}>No messages</Text>}
        renderItem={({ item }) => (
          <View style={s.card}>
            <View style={s.cardHeader}>
              <View style={[s.senderBadge, { backgroundColor: directory.color + '18' }]}>
                <Text style={[s.sender, { color: directory.color }]}>{item.sender}</Text>
              </View>
              <Text style={s.timestamp}>{item.timestamp}</Text>
            </View>
            <Text style={s.msgText}>{item.text}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0',
  },
  backBtn: { paddingRight: 4 },
  backText: { fontSize: 16, fontWeight: '500' },
  iconCircle: {
    width: 40, height: 40, borderRadius: 20,
    justifyContent: 'center', alignItems: 'center',
  },
  dirName: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  dirCount: { fontSize: 12, color: '#999', marginTop: 1 },
  list: { padding: 16 },
  card: {
    backgroundColor: '#fff', borderRadius: 12, padding: 14,
    marginBottom: 10, borderWidth: 1, borderColor: '#EBEBEB',
  },
  cardHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 8,
  },
  senderBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8 },
  sender: { fontSize: 12, fontWeight: '600' },
  timestamp: { fontSize: 11, color: '#ABABAB' },
  msgText: { fontSize: 15, color: '#333', lineHeight: 21 },
  empty: { textAlign: 'center', color: '#999', marginTop: 60, fontSize: 15 },
});