import { MapState, world } from "../world.js";
import { container_makeInitialState } from "./containersGenerator.js";
import { moveObjectUsingDestiny, removeObjectsOutsideMap } from "../../objects/general.js";
import { DynamicObject } from "../../lib/interfaces.js";
import { createBoat } from "../../objects/boat.js";
import { numeroMasCercano, shuffle } from "../../lib/tools/mathTools.js";
import { filterByEntity_array } from "@src/lib/tools/dynamicObject.js";
import { waterLevel } from "@src/zlevel.js";

class ContainersBehaviour{
  private static _instance:ContainersBehaviour | null = null;
  //map
  state:MapState|undefined = undefined
  mapId:string = "containers"
    // limites 
  superFilaY:number[] = [2,5,9,12]
  maxRelativeY:number = 2

  //objects
  allContainersIds:string[] = [] 

  boat:DynamicObject|undefined = undefined
  boatWidth:number = 4
  boatLength:number = 17

  montacargas:DynamicObject[] = []
  truck:DynamicObject|undefined = undefined
  actualMontacargaIndex:number|undefined = undefined

  //logic
  scheduleStep:number = 0
  stepStrings:string[] = [
    "--ASIGNAR VALORES INICIALES--", //00
    "Crear barco y asignar containers a obtener", //01
    "Mover barcos a primer destino", //02
    "wait-03", //03
    "Mover camion a container destino", //04
    "wait-05", //05
    "Mover montacargas a destino container", //06
    "wait-07", //07
    "Asignar container a montacargas", //08
    "Mover montacargas a destino camion", //09
    "wait-10", //10
    "asignar container a camion", //11 , => [04||12] // ir a otro container o ir al barco
    "mover camion al barco", //12
    "wait-13", //13
    "Asignar container a barco", //14, => [4 || 15] // buscar mas containers o tomarse el palo
    "wait-15", //15
    "Tomarse el buque", //16, => [softreset,hardreset]
  ]
    // logic.containers
    AmountContainersToUse = 3
    containerIndexFromBoat:number = 0

    //reiterations before hardReset      
    reiterations:{max:number, actual:number} = {max:4,actual:0}

  // testing
  showStepAtLogs:boolean = false
  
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

    if(this.showStepAtLogs)
      console.log(`step: ${this.scheduleStep}, ${this.stepStrings[this.scheduleStep]}`)

    //* 00) obtener objetos*//
    if("--ASIGNAR VALORES INICIALES--" ===this.stepStrings[this.scheduleStep]){
      this.state = world.getOrCreateMap(this.mapId, container_makeInitialState);
      this.allContainersIds = filterByEntity_array(this.state.dynamicObjects,"container")
      .map((item:DynamicObject)=>item.id)
      
      this.montacargas = filterByEntity_array(this.state.dynamicObjects,"montacargas")                          
      this.truck = filterByEntity_array(this.state.dynamicObjects,"truck")[0]
      
      this.scheduleStep++ // next step
      if(this.showStepAtLogs)
        console.log(`step: ${this.scheduleStep}, ${this.stepStrings[this.scheduleStep]}`)
    }
    if(!this.state) return null
    if(!this.truck) return null

    /////////////////
    //01) CREAR BARCO Y asignar containers a obtener 
    if("Crear barco y asignar containers a obtener" === this.stepStrings[this.scheduleStep]){
      const subSetOfContainersIds:string[] = []
      this.allContainersIds = filterByEntity_array(this.state.dynamicObjects,"container")
                                .map((item:DynamicObject)=>item.id)
      const shuffleContainers = shuffle(this.allContainersIds)
      for (let index = 0; index < this.AmountContainersToUse; index++) {
        subSetOfContainersIds.push(shuffleContainers[index])
      }


      this.boat = createBoat({
        positionFromServer:{x:39,y:27+this.boatLength-2,z:waterLevel+1},
        destiny:{speed:3,y:16},
        size:{length:this.boatLength,width:this.boatWidth},
        orientation:"NE",
        info:{
          containerToHave:subSetOfContainersIds
        }
      })
      this.state.dynamicObjects[this.boat.id] = this.boat  
      this.scheduleStep++ // next step
      
      return null
    }
    if (!this.boat) return null

