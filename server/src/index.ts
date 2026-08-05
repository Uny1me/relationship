import express from "express";
import cors from "cors";
import { randomUUID } from "node:crypto";
import { readDb, writeDb, type Moment, type Profile } from "./db.js";

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "relationship-api" });
});

app.get("/api/profile", async (_req, res) => {
  const db = await readDb();
  res.json(db.profile);
});

app.put("/api/profile", async (req, res) => {
  const { partnerA, partnerB, anniversary } = req.body ?? {};
  if (
    typeof partnerA !== "string" ||
    typeof partnerB !== "string" ||
    typeof anniversary !== "string"
  ) {
    res.status(400).json({ error: "partnerA, partnerB and anniversary are required strings." });
    return;
  }
  const db = await readDb();
  const profile: Profile = {
    partnerA: partnerA.trim(),
    partnerB: partnerB.trim(),
    anniversary,
  };
  db.profile = profile;
  await writeDb(db);
  res.json(profile);
});

app.get("/api/moments", async (_req, res) => {
  const db = await readDb();
  const moments = [...db.moments].sort((a, b) => a.date.localeCompare(b.date));
  res.json(moments);
});

app.post("/api/moments", async (req, res) => {
  const { title, date, note } = req.body ?? {};
  if (typeof title !== "string" || !title.trim() || typeof date !== "string" || !date) {
    res.status(400).json({ error: "title and date are required." });
    return;
  }
  const db = await readDb();
  const moment: Moment = {
    id: randomUUID(),
    title: title.trim(),
    date,
    note: typeof note === "string" ? note.trim() : "",
    createdAt: new Date().toISOString(),
  };
  db.moments.push(moment);
  await writeDb(db);
  res.status(201).json(moment);
});

app.delete("/api/moments/:id", async (req, res) => {
  const db = await readDb();
  const before = db.moments.length;
  db.moments = db.moments.filter((m) => m.id !== req.params.id);
  if (db.moments.length === before) {
    res.status(404).json({ error: "Moment not found." });
    return;
  }
  await writeDb(db);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`relationship-api listening on http://localhost:${PORT}`);
});
