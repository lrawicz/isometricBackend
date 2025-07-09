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
          allObjects[activeTarget] = {...allObjects[activeTarget],...allObjects[activeTarget].shedule?.tasks[allObjects[activeTarget].shedule?.taskIndex]}
        })
      }else{
        entity = {...entity,...entity.shedule.tasks[entity.shedule.taskIndex]}
      }
      allObjects[entity.id] = entity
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
    entity.removeChilds?.map((child:string)=>{
      entity.childList?.splice(entity.childList.indexOf(child),-1)
    })
    entity.removeChilds = []
  })
}
export function activeObjects(allObjects:Record<string, DynamicObject>){
  Object.values(allObjects)
    .map((entity:DynamicObject)=>{
    if(entity.activeTargets && entity.activeTargets.length>0 )
      entity.activeTargets?.map((activeTarget:string)=>allObjects[activeTarget].active = true)
    if(!entity.shedule) return null
    allObjects[entity.id] = entity
  })
}
export function changeByStatus(allObjects:Record<string, DynamicObject>){
  Object.values(allObjects)
    .map((entity:DynamicObject)=>{
      if(!entity.status) return null
      if(entity.type ==="montacargas" ){
        switch(entity.status){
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
        }
      }
    })
}
export function moveOrAwait(allObjects:Record<string, DynamicObject>){
  Object.values(allObjects)
    .map((entity:DynamicObject)=>{
      //if(!entity.active) return null
      if(!entity.shedule ) return null

      // if(entity.type === "montacargas"){
      //   console.log("TEST")
      // }
      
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
      if(!entity.active) return null

      if(!entity.destiny && !entity.waitValue){
        entity.shedule.taskIndex++
        return null
      }
      let completeDestiny:{x:number,y:number,z:number} = {...entity.positionFromServer, ...entity.destiny}
      if(entity.destiny && (
        completeDestiny.x !== entity.positionFromServer.x 
        || completeDestiny.y !== entity.positionFromServer.y
        || completeDestiny.z !== entity.positionFromServer.z
      )) {
        return null
      }else{
        //delete entity.destiny
      }
      if(entity.waitValue !== undefined && entity.waitValue>0)return null
      if(entity.shedule.taskIndex+1<=entity.shedule.tasks.length-1){
        entity.shedule.taskIndex++
      }else{
        // remove shedule
      }


    })
  }