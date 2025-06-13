import { DynamicObject, Orientation, Position } from "../lib/interfaces.js";
import { volumeMinMax } from "../lib/tools/spaceInMap.js";
import { MapState, world } from "../maps/world.js";

export function amountOfTypeInMap(mapID:string, type:string) {
    const map:MapState|undefined =  world.getMap(mapID)
    if(!map) return 0
    return Object.values(map.dynamicObjects).filter((item:DynamicObject )=>{
        return item.type === type
    }).length
}
export function removeObjectsOutsideMap(mapID:string,conExcedente:boolean= true){
    const map:MapState|undefined =  world.getMap(mapID)
    const mapLimits:volumeMinMax|undefined = world.getMapLimits(mapID)
    if(!map||!mapLimits) return null
    Object.values(map.dynamicObjects)
        .filter((item:DynamicObject )=>{
        let offset:Position = {x:0,y:0}
        switch(item.orientation){
            case "NW":
                offset = {x:item.size.length-1,y:item.size.width-1}
            break
            case "NE":
                offset = {x:item.size.width-1,y:item.size.length-1}
            break
            case "SW":
                offset = {x:item.size.length-1,y:item.size.width-1}
            break
            case "SE":
                offset = {x:item.size.width-1,y:item.size.length-1}
            break
        }
        if(conExcedente){
            return  item.positionFromServer.x + offset.x < mapLimits.xMin || 
                    item.positionFromServer.x - offset.x > mapLimits.xMax  ||
                    item.positionFromServer.y + offset.y < mapLimits.yMin || 
                    item.positionFromServer.y - offset.y > mapLimits.yMax      
        }else{
            return  item.positionFromServer.x < mapLimits.xMin || 
                    item.positionFromServer.x + offset.x > mapLimits.xMax  ||
                    item.positionFromServer.y < mapLimits.yMin || 
                    item.positionFromServer.y + offset.y > mapLimits.yMax  
        }

    }).map((item:DynamicObject)=>{
        delete map.dynamicObjects[item.id]
    })
}
export function moveObjectUsingDestiny(entity:DynamicObject,changeOrientationSprite?:boolean){
    if(!entity.destiny){
        console.log("no hay destino")
        return false
    }
    if(entity.destiny.x===undefined && entity.destiny.y===undefined) {
        console.log("no hay x o y en destino")
        return false
    }
    let orientationToUse:Orientation|null = null
    let speed:number = 0

    if(entity.destiny.x !== undefined ){
        speed = Math.min(Math.abs(entity.positionFromServer.x-(entity.destiny?.x||0)),entity.destiny.speed)
        if(entity.destiny.x>entity.positionFromServer.x) orientationToUse="SE"
        if(entity.destiny.x<entity.positionFromServer.x) orientationToUse="NW"
    }
    if(entity.destiny.y !== undefined ){
        speed = Math.min(Math.abs(entity.positionFromServer.y-(entity.destiny?.y||0)),entity.destiny.speed)
        if(entity.destiny.y<entity.positionFromServer.y) orientationToUse="NE"
        if(entity.destiny.y>entity.positionFromServer.y) orientationToUse="SW"
    }
    if(!orientationToUse) return null
    if(changeOrientationSprite) entity.orientation = orientationToUse
    let offset:Position = {x:0,y:0}
    switch(orientationToUse){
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
    entity.positionFromServer.x += offset.x
    entity.positionFromServer.y += offset.y
  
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
        map.dynamicObjects[entityId].positionFromServer.x += offset.x
        map.dynamicObjects[entityId].positionFromServer.y += offset.y
    
    }

export function moveObject2(entity:DynamicObject, speed:number=1, newOrientation?:Orientation,changeOrientationSprite?:boolean){
    if(newOrientation) entity.orientation = newOrientation

    const orientationToUse = newOrientation||entity.orientation
    if(changeOrientationSprite) entity.orientation = orientationToUse
    let offset:Position = {x:0,y:0}
    switch(orientationToUse){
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
    entity.positionFromServer.x += offset.x
    entity.positionFromServer.y += offset.y

}
