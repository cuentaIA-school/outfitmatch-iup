import { COLORES_NEUTROS, ESTILOS, getTipoMeta } from '../data/initialData.js';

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

function puntuarArmoniaColores(prendasOutfit) {
  const colores = prendasOutfit.map((p) => p.color);
  const noNeutros = colores.filter((c) => !COLORES_NEUTROS.includes(c));
  const unicosNoNeutros = new Set(noNeutros);

  if (unicosNoNeutros.size <= 1) return 3;
  if (unicosNoNeutros.size === 2) return 1;
  return 0;
}

export function crearFirmaOutfit(outfit) {
  return [
    outfit.completo?.id || `${outfit.arriba?.id || 'none'}+${outfit.abajo?.id || 'none'}`,
    outfit.calzado?.id,
    outfit.accesorio?.id || 'none',
  ].join('|');
}

/**
 * Genera combinaciones válidas soportando tanto (arriba + abajo + calzado)
 * como piezas de cuerpo completo (ej. vestido + calzado), derivado del aprendizaje PTP.
 */
export function generarOutfit({ prendas, ocasion, perfilEstilo, ultimoOutfitFirma = '' }) {
  const grupos = {
    arriba: [],
    abajo: [],
    completo: [],
    calzado: [],
    accesorio: [],
  };

  for (const prenda of prendas) {
    const { categoria } = getTipoMeta(prenda.tipo);
    if (grupos[categoria]) {
      grupos[categoria].push(prenda);
    }
  }

  const puedeCombinarDosPiezas =
    grupos.arriba.length > 0 && grupos.abajo.length > 0 && grupos.calzado.length > 0;
  const puedeCombinarCompleto = grupos.completo.length > 0 && grupos.calzado.length > 0;

  if (!puedeCombinarDosPiezas && !puedeCombinarCompleto) {
    const faltantes = [];
    if (grupos.calzado.length === 0) faltantes.push('calzado (ej. tenis o zapatos)');
    if (grupos.completo.length === 0) {
      if (grupos.arriba.length === 0) faltantes.push('una parte de arriba (o un vestido)');
      if (grupos.abajo.length === 0) faltantes.push('una parte de abajo (o un vestido)');
    }
    return { ok: false, faltantes };
  }

  const estiloMeta = ESTILOS.find((e) => e.value === perfilEstilo.estilo) || ESTILOS[0];
  const coloresFavoritos = perfilEstilo.coloresFavoritos || [];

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
  const topCompleto = ordenarCandidatas(grupos.completo);
  const topCalzado = ordenarCandidatas(grupos.calzado);
  const opcionesAccesorio =
    grupos.accesorio.length > 0
      ? [...ordenarCandidatas(grupos.accesorio), null]
      : [null];

  const combinaciones = [];

  if (puedeCombinarDosPiezas) {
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
            score += Math.random() * 2.2;
            if (firma === ultimoOutfitFirma) score -= 100;

            combinaciones.push({
              arriba: a.prenda,
              abajo: b.prenda,
              completo: null,
              calzado: c.prenda,
              accesorio: acc?.prenda || null,
              score,
              firma,
            });
          }
        }
      }
    }
  }

  if (puedeCombinarCompleto) {
    for (const comp of topCompleto) {
      for (const c of topCalzado) {
        for (const acc of opcionesAccesorio) {
          const piezas = [comp.prenda, c.prenda, acc?.prenda].filter(Boolean);
          const firma = crearFirmaOutfit({
            completo: comp.prenda,
            calzado: c.prenda,
            accesorio: acc?.prenda || null,
          });

          let score = comp.score * 1.9 + c.score + (acc ? acc.score * 0.6 + 1 : 0);
          score += puntuarArmoniaColores(piezas);
          score += Math.random() * 2.2;
          if (firma === ultimoOutfitFirma) score -= 100;

          combinaciones.push({
            arriba: null,
            abajo: null,
            completo: comp.prenda,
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
    elegido.completo,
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
  razones.push(
    coincidenciasOcasion >= 2
      ? `Ideal para ocasión ${ocasion}`
      : `Adaptado para ${ocasion} con básicos de tu clóset`
  );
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
      completo: elegido.completo,
      calzado: elegido.calzado,
      accesorio: elegido.accesorio,
      razones,
      firma: elegido.firma,
    },
  };
}
