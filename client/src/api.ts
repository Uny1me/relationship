export interface Moment {
  id: string;
  title: string;
  date: string;
  note: string;
  createdAt: string;
}

export interface Profile {
  partnerA: string;
  partnerB: string;
  anniversary: string;
}

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error((body as { error?: string }).error ?? `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getProfile: () => fetch("/api/profile").then(json<Profile>),
  getMoments: () => fetch("/api/moments").then(json<Moment[]>),
  addMoment: (input: { title: string; date: string; note: string }) =>
    fetch("/api/moments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }).then(json<Moment>),
  deleteMoment: async (id: string) => {
    const res = await fetch(`/api/moments/${id}`, { method: "DELETE" });
    if (!res.ok && res.status !== 204) throw new Error(`Delete failed (${res.status})`);
  },
};

export function daysTogether(anniversary: string, now: Date = new Date()): number {
  const start = new Date(`${anniversary}T00:00:00Z`);
  if (Number.isNaN(start.getTime())) return 0;
  const startUtc = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
  const nowUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.max(0, Math.floor((nowUtc - startUtc) / 86_400_000));
}
