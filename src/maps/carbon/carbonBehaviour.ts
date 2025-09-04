import { world } from "../world.js";
import { carbon_makeInitialState } from "./carbonGenerator.js";
import { truckAdmin } from "../../objects/truck.js";
import { DynamicObject } from "../../lib/interfaces.js";
import { createBoat } from "../../objects/boat.js";
import { randInt } from "../../lib/tools/mathTools.js";

class CarbonBehaviour{
  private static _instance:CarbonBehaviour | null = null;
  public static get instance(): CarbonBehaviour {
      if (this._instance === null) this._instance = new CarbonBehaviour();
      return this._instance;
  }
  tick(){

  }
  reset(){

  }
}

export const containersBehaviour:CarbonBehaviour = CarbonBehaviour.instance;
