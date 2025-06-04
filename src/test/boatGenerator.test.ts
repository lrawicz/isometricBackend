import { boat01_MAP_limits } from "@src/lib/maps/boats/config/map.config.js";
import { DynamicObject } from "../lib/interfaces.js";
import { generateBoats } from "../lib/maps/boats/boatGenerator.js";

// ───────────────── utilidades de apoyo ──────────────────
function overlap(a: DynamicObject, b: DynamicObject): boolean {
  const ax2 = a.position.x + a.size.width  - 1;
  const ay2 = a.position.y + a.size.length - 1;
  const bx2 = b.position.x + b.size.width  - 1;
  const by2 = b.position.y + b.size.length - 1;
  return a.position.x <= bx2 && b.position.x <= ax2 && a.position.y <= by2 && b.position.y <= ay2;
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
        expect(boat.position.x).toBeGreaterThanOrEqual(0);
        expect(boat.position.y).toBeGreaterThanOrEqual(0);
        expect(boat.position.x + boat.size.width  - 1).toBeLessThan(40); // MAP_W
        expect(boat.position.y + boat.size.length - 1).toBeLessThan(40); // MAP_H
      }
    }
  });

});