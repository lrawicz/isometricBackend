import { DynamicObject, Position } from "@src/lib/interfaces.js";
import { volumeMinMax } from "@src/lib/tools/spaceInMap.js";
import { MapState, world } from "@src/maps/world.js";

export function amountOfTypeInMap(mapID:string, type:string) {
    const map:MapState|undefined =  world.getMap(mapID)
    if(!map) return 0
    return Object.values(map.dynamicObjects).filter((item:DynamicObject )=>{
        return item.type === type
    }).length
}
export function removeObjectsOutsideMap(mapID:string){
    const map:MapState|undefined =  world.getMap(mapID)
    const mapLimits:volumeMinMax|undefined = world.getMapLimits(mapID)
    if(!map||!mapLimits) return null
    Object.values(map.dynamicObjects).filter((item:DynamicObject )=>{
        let offset:Position = {x:0,y:0}
        switch(item.orientation){
            case "NW":
                offset = {x:item.size.length,y:item.size.width}
            break
            case "NE":
                offset = {x:item.size.width,y:item.size.length}
            break
            case "SW":
                offset = {x:item.size.length,y:item.size.width}
            break
            case "SE":
                offset = {x:item.size.width,y:item.size.length}
            break
        }
        return  item.position.x - offset.x < mapLimits.xMin || 
                item.position.x > mapLimits.xMax  ||
                item.position.y - offset.y < mapLimits.yMin || 
                item.position.y > mapLimits.yMax  

    }).map((item:DynamicObject)=>{
        delete map.dynamicObjects[item.id]
    })
}