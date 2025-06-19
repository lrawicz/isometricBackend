import 'module-alias/register.js'; // Importante: debe estar al principio y con .js

import dotenv from 'dotenv';
import express from "express";
import cors, { CorsOptions } from "cors";
import { world } from '@src/maps/world.js';
import { mapRouter } from './routes/map.js';
import { climaRouter } from './routes/wather.js';
import { weatherData } from './maps/weather/weather.js';

// Carga las variables de entorno desde .env al inicio de la aplicación
dotenv.config();

const allowedOrigins = [
  "http://localhost:5173",// Vite dev
  "http://127.0.0.1:5173",// Vite dev
];
// producción
if(process.env.PROD_FRONTEND_URL) allowedOrigins.push(process.env.PROD_FRONTEND_URL)
  const corsOptionsAll: CorsOptions = {
    origin: "*", // Permite cualquier origen explícitamente con '*'
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  };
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
app.use(cors(corsOptionsAll));
app.use(express.json());
app.use("/map", mapRouter);
app.use("/clima",climaRouter)
world.allMovement()

weatherData.changeWeather() //fist time
world.changeWeather()
app.listen(PORT, () => {
  console.log("allowOrigins:")
  console.log(allowedOrigins)
  console.log(`🚀 API viva en http://localhost:${PORT}`);
});
