export async function sendWidgetMessage(botId: string, content: string) {
  const response = await fetch(`/api/widget/${botId}/message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content })
  });
  return response.json();
}
