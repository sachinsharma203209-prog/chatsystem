import { ChatPanel } from "../../../components/chat/ChatPanel";
import { BotCard } from "../../../components/dashboard/BotCard";
import { SubscriptionCard } from "../../../components/dashboard/SubscriptionCard";

export default function BotsPage() {
  return (
    <section className="grid" style={{ gridTemplateColumns: "2fr 1fr" }}>
      <div className="grid">
        <BotCard id="bot_support" name="Support Assistant" />
        <BotCard id="bot_sales" name="Sales Concierge" status="paused" />
        <ChatPanel />
      </div>
      <SubscriptionCard plan="Growth" seats={8} renewsAt="Aug 30, 2026" />
    </section>
  );
}
