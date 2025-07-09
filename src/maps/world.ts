import { delay } from "../lib/tools/time.js";
import { DynamicObject } from "../lib/interfaces.js";
import { boatsBehaviour, move_boat01, move_boat02 } from "./boats/boatBehaviour.js";
import { woodBehaviour } from "./wood/woodBehaviour.js";
import { volumeMinMax } from "../lib/tools/spaceInMap.js";
import { boat01_MAP_limits, boat02_MAP_limits } from "./boats/config/map.config.js";
import { wood_MAP_limits } from "./wood/config/map.config.js";
import { containers_MAP_limits } from "./containers/config/map.config.js";
import { containersBehaviour } from "./containers/containersBehaviour.js";
import { weatherData } from "./weather/weather.js";
import { casitaBehaviour } from "./casita/casitaBehaviour.js";
import { generalBehaviour } from "./general/generalBehaviour.js";

export interface MapState {
  dynamicObjects: Record<string, DynamicObject>;   // barcos actuales
  zLevel?:{
    waterLevel:number,
    groundLevel:number,
    maxLevel:number
  }
}
class World{
  private static instance: World;
  private maps:Map<string,MapState>
  private mapLimits:Map<string,volumeMinMax>
  public waterLevel:number  = 2
  public groundLevel:number = 4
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
  resetMap(mapId: string, factory: () => MapState): MapState {
    const state = factory();
    this.maps.set(mapId, state);
    return state;
  }
  getMap(mapId:string):MapState|undefined{
    return this.maps.get(mapId)
  }
  getMapLimits(mapId:string):volumeMinMax|undefined{
    return this.mapLimits.get(mapId)
  }
  addBackObjects(allObjects:Record<string,DynamicObject>){
    let backObjects= Object.values(allObjects)
    .filter((item:DynamicObject)=>item.id.match(`-Front$`))
    .map((item:DynamicObject)=>{
      const newItem:DynamicObject =  JSON.parse(JSON.stringify(item))
      newItem.id = newItem.id.replace("-Front","-Back")
      newItem.positionFromServer.y = newItem.positionFromServer.y
      newItem.positionFromServer.superZ = -1
      newItem.nonInteractive= true
      return newItem
    }).reduce((prev:any,curr:DynamicObject)=>{
      prev[curr.id] = curr
      return prev
    },{})
  
    

    return {
      ...allObjects,
      ...backObjects
    }
  }
  async allMovement(){
    await delay(Number(process.env.WAIT_UNTIL_CHANGE)||1000)   
    boatsBehaviour.behaviour()
    containersBehaviour.behaviour()
    casitaBehaviour.behaviour() 
    woodBehaviour.tick()
    generalBehaviour.behaviour()
    this.allMovement()
  }
  async changeWeather(){
    await delay(1000*5)
    weatherData.changeWeather()
    this.changeWeather()
  }
}
export const world:World = World.getInstance()