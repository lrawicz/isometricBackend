import { DynamicObject } from "@src/lib/interfaces.js"
import { moveObjectUsingDestiny } from "@src/objects/general.js"

export function asignTask(allObjects:Record<string, DynamicObject>){
    Object.values(allObjects)
    .filter((entity:DynamicObject)=>entity.shedule )
    .map((entity:DynamicObject)=>{
      if(!entity.shedule ) return null
      if(!entity.shedule.tasks[entity.shedule.taskIndex] ) return null
      if(Object.keys(entity.shedule.tasks[entity.shedule.taskIndex]).includes("activeTargets") && 
      Object.keys(entity.shedule.tasks[entity.shedule.taskIndex]).includes("shedule")
      ){
        entity.shedule.tasks[entity.shedule.taskIndex].activeTargets!.map((activeTarget:string)=>{
          allObjects[activeTarget].active = true
          allObjects[activeTarget].shedule = entity.shedule?.tasks[entity.shedule?.taskIndex].shedule
        })
      }else{
        entity = {...entity,...entity.shedule.tasks[entity.shedule.taskIndex]}
      }
      allObjects[entity.id] = entity
    })
  }
export function asignChilds(allObjects:Record<string, DynamicObject>){
    Object.values(allObjects)
    .filter((entity:DynamicObject)=>entity.moveChilds)
    .map((entity:DynamicObject)=>{
    if(!entity.moveChilds ) return null //impossible
    const ids = entity.moveChilds.ids||[]
    ids.map((childId:string)=>{
        if(!entity.moveChilds) return null
        const toID:string|null = entity.moveChilds.toID
        let child:DynamicObject|undefined = undefined

        //extract child
        if(entity.moveChilds.fromID === null){
            child = allObjects[childId]||null
            delete allObjects[childId]
        }else{
            allObjects[entity.moveChilds.fromID].childList||[]
            .map((childID:DynamicObject,index:number)=>{ 
                if(childID.id === childId) {
                if(!entity.moveChilds?.fromID) return null
                child = allObjects[entity.moveChilds.fromID].childList?.splice(index, 1)[0]
                }
            })
        }
        if(!child) return null

        //asign child
        if(entity.moveChilds.toID=== null){
            allObjects[childId] = child
        }else{
            if(allObjects[entity.moveChilds.toID].childList === undefined) 
            allObjects[entity.moveChilds.toID].childList = []
            allObjects[entity.moveChilds.toID]?.childList?.push(child)
        }
    })
    
    })
}
export function  moveOrAwait(allObjects:Record<string, DynamicObject>){
  Object.values(allObjects)
    .map((entity:DynamicObject)=>{
      if(!entity.active) return null
      if(!entity.shedule ) return null
      
      moveObjectUsingDestiny({entity})
      if(entity.waitValue) {
        entity.waitValue--
        entity.shedule!.tasks[entity.shedule!.taskIndex] = {
          ...entity.shedule!.tasks[entity.shedule!.taskIndex],
          waitValue: entity.waitValue
        }
        allObjects[entity.id] = entity
        return null
      }
      // if reached destiny, go to next step
      if(entity.destiny && (
        entity.destiny.x === entity.positionFromServer.x 
        || entity.destiny.y === entity.positionFromServer.y
        || entity.destiny.z === entity.positionFromServer.z
      )){
        if(entity.type === "container"){
          console.log(entity.destiny.z, entity.positionFromServer.z )
        }
        entity.shedule.taskIndex++
      }

      allObjects[entity.id] = entity
    })
  }

export function  nextStep(allObjects:Record<string, DynamicObject>){
    Object.values(allObjects)
    .map((entity:DynamicObject)=>{
      if(!entity.shedule ) return null
      if(!entity.active) return null

      if(!entity.destiny && !entity.waitValue){
        entity.shedule.taskIndex++
        return null
      }
      let completeDestiny:{x:number,y:number,z:number} = {...entity.positionFromServer, ...entity.destiny}
      if(entity.destiny && (
        completeDestiny.x !== entity.positionFromServer.x 
        && completeDestiny.y !== entity.positionFromServer.y
        && completeDestiny.z !== entity.positionFromServer.z
      )) {
        return null
      }else{
        ///delete entity.destiny
      }
      if(entity.waitValue !== undefined && entity.waitValue>0)return null

        
      entity.shedule.taskIndex++


    })
  }