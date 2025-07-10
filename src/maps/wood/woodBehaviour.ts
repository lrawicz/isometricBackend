import { MapState, world } from "../world.js";
import { wood_makeInitialState } from "./woodGenerator.js";
import { amountOfTypeInMap, moveObject, objectWithId, removeObjectsOutsideMap } from "../../objects/general.js";
import { truckAdmin } from "../../objects/truck.js";
import { DynamicObject } from "../../lib/interfaces.js";
import { volumeMinMax } from "../../lib/tools/spaceInMap.js";
import { createWood, removeWoodFromMap } from "../../objects/wood.js";
import { groundLevel } from "@src/zlevel.js";

class WoodBehaviour{
  private static _instance:WoodBehaviour | null = null;
  //map
  mapId:string = "wood"
  state:MapState|undefined = undefined
  mapLimits:volumeMinMax|undefined
  
  //objects
  truck:DynamicObject|undefined = undefined
  truckSpeed:number=3
  //extras
  needRestart:boolean = false

  public static get instance(): WoodBehaviour {
      if (this._instance === null) this._instance = new WoodBehaviour();
      return this._instance;
  }
  tick(){
    this.mapLimits = world.getMapLimits(this.mapId)
    this.state = world.getOrCreateMap(this.mapId, wood_makeInitialState);
    if(!this.state) return console.log(`no hay mapa ${this.mapId}`)
    if(!this.mapLimits) return console.log(`no hay limite de mapa ${this.mapId}`)
    if(amountOfTypeInMap(this.mapId,"truck") === 0){
      if(this.needRestart === true){
        this.needRestart=false
        this.truck = undefined
        this.state.dynamicObjects = {
              ...createWood({amount:50,superFilaY:4}),
              ...createWood({amount:50,superFilaY:12}),
        }
      }
      this.truck = truckAdmin.addTruck({
        positionFromServer:{x:28,y:9.5,z:groundLevel+1},
        size:{length:4,width:1},
        hasWood:0,
        orientation:"NW"
      })
      this.state.dynamicObjects[this.truck.id] = this.truck
    }else{
      Object.values(this.state.dynamicObjects)
        .filter((item:DynamicObject)=>item.type==="truck")
        .map((truck:DynamicObject)=>{
          moveObject(this.mapId||"",truck.id,this.truckSpeed)
          let woodRetired = 0
        
          if(truck.positionFromServer.x < (this.mapLimits?.yMax||0)/2 && truck.hasWood ===0){
            woodRetired = removeWoodFromMap(this.mapId,truck.size.length-1,4)
            if(woodRetired===0){
              woodRetired = removeWoodFromMap(this.mapId,15,12)
              if(woodRetired===0) this.needRestart = true
            } 
          if(woodRetired>0){
            truck.hasWood = truck.size.length-1
            truck.info.woodAmount=woodRetired
          }
        }
      })
    }
    removeObjectsOutsideMap(this.mapId)
  }
}

export const woodBehaviour:WoodBehaviour = WoodBehaviour.instance;
