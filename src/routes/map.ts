import { Router, Request, Response } from "express";
import { getOrCreateMap } from "../lib/state.js";
import { tick } from "@src/lib/tools/spaceInMap.js";
import { boat01_MAP_limits, boat02_MAP_limits } from "@src/lib/maps/boats/config/map.config.js";
import { boats01_makeInitialState,boats02_makeInitialState } from "@src/lib/maps/boats/boatGenerator.js";

export const mapRouter = Router();

mapRouter.get("/boats01", (_req: Request, res: Response) => {
  const mapId  = "boats01"
  //crea el mapa y mueve los objectos usando tick
  const state = getOrCreateMap(mapId, boats01_makeInitialState);
  tick(state,boat01_MAP_limits);

  res.json({ mapId, dynamicObjects: state.dynamicObjects });
});
mapRouter.get("/boats02", (_req: Request, res: Response) => {
  const mapId  = "boats02";
  //crea el mapa y mueve los objectos usando tick
  const state = getOrCreateMap(mapId, boats02_makeInitialState);
  tick(state,boat02_MAP_limits);

  res.json({ mapId, dynamicObjects: state.dynamicObjects });
});
mapRouter.get("/carbon", (_req: Request, res: Response) => {
  const mapId = "carbon";
  // TO-DO
  res.json({ mapId, dynamicObjects: {} });
});
mapRouter.get("/casita", (_req: Request, res: Response) => {
  const mapId  = "casita";
  // TO-DO
  res.json({ mapId, dynamicObjects: {} });
});
mapRouter.get("/containers", (_req: Request, res: Response) => {
  const mapId  = "containers";
  // TO-DO
  res.json({ mapId, dynamicObjects: {} });
});
mapRouter.get("/parking", (_req: Request, res: Response) => {
  const mapId  = "parking";
  // TO-DO
  res.json({ mapId, dynamicObjects: {} });
});
mapRouter.get("/wood", (_req: Request, res: Response) => {
  const mapId  = "wood";
  // TO-DO
  res.json({ mapId, dynamicObjects: {} });
});