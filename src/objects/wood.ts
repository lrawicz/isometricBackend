import { groundLevel } from "@src/zlevel.js"
import { DynamicObject } from "../lib/interfaces.js"
import { randomOrder_array } from "../lib/tools/dynamicObject.js"
import { randInt } from "../lib/tools/mathTools.js"
import { wood_makeInitialState } from "../maps/wood/woodGenerator.js"
import { MapState, world } from "../maps/world.js"
import { randomUUID } from "crypto"

export function createWood(
    newData:{amount:number,superFilaY:number,maxRelativeY?:number,
        minX?:number,maxX?:number,
        maxHeight?:number}
    ): Record<string, DynamicObject> {
    const defaultValue:any = 
    {
        amount:10,
        superFilaY:4,
        maxRelativeY:3,
        minX:5,maxX:23,
        maxHeight:2
    }
    const data:{amount:number,
        superFilaY:number,maxRelativeY:number,
        minX:number,maxX:number,
        maxHeight:number
    } = {...defaultValue,...newData}
    const totalWood:DynamicObject[] = []
    let intentos = 10000
    for (let intento= 0; intento < intentos; intento++) {
        const y = data.superFilaY + randInt(1,data.maxRelativeY)
        const x = randInt(data.minX,data.maxX)
        const height = randInt(1,data.maxHeight)
        
        const wood:DynamicObject ={
            floorType: "ground",
            id:`wood-${randomUUID()}`,
            info:{},
            orientation:"SE",
            positionFromServer:{x,y:y,z:groundLevel+1},
            size:{length:1,width:1,height},
            type:"wood",
            spriteSelected:"base",
        }
        if(!totalWood.some((savedEntity:DynamicObject)=>{
            return savedEntity.positionFromServer.x === wood.positionFromServer.x && savedEntity.positionFromServer.y === wood.positionFromServer.y
        })){
            totalWood.push(wood)
        }
        if (totalWood.length===data.amount) break
    }
    return Object.fromEntries(totalWood.map(b => [b.id, b]));

    //return totalWood.reduce((prev,current:DynamicObject)=>({...prev,[current.id]:current}))
}
export function removeWoodFromMap(mapId:string="wood", amount:number=5,superFilaY:number=4):number{
    let result:number = 0
    const data:MapState = world.getOrCreateMap(mapId, wood_makeInitialState);
    if(!data) {
        console.log(`no hay mapa ${mapId}`)
        return 0 
    }

    const candidates = randomOrder_array(data.dynamicObjects)
                        .filter((item:DynamicObject)=>item.type==="wood")
                        .filter((item:DynamicObject)=>item.positionFromServer.y >= superFilaY)
                        .filter((item:DynamicObject)=>item.positionFromServer.y <= superFilaY+3)
    let index = 0
    let removedWood = 1
    const totalAmount = candidates.reduce((prev:number,item:DynamicObject)=>prev + (item.size.height||1),0)
    for (let index = 0; index < candidates.length && amount >0; index++) {
        const candidate = candidates[index];
        if (candidate?.size?.height === undefined || candidate?.size?.height === 1) {
            removedWood = 1
            delete data.dynamicObjects[candidate.id];
        } else {
            removedWood = Math.min(amount, candidate.size.height||1)
            candidate.size.height  =candidate.size.height -removedWood
            if(candidate.size.height ===0) {
                delete data.dynamicObjects[candidate.id];
            }

        }
        result += removedWood
        amount = amount - removedWood
    }
    return result
    }