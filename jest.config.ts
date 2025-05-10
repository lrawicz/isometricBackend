import type { JestConfigWithTsJest } from "ts-jest";

const config: JestConfigWithTsJest = {
//  preset: "ts-jest",
  preset: "ts-jest/presets/default-esm",     // seguimos en modo ESM
  testEnvironment: "node",
  extensionsToTreatAsEsm: [".ts"],
  roots: ["<rootDir>/src"],      // solo pruebas dentro de /src
  moduleNameMapper: {
    "^@src/(.*)$": "<rootDir>/src/$1",
    "^(\\.{1,2}/.*)\\.js$": "$1"  // corrige paths .js ↔ .ts en imports ESM
  }
};

export default config;