    // 02) MOVER BARCO A PRIMER DESTINO
    if("Mover barcos a primer destino" ===this.stepStrings[this.scheduleStep]){ 
      moveObjectUsingDestiny({entity:this.boat})
      if(this.boat.destiny?.y === this.boat.positionFromServer.y){
        delete this.boat.destiny
        this.scheduleStep++ // next step
      }

      return null
    }
    // 03) wait
    if("wait-03" === this.stepStrings[this.scheduleStep]) {
      this.scheduleStep++ // next step
      return null
    }
    
    //04) MOVER CAMION A PRIMER CONTAINER DESTINO
    if("Mover camion a container destino" === this.stepStrings[this.scheduleStep]){
      this.truck.info.containerToHave = this.boat.info.containerToHave[this.containerIndexFromBoat]
      const containerDestino = this.state.dynamicObjects[this.truck.info.containerToHave]
      let destinoY = numeroMasCercano(this.superFilaY,containerDestino.positionFromServer.y)
      if(this.truck.orientation==="SW"){
        destinoY++
      }
      this.truck.destiny={speed:4,y: destinoY}
      moveObjectUsingDestiny({entity:this.truck,changeOrientationSprite:true})
      if(this.truck.destiny?.y === this.truck.positionFromServer.y){
        delete this.truck.destiny
        this.scheduleStep++ // next step
      }

      return null
    }
    // 05) wait
    if("wait-05" ===this.stepStrings[this.scheduleStep]){
       this.scheduleStep++ // next step
       return null
    }

    // 06) Mover montacargas a destino container
    if("Mover montacargas a destino container" ===this.stepStrings[this.scheduleStep]){
      const containerDestino = this.state.dynamicObjects[this.truck.info.containerToHave]

      const destinoY =numeroMasCercano(this.superFilaY,containerDestino.positionFromServer.y)
      this.actualMontacargaIndex = this.montacargas
        .reduce((prev:number,actualMontacarga:DynamicObject,index:number)=>{
          if(actualMontacarga.positionFromServer.y-1 === destinoY) return index
          return prev
        },-1)
      if(this.actualMontacargaIndex===undefined) return null  
      this.montacargas[this.actualMontacargaIndex].destiny = {
        speed:3,
        x:containerDestino.positionFromServer.x
      }
      this.montacargas[this.actualMontacargaIndex].info.containerToHave = this.truck.info.containerToHave
      moveObjectUsingDestiny({entity:this.montacargas[this.actualMontacargaIndex]})
      if(this.montacargas[this.actualMontacargaIndex].destiny?.x === this.montacargas[this.actualMontacargaIndex].positionFromServer.x){
        this.scheduleStep++ // next step
      }

      return null
    }
    if(this.actualMontacargaIndex===undefined)  return null

    // 07) wait
    if("wait-07" ===this.stepStrings[this.scheduleStep]){
      this.scheduleStep++ // next step
      return null
    }
   
    // 08) asignar container a montacargas
    if("Asignar container a montacargas" === this.stepStrings[this.scheduleStep]){
      let container = this.state.dynamicObjects[this.boat.info.containerToHave[this.containerIndexFromBoat]]

      switch(container.spriteSelected){
        case "long3":
          container.spriteSelected ="long2"
        break
        case "long2":
          container.spriteSelected ="long1"
        break
        case "long1":
          delete this.state.dynamicObjects[this.montacargas[this.actualMontacargaIndex].info.containerToHave]
        break
      }
      this.montacargas[this.actualMontacargaIndex].info.hasContainer = this.montacargas[this.actualMontacargaIndex].info.containerToHave 
      delete this.montacargas[this.actualMontacargaIndex].info.containerToHave 
      this.montacargas[this.actualMontacargaIndex].hasContainer = 1
      this.scheduleStep++ // next step
      return null
    } 

