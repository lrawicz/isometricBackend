import { DynamicObject } from "../lib/interfaces.js"
import { randInt } from "../lib/tools/mathTools.js"
import { randomUUID } from "crypto"

export function createContainers(
    newData?:{amount:number,superFilaY:number,maxRelativeY?:number,
        minX?:number,maxX?:number}
    ): Record<string, DynamicObject> {
    const defaultValue:any = 
    {
        amount:10,
        superFilaY:4,
        maxRelativeY:3,
        minX:5,maxX:23
    }
    const data:{amount:number,
        superFilaY:number,maxRelativeY:number,
        minX:number,maxX:number
    } = {...defaultValue,...newData}
    const totalContainers:DynamicObject[] = []
    let intentos = 10000
    for (let intento= 0; intento < intentos; intento++) {
        const y = data.superFilaY - randInt(0,data.maxRelativeY-1)
        const x = randInt(data.minX,data.maxX)
        let subAmount = randInt(1,3)
        let containerInfo:any = []
        for (let i = 0; i < subAmount; i++) {
            containerInfo.push ({
                id:randomUUID()
            })
        }
        const container:DynamicObject ={
            floorType: "ground",
            id:`container-${randomUUID()}`,
            info:{containers:containerInfo},
            orientation:"SE",
            positionFromServer:{x,y},
            size:{length:1,width:1},
            type:"container",
            spriteSelected:`long${subAmount}`,
            hasContainer:true
        }
        
        if(!totalContainers.some((savedEntity:DynamicObject)=>{
            return savedEntity.positionFromServer.x === container.positionFromServer.x && savedEntity.positionFromServer.y === container.positionFromServer.y
        })){
            totalContainers.push(container)
        }
        if (totalContainers.length===data.amount) break
    }
    return Object.fromEntries(totalContainers.map(b => [b.id, b]));

    //return totalWood.reduce((prev,current:DynamicObject)=>({...prev,[current.id]:current}))
}