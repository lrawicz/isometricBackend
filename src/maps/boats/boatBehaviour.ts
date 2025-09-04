import { tick } from "../../lib/tools/spaceInMap.js";
import { boats01_makeInitialState } from "./boatsGenerator.js";
import { MapState, world } from "../world.js";
import { boat01_MAP_limits, boat02_MAP_limits } from "./config/map.config.js";
import { moveObjectUsingDestiny, removeObjectsOutsideMap } from "@src/objects/general.js";
import { DynamicObject } from "@src/lib/interfaces.js";
import { filterByEntity_array, filterByEntity_object } from "@src/lib/tools/dynamicObject.js";
import { randInt } from "@src/lib/tools/mathTools.js";
import { randomInt, randomUUID } from "crypto";
import { countries } from "@src/lib/tools/countries.js";
import { randWord } from "@src/lib/tools/bip-39Words/randWord.js";
import { waterLevel } from "@src/zlevel.js";

export function move_boat01(){
    const state = world.getOrCreateMap("boats01", boats01_makeInitialState);
    tick(state,boat01_MAP_limits);
}
export function move_boat02(){
  const state = world.getOrCreateMap("boats02", boats01_makeInitialState);
  tick(state,boat02_MAP_limits);
}

export function newTick(){
  //logic

}
class BoatsBehaviour{
  private static _instance:BoatsBehaviour | null = null;

  //map
  state:MapState|undefined = undefined
  mapId:string = "boats01"
  //objects
  boats:DynamicObject[] = []
  //extras
  MaxBoats:number = 10
  //logic
  public static getinstance(): BoatsBehaviour {
    if (this._instance === null)this._instance = new BoatsBehaviour();
    return this._instance;
  }
  behaviour(){
    this.tick()
    removeObjectsOutsideMap(this.mapId,false)
  }
  tick(){
      this.state = world.getOrCreateMap(this.mapId, boats01_makeInitialState);
      if(!this.state) return console.log(`no hay mapa ${this.mapId}`)
      this.boats = filterByEntity_array(this.state.dynamicObjects,"boat")                          
      if( this.boats.length <this.MaxBoats){
        if(this.boats.length===0){
          this.createShip()

        }
        if(this.boats.some((boat:DynamicObject)=>{
          if(boat.positionFromServer.x<=boat01_MAP_limits.xMax/2){
            return true
          }else{
            if(boat.destiny && (boat.destiny.x||0) >= boat01_MAP_limits.xMax/2) 
              return true
          }
          return false
        }))
        this.createShip()
      }
      // llegar a primera posta
      this.boats.map((boat:DynamicObject)=>{
        if(!this.state) return null
        if(!boat.shedule || !boat.shedule.tasks || boat.shedule.tasks.length===0) return null
        const task =boat.shedule.tasks[boat.shedule.taskIndex]
        if(!task) return null
        boat = {...boat, ...task}
        if(!boat. shedule) return null

        if(boat.waitValue && task.waitValue){
          task.waitValue--
          if(task.waitValue===0){
            boat.shedule.taskIndex++
            delete task.waitValue
          }
          this.state.dynamicObjects[boat.id] = boat
          return null
        }
        if(boat.destiny){
          moveObjectUsingDestiny({entity:boat})
          if(boat.destiny?.x === boat.positionFromServer.x||boat.destiny?.y === boat.positionFromServer.y){
            boat.shedule.taskIndex++
            delete boat.destiny
            
            if(boat.positionFromServer.x -boat.size.length>=boat01_MAP_limits.xMax){
              delete this.state.dynamicObjects[boat.id]
              return null              
            }

          }
          this.state.dynamicObjects[boat.id] = boat
          return null
        }

      })
    }



    createShip(){
      const defaultSpeed = 10
      if(!this.state) return null
      const country = countries[randInt(0,countries.length-1)]
      const info:any={
        identificador:{
          shipId:`${randInt(100000,999999)}`,
          ShipName:`${randWord()} ${randWord()}`,
          MMSI:`${randInt(100000000,9999999999)}`,
          IMO:`${randInt(1000000,9999999)}`,
          yearBuild:randInt(1980,2023),
          country:{
            flag:country.Alpha2Code,
            shipCountry:country.name
          },
          type:{
            shipType:"89",
            typeName:"Oil/Chemical Tanker",
            aisTypeSummary:"Tanker",
            shipClass:"HANDYSIZE",
          },
          market:"SUPPORTING VESSELS"
        },
        size:{
          width:100,
          height:200
        }        
      }

      const boatWidth = randInt(1,4)
      const boatLength = randInt(4,6) *boatWidth


      // <Create Y value>
      let possibleY:number[] = []
      for(let i=0;i<boat01_MAP_limits.yMax;i++){
        possibleY.push(i)
      }

      this.boats = filterByEntity_array(this.state.dynamicObjects,"boat")
      this.boats.map((boat:DynamicObject)=>{
        for(let i=0;i<boat.size.length;i++){
          const index = possibleY.indexOf(boat.positionFromServer.y+i)
          if(index>=0) possibleY.splice(index,1);
        }
        for(let i=0;i<boatLength;i++){
          const index = possibleY.indexOf(boat.positionFromServer.y-i)
          if(index>=0) possibleY.splice(index,1);
        }
      })
      if(possibleY.length===0){
        console.log("no hay espacio para crear un barco")
        return null
      }
      const actualY = possibleY[randInt(0,possibleY.length-1)]
      // </Create Y value>
      this.boats.push({
        id: `boat-${randomUUID()}`,
        info,
        orientation: "NW",
        positionFromServer: { x: boat01_MAP_limits.xMax - boatLength, y: actualY, z: waterLevel + 1 },
        shedule: {
          tasks: [
            {
              waitValue: 1,
              orientation: "NW"
            },
            {
              destiny: { speed: defaultSpeed, x: 3 },
              orientation: "NW"
            },
            {
              waitValue: 2,
              orientation: "NE"
            },
            {
              waitValue: 1,
              hasContainer: 1,
              info: {
                ...info, containers: [
                  randomUUID(),
                  randomUUID(),
                  randomUUID(),
                ]
              },
              orientation: "SE"
            },
            {
              destiny: { speed: defaultSpeed, x: boat01_MAP_limits.xMax - boatLength },
              orientation: "SE"
            },
            {
              destiny: { speed: defaultSpeed, x: boat01_MAP_limits.xMax + boatLength + 2 },
              orientation: "SE"
            },
          ],
          taskIndex: 0
        },

        size: { length: boatLength, width: boatWidth },
        type: "boat",
        hasContainer: 0,
      })
      this.state.dynamicObjects[this.boats[this.boats.length-1].id] = this.boats[this.boats.length-1]

      return this.boats[this.boats.length]
  }
}
export const boatsBehaviour:BoatsBehaviour = BoatsBehaviour.getinstance();
