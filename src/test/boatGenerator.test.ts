import { boat01_MAP_limits } from "../maps/boats/config/map.config.js";
import { DynamicObject } from "../lib/interfaces.js";
import { generateBoats } from "../maps/boats/boatsGenerator.js";

// ───────────────── utilidades de apoyo ──────────────────
function overlap(a: DynamicObject, b: DynamicObject): boolean {
  const ax2 = a.positionFromServer.x + a.size.width  - 1;
  const ay2 = a.positionFromServer.y + a.size.length - 1;
  const bx2 = b.positionFromServer.x + b.size.width  - 1;
  const by2 = b.positionFromServer.y + b.size.length - 1;
  return a.positionFromServer.x <= bx2 && b.positionFromServer.x <= ax2 && a.positionFromServer.y <= by2 && b.positionFromServer.y <= ay2;
}

// ────────────────────────── tests ───────────────────────
describe("generateBoats()", () => {
  const RUNS = 500;                    // repite test con datos aleatorios

  it(`siempre devuelve exactamente 10 barcos`, () => {
    for (let i = 0; i < RUNS; i++) {
      const boats = generateBoats(10,boat01_MAP_limits);
      expect(Object.keys(boats).length).toBe(10);
    }
  });

  it(`nunca solapa barcos entre sí`, () => {
    for (let i = 0; i < RUNS; i++) {
      const boats = Object.values(generateBoats(10,boat01_MAP_limits));
      // compara todos contra todos
      for (let a = 0; a < boats.length; a++) {
        for (let b = a + 1; b < boats.length; b++) {
          expect(overlap(boats[a], boats[b])).toBe(false);
        }
      }
    }
  });

  it(`todos los barcos permanecen dentro de los límites del mapa`, () => {
    for (let i = 0; i < RUNS; i++) {
      const boats = Object.values(generateBoats(10,boat01_MAP_limits));
      for (const boat of boats) {
        expect(boat.positionFromServer.x).toBeGreaterThanOrEqual(0);
        expect(boat.positionFromServer.y).toBeGreaterThanOrEqual(0);
        expect(boat.positionFromServer.x + boat.size.width  - 1).toBeLessThan(40); // MAP_W
        expect(boat.positionFromServer.y + boat.size.length - 1).toBeLessThan(40); // MAP_H
      }
    }
  });

});