import { useEffect, useMemo, useState } from "react";
import { api, daysTogether, type Moment, type Profile } from "./api";

function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

const today = new Date().toISOString().slice(0, 10);

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [moments, setMoments] = useState<Moment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(today);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  async function refresh() {
    const [p, m] = await Promise.all([api.getProfile(), api.getMoments()]);
    setProfile(p);
    setMoments(m);
  }

  useEffect(() => {
    refresh()
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const days = useMemo(
    () => (profile ? daysTogether(profile.anniversary) : 0),
    [profile],
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    setError(null);
    try {
      await api.addMoment({ title, date, note });
      setTitle("");
      setNote("");
      setDate(today);
      await refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setError(null);
    try {
      await api.deleteMoment(id);
      setMoments((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">our shared timeline</p>
        <h1>
          {profile ? (
            <>
              {profile.partnerA} <span className="amp">&amp;</span> {profile.partnerB}
            </>
          ) : (
            "relationship"
          )}
        </h1>
        {profile && (
          <p className="counter">
            <strong>{days.toLocaleString()}</strong> days together · since{" "}
            {formatDate(profile.anniversary)}
          </p>
        )}
      </header>

      <main className="content">
        <section className="card form-card">
          <h2>Add a moment</h2>
          <form onSubmit={handleSubmit}>
            <label>
              Title
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Weekend in the mountains"
                required
              />
            </label>
            <label>
              Date
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </label>
            <label>
              Note
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What made it special?"
                rows={3}
              />
            </label>
            <button type="submit" disabled={saving || !title.trim()}>
              {saving ? "Saving…" : "Add moment"}
            </button>
          </form>
        </section>

        <section className="timeline">
          <h2>Timeline</h2>
          {loading && <p className="muted">Loading your moments…</p>}
          {error && <p className="error">{error}</p>}
          {!loading && moments.length === 0 && (
            <p className="muted">No moments yet — add your first one.</p>
          )}
          <ul>
            {moments.map((m) => (
              <li key={m.id} className="card moment">
                <div className="moment-body">
                  <p className="moment-date">{formatDate(m.date)}</p>
                  <h3>{m.title}</h3>
                  {m.note && <p className="moment-note">{m.note}</p>}
                </div>
                <button
                  className="delete"
                  aria-label={`Delete ${m.title}`}
                  onClick={() => handleDelete(m.id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
