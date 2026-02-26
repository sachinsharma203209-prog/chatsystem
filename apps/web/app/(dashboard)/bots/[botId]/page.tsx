import { BotForm } from "../../../../components/forms/BotForm";

export default function BotDetailPage({ params }: { params: { botId: string } }) {
  return (
    <main className="grid">
      <h2>Bot details: {params.botId}</h2>
      <BotForm />
    </main>
  );
}
