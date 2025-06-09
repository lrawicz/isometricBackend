import { tick } from "../../lib/tools/spaceInMap.js";
import { boats01_makeInitialState } from "./boatsGenerator.js";
import { world } from "../world.js";
import { boat01_MAP_limits, boat02_MAP_limits } from "./config/map.config.js";

export function move_boat01(){
    const state = world.getOrCreateMap("boats01", boats01_makeInitialState);
    tick(state,boat01_MAP_limits);
}
export function move_boat02(){
  const state = world.getOrCreateMap("boats02", boats01_makeInitialState);
  tick(state,boat02_MAP_limits);
}