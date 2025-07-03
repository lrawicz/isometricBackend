import { montacargasAdmin } from "@src/objects/montacargas.js";
import { createContainers, createContainers_new } from "../../objects/containers.js";

export function general_makeInitialState() {
  return { dynamicObjects: {
    ...createContainers_new({amount:20,superFilaY:37,maxRelativeY:2,minX:49.5,maxX:58.5}),
    ...createContainers_new({amount:20,superFilaY:37,maxRelativeY:2,minX:60.5,maxX:69.5}),

    ...createContainers_new({amount:20,superFilaY:40,maxRelativeY:2,minX:49.5,maxX:58.5}),
    ...createContainers_new({amount:20,superFilaY:40,maxRelativeY:2,minX:60.5,maxX:69.5}),

    ...createContainers_new({amount:20,superFilaY:44,maxRelativeY:2,minX:49.5,maxX:58.5}),
    ...createContainers_new({amount:20,superFilaY:44,maxRelativeY:2,minX:60.5,maxX:69.5}),

    ...createContainers_new({amount:20,superFilaY:47,maxRelativeY:2,minX:49.5,maxX:58.5}),
    ...createContainers_new({amount:20,superFilaY:47,maxRelativeY:2,minX:60.5,maxX:69.5}),

    ...montacargasAdmin.addMontacargas({positionFromServer:{x:48.5,y:38}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:48.5,y:41}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:48.5,y:45}}),
    ...montacargasAdmin.addMontacargas({positionFromServer:{x:48.5,y:48}}),
  }};
}