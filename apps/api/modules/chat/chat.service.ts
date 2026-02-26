export class ChatService {
  createMessage(input: { botId: string; text: string }) {
    return { id: "msg_001", ...input, createdAt: new Date().toISOString() };
  }
}
