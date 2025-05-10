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
  
  export interface Boat {
    id: string;
    x: number;        // coordenada X (columna) casilla superior-izquierda de la popa
    y: number;        // coordenada Y (fila)     casilla superior-izquierda de la popa
    size: Size;
  }
  

  /**
   * Coloca `qty` barcos dentro de la grilla (0 ≤ x < MAP_W, 0 ≤ y < MAP_H)
   * garantizando que ninguno se solape, considerando `length` y `width`.
   */
  export function generateBoats(qty = 10): Record<string, Boat> {
    const boats: Boat[] = [];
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
  
      const candidate: Boat = { id: `boat-${boats.length}`, x, y, size };
  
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
  
  export function overlap(a: Boat, b: Boat): boolean {
    const ax2 = a.x + a.size.width  - 1;
    const ay2 = a.y + a.size.length - 1;
    const bx2 = b.x + b.size.width  - 1;
    const by2 = b.y + b.size.length - 1;
  
    // Rectángulos [x,y]..[x2,y2] se solapan si se intersectan ambos ejes
    const xOverlap = a.x <= bx2 && b.x <= ax2;
    const yOverlap = a.y <= by2 && b.y <= ay2;
    return xOverlap && yOverlap;
  }