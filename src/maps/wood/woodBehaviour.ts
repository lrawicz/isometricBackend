import { world } from "../world.js";
import { wood_makeInitialState } from "./woodGenerator.js";
import { amountOfTypeInMap, removeObjectsOutsideMap } from "@src/objects/general.js";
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
      truckAdmin.addTruckToMap(mapId,{position:{x:29,y:10},size:{length:4,width:1},hasContainer:false})
    }else{
      Object.values(state.dynamicObjects)
      .filter((item:DynamicObject)=>item.type==="truck")
      .map((truck:DynamicObject)=>{
        truckAdmin.moveTruck(mapId,truck.id,8)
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
          }
        }
      })
    }
    removeObjectsOutsideMap(mapId)
  }
}

export const woodBehaviour:WoodBehaviour = WoodBehaviour.instance;
