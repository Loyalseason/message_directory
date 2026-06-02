import { Directory, Message, directories } from '../models/DirectoryModel';

export const getAllDirectories = (): Directory[] => directories;

export const getDirectoryById = (id: string): Directory | undefined =>
  directories.find((d) => d.id === id);

export const getMessages = (directoryId: string): Message[] =>
  getDirectoryById(directoryId)?.messages ?? [];

export const getMessageCount = (directoryId: string): number =>
  getMessages(directoryId).length;