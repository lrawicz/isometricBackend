import { world } from "../world.js";
import { parking_makeInitialState } from "./parkingGenerator.js";
import { moveObjectUsingDestiny, removeObjectsOutsideMap } from "../../objects/general.js";
import { truckAdmin } from "../../objects/truck.js";
import { DynamicObject } from "../../lib/interfaces.js";
import { createBoat } from "../../objects/boat.js";
import { createContainers } from "../../objects/containers.js";
import { randInt } from "@src/lib/tools/mathTools.js";

class ParkingBehaviour{
  private static _instance:ParkingBehaviour | null = null;
  private boatWaiting:boolean = false
  private allContainersIds:string[] = []  
  private truck:DynamicObject|undefined = undefined
  private boat:DynamicObject|undefined = undefined
  private reiterations:{max:number, actual:number} = {max:2,actual:0}
  public static get instance(): ParkingBehaviour {
      if (this._instance === null) this._instance = new ParkingBehaviour();
      return this._instance;
  }
  tick(){
    const mapId = "containers"
    const state = world.getOrCreateMap(mapId, parking_makeInitialState);
    
    removeObjectsOutsideMap(mapId)
  }
  reset(){
    const mapId = "containers"
    const state = world.getOrCreateMap(mapId, parking_makeInitialState);
    
    }
    
}

export const containersBehaviour:ParkingBehaviour = ParkingBehaviour.instance;
