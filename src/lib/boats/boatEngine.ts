import { MAP_MAX_Y, MAP_MAX_X, MAP_MIN_X, MAP_MIN_Y } from "../../config/map.config.js";
import { calculateIsometricVolume, generateBoats, overlap } from "./boatGenerator.js";
import { DynamicObject, Orientation, Position, Size } from "../interfaces.js";

/**
 * Devuelve un MapState nuevo con 10 barcos sin solaparse.
 */
export function makeInitialState() {
  return { dynamicObjects: generateBoats(10) };
}

interface AABB {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Calcula el Axis-Aligned Bounding Box (AABB) de un barco en el mapa.
 * @param boat El objeto dinámico (barco).
 * @returns El AABB del barco (posición superior izquierda, ancho y alto).
 */
function getAABB(boat: DynamicObject): AABB {
  const sternPos = boat.position;
  const intrinsicLength = boat.size.length; // Eslora del barco
  const intrinsicWidth = boat.size.width;   // Manga del barco

  let aabbX: number, aabbY: number, aabbWidth: number, aabbHeight: number;

  switch (boat.orientation) {
    case "SE": // Barco apunta al Sudeste, popa es la esquina Noroeste del AABB.
      aabbWidth = intrinsicWidth;
      aabbHeight = intrinsicLength;
      aabbX = sternPos.x;
      aabbY = sternPos.y;
      break;
    case "NW": // Barco apunta al Noroeste, popa es la esquina Sudeste del AABB.
      aabbWidth = intrinsicWidth;
      aabbHeight = intrinsicLength;
      aabbX = sternPos.x - aabbWidth + 1;
      aabbY = sternPos.y - aabbHeight + 1;
      break;
    case "NE": // Barco apunta al Noreste, popa es la esquina Sudoeste del AABB.
      aabbWidth = intrinsicLength; // Dimensiones intercambiadas para AABB
      aabbHeight = intrinsicWidth;
      aabbX = sternPos.x;
      aabbY = sternPos.y - aabbHeight + 1;
      break;
    case "SW": // Barco apunta al Sudoeste, popa es la esquina Noreste del AABB.
      aabbWidth = intrinsicLength; // Dimensiones intercambiadas para AABB
      aabbHeight = intrinsicWidth;
      aabbX = sternPos.x - aabbWidth + 1;
      aabbY = sternPos.y;
      break;
    default:
      throw new Error(`Invalid orientation: ${boat.orientation}`);
  }
  return { x: aabbX, y: aabbY, width: aabbWidth, height: aabbHeight };
}

/**
 * Mueve la popa de cada barco 1 casilla (solo eje X *o* eje Y) evitando colisiones
 * (considerando orientación y tamaño del barco) y sin salir de los límites.
 * Si no hay movimientos legales se queda en su sitio.
 */
export function tick(state: { dynamicObjects: Record<string, DynamicObject> }) {
  const order = Object.values(state.dynamicObjects)
                      .sort(() => Math.random() - 0.5); // aleatorizar orden

  const taken: DynamicObject[] = [];            // posiciones ya ocupadas tras mover

  // Función auxiliar para preparar un objeto para la función `overlap` existente.
  // Asume que `overlap` espera `position` como esquina superior izquierda y `size` como dimensiones del AABB.
  const createObjectForOverlap = (obj: DynamicObject): DynamicObject => {
    const aabb = getAABB(obj);
    return {
      ...obj,
      position: { x: aabb.x, y: aabb.y },
      size: { width: aabb.width, length: aabb.height }, // Mapea AABB width/height a size.width/length
    };
  };

  for (const boat of order) {
    const candidates: Array<[number, number]> = shuffle([
      [boat.position.x + 1, boat.position.y],  // Mover popa +X
      [boat.position.x - 1, boat.position.y],  // Mover popa -X
      [boat.position.x, boat.position.y + 1],  // Mover popa +Y
      [boat.position.x, boat.position.y - 1]   // Mover popa -Y
    ]);

    let moved = false;
    for (const [newSternX, newSternY] of candidates) {
      // Crea un barco temporal con la nueva posición de la popa
      const testBoatState: DynamicObject = { ...boat, position: { x: newSternX, y: newSternY } };
      
      // Calcula el AABB para el barco en la nueva posición
      const boatIsometricVolum = calculateIsometricVolume(testBoatState);

      // 1) dentro de límites
      const inBounds =
      boatIsometricVolum.xMin >= 0 &&
        boatIsometricVolum.xMax <= MAP_MAX_X &&
        boatIsometricVolum.yMin >= 0 &&
        boatIsometricVolum.yMax <= MAP_MAX_Y 

      // 2) sin colisión con barcos ya recolocados ni con los que aún no se movieron
      // Prepara los objetos para la función `overlap`
      const preparedTestBoatForOverlap = createObjectForOverlap(testBoatState);

      if (
        inBounds &&
        !taken.some(b => overlap(createObjectForOverlap(b), preparedTestBoatForOverlap)) &&
        !order.some(otherBoat => otherBoat.id !== boat.id && overlap(createObjectForOverlap(otherBoat), preparedTestBoatForOverlap))
      ) {
        // Actualiza la posición de la popa del barco original
        boat.position.x = newSternX;
        boat.position.y = newSternY;
        moved = true;
        break;
      }
    }
    // registra la posición final (haya o no cambio)
    taken.push(boat);
    if (!moved) continue;          // se quedó quieto
}

/* utilidades */
function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
}