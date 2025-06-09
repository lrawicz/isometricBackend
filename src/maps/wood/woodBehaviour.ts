import { world } from "../world.js";
import { wood_makeInitialState } from "./woodGenerator.js";
import { amountOfTypeInMap, removeObjectsOutsideMap } from "@src/objects/general.js";
import { truckAdmin } from "@src/objects/truck.js";
import { DynamicObject } from "@src/lib/interfaces.js";
import { volumeMinMax } from "@src/lib/tools/spaceInMap.js";
import { createWood, removeWoodFromMap } from "@src/objects/wood.js";

export function woodBehaviour(){
  let restock = false
  const mapId = "wood"
  const state = world.getOrCreateMap(mapId, wood_makeInitialState);
  if(!state) return console.log(`no hay mapa ${mapId}`)
  const mapLimits:volumeMinMax|undefined = world.getMapLimits(mapId)
  if(!mapLimits) return console.log(`no hay limite de mapa ${mapId}`)

  if(amountOfTypeInMap(mapId,"truck") === 0){
    if(restock){
      restock=false
      state.dynamicObjects = {
            ...createWood({amount:50,superFilaY:4}),
            ...createWood({amount:50,superFilaY:12}),
            ...createWood({amount:50,superFilaY:19}),
      }
    }
    truckAdmin.addTruckToMap(mapId,{position:{x:29,y:10},size:{length:4,width:1},hasContainer:false})
  }else{
    Object.values(state.dynamicObjects)
    .filter((item:DynamicObject)=>item.type==="truck")
    .map((truck:DynamicObject)=>{
      truckAdmin.moveTruck(mapId,truck.id,8)
      let woodRetired = 0
      
      if(truck.position.x < mapLimits?.yMax/2 && truck.hasContainer ===false){
        woodRetired = removeWoodFromMap(mapId,70,2)
        if(woodRetired===0){
          woodRetired = removeWoodFromMap(mapId,70,12)
          if(woodRetired===0) {
            restock = true
          }
        } 
        console.log(woodRetired)
        if(woodRetired>0){
          truck.hasContainer = true
        }
      }
    })
  }
  removeObjectsOutsideMap(mapId)
}