import { Message } from '../entities/Message';

export interface AssistantRepository {
  sendMessage(content: string, history: Message[]): Promise<Message>;
  saveChatHistory(messages: Message[]): Promise<void>;
}