import { DynamicObject, Orientation, Position } from "@src/lib/interfaces.js";
import { MapState, world } from "@src/maps/world.js";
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
    moveTruck(mapId:string, trackId:string, speed:number=1, newOrientation?:Orientation){
        const map:MapState|undefined = world.getMap(mapId)
        if(!map) return console.log(`no hay mapa ${mapId}`)
        const track = map.dynamicObjects[trackId]
        if(newOrientation) track.orientation = newOrientation
        let offset:Position = {x:0,y:0}
        switch(track.orientation){
            case "NW":
                offset = {x:-speed,y:0}
            break;
            case "NE":
                offset = {x:+speed,y:0}
            break;
            case "SW":
                offset = {x:0,y:+speed}
            break;
            case "SE":
                offset = {x:0,y:-speed}
            break;
        }
        map.dynamicObjects[trackId].position.x += offset.x
        map.dynamicObjects[trackId].position.y += offset.y
    
    }
    changeTruckState(mapId:string,truckId:string,newState:string){
    
    }
    addTruckToMap(mapId:string,newTruck:Partial<DynamicObject>){
        const map:MapState|undefined = world.getMap(mapId)
        const defaultTruck :DynamicObject= {
            floorType: "ground",
            id:`truck-${randomUUID()}`,
            info:{},
            orientation:"NW",
            position:{x:0,y:0},
            size:{length:1,width:1},
            type:"truck",
            spriteSelected:"base",
            hasContainer:true
        }
        if(!map){
            console.log(`no hay mapa ${mapId}`)
            return null
        }
        let track:DynamicObject = {...defaultTruck,...newTruck}
        map.dynamicObjects[track.id] = track
    }
}


export const truckAdmin:TruckAdmin = TruckAdmin.instance;
