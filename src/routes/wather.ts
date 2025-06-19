import { weatherData } from "@src/maps/weather/weather.js";
import { Router, Request, Response } from "express";

export const climaRouter = Router();

climaRouter.get("/", (_req: Request, res: Response) => {
    //const state = world.getOrCreateMap("clima", clima_makeInitialState);
  res.json({...weatherData.getWeather(), testing:"ASD"})
})