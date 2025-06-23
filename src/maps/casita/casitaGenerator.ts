import { createContainers } from "../../objects/containers.js";
import { MapState } from "../world.js";

export function casita_makeInitialState():MapState {
  return { dynamicObjects: 
    {
      barrera01:{
        floorType:"ground",
        id:"barrera01",
        orientation:"SE",
        spriteSelected:"base",
        info:{},
        positionFromServer:{x:10,y:9},
        size:{length:3,width:0},
        type:"barrera",
    },
      barrera02:{
        floorType:"ground",
        id:"barrera02",
        orientation:"SE",
        spriteSelected:"base",
        info:{},
        positionFromServer:{x:14,y:9},
        size:{length:3,width:0},
        type:"barrera",
      },
    }
};
}