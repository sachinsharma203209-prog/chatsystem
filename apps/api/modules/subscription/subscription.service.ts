export type Subscription = {
  plan: "Starter" | "Growth" | "Scale";
  seats: number;
  renewsAt: string;
  status: "active" | "past_due";
};

export class SubscriptionService {
  getCurrent(workspaceId: string): Subscription & { workspaceId: string } {
    return {
      workspaceId,
      plan: "Growth",
      seats: 8,
      renewsAt: "2026-08-30",
      status: "active"
    };
  }
}
