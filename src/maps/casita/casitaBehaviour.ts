import { world } from "../world.js";
import { casita_makeInitialState } from "./casitaGenerator.js";
import { moveObject, removeObjectsOutsideMap } from "../../objects/general.js";
import { truckAdmin } from "../../objects/truck.js";
import { DynamicObject } from "../../lib/interfaces.js";
import { createBoat } from "../../objects/boat.js";
import { randInt } from "../../lib/tools/mathTools.js";

class CasitaBehaviour{
  private static _instance:CasitaBehaviour | null = null;
  private boatWaiting:boolean = false
  private loaded:boolean = false
  private allContainers:DynamicObject[] = []  
  private truck:DynamicObject|undefined = undefined
  private boat:DynamicObject|undefined = undefined
  public static get instance(): CasitaBehaviour {
      if (this._instance === null) this._instance = new CasitaBehaviour();
      return this._instance;
  }
  tick(){

  }
  reset(){

  }
}

export const containersBehaviour:CasitaBehaviour = CasitaBehaviour.instance;
