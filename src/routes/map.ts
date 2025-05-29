import { Router, Request, Response } from "express";
import { getOrCreateMap } from "@src/lib/state";
import { makeInitialState, tick } from "@src/lib/boatEngine";

export const mapRouter = Router();

mapRouter.get("/boats01Map", (_req: Request, res: Response) => {
  const mapId  = "boats01"

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, boats: state.boats });
});
mapRouter.get("/boats02Map", (_req: Request, res: Response) => {
  const mapId  = "boats02";
  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, boats: state.boats });
});
mapRouter.get("/carbonMap", (_req: Request, res: Response) => {
  const mapId = "carbon";

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, boats: state.boats });
});
mapRouter.get("/casitaMap", (_req: Request, res: Response) => {
  const mapId  = "casita";

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, boats: state.boats });
});
mapRouter.get("/containersMap", (_req: Request, res: Response) => {
  const mapId  = "containers";

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, boats: state.boats });
});
mapRouter.get("/parkingMap", (_req: Request, res: Response) => {
  const mapId  = "parking";

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, boats: state.boats });
});
mapRouter.get("/woodMap", (_req: Request, res: Response) => {
  const mapId  = "wood";

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, boats: state.boats });
});