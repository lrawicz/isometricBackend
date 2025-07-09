import { tick } from "../../lib/tools/spaceInMap.js";
import { MapState, world } from "../world.js";
import { moveObjectUsingDestiny, removeObjectsOutsideMap } from "@src/objects/general.js";
import { DynamicObject, Orientation } from "@src/lib/interfaces.js";
import { filterByEntity_array, filterByEntity_object } from "@src/lib/tools/dynamicObject.js";
import { randInt } from "@src/lib/tools/mathTools.js";
import { randomInt, randomUUID } from "crypto";
import { countries } from "@src/lib/tools/countries.js";
import { randWord } from "@src/lib/tools/bip-39Words/randWord.js";
import { casita_makeInitialState } from "./casitaGenerator.js";
import { casita_MAP_limits } from "./config/map.config.js";
import { truckAdmin } from "@src/objects/truck.js";
import { groundLevel } from "@src/zlevel.js";

class CasitaBehaviour{
  private static _instance:CasitaBehaviour | null = null;

  //map
  state:MapState|undefined = undefined
  mapId:string = "casita"
  //objects
  vehicules:DynamicObject[] = []
  barrera01:DynamicObject|undefined = undefined
  barrera02:DynamicObject|undefined = undefined
  //extras
  MaxVehicules:number = 5
  //logic
  public static getinstance(): CasitaBehaviour {
    if (this._instance === null)this._instance = new CasitaBehaviour();
    return this._instance;
  }
  behaviour(){
    this.tick()
    //removeObjectsOutsideMap(this.mapId,false)
  }

  tick(){
    this.state = world.getOrCreateMap(this.mapId, casita_makeInitialState);
    filterByEntity_array(this.state.dynamicObjects,"barrera").map((barrera:DynamicObject)=>{
      if(barrera.id==="barrera01"){
        this.barrera01 = barrera
      }else{
        this.barrera02 = barrera
      }
    })
    if(!this.barrera01 || !this.barrera02) return null
    if(!this.state) return console.log(`no hay mapa ${this.mapId}`)
    this.vehicules = filterByEntity_array(this.state.dynamicObjects,["car","truck"])
    if( this.vehicules.length <this.MaxVehicules) this.createVehicule()
    this.vehicules.map((vehicule:DynamicObject)=>{
      if(!this.state) return null
      if(!vehicule.shedule || !vehicule.shedule.tasks || vehicule.shedule.tasks.length===0) return null
      const task =vehicule.shedule.tasks[vehicule.shedule.taskIndex]
      if(!task) return null
      vehicule = {...vehicule, ...task}
      if(!vehicule.shedule) return null

      if(vehicule.waitValue && task.waitValue){
        task.waitValue--
        if(task.waitValue===0){
          vehicule.shedule.taskIndex++
          delete task.waitValue
        }
        this.state.dynamicObjects[vehicule.id] = vehicule
      }
      if(vehicule.destiny){
        moveObjectUsingDestiny({entity:vehicule})
        if(vehicule.destiny?.x === vehicule.positionFromServer.x||vehicule.destiny?.y === vehicule.positionFromServer.y){
          vehicule.shedule.taskIndex++
          delete vehicule.destiny
          


        }
        this.state.dynamicObjects[vehicule.id] = vehicule
      }

      if(vehicule.shedule.taskIndex===vehicule.shedule.tasks.length){
        delete this.state.dynamicObjects[vehicule.id]
        return null              
      }
    })

    }



