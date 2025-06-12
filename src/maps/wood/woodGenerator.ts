import { DynamicObject } from "../../lib/interfaces.js";
import { createWood } from "../../objects/wood.js";

//superFilaY:4|12|19

export function wood_makeInitialState() {
  return { dynamicObjects: 
    {
    ...createWood({amount:50,superFilaY:4}),
    ...createWood({amount:50,superFilaY:12}),
    }

};
}

function createTrucks(amount:number){
    
    //maps.get("wood")
    const pos1= {x:30,y:16,orientation:"NW"}
    const pos2= {x:0,y:18,orientation:"SE"}
    const pos3= {x:0,y:10,orientation:"SE"}
    const pos4= {x:30,y:8,orientation:"NW"}
    let a:DynamicObject ={
        floorType: "ground",
        id:"camion",
        info:{},
        orientation:"NW",
        positionFromServer:{x:30,y:16},
        size:{length:1,width:1},
        type:"truck",
        spriteSelected:"base",
        hasContainer:true
    }
}