    // 09) Mover montacargas a destino camion
    if("Mover montacargas a destino camion" === this.stepStrings[this.scheduleStep]){

      // asignar container al montacargas

      this.montacargas[this.actualMontacargaIndex].destiny = {
        speed:3,
        x:this.truck.positionFromServer.x -2
      }
      moveObjectUsingDestiny({entity:this.montacargas[this.actualMontacargaIndex]})
      if(this.montacargas[this.actualMontacargaIndex].destiny?.x === this.montacargas[this.actualMontacargaIndex].positionFromServer.x){
        delete this.montacargas[this.actualMontacargaIndex].destiny
        this.scheduleStep++ // next step
      }
      return null
    }
    // 10) wait
    if("wait-10" === this.stepStrings[this.scheduleStep]) {
      this.scheduleStep++ // next step
      return null
    }
    
    // 11) asignar container a camion
    if("asignar container a camion" === this.stepStrings[this.scheduleStep]){
      this.truck.hasContainer = (!this.truck.hasContainer)?1: this.truck.hasContainer+1
      this.montacargas[this.actualMontacargaIndex].hasContainer = 0
      if(this.truck.hasContainer < this.truck.size.length-1 && this.containerIndexFromBoat<this.boat.info.containerToHave.length-1){
        this.containerIndexFromBoat++
        this.scheduleStep = 4
      }else{
        this.scheduleStep++ // next step
      }
      return null
    }
    // 12)mover camion al barco    
    if("mover camion al barco" === this.stepStrings[this.scheduleStep]){
      this.truck.destiny = {
        speed:3,
        y:this.boat.positionFromServer.y
      }
      moveObjectUsingDestiny({entity:this.truck,changeOrientationSprite:true})
      if(this.truck.destiny?.y === this.truck.positionFromServer.y){
        delete this.truck.destiny
        this.scheduleStep++ // next step
      }

      return null
    }
    // 13) wait
    if("wait-13" ===this.stepStrings[this.scheduleStep]){
       this.scheduleStep++ // next step
       return null
    }

    // 14)asignar container a barco 

    if("Asignar container a barco" ===this.stepStrings[this.scheduleStep]){
      this.containerIndexFromBoat++
      this.boat.hasContainer = (this.boat.hasContainer||0) + (this.truck.hasContainer||0)
      this.truck.hasContainer = 0
      if(this.containerIndexFromBoat<=this.boat.info.containerToHave.length-1){
        this.scheduleStep = 4
      }else{
        this.scheduleStep++ // next step
      }

      return null
    }
    // 15)wait 
    if("wait-15" === this.stepStrings[this.scheduleStep]) {
      this.scheduleStep++ // next step
      return null
    }

    // 16) tomarse el "buque"

    if("Tomarse el buque" === this.stepStrings[this.scheduleStep]){
      this.boat.destiny = {
        y:-this.boat.size.length,
        speed:3
      }
      moveObjectUsingDestiny({entity:this.boat})
      if(this.boat.destiny?.y === this.boat.positionFromServer.y) {
        this.reiterations.actual++
        if(this.reiterations.actual < this.reiterations.max){
          this.softReset()
        }else{
          this.hardReset()
        }
      }
      return null
    }

  }
  //mantener el stock de contenedores y reiniciar el resto de los elementos
  softReset(){  
    delete this.boat
    this.boat = undefined
    this.scheduleStep = 0
    this.containerIndexFromBoat = 0
  }
  //reiniciar todo, incluyendo el stock de contenedores
  hardReset(){
    this.softReset()
    world.resetMap(this.mapId,container_makeInitialState)
  }
}

export const containersBehaviour:ContainersBehaviour = ContainersBehaviour.instance;
