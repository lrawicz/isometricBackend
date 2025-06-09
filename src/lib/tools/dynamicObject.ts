import { DynamicObject } from "../interfaces.js";

export function randomOrder_array(dynamicObjects:Record<string, DynamicObject>):DynamicObject[] {
    return Object.values(dynamicObjects)
    .sort(() => Math.random() - 0.5)
}
 
export  function randomOrder_object(dynamicObjects:Record<string, DynamicObject>):Record<string, DynamicObject> {
    return randomOrder_array(dynamicObjects)
            .reduce((prev:Record<string, DynamicObject>,current:DynamicObject)=>{
                prev[current.id] = current;
                return prev;
            },{});
}