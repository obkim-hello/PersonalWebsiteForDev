import http from "http";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json({ limit: "1mb" }));

app.get(["/", "/health", "/api/health"], (req, res) => {
  res.json({ success: true, message: "Server is healthy" });
});

app.use((req, res) => {
  res.status(404).json({ success: false, error: { message: "Not Found" } });
});

const port = Number(process.env.PORT || 5000);
const host = process.env.HOST || "0.0.0.0";

const server = http.createServer(app);

server.listen(port, host, () => {
  console.log(`Server listening on http://${host}:${port}`);
});

export default app;
