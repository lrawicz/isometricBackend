import { MAP_H, MAP_W } from "@src/config/map.config";
import { generateBoats, overlap } from "./boatGenerator";
import type { DynamicObject } from "./boatGenerator";

/**
 * Devuelve un MapState nuevo con 10 barcos sin solaparse.
 */
export function makeInitialState() {
  return { boats: generateBoats(10) };
}

/**
 * Mueve cada barco 1 casilla (solo eje X *o* eje Y) evitando colisiones
 * y sin salir de los límites.  Si no hay movimientos legales se queda en
 * su sitio.
 */
export function tick(state: { boats: Record<string, DynamicObject> }) {
  const order = Object.values(state.boats)
                      .sort(() => Math.random() - 0.5); // aleatorizar orden

  const taken: DynamicObject[] = [];            // posiciones ya ocupadas tras mover

  for (const boat of order) {
    const candidates: Array<[number, number]> = shuffle([
      [boat.position.x + 1, boat.position.y],  // +X
      [boat.position.x - 1, boat.position.y],  // -X
      [boat.position.x, boat.position.y + 1],  // +Y
      [boat.position.x, boat.position.y - 1]   // -Y
    ]);

    let moved = false;
    for (const [nx, ny] of candidates) {
      const test: DynamicObject = { ...boat, position:{x: nx, y: ny} };

      // 1) dentro de límites
      const inBounds =
        nx >= 0 &&
        ny >= 0 &&
        nx + boat.size.width  - 1 < MAP_W &&
        ny + boat.size.length - 1 < MAP_H;

      // 2) sin colisión con barcos ya recolocados ni con los que aún no se movieron
      if (
        inBounds &&
        !taken.some(b => overlap(b, test)) &&
        !order.some(b => b !== boat && overlap(b, test))
      ) {
        boat.position.x = nx;
        boat.position.y = ny;
        moved = true;
        break;
      }
    }
    // registra la posición final (haya o no cambio)
    taken.push(boat);
    if (!moved) continue;          // se quedó quieto
  }
}

/* utilidades */
function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}