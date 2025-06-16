import { randInt } from "@src/lib/tools/mathTools.js";
import { DynamicObject, Orientation, Position } from "../lib/interfaces.js";
import { MapState, world } from "../maps/world.js";
import { randomUUID } from "crypto";

class TruckAdmin{
    private static _instance:TruckAdmin | null = null;
    public static get instance(): TruckAdmin {
        if (this._instance === null) this._instance = new TruckAdmin();
        return this._instance;
    }
    removeTruckFromMap(truckId:string,mapId:string){
        const map:MapState|undefined = world.getMap(mapId)
        if(!map) return console.log(`no hay mapa ${mapId}`)
        delete map.dynamicObjects[truckId]
    }
    changeTruckState(mapId:string,truckId:string,newState:string){
    
    }
    addTruckWithId(newTruck:Partial<DynamicObject>):Record<string,DynamicObject>{
        const result = this.addTruck(newTruck)
        return {[result.id]:result}
    }
    addTruck(newTruck:Partial<DynamicObject>):DynamicObject{
        const defaultTruck :DynamicObject= {
            floorType: "ground",
            id:`truck-${randomUUID()}`,
            info:{
                patente:this.crearPatente()
            },
            orientation:"NW",
            positionFromServer:{x:0,y:0},
            size:{length:1,width:1},
            type:"truck",
            spriteSelected:"base",
            hasContainer:0
        }
        return {...defaultTruck,...newTruck}
    }

    crearPatente(){
        //A-0000-AAA
        const letrasUpper:string[] = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
        return`${letrasUpper[randInt(0,letrasUpper.length-1)]}-${randInt(0,9)}${randInt(0,9)}${randInt(0,9)}${randInt(0,9)}-${letrasUpper[randInt(0,letrasUpper.length-1)]}${letrasUpper[randInt(0,letrasUpper.length-1)]}${letrasUpper[randInt(0,letrasUpper.length-1)]}`
    }
    
}

export const truckAdmin:TruckAdmin = TruckAdmin.instance;

