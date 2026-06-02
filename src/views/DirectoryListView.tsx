import React from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  SafeAreaView, StatusBar, StyleSheet,
} from 'react-native';
import { Directory } from '../models/DirectoryModel';
import { getAllDirectories, getMessageCount } from '../controllers/DirectoryController';

interface Props {
  onSelect: (dir: Directory) => void;
}

export default function DirectoryListView({ onSelect }: Props) {
  const data = getAllDirectories();

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="dark-content" />
      <View style={s.header}>
        <Text style={s.title}>Messages</Text>
        <Text style={s.subtitle}>Select a directory</Text>
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={s.row}
        contentContainerStyle={s.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[s.card, { borderTopColor: item.color }]}
            onPress={() => onSelect(item)}
            activeOpacity={0.7}
          >
            <View style={[s.iconCircle, { backgroundColor: item.color }]}>
              <Text style={s.icon}>{item.icon}</Text>
            </View>
            <Text style={s.name}>{item.name}</Text>
            <Text style={s.count}>{getMessageCount(item.id)} messages</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12,
    backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0',
  },
  title: { fontSize: 26, fontWeight: '700', color: '#1A1A1A' },
  subtitle: { fontSize: 13, color: '#888', marginTop: 2 },
  list: { padding: 12 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
 card: {
    width: '48%', backgroundColor: '#fff', borderRadius: 14,
    padding: 20, alignItems: 'center',      
    borderTopWidth: 3,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, shadowRadius: 4, elevation: 2,
  },
  iconCircle: {
    width: 68, height: 68, borderRadius: 34,  
    justifyContent: 'center', alignItems: 'center', marginBottom: 12,
  },
  icon: { fontSize: 32 },                   
  name: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', marginBottom: 4 },
  count: { fontSize: 12, color: '#999' },
});