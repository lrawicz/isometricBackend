import { Router, Request, Response } from "express";
import { boats01_makeInitialState,boats02_makeInitialState } from "../maps/boats/boatsGenerator.js";
import { wood_makeInitialState } from "../maps/wood/woodGenerator.js";
import { world } from "../maps/world.js";
import { container_makeInitialState } from "../maps/containers/containersGenerator.js";

export const mapRouter = Router();

mapRouter.get("/boats01", (_req: Request, res: Response) => {
  const mapId  = "boats01"
  //crea el mapa y mueve los objectos usando tick
  const state = world.getOrCreateMap(mapId, boats01_makeInitialState);
  //tick(state,boat01_MAP_limits);

  res.json({ mapId, dynamicObjects: state.dynamicObjects });
});
mapRouter.get("/boats02", (_req: Request, res: Response) => {
  const mapId  = "boats02";
  const state = world.getOrCreateMap(mapId, boats02_makeInitialState);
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
  const state = world.getOrCreateMap(mapId, container_makeInitialState);
  res.json({ mapId, dynamicObjects: world.addBackObjects(state.dynamicObjects) });
});
mapRouter.get("/parking", (_req: Request, res: Response) => {
  const mapId  = "parking";
  // TO-DO
  res.json({ mapId, dynamicObjects: {} });
});
mapRouter.get("/wood", (_req: Request, res: Response) => {
  const mapId  = "wood";
  const state = world.getOrCreateMap(mapId, wood_makeInitialState);

  res.json({ mapId, dynamicObjects: state.dynamicObjects });
});