import { AssistantRepository } from '../domain/repositories/AssistantRepository';
import { Message } from '../domain/entities/Message';

export class SendMessageUseCase {
  constructor(private assistantRepository: AssistantRepository) {}

  async execute(content: string, history: Message[]): Promise<Message> {
    if (!content.trim()) {
      throw new Error('El mensaje médico no puede estar vacío.');
    }

    // Aquí podrías meter reglas de negocio pre-envío (ej. sanitizar texto)
    return await this.assistantRepository.sendMessage(content, history);
  }
}