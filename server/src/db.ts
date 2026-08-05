import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "..", "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

export interface Moment {
  id: string;
  title: string;
  date: string; // ISO date (YYYY-MM-DD)
  note: string;
  createdAt: string; // ISO timestamp
}

export interface Profile {
  partnerA: string;
  partnerB: string;
  anniversary: string; // ISO date (YYYY-MM-DD)
}

export interface Database {
  profile: Profile;
  moments: Moment[];
}

const seed: Database = {
  profile: {
    partnerA: "Alex",
    partnerB: "Sam",
    anniversary: "2021-06-12",
  },
  moments: [
    {
      id: "seed-1",
      title: "First date",
      date: "2021-06-12",
      note: "Coffee that turned into a six-hour walk around the city.",
      createdAt: new Date("2021-06-13T09:00:00Z").toISOString(),
    },
    {
      id: "seed-2",
      title: "Moved in together",
      date: "2022-09-01",
      note: "So many boxes, one very confused cat.",
      createdAt: new Date("2022-09-02T18:30:00Z").toISOString(),
    },
  ],
};

async function ensureFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify(seed, null, 2), "utf8");
  }
}

export async function readDb(): Promise<Database> {
  await ensureFile();
  const raw = await fs.readFile(DB_FILE, "utf8");
  return JSON.parse(raw) as Database;
}

export async function writeDb(db: Database): Promise<void> {
  await ensureFile();
  await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}
