import express from "express";
import { Pool } from "pg";

const app = express();
const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 2000,
});

// without this, a dropped idle connection crashes the app
db.on("error", (err) => console.error("db pool error", err));

app.get("/health", async (_req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ status: "ok", db: "up" });
  } catch (err) {
    console.error(err);
    res.status(503).json({ status: "error", db: "down" });
  }
});

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`auth listening on ${port}`));