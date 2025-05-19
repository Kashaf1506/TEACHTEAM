import "reflect-metadata";
import express from "express";
import cors from "cors";
import { AppDataSource } from "./migrations/data-source";
import applicantRouter from "./routes/applicant.routes";

const PORT = process.env.PORT || 3001;

async function startServer() {
  await AppDataSource.initialize();
  console.log("Data Source initialized");

  const app = express();
  app.use(cors());
  app.use(express.json());

  // REST Routes
  app.use("/api/applicants", applicantRouter);

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Server startup error:", err);
});
