import { MapState, world } from "../world.js";
import { container_makeInitialState } from "./containersGenerator.js";
import { moveObjectUsingDestiny, removeObjectsOutsideMap } from "../../objects/general.js";
import { truckAdmin } from "../../objects/truck.js";
import { DynamicObject } from "../../lib/interfaces.js";
import { createBoat } from "../../objects/boat.js";
import { numeroMasCercano, randInt } from "../../lib/tools/mathTools.js";
import { createContainers } from "../../objects/containers.js";
import { montacargasAdmin } from "@src/objects/montacargas.js";

class ContainersBehaviour{
  private static _instance:ContainersBehaviour | null = null;
  //map
  state:MapState|undefined = undefined
  mapId:string = "containers"
  //objects
  allContainersIds:string[] = []  
  boat:DynamicObject|undefined = undefined
  montacargas:DynamicObject[] = []
  truck:DynamicObject|undefined = undefined
  actualMontacargaIndex:number|undefined = undefined
  //logic
  intento:number =1
  superFilaY:number[] = [2,5,9,12]
  maxRelativeY:number = 2
  scheduleStep:number = 0
  reiterations:{max:number, actual:number} = {max:2,actual:0}
  boatWaiting:boolean = false

  // testing
  testing:boolean = false
  
  public static get instance(): ContainersBehaviour {
      if (this._instance === null) this._instance = new ContainersBehaviour();
      return this._instance;
  }
  behaviour(){
    this.tick()
    removeObjectsOutsideMap(this.mapId)
  }
  tick(){
    const montacargaMax = {minX:2,maxX:25}
    const stepStrings = [
      "ASIGNAR VALORES", //00
      "CREAR BARCO Y asignar containers a obtener ", //01
      "MOVER BARCO A PRIMER DESTINO", //02
      "wait", //03
      "MOVER CAMION A PRIMER CONTAINER DESTINO", //04
      "wait", //05
      "Mover montacargas a destino container", //06
      "wait", //07
      "Mover montacargas a destino camion", //08
      "wait", //09
      "mover camion al barco", //10
      "wait", //11
      "asignar container a barco ", //12
      "wait ", //13
      "tomarse el buque", //14
    ]

    //* obtener objetos*//
    if(this.scheduleStep ===0){
      if(this.testing) console.log(`step: ${this.scheduleStep}`)

      this.state = world.getOrCreateMap(this.mapId, container_makeInitialState);
      this.allContainersIds = Object.values(this.state.dynamicObjects)
      .filter((item:DynamicObject)=>item.type==="container")
      .map((item:DynamicObject)=>item.id)
      
      this.montacargas = Object.values(this.state.dynamicObjects)
      .filter((item:DynamicObject)=>item.type==="montacargas")
      this.truck = Object.values(this.state.dynamicObjects)
      .filter((item:DynamicObject)=>item.type==="truck")[0]
      this.scheduleStep++ // next step
    }
    if(this.testing){
      console.log(`step: ${this.scheduleStep}, ${stepStrings[this.scheduleStep]}`)
    }
    if(!this.state) return null
    if(!this.truck) return null
    /////////////////
    //01) CREAR BARCO Y asignar containers a obtener 
    if(this.scheduleStep ===1){
      let containersIds:string[] = ["","",""] //obtener 3
      containersIds = containersIds.map((item)=>
        this.allContainersIds[randInt(0,this.allContainersIds.length-1)]
      )
      for (let index = 0; index < containersIds.length; index++) {
        containersIds[index] = this.allContainersIds[randInt(0,this.allContainersIds.length-1)]
      }

      const boatLength = 4
      this.boat = createBoat({
        positionFromServer:{x:37,y:27+boatLength-2},
        destiny:{speed:3,y:16},
        size:{length:boatLength,width:1},
        orientation:"NE",
        info:{
          containerToHave:containersIds
        }
      })
      this.state.dynamicObjects[this.boat.id] = this.boat  
      this.scheduleStep++ // next step
      
      return null
    }
    if (!this.boat) return null

    // 02) MOVER BARCO A PRIMER DESTINO
    if(this.scheduleStep ===2){ 
      moveObjectUsingDestiny(this.boat)
      if(this.boat.destiny?.y === this.boat.positionFromServer.y){
        delete this.boat.destiny
        this.scheduleStep++ // next step
      }

      return null
    }
    // 03) wait
    if(3 ===this.scheduleStep) {
      this.scheduleStep++ // next step
      return null
    }
    
    //04) MOVER CAMION A PRIMER CONTAINER DESTINO
    if(this.scheduleStep ===4){
      const containerDestino = this.state.dynamicObjects[this.boat.info.containerToHave[0]]
      const destinoY = numeroMasCercano(this.superFilaY,containerDestino.positionFromServer.y) -1
      this.truck.destiny={speed:4,y: destinoY}
      moveObjectUsingDestiny(this.truck,true)
      if(this.truck.destiny?.y === this.truck.positionFromServer.y){
        delete this.truck.destiny
        this.scheduleStep++ // next step
      }

      return null
    }
    // 05) wait
    if(5 ===this.scheduleStep){
       this.scheduleStep++ // next step
       return null
    }

    // 06) Mover montacargas a destino container
    if(this.scheduleStep ===6){
      const containerDestino = this.state.dynamicObjects[this.boat.info.containerToHave[0]]
      const destinoY =numeroMasCercano(this.superFilaY,containerDestino.positionFromServer.y)
      this.actualMontacargaIndex = this.montacargas
        .reduce((prev:number,actualMontacarga:DynamicObject,index:number)=>{
          if(actualMontacarga.positionFromServer.y === destinoY) return index
          return prev
        },-1)
      if(this.actualMontacargaIndex===undefined) return null  
      this.montacargas[this.actualMontacargaIndex].destiny = {
        speed:3,
        x:containerDestino.positionFromServer.x
      }
      moveObjectUsingDestiny(this.montacargas[this.actualMontacargaIndex])
      if(this.montacargas[this.actualMontacargaIndex].destiny?.x === this.montacargas[this.actualMontacargaIndex].positionFromServer.x){
        delete this.montacargas[this.actualMontacargaIndex].destiny
        this.montacargas[this.actualMontacargaIndex].hasContainer = true
        this.scheduleStep++ // next step
      }

      return null
    }
    if(this.actualMontacargaIndex===undefined)  return null

    // 07) wait
    if(7 ===this.scheduleStep){
      this.scheduleStep++ // next step
      return null
    } 

    // 08) Mover montacargas a destino camion
    if(this.scheduleStep ===8){
      this.montacargas[this.actualMontacargaIndex].destiny = {
        speed:3,
        x:this.truck.positionFromServer.x -2
      }
      moveObjectUsingDestiny(this.montacargas[this.actualMontacargaIndex])
      if(this.montacargas[this.actualMontacargaIndex].destiny?.x === this.montacargas[this.actualMontacargaIndex].positionFromServer.x){
        delete this.montacargas[this.actualMontacargaIndex].destiny
        this.montacargas[this.actualMontacargaIndex].hasContainer = false
        this.scheduleStep++ // next step
      }
      return null
    }
    // 09) wait
    if(9 === this.scheduleStep) {
      this.scheduleStep++ // next step
      return null
    }

    // 10)mover camion al barco    
    if(this.scheduleStep ===10){
      this.truck.hasContainer = true
      this.truck.destiny = {
        speed:3,
        y:this.boat.positionFromServer.y
      }
      moveObjectUsingDestiny(this.truck,true)
      if(this.truck.destiny?.y === this.truck.positionFromServer.y){
        delete this.truck.destiny
        this.scheduleStep++ // next step
      }

      return null
    }
    // 11) wait
    if(11 === this.scheduleStep){
       this.scheduleStep++ // next step
       return null
    }

    // 12)asignar container a barco 
    if(this.scheduleStep ===12){
      this.truck.hasContainer = false
      this.boat.hasContainer = true
      this.scheduleStep++ // next step
      return null
    }
    // 13)wait 
    if(13 === this.scheduleStep) {
      this.scheduleStep++ // next step
      return null
    }

    // 14) tomarse el "buque"
    if(this.scheduleStep ===14){
      this.boat.destiny = {
        y:-this.boat.size.length,
        speed:3
      }
      moveObjectUsingDestiny(this.boat)
      if(this.boat.destiny?.y === this.boat.positionFromServer.y){
        delete this.boat
        this.boat = undefined
        this.scheduleStep = 1
      }
      return null
    }

    //this.reset()
    

 

  }
  reset(){
    this.state = container_makeInitialState()

    return null
    // if(this.boat){
    //   delete state.dynamicObjects[this.boat.id]
    //   this.boat = undefined
    // }
    // if(this.truck){
    //   delete state.dynamicObjects[this.truck.id]
    //   this.truck = undefined
    // }
    // this.boatWaiting = false
    // this.state = container_makeInitialState()
    // this.reiterations={
    //   actual:0,
    //   max:2
    // }
  }
}

export const containersBehaviour:ContainersBehaviour = ContainersBehaviour.instance;
