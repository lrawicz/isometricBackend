import request from "supertest"
import express from "express";
import { mapRouter } from "../routes/map";
import type { DynamicObject } from "../lib/boats/boatGenerator";
import { overlap } from "../lib/boats/boatGenerator";

const app = express();
app.use("/map", mapRouter);

describe("GET /map/:mapId movimiento incremental", () => {
  const mapId = "test-map";

  it("durante 200 ticks no genera colisiones", async () => {
    let boats: Record<string, DynamicObject> = {};

    for (let i = 0; i < 200; i++) {
      const res = await request(app).get(`/map/${mapId}`).expect(200);
      boats = res.body.boats;

      const arr = Object.values(boats);
      for (let a = 0; a < arr.length; a++) {
        for (let b = a + 1; b < arr.length; b++) {
          expect(overlap(arr[a], arr[b])).toBe(false);
        }
      }
    }
  });
});