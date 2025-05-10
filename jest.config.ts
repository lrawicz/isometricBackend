import type { JestConfigWithTsJest } from "ts-jest";

const config: JestConfigWithTsJest = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src"],      // solo pruebas dentro de /src
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1"  // corrige paths .js ↔ .ts en imports ESM
  }
};

export default config;