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
    addGrua(newGrua:Partial<DynamicObject>){
        const defaultGrua :DynamicObject= {
            floorType: "ground",
            id:`grua-${randomUUID()}`,
            info:{},
            orientation:"SE",
            positionFromServer:{x:0,y:0,z:groundLevel+1},
            size:{width:4,length:4,height:4},
            type:"grua",
            spriteSelected:"base",
        }
        const grua:DynamicObject = {
            ...defaultGrua,...newGrua,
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
        const defaultMontacargasFront :DynamicObject= {
            floorType: "ground",
            id:`montacargas-${randomUUID()}-Front`,
            info:{},
            orientation:"SE",
            positionFromServer:{x:0,y:0,z:groundLevel+1},
            size:{length:1,width:2,height:1},
            type:"montacargas",
            spriteSelected:"base",
        }
        const MontacargasFront:DynamicObject = {
            ...defaultMontacargasFront,...newMontacarga,
            
            positionFromServer:{
                ...defaultMontacargasFront.positionFromServer,
                ...newMontacarga.positionFromServer,
                subZ:1
            }
        }
        return {
            [MontacargasFront.id]:MontacargasFront,
        }
    }
}


export const montacargasAdmin:MontacargasAdmin = MontacargasAdmin.instance;
