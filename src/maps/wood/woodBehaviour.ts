import { world } from "../world.js";
import { wood_makeInitialState } from "./woodGenerator.js";
import { amountOfTypeInMap, moveObject, removeObjectsOutsideMap } from "@src/objects/general.js";
import { truckAdmin } from "@src/objects/truck.js";
import { DynamicObject } from "@src/lib/interfaces.js";
import { volumeMinMax } from "@src/lib/tools/spaceInMap.js";
import { createWood, removeWoodFromMap } from "@src/objects/wood.js";

class WoodBehaviour{
  private static _instance:WoodBehaviour | null = null;
  private restock:boolean = false
  public static get instance(): WoodBehaviour {
      if (this._instance === null) this._instance = new WoodBehaviour();
      return this._instance;
  }
  tick(){
    const mapId = "wood"
    const state = world.getOrCreateMap(mapId, wood_makeInitialState);
    if(!state) return console.log(`no hay mapa ${mapId}`)
    const mapLimits:volumeMinMax|undefined = world.getMapLimits(mapId)
    if(!mapLimits) return console.log(`no hay limite de mapa ${mapId}`)
  
    if(amountOfTypeInMap(mapId,"truck") === 0){
      if(this.restock === true){
        this.restock=false
        //console.log("restockeado")
        state.dynamicObjects = {
              ...createWood({amount:50,superFilaY:4}),
              ...createWood({amount:50,superFilaY:12}),
              ...createWood({amount:50,superFilaY:19}),
        }
      }
      //console.log(`create truck`)
      const newTrack = truckAdmin.addTruck({
        position:{x:28,y:10},
        size:{length:4,width:1},
        info:{speed:3},
        hasContainer:false,
        orientation:"NW"
      })
      state.dynamicObjects[newTrack.id] = newTrack
    }else{
      Object.values(state.dynamicObjects)
      .filter((item:DynamicObject)=>item.type==="truck")
      .map((truck:DynamicObject)=>{
        moveObject(mapId,truck.id,truck.info.speed)
        let woodRetired = 0
        
        if(truck.position.x < mapLimits?.yMax/2 && truck.hasContainer ===false){
          woodRetired = removeWoodFromMap(mapId,15,4)
          if(woodRetired===0){
            woodRetired = removeWoodFromMap(mapId,15,12)
            if(woodRetired===0) {
              //console.log("restockear")
              this.restock = true
            }
          } 
          if(woodRetired>0){
            truck.hasContainer = true
            truck.info.woodAmount=woodRetired
          }
        }
      })
    }
    removeObjectsOutsideMap(mapId)
  }
}

export const woodBehaviour:WoodBehaviour = WoodBehaviour.instance;
