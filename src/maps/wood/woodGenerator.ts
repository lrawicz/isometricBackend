import { DynamicObject } from "../../lib/interfaces.js";
import { createWood } from "../../objects/wood.js";

//superFilaY:4|12|19

export function wood_makeInitialState() {
  return { dynamicObjects: 
    {
    ...createWood({amount:50,superFilaY:4.5}),
    ...createWood({amount:50,superFilaY:12.5}),
    }

};
}