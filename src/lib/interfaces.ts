export interface Size {
    length: number;
    width: number;
    height?:number
}

export interface Position{
  x:number,
  y:number,
  z?:number,
  superZ?:number
}  

export type Orientation = "NW"|"NE"|"SE"|"SW"

export interface DynamicObject {
  id: string;
  size: Size;
  positionFromServer:Position
  orientation:Orientation
  spriteSelected:string
  type:string
  hasContainer?:number
  hasWood?:number,
  info:Record<string,any>,
  waitValue?:number,
  shedule?:{
    tasks:Partial<DynamicObject>[]
    taskIndex:number
  },
  color?:string,
  status?:any,
  destiny?:{speed:number,x?:number,y?:number},
  floorType:"ground"|"water",
  nonInteractive?:boolean
}