    createVehicule(){
      if(!this.state) return null
      const defaultSpeed = 2
      const maxHeight = 3
      const possibleTypes = ["truck","car"]
      const type = "truck" //possibleTypes[randInt(1,2)-1]
      const posibleTrayectoria:("ida"|"vuelta")[] = ["ida"]//,"ida"]
      let trayectoria:"ida"|"vuelta" = posibleTrayectoria[randInt(1,posibleTrayectoria.length)-1]
      const info:any={patente:truckAdmin.crearPatente()}
      let hasContainer = 0
      let hasWood = 0
      let actualHeight = 1
      if(type==="truck"){
        actualHeight = randInt(2,maxHeight)
        if(randInt(0,1)===1){
          hasContainer = randInt(0,maxHeight-1)
        }else{
          hasWood = randInt(0,maxHeight-1)
        }
      }


      // <Create X value>
      let possibleX:number[] = []
      switch(trayectoria){
        case "ida":
          possibleX.push(11.5,12.5,13.5)
          break
        case "vuelta":
          possibleX.push(15.5,16.5,17.5)
          break
      }
      this.vehicules = filterByEntity_array(this.state.dynamicObjects,["car","truck"])
      this.vehicules.map((vehicule:DynamicObject)=>{
          const index = possibleX.indexOf(vehicule.positionFromServer.x)
          if(index>=0) possibleX.splice(index,1);
      })
      if (possibleX.length === 0) {
        switch(trayectoria){
          case "ida":
            trayectoria = "vuelta"
            possibleX.push(15.5,16.5,17.5)
            break
          case "vuelta":
            trayectoria = "ida"
            possibleX.push(11.5,12.5,13.5)
            break
        }
        this.vehicules.map((vehicule:DynamicObject)=>{
          const index = possibleX.indexOf(vehicule.positionFromServer.x)
          if(index>=0) possibleX.splice(index,1);
        })
        if (possibleX.length === 0) {
          console.log("no hay espacio para crear un camion")
          return null

        }
      }
      //)
      let actualX = 0
      let actualY = 0
      let orientation:Orientation = "SW"
      switch(trayectoria){
        case "ida":
          
          if(possibleX.length===0){
            return null
          }
          actualX = possibleX[randInt(0,possibleX.length-1)]
          actualY = 0
          orientation= "SW"
        break
        case "vuelta":
          if(possibleX.length===0){
            return null
          }
          actualX = possibleX[randInt(0,possibleX.length-1)]
          actualY = casita_MAP_limits.yMax-actualHeight+1
          orientation= "NE"
        break
      }
      // </Create Y value>

      let vehicule:DynamicObject = {
        floorType: "ground",
        id:`${type}-${randomUUID()}`,
        info,
        orientation,
        positionFromServer:{x:actualX,y:actualY,z:groundLevel+1},
        shedule:{
          tasks:[],
          taskIndex:0
        },
        size:{length:actualHeight,width:1},
        type,
        spriteSelected:"base",
        hasContainer,
        hasWood,

      }

      /// add shedule
      vehicule.shedule?.tasks.push({waitValue:1})
      

      //1) hasta la primera barrera
      if(trayectoria==="ida"){
        vehicule.shedule?.tasks.push({
          destiny:{speed:defaultSpeed,y:9.5-(actualHeight/2)}
        })
        
      }else{
        vehicule.shedule?.tasks.push({
          destiny:{speed:defaultSpeed,y:9.5 + (actualHeight/2)} // TODO
        })
      }


      //2) espera
      vehicule.shedule?.tasks.push({
        waitValue:3
      })
      //3) tomarse el palo
      if(trayectoria==="ida"){
        vehicule.shedule?.tasks.push({
          destiny:{speed:defaultSpeed,y:casita_MAP_limits.yMax+2}
        })
  
      }else{
        vehicule.shedule?.tasks.push({
          destiny:{speed:defaultSpeed,y:0}
        })
      }
      vehicule.shedule?.tasks.push({
        waitValue:1
      })
      this.vehicules.push(vehicule)

      this.state.dynamicObjects[this.vehicules[this.vehicules.length-1].id] = this.vehicules[this.vehicules.length-1]

      return this.vehicules[this.vehicules.length]
  }
}
export const casitaBehaviour:CasitaBehaviour = CasitaBehaviour.getinstance();
