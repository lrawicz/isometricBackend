import { randomUUID } from "crypto";
import { MapState, world } from "../world.js";
import { general_makeInitialState } from "./generalGenerator.js";
import { DynamicObject, shedule } from "@src/lib/interfaces.js";
import { filterByEntity_array } from "@src/lib/tools/dynamicObject.js";
import { waterLevel } from "@src/zlevel.js";
import { moveObjectUsingDestiny } from "@src/objects/general.js";
import { randInt } from "@src/lib/tools/mathTools.js";
import { countries } from "@src/lib/tools/countries.js";
import { randWord } from "@src/lib/tools/bip-39Words/randWord.js";
import { activeObjects, asignChilds, asignTask, changeByStatus, moveOrAwait, nextStep } from "../tools.js";
import { scheduler } from "timers/promises";
const startTaskAt = 4
class GeneralBehaviour{
  private static _instance:GeneralBehaviour | null = null;
  //map
  state:MapState|undefined = undefined
  mapId:string = "general"
  boats:DynamicObject[] = []
  allObjects:Function = ():DynamicObject[] => Object.values(this.state!.dynamicObjects)||[]
  montacargas:DynamicObject[] = []
  containers:DynamicObject[] = []
  public static get instance(): GeneralBehaviour {
      if (this._instance === null) this._instance = new GeneralBehaviour();
      return this._instance;
  }
  tick(){
    this.state = world.getOrCreateMap(this.mapId, general_makeInitialState);
    if(!this.state) return console.log(`no hay mapa ${this.mapId}`)
    this.containers = filterByEntity_array(this.state.dynamicObjects,"container")
    this.boats = filterByEntity_array(this.state.dynamicObjects,"boat")
    this.montacargas = filterByEntity_array(this.state.dynamicObjects,"montacargas")

    if(this.boats.length===0) this.createBoat()

    // move Childs
    asignTask(this.state.dynamicObjects) // first
    activeObjects(this.state.dynamicObjects) //second
    asignChilds(this.state.dynamicObjects) // third
    moveOrAwait(this.state.dynamicObjects) // four
    changeByStatus(this.state.dynamicObjects)
    nextStep(this.state.dynamicObjects) //last
    //console.log(this.boats[0].shedule?.taskIndex)
  }
  behaviour(){
    this.tick()
  }
  reset(){

  }
  // asignTask(){
  //   this.allObjects()
  //   .filter((entity:DynamicObject)=>entity.shedule )
  //   .map((entity:DynamicObject)=>{
  //     if(!entity.shedule ) return null
  //     if(!entity.shedule.tasks[entity.shedule.taskIndex] ) return null
  //     if(Object.keys(entity.shedule.tasks[entity.shedule.taskIndex]).includes("activeTargets") && 
  //     Object.keys(entity.shedule.tasks[entity.shedule.taskIndex]).includes("shedule")
  //     ){
  //       entity.shedule.tasks[entity.shedule.taskIndex].activeTargets!.map((activeTarget:string)=>{
  //         this.state!.dynamicObjects[activeTarget].active = true
  //         this.state!.dynamicObjects[activeTarget].shedule = entity.shedule?.tasks[entity.shedule?.taskIndex].shedule
  //       })
  //     }else{
  //       entity = {...entity,...entity.shedule.tasks[entity.shedule.taskIndex]}
  //     }
  //     this.state!.dynamicObjects[entity.id] = entity
  //   })
  // }
  // asignChilds(){
  //   if(!this.state) return null
  //   this.allObjects()
  //     .filter((entity:DynamicObject)=>entity.moveChilds)
  //     .map((entity:DynamicObject)=>{
  //     if(!entity.moveChilds || !this.state) return null //impossible
  //     const ids = entity.moveChilds.ids||[]
  //     ids.map((childId:string)=>{
  //         if(!entity.moveChilds || !this.state) return null
  //         const toID:string|null = entity.moveChilds.toID
  //         let child:DynamicObject|undefined = undefined

  //         //extract child
  //         if(entity.moveChilds.fromID === null){
  //           child = this.state.dynamicObjects[childId]||null
  //           delete this.state.dynamicObjects[childId]
  //         }else{
  //           this.state.dynamicObjects[entity.moveChilds.fromID].childList||[]
  //             .map((childID:DynamicObject,index:number)=>{ 
  //               if(childID.id === childId) {
  //                 if(!this.state) return null
  //                 if(!entity.moveChilds?.fromID) return null
  //                 child = this.state.dynamicObjects[entity.moveChilds.fromID].childList?.splice(index, 1)[0]
  //               }
  //             })
  //         }
  //         if(!child) return null

  //         //asign child
  //         if(entity.moveChilds.toID=== null){
  //           this.state.dynamicObjects[childId] = child
  //         }else{
  //           if(!this.state) return null
  //           if(this.state.dynamicObjects[entity.moveChilds.toID].childList === undefined) 
  //             this.state.dynamicObjects[entity.moveChilds.toID].childList = []
  //           this.state.dynamicObjects[entity.moveChilds.toID]?.childList?.push(child)
  //         }
  //     })
    
  //   })
  // }
  // moveOrAwait(){
  //   this.allObjects().map((entity:DynamicObject)=>{
  //     if(!entity.active) return null
  //     if(!this.state) return null
  //     if(!entity.shedule ) return null
      
