import { DynamicObject, Position } from "../lib/interfaces.js";

export function createBoat(boat?:Partial<DynamicObject>){
    const defaultBoat:DynamicObject = {
        floorType: "water",
        id:"boat",
        info:{},
        orientation:"NE",
        positionFromServer:{x:0,y:0},
        size:{length:4,width:1},
        type:"boat",
        spriteSelected:"base",
        hasContainer:false
    }
    const realBoat:DynamicObject = {...defaultBoat,...boat}
    return realBoat
}