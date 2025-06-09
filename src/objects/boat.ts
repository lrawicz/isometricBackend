import { DynamicObject, Position } from "@src/lib/interfaces.js";

export function createBoat(boat?:Partial<DynamicObject>){
    const defaultBoat:DynamicObject = {
        floorType: "water",
        id:"boat",
        info:{},
        orientation:"NE",
        position:{x:0,y:0},
        size:{length:4,width:1},
        type:"boat",
        spriteSelected:"base",
        hasContainer:false
    }
    const realBoat:DynamicObject = {...defaultBoat,...boat}
    return realBoat
}
function changeTruckState(mapId:string,truckId:string,newState:string){

}
function removeTruckFromMap(truckId:string,mapId:string){

}

function moveTruck(truckId:string,mapId:string,speed:number,direction:string){

}