  //     moveObjectUsingDestiny({entity})
  //     if(entity.waitValue) {
  //       entity.waitValue--
  //       entity.shedule!.tasks[entity.shedule!.taskIndex] = {
  //         ...entity.shedule!.tasks[entity.shedule!.taskIndex],
  //         waitValue: entity.waitValue
  //       }
  //       this.state.dynamicObjects[entity.id] = entity
  //       return null
  //     }
  //     // if reached destiny, go to next step
  //     if(entity.destiny && (
  //       entity.destiny.x === entity.positionFromServer.x 
  //       || entity.destiny.y === entity.positionFromServer.y
  //       || entity.destiny.z === entity.positionFromServer.z
  //     )){
  //       if(entity.type === "container"){
  //         console.log(entity.destiny.z, entity.positionFromServer.z )
  //       }
  //       entity.shedule.taskIndex++
  //     }

  //     this.state.dynamicObjects[entity.id] = entity
  //   })
  // }
  createBoat(){
    if(!this.state) return;
    const country = countries[randInt(0,countries.length-1)]
    const width = 3
    const length = 5*width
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
        width:width*12.5,
        length:length*12.5,
      }
    }
    const containersToHave = [this.getRandomContainer().id,this.getRandomContainer().id,this.getRandomContainer().id]
    let boat:DynamicObject = {
      active:true,
      floorType: "water",
      id:`boat-${randomUUID()}`,
      orientation:"SW",
      positionFromServer:{x:110.5,y:0.5,z:waterLevel+1},
      size:{length:5*3,width:3,height:1},
      info,
      shedule:this.mainShedule(),
      containers:[],
      type:"boat",
      spriteSelected:"base",
      containersToHave,
    }
    this.boats.push(boat)
    this.state.dynamicObjects[boat.id] = boat
    return boat
  }
  getRandomContainer(){
    return this.containers[randInt(0,this.containers.length-1)]
  }
  getMontacargasFromContainer(container:DynamicObject):DynamicObject{
    let result = this.montacargas.filter((montacarga:DynamicObject)=>
      montacarga.positionFromServer.y -montacarga.size.width/2<=container.positionFromServer.y 
      && montacarga.positionFromServer.y +montacarga.size.width/2>=container.positionFromServer.y 
    )
    return result[0]
  }

  montacargaShedule(container:DynamicObject):Partial<DynamicObject>[]{
    return [
      {
        activeTargets:[this.getMontacargasFromContainer(container).id],
        shedule:{
          taskIndex:0,
          tasks:[
            {destiny:{x:container.positionFromServer.x,speed: 2}},
            {addChilds:[container.id]},
            {status:"up"},
            {
              activeTargets:[container.id],
              shedule:{
                taskIndex:0,
                tasks:[
                  {
                    orientation:"SW",
                    destiny:{
                      y:this.getMontacargasFromContainer(container).positionFromServer.y,
                      speed:2
                    }
                  }
                ]
              }
            },
            {destiny:{x:70.5,speed: 2}},
            {waitValue:0},
            {status:"down"},
            {removeChilds:[container.id]},
            {destiny:{x:48.5,speed: 2}},
          ]
        }
      }
    ]
  }
  mainShedule():shedule{
    const width = 3
    const length = 5*width
    const boatSpeed = 15
    const randomContainers:DynamicObject[] = [this.getRandomContainer(),this.getRandomContainer(),this.getRandomContainer(),this.getRandomContainer()]

    const montacargasTasks02:Partial<DynamicObject>[] = [
      {
        activeTargets:[this.getMontacargasFromContainer(randomContainers[1]).id],
        shedule:{
          taskIndex:0,
          tasks:[
            {destiny:{x:randomContainers[1].positionFromServer.x,speed: 2}},
            {addChilds:[randomContainers[1].id]},
            {status:"up"},
            {
              activeTargets:[randomContainers[1].id],
              shedule:{
                taskIndex:0,
                tasks:[
                  {orientation:"SW"}
                ]
              }
            },
            {destiny:{x:70.5,speed: 2}},
            {waitValue:0},
            {status:"down"},
            {waitValue:0},
            {removeChilds:[randomContainers[1].id]},
          ]
        }
      },
    ]

    const montacargasTasks01:Partial<DynamicObject>[] = [
      {
        activeTargets:[this.getMontacargasFromContainer(randomContainers[0]).id],
        shedule:{
          taskIndex:0,
          tasks:[
            {destiny:{x:randomContainers[0].positionFromServer.x,speed: 2}},
            {addChilds:[randomContainers[0].id]},
            {status:"up"},
            {
              activeTargets:[randomContainers[0].id],
              shedule:{
                taskIndex:0,
                tasks:[
                  {orientation:"SW"}
                ]
              }
            },
            {destiny:{x:70.5,speed: 2}},
            {waitValue:0},
            {status:"down"},
            {waitValue:0},
            {removeChilds:[randomContainers[0].id]},
            ...montacargasTasks02
          ]
        }
      },
    ]
    const boatTasks:Partial<DynamicObject>[] = [
      {waitValue:0,orientation: "SW"},
      {destiny:{y:55.5,speed: boatSpeed},orientation: "SW"},
      {destiny:{x:75.5+length/2,speed: boatSpeed},orientation: "NW"},
      {waitValue:0,orientation: "NE"},
      {destiny:{x:76.5,speed: boatSpeed},orientation: "NE"},
      ...this.montacargaShedule(randomContainers[0]),
      {active:false,orientation: "NE"},
    ]


    return {
      taskIndex:startTaskAt,
      tasks:[...boatTasks]
    }
  }
}

export const generalBehaviour:GeneralBehaviour = GeneralBehaviour.instance;
