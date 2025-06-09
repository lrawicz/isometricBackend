import { world } from "../world.js";
import { container_makeInitialState } from "./containersGenerator.js";
import { moveObject, removeObjectsOutsideMap } from "../../objects/general.js";
import { truckAdmin } from "../../objects/truck.js";
import { DynamicObject } from "../../lib/interfaces.js";
import { createBoat } from "../../objects/boat.js";
import { randInt } from "../../lib/tools/mathTools.js";
import { createContainers } from "../../objects/containers.js";

class ContainersBehaviour{
  private static _instance:ContainersBehaviour | null = null;
  private boatWaiting:boolean = false
  private loaded:boolean = false
  private allContainers:DynamicObject[] = []  
  private targetContainer:DynamicObject|undefined = undefined
  private truck:DynamicObject|undefined = undefined
  private boat:DynamicObject|undefined = undefined
  public static get instance(): ContainersBehaviour {
      if (this._instance === null) this._instance = new ContainersBehaviour();
      return this._instance;
  }
  tick(){
    const mapId = "containers"
    const state = world.getOrCreateMap(mapId, container_makeInitialState);
    
    // Crear bote si no hay
    if(!this.boat){
      this.boat = createBoat({position:{x:36,y:35},size:{length:8,width:1}})
      state.dynamicObjects[this.boat.id] = this.boat  
      return null
    }
    // setear boatLoading si el barco se encuentra a la mitad y loaded = false
    if(this.boat.position.y<(world.getMapLimits(mapId)?.yMax||20)/2 && this.loaded == false) this.boatWaiting = true
    
    //si el barco no esta esperando, que se mueva
    if(!this.boatWaiting) moveObject(mapId,this.boat.id,3,"NE")

    // si el barco ya esta cargado no espera nada y continua el rumbo
    if(this.boatWaiting && this.loaded) this.boatWaiting = false



    // create truck if needed
    if(!this.truck){
      if(this.boatWaiting ){
        const possibleSpawnLocations:Partial<DynamicObject>[] = [
          // {position:{x:27,y:42},orientation:"NE"},
          //  {position:{x:27,y:1},orientation:"SW"},
            {position:{x:1,y:26},orientation:"SE"},
        ]
        const random = randInt(0,possibleSpawnLocations.length-1)
        this.allContainers = Object.values(state.dynamicObjects).filter((item:DynamicObject)=>item.type==="container")
        const indexRandom  = randInt(0,Object.values(this.allContainers).length-1)
        const targetContanerId = Object.values(this.allContainers)[indexRandom].id
        this.truck= truckAdmin.addTruck({
          position:possibleSpawnLocations[random].position,
          orientation:possibleSpawnLocations[random].orientation,
          size:{length:3,width:1},
          hasContainer:false,
          info:{
            containers:[],
            targetContainerId:targetContanerId,
            targetContainerOriginalPosition:{
              x:state.dynamicObjects[targetContanerId].position.x,
              y:state.dynamicObjects[targetContanerId].position.y
            },
            speed:3
          }
        })
        console.log(this.truck)
        state.dynamicObjects[this.truck.id] =this.truck 
      }
      return null
    }

    if(!this.truck.hasContainer && this.truck.info.targetContainerId){
      //llegar a la ruta principal
      if([26,25,24].includes(this.truck.position.y) && this.truck.position.x<=26 && this.truck.position.x>=0 ){
        moveObject(mapId,this.truck.id,this.truck.info.speed,"SE")
        return null
      }

      //moverse en el eje Y
      if([27,28,29,30,31].includes(this.truck.position.x) && this.truck.info.targetContainerOriginalPosition.y+2!==this.truck.position.y){
        this.truck.orientation = this.truck.info.targetContainerOriginalPosition.y+2<this.truck.position.y?"NE":"SW"
        let YDistance = Math.min(
          Math.abs(
            this.truck.info.targetContainerOriginalPosition.y+2-this.truck.position.y
          ),this.truck.info.speed)
          moveObject(mapId,this.truck.id,YDistance)
          return null
      }

      if(this.truck.info.targetContainerOriginalPosition.y===this.truck.position.y-2 && this.truck.info.targetContainerOriginalPosition.x!==this.truck.position.x){
        this.truck.orientation = "NW"
        const XDistance = Math.min(
          Math.abs(
            this.truck.info.targetContainerOriginalPosition.x-this.truck.position.x
          ),this.truck.info.speed)
        moveObject(mapId,this.truck.id,XDistance)

        return null
      }

      if(this.truck.info.targetContainerOriginalPosition.x===this.truck.position.x){
        this.truck.orientation = "SE"
        let sprite:string= state.dynamicObjects[this.truck.info.targetContainerId].spriteSelected
        if(sprite ==="long1") {
          this.truck.info.containers.push(state.dynamicObjects[this.truck.info.targetContainerId].info[0])
          delete state.dynamicObjects[this.truck.info.targetContainerId]
        }
        if(sprite ==="long2") {
          state.dynamicObjects[this.truck.info.targetContainerId].spriteSelected = "long1"
        }
        if(sprite ==="long3") {
          state.dynamicObjects[this.truck.info.targetContainerId].spriteSelected = "long2"
        }
        this.truck.hasContainer = true
        return null
      }
    }
    if(this.truck.hasContainer){
      this.reset()
    }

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
          ...createContainers({amount:50,superFilaY:4+4*0,maxRelativeY:2}),
          ...createContainers({amount:50,superFilaY:4+4*1,maxRelativeY:2}),
          ...createContainers({amount:50,superFilaY:4+4*2,maxRelativeY:2}),
          ...createContainers({amount:50,superFilaY:4+4*3,maxRelativeY:2}),
          ...createContainers({amount:50,superFilaY:29+4*0,maxRelativeY:2}),
          ...createContainers({amount:50,superFilaY:29+4*1,maxRelativeY:2})
        }
  }
}

export const containersBehaviour:ContainersBehaviour = ContainersBehaviour.instance;
