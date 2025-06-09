import { DynamicObject, Orientation, Position } from "@src/lib/interfaces.js";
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
export function moveObject(mapId:string, entityId:string, speed:number=1, newOrientation?:Orientation){
        const map:MapState|undefined = world.getMap(mapId)
        if(!map) return console.log(`no hay mapa ${mapId}`)
        const entity = map.dynamicObjects[entityId]
        if(newOrientation) entity.orientation = newOrientation
        let offset:Position = {x:0,y:0}
        switch(entity.orientation){
            case "NW":
                offset = {x:-speed,y:0}
            break;
            case "NE":
                offset = {x:0,y:-speed}
            break;
            case "SW":
                offset = {x:0,y:+speed}
            break;
            case "SE":
                offset = {x:+speed,y:0}
            break;
        }
        map.dynamicObjects[entityId].position.x += offset.x
        map.dynamicObjects[entityId].position.y += offset.y
    
    }