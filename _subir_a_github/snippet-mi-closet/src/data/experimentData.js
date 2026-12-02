export const APP_VERSION = 'v1.0-snippet-closet';

export const UMBRALES_DISENO_EXPERIMENTAL = {
  efectividadMinima: 85,
  errorMaximo: 15,
  tiempoMaximoPorPrenda: 45,
  minutosMinimosSesion: 10,
};

export const TIPOS_PRENDA = [
  { value: 'playera', label: 'Playera', categoria: 'arriba', emoji: '👕' },
  { value: 'sudadera', label: 'Sudadera', categoria: 'arriba', emoji: '🧥' },
  { value: 'camisa', label: 'Camisa / Top', categoria: 'arriba', emoji: '👔' },
  { value: 'chamarra', label: 'Chamarra', categoria: 'arriba', emoji: '🧥' },
  { value: 'pantalón', label: 'Pantalón / Jeans', categoria: 'abajo', emoji: '👖' },
  { value: 'shorts', label: 'Shorts', categoria: 'abajo', emoji: '🩳' },
  { value: 'falda', label: 'Falda', categoria: 'abajo', emoji: '👗' },
  { value: 'pants', label: 'Pants / Jogger', categoria: 'abajo', emoji: '👖' },
  { value: 'tenis', label: 'Tenis', categoria: 'calzado', emoji: '👟' },
  { value: 'zapatos', label: 'Zapatos', categoria: 'calzado', emoji: '👞' },
  { value: 'botas', label: 'Botas', categoria: 'calzado', emoji: '🥾' },
  { value: 'accesorio', label: 'Accesorio', categoria: 'accesorio', emoji: '🎒' },
  { value: 'gorra', label: 'Gorra', categoria: 'accesorio', emoji: '🧢' },
  { value: 'lentes', label: 'Lentes', categoria: 'accesorio', emoji: '🕶️' },
];

export const CATEGORIA_LABELS = {
  arriba: 'Parte de arriba',
  abajo: 'Parte de abajo',
  calzado: 'Calzado',
  accesorio: 'Accesorio',
};

