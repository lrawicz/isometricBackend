import { delay } from "@src/lib/tools/time.js";
import { DynamicObject } from "../lib/interfaces.js";
import { move_boat01, move_boat02 } from "./boats/boatBehaviour.js";
import { woodBehaviour } from "./wood/woodBehaviour.js";
import { volumeMinMax } from "@src/lib/tools/spaceInMap.js";
import { boat01_MAP_limits, boat02_MAP_limits } from "./boats/config/map.config.js";
import { wood_MAP_limits } from "./wood/config/map.config.js";
import { containers_MAP_limits } from "./containers/config/map.config.js";
import { containersBehaviour } from "./containers/containersBehaviour.js";

export interface MapState {
  dynamicObjects: Record<string, DynamicObject>;   // barcos actuales
}
class World{
  private static instance: World;
  private maps:Map<string,MapState>
  private mapLimits:Map<string,volumeMinMax>
  private constructor() {
    this.maps = new Map<string,MapState>
    this.mapLimits = new Map<string,volumeMinMax>
    this.mapLimits.set("boat01", boat01_MAP_limits)
    this.mapLimits.set("boat02", boat02_MAP_limits)
    this.mapLimits.set("wood", wood_MAP_limits)
    this.mapLimits.set("containers", containers_MAP_limits)
    
  }
  
  public static getInstance(): World {
    if (!World.instance) {
      World.instance = new World();
    }
    return World.instance;
  }
  getOrCreateMap(mapId: string, factory: () => MapState): MapState {
    let state = this.maps.get(mapId);
    if (!state) {
      state = factory();
      this.maps.set(mapId, state);
    }
    return state;
  }  
  getMap(mapId:string):MapState|undefined{
    return this.maps.get(mapId)
  }
  getMapLimits(mapId:string):volumeMinMax|undefined{
    return this.mapLimits.get(mapId)
  }
  async allMovement(){
    
    await delay(Number(process.env.WAIT_UNTIL_CHANGE)??500)   
    move_boat01()
    move_boat02()
    containersBehaviour.tick()
    woodBehaviour.tick()
    this.allMovement()
}
}
export const world:World = World.getInstance()