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
export function filterByEntity_array(allObjects:Record<string, DynamicObject>,entityType:string|string[]):DynamicObject[]{
    if(typeof entityType === "string") entityType = [entityType]
    return Object.values(allObjects)
              .filter((item:DynamicObject)=>{
                for (let index = 0; index < entityType.length; index++) {
                    if (item.type === entityType[index]) return true
                }
                return false
              })
}
export function filterByEntity_object(allObjects:Record<string, DynamicObject>,entityType:string|string[]):Record<string, DynamicObject>{
    return filterByEntity_array(allObjects,entityType).reduce((prev:Record<string, DynamicObject>,current:DynamicObject)=>{
        prev[current.id] = current
        return prev
    },{})
    

}