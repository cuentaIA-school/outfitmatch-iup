import { COLORES_NEUTROS, ESTILOS, getTipoMeta } from '../data/initialData.js';

/**
 * Calcula la puntuación simple de una prenda individual según ocasión, estilo y colores favoritos.
 */
function puntuarPrenda(prenda, ocasion, estiloMeta, coloresFavoritos) {
  let puntos = 0;

  if (prenda.ocasion === ocasion) {
    puntos += 5;
  } else if (prenda.ocasion === 'casual') {
    puntos += 2;
  }

  if (estiloMeta && estiloMeta.tiposPreferidos.includes(prenda.tipo)) {
    puntos += 4;
  }

  if (coloresFavoritos.includes(prenda.color)) {
    puntos += 3;
  }

  return puntos;
}

/**
 * Regla simple de armonía cromática sin APIs externas.
 */
function puntuarArmoniaColores(prendasOutfit) {
  const colores = prendasOutfit.map((p) => p.color);
  const noNeutros = colores.filter((c) => !COLORES_NEUTROS.includes(c));

  // Un solo color acento + neutros suele verse súper limpio y combinable
  const unicosNoNeutros = new Set(noNeutros);
  if (unicosNoNeutros.size <= 1) {
    return 3;
  }

  // Dos colores acento distintos todavía funciona si el resto es neutro
  if (unicosNoNeutros.size === 2) {
    return 1;
  }

  return 0;
}

/**
 * Construye una firma única del outfit para evitar repetir inmediatamente el mismo en "Generar otro".
 */
export function crearFirmaOutfit(outfit) {
  return [
    outfit.arriba?.id,
    outfit.abajo?.id,
    outfit.calzado?.id,
    outfit.accesorio?.id || 'none',
  ].join('|');
}

/**
 * Genera un outfit combinando: parte de arriba, parte de abajo, calzado y opcionalmente accesorio.
 */
export function generarOutfit({ prendas, ocasion, perfilEstilo, ultimoOutfitFirma = '' }) {
  const grupos = {
    arriba: [],
    abajo: [],
    calzado: [],
    accesorio: [],
  };

  for (const prenda of prendas) {
    const { categoria } = getTipoMeta(prenda.tipo);
    if (grupos[categoria]) {
      grupos[categoria].push(prenda);
    }
  }

  const faltantes = [];
  if (grupos.arriba.length === 0) faltantes.push('una parte de arriba (ej. playera o sudadera)');
  if (grupos.abajo.length === 0) faltantes.push('una parte de abajo (ej. pantalón o shorts)');
  if (grupos.calzado.length === 0) faltantes.push('calzado (ej. tenis o zapatos)');

  if (faltantes.length > 0) {
    return {
      ok: false,
      faltantes,
    };
  }

  const estiloMeta = ESTILOS.find((e) => e.value === perfilEstilo.estilo) || ESTILOS[0];
  const coloresFavoritos = perfilEstilo.coloresFavoritos || [];

  // Pre-ordenamos cada categoría tomando sus mejores candidatas para mantener el algoritmo rápido y variado
  const ordenarCandidatas = (lista) =>
    [...lista]
      .map((prenda) => ({
        prenda,
        score: puntuarPrenda(prenda, ocasion, estiloMeta, coloresFavoritos),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);

  const topArriba = ordenarCandidatas(grupos.arriba);
  const topAbajo = ordenarCandidatas(grupos.abajo);
  const topCalzado = ordenarCandidatas(grupos.calzado);
  const opcionesAccesorio =
    grupos.accesorio.length > 0
      ? [...ordenarCandidatas(grupos.accesorio), null]
      : [null];

  const combinaciones = [];

  for (const a of topArriba) {
    for (const b of topAbajo) {
      for (const c of topCalzado) {
        for (const acc of opcionesAccesorio) {
          const piezas = [a.prenda, b.prenda, c.prenda, acc?.prenda].filter(Boolean);
          const firma = crearFirmaOutfit({
            arriba: a.prenda,
            abajo: b.prenda,
            calzado: c.prenda,
            accesorio: acc?.prenda || null,
          });

          let score = a.score + b.score + c.score + (acc ? acc.score * 0.6 + 1 : 0);
          score += puntuarArmoniaColores(piezas);

          // Pequeña variación para que "Generar otro" ofrezca alternativas frescas del top
          score += Math.random() * 2.2;

          if (firma === ultimoOutfitFirma) {
            score -= 100;
          }

          combinaciones.push({
            arriba: a.prenda,
            abajo: b.prenda,
            calzado: c.prenda,
            accesorio: acc?.prenda || null,
            score,
            firma,
          });
        }
      }
    }
  }

  combinaciones.sort((x, y) => y.score - x.score);
  const elegido = combinaciones[0];

  const piezasElegidas = [
    elegido.arriba,
    elegido.abajo,
    elegido.calzado,
    elegido.accesorio,
  ].filter(Boolean);

  const coincidenciasOcasion = piezasElegidas.filter((p) => p.ocasion === ocasion).length;
  const coloresUsadosFav = [
    ...new Set(piezasElegidas.map((p) => p.color).filter((col) => coloresFavoritos.includes(col))),
  ];

  const razones = [];
  if (coincidenciasOcasion >= 2) {
    razones.push(`Ideal para ocasión ${ocasion}`);
  } else {
    razones.push(`Adaptado para ${ocasion} con básicos de tu clóset`);
  }

  razones.push(`Toque ${estiloMeta.label.toLowerCase()}`);

  if (coloresUsadosFav.length > 0) {
    razones.push(`Usa tu color favorito (${coloresUsadosFav.join(', ')})`);
  }

  return {
    ok: true,
    outfit: {
      id: `out-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ocasion,
      estilo: perfilEstilo.estilo,
      arriba: elegido.arriba,
      abajo: elegido.abajo,
      calzado: elegido.calzado,
      accesorio: elegido.accesorio,
      razones,
      firma: elegido.firma,
    },
  };
}
