import { groundLevel } from "@src/zlevel.js"
import { DynamicObject } from "../lib/interfaces.js"
import { randInt } from "../lib/tools/mathTools.js"
import { randomUUID } from "crypto"



export function createIDForContainer(){
    let result = ""
    const possibleNumbers:string[] = ["0","1","2","3","4","5","6","7","8","9"]
    const possibleLetter:string[] = [
        "A","B","C","D","E","F",
        "G","H","I","J","K","L",
        "M","N","O","P","Q","R",
        "S","T","U","V","W","X",
        "Y","Z"]
    for (let index = 0; index < 10; index++) {
        let choosenArray = randInt(0,1) === 0 ? possibleNumbers : possibleLetter
        result += choosenArray[randInt(0,choosenArray.length-1)]
    }
    return result
}
export function createContainers_new(
    newData?:{amount:number,superFilaY:number,maxRelativeY?:number,
        minX?:number,maxX?:number}
    ){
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
    const possibleColors = ["#256EFF","#46237A","#3DDC97","#FCFCFC","#FF495C","#DAA520"]
    for (let intento= 0; intento < intentos; intento++) {
        const subY = randInt(0,2)
        const y = data.superFilaY + randInt(0,data.maxRelativeY-1)+(subY)/3+1/(3*2)
        const x = randInt(data.minX,data.maxX)
        const info = {identificador:{id:`${createIDForContainer()}-test`}}
        const container:DynamicObject ={
            floorType: "ground",
            id:`container-${randomUUID()}`,
            info,
            orientation:"SE",
            positionFromServer:{x,y,z:groundLevel+1},
            size:{width:1/3,length:1,height:0.5},
            type:"container",
            color:possibleColors[randInt(0,possibleColors.length-1)],
            spriteSelected:`none`,
        }
        if(!totalContainers.some((savedEntity:DynamicObject)=>{
            return savedEntity.positionFromServer.x === container.positionFromServer.x && savedEntity.positionFromServer.y === container.positionFromServer.y
        })){
            totalContainers.push(container)
        }
        if (totalContainers.length===data.amount) break
    }
    return Object.fromEntries(totalContainers.map(b => [b.id, b]));

}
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
        const y = data.superFilaY + randInt(0,data.maxRelativeY-1)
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
            positionFromServer:{x,y,z:groundLevel+1},
            size:{length:1,width:1},
            type:"container",
            spriteSelected:`long${subAmount}`,
            hasContainer:1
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