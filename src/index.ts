import 'module-alias/register';
import express from "express";
import { mapRouter } from "./routes/map";
import cors, { CorsOptions } from "cors";

const allowedOrigins = [
  "http://localhost:5173",         // Vite dev
  "http://127.0.0.1:5173",
  "https://mi-frontend.com"        // producción
];
const corsOptions: CorsOptions = {
  origin: (origin, cb) => {
    // peticiones desde Postman/cURL traen origin === undefined
    if (!origin || allowedOrigins.includes(origin)) {
      return cb(null, true);
    }
    return cb(new Error("Origen no permitido por CORS"));
  },

  /* Si necesitas enviar cookies o usar auth headers: */
  credentials: true,

  /* Métodos / cabeceras extras que tu front envía: */
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

const PORT = process.env.PORT ?? 3000;
const app = express();
app.use(cors(corsOptions));
app.use(express.json());
app.use("/map", mapRouter);

app.listen(PORT, () => {
  console.log(`🚀 API viva en http://localhost:${PORT}`);
});
