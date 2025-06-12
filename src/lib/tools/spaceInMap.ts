import { DynamicObject, Orientation } from "../interfaces.js";
import { randomOrder_array } from "./dynamicObject.js";
import { shuffle } from "./mathTools.js";

export interface volumeMinMax{
    xMin:number,
    xMax:number,
    yMin:number,
    yMax:number
  }

export function overlap(a: DynamicObject, b: DynamicObject): boolean {
    const volA:volumeMinMax= getSpaceOfObjectInMap(a)
    const volB:volumeMinMax= getSpaceOfObjectInMap(b)
    return (
        (volA.xMin <= volB.xMax && volA.xMin >= volB.xMin || volA.xMax <= volB.xMax && volA.xMax >= volB.xMin) 
        &&
        (volA.yMin <= volB.yMax && volA.yMin >= volB.yMin ||volA.yMax <= volB.yMax && volA.yMax >= volB.yMin) 
    )
}
/**
 * Mueve la popa de cada barco 1 casilla (solo eje X *o* eje Y) evitando colisiones
 * (considerando orientación y tamaño del barco) y sin salir de los límites.
 * Si no hay movimientos legales se queda en su sitio.
 */
export function tick(
  state: { dynamicObjects: Record<string, DynamicObject> },
  mapLimit:volumeMinMax,
  vector:("NW"|"NE"|"SE"|"SW")[] = ["NW","NE","SE","SW"],
  changeVector:boolean = false,
  minSpeed:number =1 ,
  maxSpeed:number =1 
) {
    
    const randomOrder =randomOrder_array(state.dynamicObjects)
  
    const taken: DynamicObject[] = [];            // posiciones ya ocupadas tras mover
    for (const boat of randomOrder) {
      
      let candidates: Array<[number, number,Orientation]> =[]
        if(vector.includes("NW")){
          for (let actualSpeed = minSpeed; actualSpeed <= maxSpeed; actualSpeed++) {
            candidates.push([boat.positionFromServer.x - actualSpeed, boat.positionFromServer.y,"NW"])
          }
        }
        if(vector.includes("NE")){
          for (let actualSpeed = minSpeed; actualSpeed <= maxSpeed; actualSpeed++) {
            candidates.push([boat.positionFromServer.x , boat.positionFromServer.y- actualSpeed,"NE"])
          }
        }
        if(vector.includes("SW")){
          for (let actualSpeed = minSpeed; actualSpeed <= maxSpeed; actualSpeed++) {
            candidates.push([boat.positionFromServer.x , boat.positionFromServer.y + actualSpeed,"SW"])
          }
        }
        if(vector.includes("SE")){
          for (let actualSpeed = minSpeed; actualSpeed <= maxSpeed; actualSpeed++) {
            candidates.push([boat.positionFromServer.x + actualSpeed, boat.positionFromServer.y,"SE" ])
          }
        }
      candidates = shuffle(candidates);
  
      let moved = false;
      for (const [newSternX, newSternY,orientation] of candidates) {
        // Crea un barco temporal con la nueva posición de la popa
        const testBoatState: DynamicObject = { ...boat, positionFromServer: { x: newSternX, y: newSternY },orientation };
        
        // Calcula el AABB para el barco en la nueva posición
        const boatIsometricVolum = getSpaceOfObjectInMap(testBoatState);
  
        // 1) dentro de límites
        const inBounds =
             boatIsometricVolum.xMin >= mapLimit.xMin && boatIsometricVolum.xMax <= mapLimit.xMax  // check X
          && boatIsometricVolum.yMin >= mapLimit.yMin && boatIsometricVolum.yMax <= mapLimit.yMax  // check Y
  
          
        if (
          inBounds &&
          !taken.some(b => overlap(b, testBoatState)) &&
          !randomOrder.some(otherBoat => otherBoat.id !== boat.id && overlap(otherBoat, testBoatState))
        ) {
          // Actualiza la posición de la popa del barco original
          boat.positionFromServer.x = newSternX;
          boat.positionFromServer.y = newSternY;
          if(changeVector) boat.orientation = orientation;
          moved = true;
          break;
        }
      }
      // registra la posición final (haya o no cambio)
      taken.push(boat);
      if (!moved) continue;          // se quedó quieto
    }
  

  }
export function getSpaceOfObjectInMap(entity:Pick<DynamicObject,"positionFromServer"|"size"|"orientation">):volumeMinMax{
    let xMin:number,xMax:number,yMin:number,yMax:number
    switch(entity.orientation){
      case "NW":
        xMin = entity.positionFromServer.x ;
        xMax = entity.positionFromServer.x + (entity.size.length  - 1)
        yMin = entity.positionFromServer.y 
        yMax = entity.positionFromServer.y + (entity.size.width  - 1)
        break;
      case "NE":
        xMin = entity.positionFromServer.x ;
        xMax = entity.positionFromServer.x + (entity.size.width  - 1)
        yMin = entity.positionFromServer.y ;
        yMax = entity.positionFromServer.y + (entity.size.length  - 1)
        break;
      case "SE":
        xMin = entity.positionFromServer.x 
        xMax = entity.positionFromServer.x + (entity.size.length  - 1);
        yMin = entity.positionFromServer.y 
        yMax = entity.positionFromServer.y + (entity.size.width  - 1);
        break;
      case "SW":
        xMin = entity.positionFromServer.x 
        xMax = entity.positionFromServer.x + (entity.size.width  - 1);
        yMin = entity.positionFromServer.y 
        yMax = entity.positionFromServer.y + (entity.size.length  - 1);
        break;
    }
    return {
      xMin,
      xMax,
      yMin,
      yMax
    }
  }

export function getMapLimitsByEntity(entity:Pick<DynamicObject,"size"|"orientation">,mapLimit:volumeMinMax):volumeMinMax{
    let result:volumeMinMax={
        xMax:0
        ,xMin:0
        ,yMax:0
        ,yMin:0
    }
    switch(entity.orientation){
      case "NW":
        result.xMin = mapLimit.xMin 
        result.xMax = mapLimit.xMax - entity.size.length
        result.yMin = mapLimit.yMin 
        result.yMax = mapLimit.yMax - entity.size.width
      break; 
      case "NE":
        result.xMin = mapLimit.xMin 
        result.xMax = mapLimit.xMax - entity.size.width
        result.yMin = mapLimit.yMin 
        result.yMax = mapLimit.yMax - entity.size.length
        break;
      case "SE":
        result.xMin = mapLimit.xMin
        result.xMax = mapLimit.xMax - entity.size.length
        result.yMin = mapLimit.yMin
        result.yMax = mapLimit.yMax - entity.size.width
      break;
      case "SW":
        result.xMin = mapLimit.xMin
        result.xMax = mapLimit.xMax - entity.size.width
        result.yMin = mapLimit.yMin
        result.yMax = mapLimit.yMax - entity.size.length
      break;
    }
    return result
}