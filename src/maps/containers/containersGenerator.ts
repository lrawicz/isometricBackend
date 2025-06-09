import { createContainers } from "../../objects/containers.js";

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