// Supongamos que defines tu escala
const metrosPorUnidadDeMapa = 11; // Ejemplo: 1 unidad del mapa son 0.5 metros

// Tus coordenadas del mapa (ejemplo)
const posicionEnMapa = { x: 10, y: 20 };

// Conversión a metros
const posicionEnMetros = {
  x: posicionEnMapa.x * metrosPorUnidadDeMapa, // 10 * 0.5 = 5 metros
  y: posicionEnMapa.y * metrosPorUnidadDeMapa  // 20 * 0.5 = 10 metros
};

console.log(posicionEnMetros); // { x: 5, y: 10 }

// Si tienes una distancia en unidades de mapa
const distanciaEnMapa = 15; // unidades
const distanciaEnMetros = distanciaEnMapa * metrosPorUnidadDeMapa; // 15 * 0.5 = 7.5 metros