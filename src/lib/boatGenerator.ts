import { boatMaxLength, boatMaxWidth } from "@src/config/boat.config";
import { MAP_H, MAP_W } from "@src/config/map.config";

/**
 * Interfaces
 * ----------
 */
export interface Size {
    length: number;   // eje Y (isométrico “norte”-“sur”)
    width: number;    // eje X (isométrico “este”-“oeste”)
  }
export interface Position{
  x:number,
  y:number
}  
type Orientation = "NW"|"NE"|"SE"|"SW"
export interface DynamicObject {
  id: string;
  size: Size;
  position:Position
  orientation:Orientation
  spriteSelected:string
  type:string
  floorType:"ground"|"water"
}
  

  /**
   * Coloca `qty` barcos dentro de la grilla (0 ≤ x < MAP_W, 0 ≤ y < MAP_H)
   * garantizando que ninguno se solape, considerando `length` y `width`.
   */
  export function generateBoats(qty = 10): Record<string, DynamicObject> {
    const boats: DynamicObject[] = [];
    const MAX_ATTEMPTS = 1000;
    let attempts = 0;
  
    while (boats.length < qty && attempts < MAX_ATTEMPTS) {
      attempts++;
  
      // 1) Generar tamaño aleatorio (cámbialo si quieres algo fijo)
      const size: Size = {
        length: randInt(1, boatMaxLength),
        width:  randInt(1, boatMaxWidth)
      };
  
      // 2) Generar posición aleatoria dentro de límites válidos
      const x = randInt(0, MAP_W - size.width);
      const y = randInt(0, MAP_H - size.length);
      const objectTypes = ["boat","car","container"]
      const objectType = objectTypes[Math.floor(Math.random()*objectTypes.length)];
      const orientations:Orientation[] = ["NW","NE","SE","SW"]
      const orientation = orientations[Math.floor(Math.random()*orientations.length)];
      

      const candidate: DynamicObject = { 
        id: `dynaminIObject-${boats.length}`, 
        position:{x, y}, 
        size,
        orientation: orientation,
        type:"boat", // will be objectType
        spriteSelected:"base",
        floorType:"water"
      };
  
      // 3) Verificar colisiones con barcos ya colocados
      if (!boats.some(b => overlap(b, candidate))) {
        boats.push(candidate);
      }
    }
  
    if (boats.length < qty) {
      throw new Error(`No pude ubicar ${qty} barcos sin solaparse tras ${MAX_ATTEMPTS} intentos`);
    }
  
    // Convierte el array a objeto de 10 sub-objetos (requisito del enunciado)
    return Object.fromEntries(boats.map(b => [b.id, b]));
  }
  
  /* ---------- utilidades internas ---------- */
  
  function randInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  export function overlap(a: DynamicObject, b: DynamicObject): boolean {
    const ax2 = a.position.x + a.size.width  - 1;
    const ay2 = a.position.y + a.size.length - 1;
    const bx2 = b.position.x + b.size.width  - 1;
    const by2 = b.position.y + b.size.length - 1;
  
    // Rectángulos [x,y]..[x2,y2] se solapan si se intersectan ambos ejes
    const xOverlap = a.position.x <= bx2 && b.position.x <= ax2;
    const yOverlap = a.position.y <= by2 && b.position.y <= ay2;
    return xOverlap && yOverlap;
  }