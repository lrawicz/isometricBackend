export interface Size {
    length: number;
    width: number;
    height?:number
}

export interface Position{
  superZ?:number
  x:number,
  subZ?:number
  y:number,
  z:number,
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
  
  hasContainer?:number // SE DEBE IR, reemplazado por childs
  containers?:Omit<DynamicObject, "position" | "positionFromServer">[]; // SE DEBE IR, reemplazado por childs
  hasWood?:number, // SE DEBE IR, reemplazado por childs

  info:Record<string,any>,
  containersToHave?:string[], 
  //animation
  active?:boolean,
  destiny?:{speed:number,x?:number,y?:number,z?:number},
  

  //rotation
  rotationFromServer?:{
    value:number,
    anclePoint:Position|"self"
  }
  asignToTarget?:string[]
  shedule?:shedule,
  waitValue?:number,

  //childs
  childList?:string[],
  removeChilds?:string[],
  addChilds?:string[],
  
  assignChildTo?:{child:string[],parent:string}
  hasParent?:boolean,
  //  moveChilds?:{ids:string[],fromID:string|null,toID:string|null}
  
  color?:string,
  status?:any,
  nonInteractive?:boolean
  
  ///
  reset?:boolean,
}