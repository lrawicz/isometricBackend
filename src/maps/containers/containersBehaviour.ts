import { world } from "../world.js";
import { container_makeInitialState } from "./containersGenerator.js";
import { moveObjectUsingDestiny, removeObjectsOutsideMap } from "../../objects/general.js";
import { truckAdmin } from "../../objects/truck.js";
import { DynamicObject } from "../../lib/interfaces.js";
import { createBoat } from "../../objects/boat.js";
import { randInt } from "../../lib/tools/mathTools.js";
import { createContainers } from "../../objects/containers.js";

class ContainersBehaviour{
  private static _instance:ContainersBehaviour | null = null;
  private boatWaiting:boolean = false
  private allContainersIds:string[] = []  
  private truck:DynamicObject|undefined = undefined
  private boat:DynamicObject|undefined = undefined
  private reiterations:{max:number, actual:number} = {max:2,actual:0}
  public static get instance(): ContainersBehaviour {
      if (this._instance === null) this._instance = new ContainersBehaviour();
      return this._instance;
  }
  tick(){
    const mapId = "containers"
    const state = world.getOrCreateMap(mapId, container_makeInitialState);

    //reinicio
    if(this.boat && this.boat.positionFromServer.y<0) this.reset()
      
    // Crear bote si no existe
      if(!this.boat){
      const boatLength = 4
      this.boat = createBoat({
        positionFromServer:{x:36,y:44 -boatLength},
        size:{length:boatLength,width:1},
        destiny:{y:(world.getMapLimits(mapId)?.yMax||20)/2,speed:4}
      })
      state.dynamicObjects[this.boat.id] = this.boat  
      return null
    }
    moveObjectUsingDestiny(this.boat,false)
    if(this.boat.destiny?.y === this.boat.positionFromServer.y){
      if(this.boat.destiny?.y === (world.getMapLimits(mapId)?.yMax||20)/2) this.boatWaiting = true
      if (this.boat.destiny?.y ===-8) this.reset()
    } 
    if(this.reiterations.actual === this.reiterations.max) {
      this.boatWaiting = false
      this.boat.hasContainer=true
      this.boat.destiny = {y:-8,speed:4}
    }else{
    }



    // create truck if needed
    if(!this.truck){
      if(this.boatWaiting ){
        const truckLength = 3
        const possibleSpawnLocations:Partial<DynamicObject>[] = [
            {positionFromServer:{x:27,y:42-truckLength+1},orientation:"NE",destiny:{y:5,speed:4}}, // destiny.y to be changed
            {positionFromServer:{x:27,y:1},orientation:"SW",destiny:{y:5,speed:4}}, // destiny.y to be changed
            {positionFromServer:{x:1,y:26},orientation:"SE",destiny:{x:28,speed:4}},
        ]
        const random = randInt(0,possibleSpawnLocations.length-1)
        this.allContainersIds = Object.values(state.dynamicObjects)
                                   .filter((item:DynamicObject)=>item.type==="container")
                                   .map((item:DynamicObject)=>item.id)
                                   .sort(() => Math.random() - 0.5)

        const targetContanerId = this.allContainersIds[0]
        this.truck= truckAdmin.addTruck({
          positionFromServer:possibleSpawnLocations[random].positionFromServer,
          orientation:possibleSpawnLocations[random].orientation,
          destiny:possibleSpawnLocations[random].destiny,
          size:{length:truckLength,width:1},
          hasContainer:false,
          info:{
            containers:[],
            targetContainerId:targetContanerId,
          }
        })
        if(this.truck.destiny?.y ===5){
          this.truck.destiny.y = state.dynamicObjects[targetContanerId].positionFromServer.y +2
        }
        state.dynamicObjects[this.truck.id] =this.truck 
      }
      return null
    }
    

    if(this.truck.destiny && this.reiterations.actual < this.reiterations.max){
    //if(!this.truck.hasContainer && this.truck.info.targetContainerId){
      //llegar a la ruta principal
      moveObjectUsingDestiny(this.truck,true)
      let checkDestiny = 0
      if(this.truck.positionFromServer.y === this.truck.destiny?.y){
        checkDestiny ++

        delete this.truck.destiny.y
        let newPosition:number = 0
        
        //Buscar el container en eje X
        if(!this.truck.hasContainer && this.truck.info.targetContainerId){
          newPosition=state.dynamicObjects[this.truck.info.targetContainerId].positionFromServer.x-1
        }

        //Ir al barco en eje X
        if(this.truck.hasContainer){
          newPosition =35 - this.truck.size.length
        }
        this.truck.destiny.x = newPosition
      }
      if(this.truck.positionFromServer.x === this.truck.destiny?.x){
        checkDestiny ++
        delete this.truck.destiny.x
        let newPosition:number = 0
        // ir al container en eje Y
        if(!this.truck.hasContainer && this.truck.info.targetContainerId){
          newPosition=state.dynamicObjects[this.truck.info.targetContainerId].positionFromServer.y +2
        }
        // ir al barco en eje Y
        if(this.truck.hasContainer){
          newPosition =this.boat.positionFromServer.y+ this.boat.size.length/2
        }
        this.truck.destiny.y = newPosition
      }
      if(checkDestiny ===2) {
        if(!this.truck.hasContainer){
          this.truck.hasContainer = true
          const containerId = this.truck.info.targetContainerId
          this.allContainersIds.shift()
          delete state.dynamicObjects[containerId]
        }else{
          this.reiterations.actual ++
          this.truck.hasContainer = false
          this.truck.info.targetContainerId = this.allContainersIds[0]
        }
        
        //this.truck.destiny = {x:28,speed:2}
      }
      //return true
    }
    // if(this.truck.hasContainer){
    //   this.reset()
    // }

    removeObjectsOutsideMap(mapId)
  }
  reset(){
    const mapId = "containers"
    const state = world.getOrCreateMap(mapId, container_makeInitialState);
    if(this.boat){
      delete state.dynamicObjects[this.boat.id]
      this.boat = undefined
    }
    if(this.truck){
      delete state.dynamicObjects[this.truck.id]
      this.truck = undefined
    }
    this.boatWaiting = false
    state.dynamicObjects = {
          ...createContainers({amount:8,superFilaY:4+4*0,maxRelativeY:2}),
          ...createContainers({amount:8,superFilaY:4+4*1,maxRelativeY:2}),
          ...createContainers({amount:8,superFilaY:4+4*2,maxRelativeY:2}),
          ...createContainers({amount:8,superFilaY:4+4*3,maxRelativeY:2}),
          ...createContainers({amount:8,superFilaY:29+4*0,maxRelativeY:2}),
          ...createContainers({amount:8,superFilaY:29+4*1,maxRelativeY:2})
        }
    this.reiterations={
      actual:0,
      max:2
    }
  }
}

export const containersBehaviour:ContainersBehaviour = ContainersBehaviour.instance;
