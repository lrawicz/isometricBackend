import { Router, Request, Response } from "express";

export const climaRouter = Router();

climaRouter.get("/", (_req: Request, res: Response) => {
    //const state = world.getOrCreateMap("clima", clima_makeInitialState);
  res.json({ 
        mar: {
            oleaje: "0.8 metros",         // en metros
            tempAgua: "18.3 °C",      // en °C
            salinidad: "36.5 PSU",     // en PSU (unidades prácticas de salinidad)
            turbidez: "4.2 NTU"        // en NTU (Unidades Nefelométricas de Turbidez)
          },
          clima: {
            temp: "21.7 °C",          // en °C
            hum: "63 %",             // en % de humedad relativa
            viento: {
              velocidad: "12.4 km/h",   // en km/h
              direccion: "NE"    // dirección cardinal
            },
            CO2: "420 ppm"             // en ppm (partes por millón)
          }
        }
    )
})