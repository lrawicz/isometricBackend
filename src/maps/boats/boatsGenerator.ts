import { randInt } from "../../lib/tools/mathTools.js";
import { boatInfo, boatMaxLength, boatMaxWidth, boatMinLength, boatMinWidth } from "./config/boat.config.js";
import { DynamicObject, Size, Orientation } from "../../lib/interfaces.js";
import { getMapLimitsByEntity, getSpaceOfObjectInMap, overlap, volumeMinMax } from "../../lib/tools/spaceInMap.js";
import { boat01_MAP_limits, boat02_MAP_limits } from "./config/map.config.js";
import { waterLevel } from "@src/zlevel.js";

export function boats01_makeInitialState() {
  return { dynamicObjects: generateBoats(0,boat01_MAP_limits) };
}

export function boats02_makeInitialState() {
  return { dynamicObjects: generateBoats(10,boat02_MAP_limits) };
}


  /**
   * Coloca `amount` barcos dentro de la grilla (0 ≤ x < MAP_MAX_W, 0 ≤ y < MAP_MAX_H)
   * garantizando que ninguno se solape, considerando `length` y `width`.
   */
  export function generateBoats(amount = 10,mapLimit:volumeMinMax): Record<string, DynamicObject> {
    const dynamicObjects: DynamicObject[] = [];
    const MAX_ATTEMPTS = 1000;
    let attempts = 0;
  
    while (dynamicObjects.length < amount && attempts < MAX_ATTEMPTS) {
      attempts++;
  
      // 1) Generar tamaño aleatorio (cámbialo si quieres algo fijo)
      const size: Size = {
        length: randInt(boatMinLength, boatMaxLength),
        width:  randInt(boatMinWidth, boatMaxWidth)
      };
      // 2) generar orientación
      const orientations:Orientation[] = ["NW","NE","SE","SW"]
      const orientation = orientations[Math.floor(Math.random()*orientations.length)];
  
      
      //  3) Generar posición aleatoria dentro de límites válidos
      const mapLimits =getMapLimitsByEntity({size,orientation},mapLimit)
      const x = randInt(mapLimits.xMin  , mapLimits.xMax);
      const y = randInt(mapLimits.yMin , mapLimits.yMax);
      
      
      const info:boatInfo ={
        country:"España",
        name:"Barquito"
      }
      const candidate: DynamicObject = { 
        id: `dynamincObject-${dynamicObjects.length}`, 
        positionFromServer:{x, y,z:waterLevel+1}, 
        size,
        info,
        orientation: orientation,
        hasContainer:Math.random()>0.5?1:0,
        type:"boat",
        spriteSelected:"base",
        floorType:"water"
      };
      getSpaceOfObjectInMap(candidate)
  
      // 3) Verificar colisiones con barcos ya colocados
      if (!dynamicObjects.some(b => overlap(b, candidate))) {
        dynamicObjects.push(candidate);
      }
    }
  
    if (dynamicObjects.length < amount) {
      throw new Error(`No pude ubicar ${amount} barcos sin solaparse tras ${MAX_ATTEMPTS} intentos`);
    }
  
    // Convierte el array a objeto de 10 sub-objetos (requisito del enunciado)
    return Object.fromEntries(dynamicObjects.map(b => [b.id, b]));
  }

