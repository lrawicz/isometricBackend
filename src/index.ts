import 'module-alias/register';
import express from "express";
import { mapRouter } from "./routes/map.js";

const PORT = process.env.PORT ?? 3000;
const app = express();

app.use(express.json());
app.use("/map", mapRouter);

app.listen(PORT, () => {
  console.log(`🚀 API viva en http://localhost:${PORT}`);
});
