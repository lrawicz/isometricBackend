import { Router, Request, Response } from "express";
import { getOrCreateMap } from "@src/lib/state.js";
import { makeInitialState, tick } from "@src/lib/boatEngine.js";

export const mapRouter = Router();

mapRouter.get("/:mapId", (_req: Request, res: Response) => {
  const { mapId } = _req.params;

  // Crea el mapa si no existe y recupera su estado
  const state = getOrCreateMap(mapId, makeInitialState);

  // Avanza un “tick”: intenta mover cada barco 1 casilla
  tick(state);

  res.json({ mapId, boats: state.boats });
});