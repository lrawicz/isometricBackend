import { montacargasAdmin } from "@src/objects/montacargas.js";
import { createContainers } from "../../objects/containers.js";
import { truckAdmin } from "@src/objects/truck.js";

export function container_makeInitialState() {
  return { dynamicObjects: 
    {
    ...createContainers({amount:8,superFilaY:3,maxRelativeY:2,minX:2,maxX:10}),
    ...createContainers({amount:8,superFilaY:3,maxRelativeY:2,minX:13,maxX:21}),

    ...createContainers({amount:8,superFilaY:6,maxRelativeY:2,minX:2,maxX:10}),
    ...createContainers({amount:8,superFilaY:6,maxRelativeY:2,minX:13,maxX:21}),


    ...createContainers({amount:8,superFilaY:10,maxRelativeY:2,minX:2,maxX:10}),
    ...createContainers({amount:8,superFilaY:10,maxRelativeY:2,minX:13,maxX:21}),


    ...createContainers({amount:8,superFilaY:13,maxRelativeY:2,minX:2,maxX:10}),
    ...createContainers({amount:8,superFilaY:13,maxRelativeY:2,minX:13,maxX:21}),

    
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:2,y:2}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:2,y:5}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:2,y:9}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:2,y:12}}),

    ...truckAdmin.addTruckWithId(
        {
          positionFromServer:{x:28,y:19},
          orientation:"NE",
          size:{length:4,width:1},
          hasContainer:false
        }
      )
    }

};
}