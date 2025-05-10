import type { Boat } from "./boatGenerator.js";

export interface MapState {
  boats: Record<string, Boat>;   // barcos actuales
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