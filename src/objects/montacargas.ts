import { groundLevel } from "@src/zlevel.js";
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
    addGrua(newGrua:Partial<DynamicObject>){
        const id = randomUUID()
        const defaultGrua :DynamicObject= {
            floorType: "ground",
            id:"TO BE SET",
            info:{},
            orientation:"SE",
            positionFromServer:{x:0,y:0,z:groundLevel+1},
            size:{width:4,length:4,height:4},
            type:"grua",
            spriteSelected:"base",
        }
        const grua:DynamicObject = {
            ...defaultGrua,...newGrua,
            id:`montacargas-${id}`,
            positionFromServer:{
                ...defaultGrua.positionFromServer,
                ...newGrua.positionFromServer,
            }
        }
        return {
            [grua.id]:grua,
        }

    }

    addMontacargas(newMontacarga:Partial<DynamicObject>){
        const id = randomUUID()
        const defaultMontacargasFront :DynamicObject= {
            floorType: "ground",
            id:"TO BE SET",
            info:{},
            orientation:"SE",
            positionFromServer:{x:0,y:0,z:groundLevel+1},
            size:{length:1,width:2,height:1},
            type:"montacargas",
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
        return {
            [MontacargasFront.id]:MontacargasFront,
        }
    }
}


export const montacargasAdmin:MontacargasAdmin = MontacargasAdmin.instance;
