import { groundLevel } from "@src/zlevel.js";
import { createContainers } from "../../objects/containers.js";
import { MapState } from "../world.js";

export function casita_makeInitialState():MapState {
  return { dynamicObjects: 
    {
      barrera01:{
        id:"barrera01",
        orientation:"SE",
        info:{},
        positionFromServer:{x:12,y:9.5,subZ:-1,z:groundLevel+1},
        size:{length:4,width:1},
        type:"barrera",
    },
      barrera02:{
        id:"barrera02",
        orientation:"SE",
        info:{},
        positionFromServer:{x:16,y:9.5,subZ:-1,z:groundLevel+1 },
        size:{length:4,width:1},
        type:"barrera",
      },
    }
};
}