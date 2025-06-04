import { boatMaxLength, boatMaxWidth, boatMinLength, boatMinWidth } from "../../config/boat.config.js";
import { MAP_MAX_Y, MAP_MAX_X, MAP_MIN_X, MAP_MIN_Y } from "../../config/map.config.js";
import { DynamicObject, Size, Orientation } from "../interfaces.js";


  
  /**
   * Coloca `qty` barcos dentro de la grilla (0 ≤ x < MAP_W, 0 ≤ y < MAP_H)
   * garantizando que ninguno se solape, considerando `length` y `width`.
   */
  export function generateBoats(qty = 10): Record<string, DynamicObject> {
    const dynamicObjects: DynamicObject[] = [];
    const MAX_ATTEMPTS = 1000;
    let attempts = 0;
  
    while (dynamicObjects.length < qty && attempts < MAX_ATTEMPTS) {
      attempts++;
  
      // 1) Generar tamaño aleatorio (cámbialo si quieres algo fijo)
      const size: Size = {
        length: randInt(boatMinLength, boatMaxLength),
        width:  randInt(boatMinWidth, boatMaxWidth)
      };
  
      // 2) Generar posición aleatoria dentro de límites válidos
      const x = randInt(MAP_MIN_X  , MAP_MAX_X  - size.width);
      const y = randInt(MAP_MIN_Y, MAP_MAX_Y - size.length);
      const orientations:Orientation[] = ["NW","NE","SE","SW"]
      const orientation = orientations[Math.floor(Math.random()*orientations.length)];
      

      const candidate: DynamicObject = { 
        id: `dynamincObject-${dynamicObjects.length}`, 
        position:{x, y}, 
        size,
        info:{detalle:"esto es un barquito"},
        orientation: orientation,
        hasContainer:true,
        type:"boat",
        spriteSelected:"base",
        floorType:"water"
      };
  
      // 3) Verificar colisiones con barcos ya colocados
      if (!dynamicObjects.some(b => overlap(b, candidate))) {
        dynamicObjects.push(candidate);
      }
    }
  
    if (dynamicObjects.length < qty) {
      throw new Error(`No pude ubicar ${qty} barcos sin solaparse tras ${MAX_ATTEMPTS} intentos`);
    }
  
    // Convierte el array a objeto de 10 sub-objetos (requisito del enunciado)
    return Object.fromEntries(dynamicObjects.map(b => [b.id, b]));
  }
  
  /* ---------- utilidades internas ---------- */
  
  function randInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  export function overlap(a: DynamicObject, b: DynamicObject): boolean {
    const volA:isometricVolumeInMap= calculateIsometricVolume(a)
    const volB:isometricVolumeInMap= calculateIsometricVolume(b)
    return (
      (volA.xMin <= volB.xMax && volA.xMin >= volB.xMin || volA.xMax <= volB.xMax && volA.xMax >= volB.xMin) 
      &&
      (volA.yMin <= volB.yMax && volA.yMin >= volB.yMin ||volA.yMax <= volB.yMax && volA.yMax >= volB.yMin) 
    )
  }
  //function betweenTwoNumbers
  interface isometricVolumeInMap{
    xMin:number,
    xMax:number,
    yMin:number,
    yMax:number
  }
  export function calculateIsometricVolume(entity: DynamicObject):isometricVolumeInMap{
    let xMin:number,xMax:number,yMin:number,yMax:number
    switch(entity.orientation){
      case "NW":
        xMin = entity.position.x - (entity.size.length  - 1);
        xMax = entity.position.x 
        yMin = entity.position.y - (entity.size.width  - 1);
        yMax = entity.position.y 
        break;
      case "NE":
        xMin = entity.position.x - (entity.size.width  - 1);
        xMax = entity.position.x 
        yMin = entity.position.y - (entity.size.length  - 1);
        yMax = entity.position.y 
        break;
      case "SE":
        xMin = entity.position.x 
        xMax = entity.position.x + (entity.size.length  - 1);
        yMin = entity.position.y 
        yMax = entity.position.y + (entity.size.width  - 1);
        break;
      case "SW":
        xMin = entity.position.x 
        xMax = entity.position.x + (entity.size.width  - 1);
        yMin = entity.position.y 
        yMax = entity.position.y + (entity.size.length  - 1);
        break;
    }
    return {
      xMin,
      xMax,
      yMin,
      yMax
    }
  }