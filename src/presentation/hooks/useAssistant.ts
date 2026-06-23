import { useState } from 'react';
import { Message } from '../../core/domain/entities/Message';
import { SendMessageUseCase } from '../../core/usecases/SendMessageUseCase';
import { SupabaseAssistantRepository } from '../../core/infrastructure/repositories/SupabaseAssistantRepository';

// Instanciamos las dependencias
const repository = new SupabaseAssistantRepository();
const sendMessageUseCase = new SendMessageUseCase(repository);

export function useAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text: string) => {
    setLoading(true);
    try {
      const userMsg: Message = { id: Math.random().toString(), role: 'user', content: text, createdAt: new Date() };
      const updatedHistory = [...messages, userMsg];
      setMessages(updatedHistory);

      const response = await sendMessageUseCase.execute(text, updatedHistory);
      setMessages(prev => [...prev, response]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return { messages, loading, handleSend };
}