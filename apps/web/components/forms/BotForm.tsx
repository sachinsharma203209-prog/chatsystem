export function BotForm() {
  return (
    <form className="card" style={{ display: "grid", gap: 10 }}>
      <label>
        Bot name
        <input style={{ width: "100%", padding: 10, marginTop: 4 }} placeholder="Support Assistant" name="name" />
      </label>
      <label>
        Personality
        <input style={{ width: "100%", padding: 10, marginTop: 4 }} placeholder="Friendly and concise" name="personality" />
      </label>
      <button type="submit" className="btn primary">Save bot</button>
    </form>
  );
}
