import { DynamicObject } from "./interfaces.js";

export interface MapState {
  dynamicObjects: Record<string, DynamicObject>;   // barcos actuales
}

const maps = new Map<string, MapState>();

export function getOrCreateMap(mapId: string, factory: () => MapState): MapState {
  let state = maps.get(mapId);
  if (!state) {
    state = factory();
    maps.set(mapId, state);
  }
  return state;
}