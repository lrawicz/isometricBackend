import { Router, Request, Response } from "express";
import { getOrCreateMap } from "../lib/state.js";
import { makeInitialState, tick } from "../lib/boats/boatEngine.js";

export const mapRouter = Router();

mapRouter.get("/boats01", (_req: Request, res: Response) => {
  const mapId  = "boats01"

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, dynamicObjects: state.dynamicObjects });
});
mapRouter.get("/boats02", (_req: Request, res: Response) => {
  const mapId  = "boats02";
  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, dynamicObjects: state.dynamicObjects });
});
mapRouter.get("/carbon", (_req: Request, res: Response) => {
  const mapId = "carbon";

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, dynamicObjects: {} });
});
mapRouter.get("/casita", (_req: Request, res: Response) => {
  const mapId  = "casita";

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, dynamicObjects: {} });
});
mapRouter.get("/containers", (_req: Request, res: Response) => {
  const mapId  = "containers";

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, dynamicObjects: {} });
});
mapRouter.get("/parking", (_req: Request, res: Response) => {
  const mapId  = "parking";

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, dynamicObjects: {} });
});
mapRouter.get("/wood", (_req: Request, res: Response) => {
  const mapId  = "wood";

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, dynamicObjects: {} });
});