import React, { useState } from 'react';
import { Directory } from './src/models/DirectoryModel';
import DirectoryListView from './src/views/DirectoryListView';
import MessageListView from './src/views/MessageListView';

export default function App() {
  const [selected, setSelected] = useState<Directory | null>(null);

  return selected
    ? <MessageListView directory={selected} onBack={() => setSelected(null)} />
    : <DirectoryListView onSelect={setSelected} />;
}