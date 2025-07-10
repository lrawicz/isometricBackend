import { montacargasAdmin } from "@src/objects/montacargas.js";
import { createContainers } from "../../objects/containers.js";
import { truckAdmin } from "@src/objects/truck.js";
import { groundLevel } from "@src/zlevel.js";
import { objectWithId } from "@src/objects/general.js";

export function container_makeInitialState() {
  return { dynamicObjects: 
    {
    ...createContainers({amount:8,superFilaY:2.5,maxRelativeY:2,minX:2.5,maxX:10}),
    ...createContainers({amount:8,superFilaY:2.5,maxRelativeY:2,minX:13.5,maxX:21}),

    ...createContainers({amount:8,superFilaY:5.5,maxRelativeY:2,minX:2.5,maxX:10}),
    ...createContainers({amount:8,superFilaY:5.5,maxRelativeY:2,minX:13.5,maxX:21}),


    ...createContainers({amount:8,superFilaY:9.5,maxRelativeY:2,minX:2.5,maxX:10}),
    ...createContainers({amount:8,superFilaY:9.5,maxRelativeY:2,minX:13.5,maxX:21}),


    ...createContainers({amount:8,superFilaY:12.5,maxRelativeY:2,minX:2.5,maxX:10}),
    ...createContainers({amount:8,superFilaY:12.5,maxRelativeY:2,minX:13.5,maxX:21}),

    
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:1.5,y:3,z:groundLevel+1}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:1.5,y:6,z:groundLevel+1}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:1.5,y:10,z:groundLevel+1}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:1.5,y:13,z:groundLevel+1}}),
    ...montacargasAdmin.addGrua({positionFromServer:
      {x:34,y:18,z:groundLevel+1},size:{length:7,width:1}
    }),
    ...objectWithId(truckAdmin.addTruck({
        positionFromServer:{x:28,y:27,z:groundLevel+1},
        orientation:"NE",
        size:{length:3,width:1},
        hasContainer:0
      }))
  }}
}