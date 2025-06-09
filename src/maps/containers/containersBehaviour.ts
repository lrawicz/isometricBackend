import { world } from "../world.js";
import { container_makeInitialState } from "./containersGenerator.js";
import { amountOfTypeInMap, removeObjectsOutsideMap } from "@src/objects/general.js";
import { truckAdmin } from "@src/objects/truck.js";
import { DynamicObject } from "@src/lib/interfaces.js";
import { volumeMinMax } from "@src/lib/tools/spaceInMap.js";
import { createWood, removeWoodFromMap } from "@src/objects/wood.js";
import { createBoat } from "@src/objects/boat.js";

class ContainersBehaviour{
  private static _instance:ContainersBehaviour | null = null;
  private restock:boolean = false
  public static get instance(): ContainersBehaviour {
      if (this._instance === null) this._instance = new ContainersBehaviour();
      return this._instance;
  }
  tick(){
       const mapId = "containers"
       const state = world.getOrCreateMap(mapId, container_makeInitialState);
    if(amountOfTypeInMap(mapId,"boat") === 0){
      const boat:DynamicObject = createBoat({position:{x:36,y:40}})
      state.dynamicObjects = {
        ...state.dynamicObjects,
        [boat.id]:boat  
      }
    }else{
      Object.values(state.dynamicObjects)
      .filter((item:DynamicObject)=>item.type==="boat")
      .map((boat:DynamicObject)=>{
        truckAdmin.moveTruck(mapId,boat.id,8)
      })
    }
  }
}

export const containersBehaviour:ContainersBehaviour = ContainersBehaviour.instance;
