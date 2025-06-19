import { randInt } from "@src/lib/tools/mathTools.js";
import { createContainers } from "../../objects/containers.js";

interface watherType{
  mar:{
    oleaje:number,
    tempAgua:number,
    salinidad:number,
    turbidez:number
  },
  aire:{
    temp:number,
    hum:number,
    viento:{
      velocidad:number,
      direccion:string
    },
    CO2:number
  } 
}
class Weather{
  private static _instance:Weather | null = null;
  info:watherType|undefined = undefined
  public static get instance(): Weather {
    if (this._instance === null) {
        this._instance = new Weather();
    }
    return this._instance;
  }


 changeWeather() {
  console.log("hola")
  const orientation = ["NE","NW","SE","SW"]
  this.info = {
        mar: {
          oleaje: 0.5+(randInt(0,5)/10),     // en metros [0.5  a 1]
          tempAgua: 15+(randInt(0,5)/10),    // en °C [15 a 20]
          salinidad: 36 +(randInt(0,30)/10), // en PSU (unidades prácticas de salinidad) [36 a 39]
          turbidez: 3+ (randInt(0,70)/10)    // en NTU (Unidades Nefelométricas de Turbidez) [3  10]
        },
        aire: {
          temp: 20+(randInt(0,50)/10),       // en °C [20 A 25]
          hum: 60+(randInt(0,10)),                           // en % de humedad relativa [60 a 70]
          viento: {
            velocidad: 10+(randInt(0,100)/10),                 // en km/h [10 a 20]
            direccion: orientation[randInt(0,3)]                  // dirección cardinal []
          },
          CO2: 400 + randInt(0,20)                           // en ppm (partes por millón) [400 a 420]
        }
    }
  return true
  };
  getWeather(){
    return this.info
  }


}




export const weatherData = Weather.instance;
