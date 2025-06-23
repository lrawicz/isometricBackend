import { randInt } from "../mathTools.js";
import { bip39English } from "./bip39English.js";
import { bip39Spanish } from "./bip39Spanish.js";


export function randWord(lang:"es"|"en"= "es"){
    const wordList:string[] = lang === "es" ? bip39Spanish : bip39English;
    return wordList[randInt(0,wordList.length-1)]
}