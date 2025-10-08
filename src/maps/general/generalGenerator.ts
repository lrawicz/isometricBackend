import { montacargasAdmin } from "@src/objects/montacargas.js";
import { createContainers, createContainers_new } from "../../objects/containers.js";
import { groundLevel } from "@src/zlevel.js";
import { truckAdmin } from "@src/objects/truck.js";
import { objectWithId } from "@src/objects/general.js";
import { MapState } from "../world.js";

export function general_makeInitialState(): MapState{
  return { 
    dynamicObjects: {
    ...createContainers_new({amount:20,superFilaY:37,maxRelativeY:2,minX:49.5,maxX:58.5}),
    ...createContainers_new({amount:20,superFilaY:37,maxRelativeY:2,minX:60.5,maxX:69.5}),

    ...createContainers_new({amount:20,superFilaY:40,maxRelativeY:2,minX:49.5,maxX:58.5}),
    ...createContainers_new({amount:20,superFilaY:40,maxRelativeY:2,minX:60.5,maxX:69.5}),

    ...createContainers_new({amount:20,superFilaY:44,maxRelativeY:2,minX:49.5,maxX:58.5}),
    ...createContainers_new({amount:20,superFilaY:44,maxRelativeY:2,minX:60.5,maxX:69.5}),

    ...createContainers_new({amount:20,superFilaY:47,maxRelativeY:2,minX:49.5,maxX:58.5}),
    ...createContainers_new({amount:20,superFilaY:47,maxRelativeY:2,minX:60.5,maxX:69.5}),

    ...montacargasAdmin.addMontacargas({positionFromServer:{x:48.5,y:38,z:groundLevel+1}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:48.5,y:41,z:groundLevel+1}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:48.5,y:45,z:groundLevel+1}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:48.5,y:48,z:groundLevel+1}}),
    
    ...objectWithId(truckAdmin.addTruck({
      id:"mainTruck",
      positionFromServer:{x:70.5,y:23.5,z:groundLevel+1},
      size:{length:3,width:1},
      orientation:"SW"
    }))
  }};
}