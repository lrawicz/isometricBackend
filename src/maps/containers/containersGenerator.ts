import { DynamicObject } from "@src/lib/interfaces.js";
import { MapState, world } from "@src/maps/world.js";
import { randInt } from "@src/lib/tools/mathTools.js";
import { randomOrder_array } from "@src/lib/tools/dynamicObject.js";
import { createWood } from "@src/objects/wood.js";
import { createContainers } from "@src/objects/containers.js";

export function container_makeInitialState() {
  return { dynamicObjects: 
    {
    ...createContainers({amount:50,superFilaY:4+4*0,maxRelativeY:2}),
    ...createContainers({amount:50,superFilaY:4+4*1,maxRelativeY:2}),
    ...createContainers({amount:50,superFilaY:4+4*2,maxRelativeY:2}),
    ...createContainers({amount:50,superFilaY:4+4*3,maxRelativeY:2}),

    ...createContainers({amount:50,superFilaY:29+4*0,maxRelativeY:2}),
    ...createContainers({amount:50,superFilaY:29+4*1,maxRelativeY:2})
    }

};
}