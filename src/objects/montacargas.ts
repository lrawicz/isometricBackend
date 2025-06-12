import { DynamicObject, Orientation, Position } from "../lib/interfaces.js";
import { MapState, world } from "../maps/world.js";
import { randomUUID } from "crypto";

class MontacargasAdmin{
    private static _instance:MontacargasAdmin | null = null;
    public static get instance(): MontacargasAdmin {
        if (this._instance === null) this._instance = new MontacargasAdmin();
        return this._instance;
    }
    removeTruckFromMap(truckId:string,mapId:string){
        const map:MapState|undefined = world.getMap(mapId)
        if(!map) return console.log(`no hay mapa ${mapId}`)
        delete map.dynamicObjects[truckId]
    }
    changeTruckState(mapId:string,truckId:string,newState:string){
    
    }
    addMontacargas(newMontacarga:Partial<DynamicObject>){
        const id = randomUUID()
        const defaultMontacargasFront :DynamicObject= {
            floorType: "ground",
            id:"TO BE SET",
            info:{},
            orientation:"SE",
            positionFromServer:{x:0,y:0},
            size:{length:1,width:2,height:1},
            type:"montacargas",
            spriteSelected:"base",
        }
        const defaultMontacargasBack :DynamicObject= {
            floorType: "ground",
            id:"TO BE SET",
            info:{},
            orientation:"SE",
            positionFromServer:{x:0,y:0},
            size:{length:1,width:2,height:1},
            type:"montacargas",
            nonInteractive:true,
            spriteSelected:"base",
        }
        const MontacargasFront:DynamicObject = {
            ...defaultMontacargasFront,...newMontacarga,
            id:`montacargas-${id}-Front`,
            positionFromServer:{
                ...defaultMontacargasFront.positionFromServer,
                ...newMontacarga.positionFromServer,
                superZ:1
            }
        }
        const MontacargasBack:DynamicObject = {
            ...defaultMontacargasBack,
            ...newMontacarga,
            id:`montacargas-${id}-Back`,
            positionFromServer:{
                ...defaultMontacargasBack.positionFromServer,
                ...newMontacarga.positionFromServer,
                superZ:0
            }
        }
        MontacargasBack.positionFromServer.y = MontacargasBack.positionFromServer.y-1.0001
        return {
            [MontacargasFront.id]:MontacargasFront,
            //[MontacargasBack.id]:MontacargasBack
        }
    }
}


export const montacargasAdmin:MontacargasAdmin = MontacargasAdmin.instance;