export const OCASIONES = [
  { value: 'casual', label: 'Casual', emoji: '✨', badge: 'bg-sky-100 text-sky-700 border-sky-200' },
  { value: 'escuela', label: 'Escuela', emoji: '🎒', badge: 'bg-amber-100 text-amber-800 border-amber-200' },
  { value: 'fiesta', label: 'Fiesta', emoji: '🪩', badge: 'bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200' },
  { value: 'deporte', label: 'Deporte', emoji: '⚡', badge: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
];

export const COLORES = [
  { value: 'Negro', hex: '#18181b', border: 'border-zinc-900' },
  { value: 'Blanco', hex: '#ffffff', border: 'border-slate-300' },
  { value: 'Gris', hex: '#94a3b8', border: 'border-slate-400' },
  { value: 'Azul', hex: '#3b82f6', border: 'border-blue-500' },
  { value: 'Rojo', hex: '#ef4444', border: 'border-red-500' },
  { value: 'Verde', hex: '#10b981', border: 'border-emerald-500' },
  { value: 'Amarillo', hex: '#facc15', border: 'border-yellow-400' },
  { value: 'Rosa', hex: '#ec4899', border: 'border-pink-500' },
  { value: 'Morado', hex: '#8b5cf6', border: 'border-violet-500' },
  { value: 'Beige', hex: '#e7d5be', border: 'border-amber-200' },
  { value: 'Café', hex: '#78350f', border: 'border-amber-900' },
  { value: 'Naranja', hex: '#f97316', border: 'border-orange-500' },
];

export const PRENDAS_BASE = [
  { id: 'b-1', nombre: 'Playera Blanca Básica', tipo: 'playera', color: 'Blanco', ocasion: 'casual' },
  { id: 'b-2', nombre: 'Tenis Deportivos Rotos (Ejemplo)', tipo: 'tenis', color: 'Rojo', ocasion: 'deporte' },
  { id: 'b-3', nombre: 'Pants Viejo Manchado (Ejemplo)', tipo: 'pants', color: 'Gris', ocasion: 'deporte' },
  { id: 'b-4', nombre: 'Sudadera Escuela Mal Etiquetada', tipo: 'sudadera', color: 'Azul', ocasion: 'fiesta' },
];

export const REQUISITOS_MISION_2 = [
  {
    id: 'm2-1',
    descripcion: 'Parte de arriba (playera, camisa o sudadera) color Blanco para Escuela',
    match: (p) =>
      ['playera', 'camisa', 'sudadera'].includes(p.tipo) &&
      p.color === 'Blanco' &&
      p.ocasion === 'escuela',
  },
  {
    id: 'm2-2',
    descripcion: 'Parte de arriba (sudadera o chamarra) color Negro para Escuela',
    match: (p) =>
      ['sudadera', 'chamarra'].includes(p.tipo) &&
      p.color === 'Negro' &&
      p.ocasion === 'escuela',
  },
  {
    id: 'm2-3',
    descripcion: 'Parte de abajo (pantalón o falda) color Azul para Escuela',
    match: (p) =>
      ['pantalón', 'falda'].includes(p.tipo) &&
      p.color === 'Azul' &&
      p.ocasion === 'escuela',
  },
  {
    id: 'm2-4',
    descripcion: 'Calzado (tenis o zapatos) color Blanco para Escuela',
    match: (p) =>
      ['tenis', 'zapatos'].includes(p.tipo) &&
      p.color === 'Blanco' &&
      p.ocasion === 'escuela',
  },
  {
    id: 'm2-5',
    descripcion: 'Accesorio (accesorio, gorra o lentes) color Negro para Escuela',
    match: (p) =>
      ['accesorio', 'gorra', 'lentes'].includes(p.tipo) &&
      p.color === 'Negro' &&
      p.ocasion === 'escuela',
  },
];

export function getTipoMeta(tipoValue) {
  return (
    TIPOS_PRENDA.find((t) => t.value === tipoValue) || {
      value: tipoValue,
      label: tipoValue,
      categoria: 'accesorio',
      emoji: '👕',
    }
  );
}

export function getColorMeta(colorValue) {
  return (
    COLORES.find((c) => c.value === colorValue) || {
      value: colorValue,
      hex: '#cbd5e1',
      border: 'border-slate-300',
    }
  );
}

export function getOcasionMeta(ocasionValue) {
  return (
    OCASIONES.find((o) => o.value === ocasionValue) || {
      value: ocasionValue,
      label: ocasionValue,
      emoji: '✨',
      badge: 'bg-slate-100 text-slate-700 border-slate-200',
    }
  );
}

export function evaluarMisiones({ prendas, filtrosUsados }) {
  const prendasNuevas = prendas.filter((p) => !p.id.startsWith('b-'));

  // Misión 1: Filtrar por deporte y eliminar b-2 y b-3
  const filtroDeporteUsado = filtrosUsados.includes('deporte');
  const ejemplosEliminados =
    !prendas.some((p) => p.id === 'b-2') && !prendas.some((p) => p.id === 'b-3');
  const mision1Completa = filtroDeporteUsado && ejemplosEliminados;

  // Misión 2: Asignación única de las 5 prendas exactas de Escuela
  const usadasEnM2 = new Set();
  const checklistM2 = REQUISITOS_MISION_2.map((req) => {
    const encontrada = prendasNuevas.find(
      (p) => !usadasEnM2.has(p.id) && req.match(p)
    );
    if (encontrada) {
      usadasEnM2.add(encontrada.id);
    }
    return {
      id: req.id,
      descripcion: req.descripcion,
      cumplido: Boolean(encontrada),
    };
  });
  const m2Cumplidos = checklistM2.filter((item) => item.cumplido).length;
  const mision2Completa = m2Cumplidos === REQUISITOS_MISION_2.length;

  // Misión 3: 6+ prendas adicionales en Casual (>=2), Fiesta (>=2), Deporte (>=2)
  // cubriendo >=2 arriba, >=2 abajo, >=1 calzado, >=1 accesorio
  const prendasNoEscuela = prendasNuevas.filter((p) => p.ocasion !== 'escuela');
  const conteoOcasiones = {
    casual: prendasNoEscuela.filter((p) => p.ocasion === 'casual').length,
    fiesta: prendasNoEscuela.filter((p) => p.ocasion === 'fiesta').length,
    deporte: prendasNoEscuela.filter((p) => p.ocasion === 'deporte').length,
  };
  const conteoCategorias = {
    arriba: prendasNoEscuela.filter((p) => getTipoMeta(p.tipo).categoria === 'arriba').length,
    abajo: prendasNoEscuela.filter((p) => getTipoMeta(p.tipo).categoria === 'abajo').length,
    calzado: prendasNoEscuela.filter((p) => getTipoMeta(p.tipo).categoria === 'calzado').length,
    accesorio: prendasNoEscuela.filter((p) => getTipoMeta(p.tipo).categoria === 'accesorio').length,
  };
  const mision3Completa =
    conteoOcasiones.casual >= 2 &&
    conteoOcasiones.fiesta >= 2 &&
    conteoOcasiones.deporte >= 2 &&
    conteoCategorias.arriba >= 2 &&
    conteoCategorias.abajo >= 2 &&
    conteoCategorias.calzado >= 1 &&
    conteoCategorias.accesorio >= 1;

  // Misión 4: Eliminar b-4 mal etiquetada y registrar sudadera Azul Escuela nueva (no usada en M2)
  const malEtiquetadaEliminada = !prendas.some((p) => p.id === 'b-4');
  const sudaderaCorregida = prendasNuevas.some(
    (p) =>
      !usadasEnM2.has(p.id) &&
      p.tipo === 'sudadera' &&
      p.color === 'Azul' &&
      p.ocasion === 'escuela'
  );
  const mision4Completa = malEtiquetadaEliminada && sudaderaCorregida;

  const misiones = [
    {
      id: 'm1',
      numero: 1,
      titulo: 'Limpieza inicial y filtrado',
      completada: mision1Completa,
      progresoTexto: `${(filtroDeporteUsado ? 1 : 0) + (ejemplosEliminados ? 1 : 0)}/2 pasos`,
    },
    {
      id: 'm2',
      numero: 2,
      titulo: 'Cápsula para la Escuela (5 prendas)',
      completada: mision2Completa,
      progresoTexto: `${m2Cumplidos}/5 prendas exactas`,
      checklist: checklistM2,
    },
    {
      id: 'm3',
      numero: 3,
      titulo: 'Expansión Casual, Fiesta y Deporte (6+ prendas)',
      completada: mision3Completa,
      progresoTexto: `${prendasNoEscuela.length}/6 prendas multi-ocasión`,
      conteoOcasiones,
      conteoCategorias,
    },
    {
      id: 'm4',
      numero: 4,
      titulo: 'Auditoría y corrección de error',
      completada: mision4Completa,
      progresoTexto: `${(malEtiquetadaEliminada ? 1 : 0) + (sudaderaCorregida ? 1 : 0)}/2 pasos`,
    },
  ];

  // Precisión sobre los 6 ítems objetivo exactos (5 de M2 + 1 corrección de M4)
  const itemsExactosLogrados = m2Cumplidos + (sudaderaCorregida ? 1 : 0);
  const precisionRate = Number(((itemsExactosLogrados / 6) * 100).toFixed(2));

  const tasksCompleted = misiones.filter((m) => m.completada).length;
  const completionRate = Number(((tasksCompleted / 4) * 100).toFixed(2));

  // Combinaciones viables en el clóset resultante (arriba * abajo * calzado)
  const arribaCount = prendas.filter((p) => getTipoMeta(p.tipo).categoria === 'arriba').length;
  const abajoCount = prendas.filter((p) => getTipoMeta(p.tipo).categoria === 'abajo').length;
  const calzadoCount = prendas.filter((p) => getTipoMeta(p.tipo).categoria === 'calzado').length;
  const viableOutfitsCount = arribaCount * abajoCount * calzadoCount;

  return {
    misiones,
    tasksCompleted,
    tasksTotal: 4,
    completionRate,
    precisionRate,
    viableOutfitsCount,
    validGarmentsCount: prendasNuevas.length,
    malEtiquetadaEliminada,
    sudaderaCorregida,
    filtroDeporteUsado,
    ejemplosEliminados,
  };
}

export function calcularMetricasFinales({
  prendas,
  filtrosUsados,
  durationSeconds,
  validationErrorsCount,
  deletionsCount,
  filtersUsedCount,
  endedAt,
}) {
  const evalResult = evaluarMisiones({ prendas, filtrosUsados });
  const garmentsCount = evalResult.validGarmentsCount;
  const minutos = Math.max(durationSeconds / 60, 0.01);

  const avgSecondsPerGarment =
    garmentsCount > 0 ? Number((durationSeconds / garmentsCount).toFixed(2)) : 0;
  const garmentsPerMinute =
    garmentsCount > 0 ? Number((garmentsCount / minutos).toFixed(2)) : 0;

  // Eliminaciones esperadas de ejemplo/error = 3 (b-2, b-3, b-4); excedentes cuentan como retrabajo
  const retrabajoEliminaciones = Math.max(0, deletionsCount - 3);
  const totalIntentosCaptura = garmentsCount + validationErrorsCount;
  const totalFricciones = validationErrorsCount + retrabajoEliminaciones;
  const errorReworkRate =
    totalIntentosCaptura > 0
      ? Number(Math.min(100, (totalFricciones / totalIntentosCaptura) * 100).toFixed(2))
      : validationErrorsCount > 0
        ? 100
        : 0;

  const status = evalResult.tasksCompleted === 4 ? 'completed' : 'incomplete';

  return {
    status,
    endedAt,
    durationSeconds,
    tasksCompleted: evalResult.tasksCompleted,
    tasksTotal: evalResult.tasksTotal,
    completionRate: evalResult.completionRate,
    validGarmentsCount: garmentsCount,
    validationErrorsCount,
    deletionsCount,
    filtersUsedCount,
    avgSecondsPerGarment,
    garmentsPerMinute,
    precisionRate: evalResult.precisionRate,
    errorReworkRate,
    viableOutfitsCount: evalResult.viableOutfitsCount,
    finalClosetSnapshot: prendas,
    missionDetails: {
      misiones: evalResult.misiones.map((m) => ({
        id: m.id,
        titulo: m.titulo,
        completada: m.completada,
        progresoTexto: m.progresoTexto,
      })),
    },
  };
}
