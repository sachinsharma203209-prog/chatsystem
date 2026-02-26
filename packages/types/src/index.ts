export type Workspace = { id: string; name: string };
export type Bot = { id: string; workspaceId: string; name: string };
export type ChatMessage = { id: string; botId: string; text: string; createdAt: string };
export type SubscriptionPlan = "Starter" | "Growth" | "Scale";
export type WorkspaceSubscription = {
  workspaceId: string;
  plan: SubscriptionPlan;
  seats: number;
  renewsAt: string;
  status: "active" | "past_due";
};
