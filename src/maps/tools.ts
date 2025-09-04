import { DynamicObject } from "@src/lib/interfaces.js"
import { moveObjectUsingDestiny } from "@src/objects/general.js"

export function asignTask(allObjects:Record<string, DynamicObject>){
    Object.values(allObjects)
    .filter((entity:DynamicObject)=>entity.shedule )
    .map((entity:DynamicObject)=>{
      if(!entity.shedule ) return null
      if(!entity.shedule.tasks[entity.shedule.taskIndex] ) return null
      
        let target:string[]|undefined= entity.shedule.tasks[entity.shedule.taskIndex].asignToTarget?
                            entity.shedule.tasks[entity.shedule.taskIndex].asignToTarget:
                            [entity.id]

        if(!target) return null
        target.map((target:string)=>{
          if(!allObjects[target]) return null
          allObjects[target] = {...allObjects[target],...entity.shedule!.tasks[entity.shedule!.taskIndex]}

        })
      })
}

export function asignChilds(allObjects:Record<string, DynamicObject>){
  
  Object.values(allObjects)
  .filter((entity:DynamicObject)=>(entity.addChilds ))
  .map((entity:DynamicObject)=>{
    entity.childList = [...(entity.childList||[]), ...(entity.addChilds||[])]
    entity.addChilds?.map((childId:string)=>{
      allObjects[childId].hasParent = true
    })
    entity.addChilds = []
  })

  Object.values(allObjects)
  .filter((entity:DynamicObject)=>(entity.removeChilds ))
  .map((entity:DynamicObject)=>{
    entity.removeChilds?.map((childId:string)=>{
      entity.childList = entity.childList?.splice(entity.childList.indexOf(childId),-1)
      allObjects[childId].hasParent = false
    })
    entity.removeChilds = []
  })

  Object.values(allObjects)
  .filter((entity:DynamicObject)=>(entity.assignChildTo ))
  .map((entity:DynamicObject)=>{
    entity.assignChildTo?.child?.map((childId:string)=>{
      entity.childList = entity.childList?.splice(entity.childList.indexOf(childId),-1)
      allObjects[entity.assignChildTo!.parent].childList = [...(allObjects[entity.assignChildTo!.parent].childList||[]),childId]
    })
    entity.removeChilds = []
  })
}
export function changeByStatus(allObjects:Record<string, DynamicObject>){
  Object.values(allObjects)
    .map((entity:DynamicObject)=>{
      if(!entity.status) return null
      switch (entity.type){
        case "montacargas":
          switch(entity.status.action){
            case "up":
              entity.childList?.map((childId:string)=>{
                allObjects[childId].positionFromServer.z = entity.positionFromServer.z + 1
              })
            break;
  
            case "down":
              entity.childList?.map((childId:string)=>{
                allObjects[childId].positionFromServer.z = entity.positionFromServer.z
              })
            break;
            case "toTruck":
              entity.childList?.map((childId:string)=>{
                allObjects[childId].positionFromServer.z = entity.positionFromServer.z + 0.25
                allObjects[childId].positionFromServer.subZ = (allObjects[childId].positionFromServer.subZ||0)-1
                entity.childList = entity.childList?.splice(entity.childList.indexOf(childId),-1)
                allObjects[entity.status.target].childList = [...(allObjects[entity.status.target].childList||[]),childId]
              })
              

            break;
          }
        break;
      }
        delete entity.status
    })
}
export function moveOrAwait(allObjects:Record<string, DynamicObject>){
  Object.values(allObjects)
    .map((entity:DynamicObject)=>{
      if(!entity.active) return null
      if(!entity.shedule ) return null
      
      moveObjectUsingDestiny({entity})
      if(entity.childList){
        entity.childList.map((itemID:string)=>{
     
          moveObjectUsingDestiny({entity:allObjects[itemID],anotherDestiny:entity.destiny})
        })

      }

      if(entity.waitValue) {
        entity.waitValue--
        entity.shedule!.tasks[entity.shedule!.taskIndex] = {
          ...entity.shedule!.tasks[entity.shedule!.taskIndex],
          waitValue: entity.waitValue
        }
        allObjects[entity.id] = entity
        return null
      }
    })
  }


export function  nextStep(allObjects:Record<string, DynamicObject>){
  Object.values(allObjects)
  .map((entity:DynamicObject)=>{
    if(!entity.shedule ) return null
    if(!entity.active 
      && entity.shedule.tasks[entity.shedule.taskIndex] 
      && entity.shedule.tasks[entity.shedule.taskIndex].active===false) {
      entity.shedule.taskIndex++
      return null
    }
    if(!entity.active) return null

    if(!entity.destiny && !entity.waitValue){
      entity.shedule.taskIndex++
      return null
    }
    let completeDestiny:{x:number,y:number,z:number} = {...entity.positionFromServer, ...entity.destiny}
    if(entity.destiny && (
      (completeDestiny.x && completeDestiny.x !== entity.positionFromServer.x )
      || (completeDestiny.y && completeDestiny.y !== entity.positionFromServer.y)
      || (completeDestiny.z && completeDestiny.z !== entity.positionFromServer.z)
    )) {
      return null
    }else{
      delete entity.destiny
    }
    if(entity.waitValue !== undefined && entity.waitValue>0)return null
    if(entity.shedule.taskIndex+1<=entity.shedule.tasks.length-1){
      entity.shedule.taskIndex++
    }else{
      // remove shedule
    }


  })
  }