import { MapState, world } from "../world.js";
import { general_makeInitialState } from "./generalGenerator.js";
import { DynamicObject, shedule } from "@src/lib/interfaces.js";
import { filterByEntity_array } from "@src/lib/tools/dynamicObject.js";
import { waterLevel } from "@src/zlevel.js";
import { randInt } from "@src/lib/tools/mathTools.js";
import { asignChilds, asignTask, changeByStatus, moveOrAwait, nextStep } from "../tools.js";
import { createBoat } from "@src/objects/boat.js";
const startTaskAt = 0
class GeneralBehaviour{
  private static _instance:GeneralBehaviour | null = null;
  //map
  state:MapState|undefined = undefined
  mapId:string = "general"
  mainTruck:DynamicObject|undefined = undefined
  //extras
  boats:DynamicObject[] = []
  allObjects:Function = ():DynamicObject[] => Object.values(this.state!.dynamicObjects)||[]
  montacargas:DynamicObject[] = []
  containers:DynamicObject[] = []
  public static get instance(): GeneralBehaviour {
      if (this._instance === null) this._instance = new GeneralBehaviour();
      return this._instance;
  }
  checkReset(){
    if(this.state &&Object.values(this.state.dynamicObjects)
      .filter((entity:DynamicObject)=>entity.reset && entity.active).length>0)
        this.state.dynamicObjects = general_makeInitialState().dynamicObjects
  }
  tick(){
    this.state = world.getOrCreateMap(this.mapId, general_makeInitialState);
    if(!this.state) return console.log(`no hay mapa ${this.mapId}`)
    this.containers = filterByEntity_array(this.state.dynamicObjects,"container")
    this.boats = filterByEntity_array(this.state.dynamicObjects,"boat")
    this.montacargas = filterByEntity_array(this.state.dynamicObjects,"montacargas")
    this.mainTruck = this.state.dynamicObjects["mainTruck"]

    if(this.boats.length===0) this.createBoat()

    // move Childs
    asignTask(this.state.dynamicObjects) // first
    asignChilds(this.state.dynamicObjects) // second
    moveOrAwait(this.state.dynamicObjects) // four
    changeByStatus(this.state.dynamicObjects)
    nextStep(this.state.dynamicObjects) //last
    this.checkReset()

    this.state.dynamicObjects
    //this.allObjects = 
    
  }
  behaviour(){
    this.tick()
  }
  reset(){

  }

  createBoat(){
    if(!this.state) return;
    const width = 3
    const length = 7*width
    const size = {width:width,length:length,height:1}
    const partialBoat:Partial<DynamicObject> = {
      active:true,
      orientation:"SW",
      positionFromServer:{x:110.5,y:0.5,z:waterLevel+1},
      size,
      shedule:this.mainShedule(size),
    }
    let boat:DynamicObject = createBoat(partialBoat)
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
    const speed = 7
    return [
      {
        asignToTarget:[this.getMontacargasFromContainer(container).id],
        active:true,
        shedule:{
          taskIndex:-1,
          tasks:[
            {destiny:{x:container.positionFromServer.x,speed}},
            {addChilds:[container.id]},
            {status:{action:"up"}},
            {
              asignToTarget:[container.id],
              active:true,
              shedule:{
                taskIndex:-1,
                tasks:[
                  {rotationFromServer:{anclePoint:"self",value:45*5}},
                  {
                    destiny:{
                      y:this.getMontacargasFromContainer(container).positionFromServer.y,
                      speed
                    }
                  },
                  {destiny:undefined}
                ]
              }
            },
            {waitValue:2},
            {destiny:{x:70.5,speed}},
            {waitValue:0},
            {status:{action:"toTruck",target:this.mainTruck!.id}},
            {waitValue:0},
            {asignToTarget:[this.mainTruck!.id],active:true},
            {destiny:{x:48.5,speed}},

          ]
        }
      }
    ]
  }
  truckShedule(container:DynamicObject):Partial<DynamicObject>[]{
    const truckSpeed:number = 10
    return [{
        asignToTarget:[this.mainTruck!.id],
        active:true,
        shedule:{
          taskIndex:-1,
          tasks:[
            //{rotationFromServer:{anclePoint:"self",value:45*5}},
            {destiny:{y:this.getMontacargasFromContainer(container).positionFromServer.y,speed: truckSpeed}},
            {active: false},
            {destiny:{y:57,speed: truckSpeed}},
            {waitValue:4},
            {reset:true}
            //{rotationFromServer:{anclePoint:"self",value:45*3}},
          ]
        }
      }]
    
  }
  mainShedule(boatSize:DynamicObject["size"]):shedule{
    const boatSpeed = 15
    const randomContainers:DynamicObject[] = [this.getRandomContainer(),this.getRandomContainer(),this.getRandomContainer(),this.getRandomContainer()]

    const boatTasks:Partial<DynamicObject>[] = [
      {waitValue:0,orientation: "SW"},
      {destiny:{y:55.5,speed: boatSpeed},orientation: "SW"},
      {destiny:{x:75.5+boatSize.length/2,speed: boatSpeed},orientation: "NW"},
      {waitValue:0,orientation: "NE"},
      {destiny:{x:76.5,speed: boatSpeed},orientation: "NE"},
      ...this.truckShedule(randomContainers[0]),
      {waitValue:0,orientation: "NE"},
      ...this.montacargaShedule(randomContainers[0]),
      {active:false},
    ]


    return {
      taskIndex:startTaskAt,
      tasks:[...boatTasks]
    }
  }
}

export const generalBehaviour:GeneralBehaviour = GeneralBehaviour.instance;
