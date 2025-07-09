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
        let offset:Position = {x:0,y:0,z:0}
        switch(item.orientation){
            case "NW":
                offset = {x:item.size.length-1,y:item.size.width-1,z:0}
            break
            case "NE":
                offset = {x:item.size.width-1,y:item.size.length-1,z:0}
            break
            case "SW":
                offset = {x:item.size.length-1,y:item.size.width-1,z:0}
            break
            case "SE":
                offset = {x:item.size.width-1,y:item.size.length-1,z:0}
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
export function moveObjectUsingDestiny(data:{
    entity:DynamicObject,
    changeOrientationSprite?:boolean,
    anotherDestiny?:{speed:number,x?:number,y?:number,z?:number}
}){
    let entity = data.entity
    let changeOrientationSprite = data.changeOrientationSprite||false
    let destiny:{speed:number,x?:number,y?:number,z?:number} = {...{speed:0},...entity.destiny, ...data.anotherDestiny}

    if(destiny.x===undefined && destiny.y===undefined && destiny.z===undefined) {
        console.log("no hay x,y o z en destino")
        return false
    }
    let orientationToUse:Orientation|null = null
    let speedX:number = 0
    let speedY:number = 0
    let speedZ:number = 0
    if(destiny.x !== undefined ){
        speedX = Math.min(Math.abs(entity.positionFromServer.x-(destiny?.x||0)),destiny.speed)
        if(destiny.x<entity.positionFromServer.x) speedX = speedX*-1
        if(destiny.x>entity.positionFromServer.x) orientationToUse="SE"
        if(destiny.x<entity.positionFromServer.x) orientationToUse="NW"
    }
    if(destiny.y !== undefined ){
        speedY = Math.min(Math.abs(entity.positionFromServer.y-(destiny?.y||0)),destiny.speed)
        if(destiny.y<entity.positionFromServer.y)speedY = speedY*-1
        if(destiny.y<entity.positionFromServer.y) orientationToUse="NE"
        if(destiny.y>entity.positionFromServer.y) orientationToUse="SW"
    }
    if(destiny.z !== undefined && entity.positionFromServer.z !== undefined){
        speedZ = Math.min(Math.abs(entity.positionFromServer.z-(destiny?.z||0)),destiny.speed)
        entity.positionFromServer.z +=  (destiny.z<entity.positionFromServer.z)?-speedZ:speedZ
        return null
    }
    if(!orientationToUse) return null
    if(changeOrientationSprite) entity.orientation = orientationToUse
    let offset:Position = {x:0,y:0,z:0}
    offset = {x:speedX,y:speedY,z:0}
    // switch(orientationToUse){
    //     case "NW":
    //         offset = {x:-speed,y:0,z:0}
    //     break;
    //     case "NE":
    //         offset = {x:0,y:-speed,z:0}
    //     break;
    //     case "SW":
    //         offset = {x:0,y:+speed,z:0}
    //     break;
    //     case "SE":
    //         offset = {x:+speed,y:0,z:0}
    //     break;
    // }
    entity.positionFromServer.x += offset.x
    entity.positionFromServer.y += offset.y
}
export function moveObject(mapId:string, entityId:string, speed:number=1, newOrientation?:Orientation){
        const map:MapState|undefined = world.getMap(mapId)
        if(!map) return console.log(`no hay mapa ${mapId}`)
        const entity = map.dynamicObjects[entityId]
        if(newOrientation) entity.orientation = newOrientation
        let offset:Position = {x:0,y:0,z:0}
        switch(entity.orientation){
            case "NW":
                offset = {x:-speed,y:0,z:0}
            break;
            case "NE":
                offset = {x:0,y:-speed,z:0}
            break;
            case "SW":
                offset = {x:0,y:+speed,z:0}
            break;
            case "SE":
                offset = {x:+speed,y:0,z:0}
            break;
        }
        map.dynamicObjects[entityId].positionFromServer.x += offset.x
        map.dynamicObjects[entityId].positionFromServer.y += offset.y
    
    }

export function moveObject2(entity:DynamicObject, speed:number=1, newOrientation?:Orientation,changeOrientationSprite?:boolean){
    if(newOrientation) entity.orientation = newOrientation

    const orientationToUse = newOrientation||entity.orientation
    if(changeOrientationSprite) entity.orientation = orientationToUse
    let offset:Position = {x:0,y:0,z:0}
    switch(orientationToUse){
        case "NW":
            offset = {x:-speed,y:0,z:0}
        break;
        case "NE":
            offset = {x:0,y:-speed,z:0}
        break;
        case "SW":
            offset = {x:0,y:+speed,z:0}
        break;
        case "SE":
            offset = {x:+speed,y:0,z:0}
        break;
    }
    entity.positionFromServer.x += offset.x
    entity.positionFromServer.y += offset.y

}
