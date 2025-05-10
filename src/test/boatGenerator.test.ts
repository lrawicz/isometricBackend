import { Boat, generateBoats } from "@src/lib/boatGenerator.js";

// ───────────────── utilidades de apoyo ──────────────────
function overlap(a: Boat, b: Boat): boolean {
  const ax2 = a.x + a.size.width  - 1;
  const ay2 = a.y + a.size.length - 1;
  const bx2 = b.x + b.size.width  - 1;
  const by2 = b.y + b.size.length - 1;
  return a.x <= bx2 && b.x <= ax2 && a.y <= by2 && b.y <= ay2;
}

// ────────────────────────── tests ───────────────────────
describe("generateBoats()", () => {
  const RUNS = 500;                    // repite test con datos aleatorios

  it(`siempre devuelve exactamente 10 barcos`, () => {
    for (let i = 0; i < RUNS; i++) {
      const boats = generateBoats(10);
      expect(Object.keys(boats).length).toBe(10);
    }
  });

  it(`nunca solapa barcos entre sí`, () => {
    for (let i = 0; i < RUNS; i++) {
      const boats = Object.values(generateBoats(10));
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
      const boats = Object.values(generateBoats(10));
      for (const boat of boats) {
        expect(boat.x).toBeGreaterThanOrEqual(0);
        expect(boat.y).toBeGreaterThanOrEqual(0);
        expect(boat.x + boat.size.width  - 1).toBeLessThan(40); // MAP_W
        expect(boat.y + boat.size.length - 1).toBeLessThan(40); // MAP_H
      }
    }
  });

});