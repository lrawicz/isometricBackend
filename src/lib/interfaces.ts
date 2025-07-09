export interface Size {
    length: number;
    width: number;
    height?:number
}

export interface Position{
  x:number,
  y:number,
  z:number,
  superZ?:number
}  

export type Orientation = "NW"|"NE"|"SE"|"SW"

export interface shedule {
  tasks:Partial<DynamicObject>[]
  taskIndex:number
}
export interface DynamicObject {
  
  id: string;
  type:string

  size: Size;
  positionFromServer:Position
  orientation:Orientation
  
  spriteSelected:string
  
  hasContainer?:number
  containers?:Omit<DynamicObject, "position" | "positionFromServer">[];
  hasWood?:number,

  info:Record<string,any>,
  containersToHave?:string[],
  //animation
  active?:boolean,
  destiny?:{speed:number,x?:number,y?:number,z?:number},
  shedule?:shedule,
  waitValue?:number,
  activeTargets?:string[],

  //childs
  childList?:string[],
  removeChilds?:string[],
  addChilds?:string[],
  hasParent?:boolean,
//  moveChilds?:{ids:string[],fromID:string|null,toID:string|null}
  
  color?:string,
  status?:any,
  floorType:"ground"|"water",
  nonInteractive?:boolean
}