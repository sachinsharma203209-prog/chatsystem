export class BotService {
  list(workspaceId: string) {
    return [{ id: "bot_001", workspaceId, name: "Support Assistant" }];
  }
}
