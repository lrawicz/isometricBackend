import { waterLevel } from "@src/zlevel.js";
import { DynamicObject } from "../lib/interfaces.js";
import { randInt } from "@src/lib/tools/mathTools.js";
import { randWord } from "@src/lib/tools/bip-39Words/randWord.js";
import { countries } from "@src/lib/tools/countries.js";
import { randomUUID } from "crypto";

export function createBoat(boat?:Partial<DynamicObject>):DynamicObject{
    const country = countries[randInt(0,countries.length-1)]
    const info:any={
      identificador:{
        shipId:`${randInt(100000,999999)}`,
        ShipName:`${randWord()} ${randWord()}`,
        MMSI:`${randInt(100000000,9999999999)}`,
        IMO:`${randInt(1000000,9999999)}`,
        yearBuild:randInt(1980,2023),
        country:{
          flag:country.Alpha2Code,
          shipCountry:country.name
        },
        type:{
          shipType:"89",
          typeName:"Oil/Chemical Tanker",
          aisTypeSummary:"Tanker",
          shipClass:"HANDYSIZE",
        },
        market:"SUPPORTING VESSELS"
      },
      size:{
        width:2,
        length:8,
      }
    }
    let defaultBoat:DynamicObject = {
      active:true,
      floorType: "water",
      id:`boat-${randomUUID()}`,
      orientation:"SW",
      positionFromServer:{x:110.5,y:0.5,z:waterLevel+1},
      size:{length:5*3,width:3,height:1},
      info,
      containers:[],
      type:"boat",
      spriteSelected:"base",
    }
    const realBoat:DynamicObject = {...defaultBoat,...boat}
    return realBoat
}