export function randInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
  
export  function shuffle<T>(arr: T[]): T[] {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}
export function numeroMasCercano(all:number[], buscado:number):number {
  let cercano:number = 0;
  let diferencia:number = Math.max(...all); 
  for (let index = 0; index < all.length; index++) {
    if (all[index] === buscado) return all[index]
    if(Math.abs(all[index]-buscado)<diferencia){
      cercano = all[index]
      diferencia = Math.abs(all[index]-buscado)
    }
  }
  return cercano;
}