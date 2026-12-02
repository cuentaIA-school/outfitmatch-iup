export const TIPOS_PRENDA = [
  { value: 'playera', label: 'Playera', categoria: 'arriba', emoji: '👕' },
  { value: 'sudadera', label: 'Sudadera', categoria: 'arriba', emoji: '🧥' },
  { value: 'camisa', label: 'Camisa / Top', categoria: 'arriba', emoji: '👔' },
  { value: 'chamarra', label: 'Chamarra', categoria: 'arriba', emoji: '🧥' },
  { value: 'pantalón', label: 'Pantalón / Jeans', categoria: 'abajo', emoji: '👖' },
  { value: 'shorts', label: 'Shorts', categoria: 'abajo', emoji: '🩳' },
  { value: 'falda', label: 'Falda', categoria: 'abajo', emoji: '👗' },
  { value: 'pants', label: 'Pants / Jogger', categoria: 'abajo', emoji: '👖' },
  { value: 'vestido', label: 'Vestido (cuerpo completo)', categoria: 'completo', emoji: '👗' },
  { value: 'tenis', label: 'Tenis', categoria: 'calzado', emoji: '👟' },
  { value: 'zapatos', label: 'Zapatos', categoria: 'calzado', emoji: '👞' },
  { value: 'botas', label: 'Botas', categoria: 'calzado', emoji: '🥾' },
  { value: 'accesorio', label: 'Accesorio', categoria: 'accesorio', emoji: '🎒' },
  { value: 'gorra', label: 'Gorra', categoria: 'accesorio', emoji: '🧢' },
  { value: 'lentes', label: 'Lentes', categoria: 'accesorio', emoji: '🕶️' },
];

export const GRUPOS_TIPO = [
  { categoria: 'arriba', titulo: 'Parte de arriba' },
  { categoria: 'abajo', titulo: 'Parte de abajo' },
  { categoria: 'completo', titulo: 'Cuerpo completo' },
  { categoria: 'calzado', titulo: 'Calzado' },
  { categoria: 'accesorio', titulo: 'Accesorios' },
];

export const CATEGORIA_LABELS = {
  arriba: 'Parte de arriba',
  abajo: 'Parte de abajo',
  completo: 'Cuerpo completo',
  calzado: 'Calzado',
  accesorio: 'Accesorio',
};

export const OCASIONES = [
  { value: 'casual', label: 'Casual', emoji: '✨', badge: 'bg-sky-100 text-sky-700 border-sky-200' },
  { value: 'escuela', label: 'Escuela', emoji: '🎒', badge: 'bg-amber-100 text-amber-800 border-amber-200' },
  { value: 'fiesta', label: 'Fiesta', emoji: '🪩', badge: 'bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200' },
  { value: 'deporte', label: 'Deporte', emoji: '⚡', badge: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
];

export const ESTILOS = [
  {
    value: 'casual',
    label: 'Casual',
    emoji: '😎',
    descripcion: 'Cómodo, versátil y fácil de combinar para el día a día.',
    gradient: 'from-sky-500 to-indigo-500',
    tiposPreferidos: ['playera', 'pantalón', 'tenis', 'sudadera', 'shorts', 'vestido', 'lentes'],
  },
  {
    value: 'deportivo',
    label: 'Deportivo',
    emoji: '🏃',
    descripcion: 'Prendas ligeras, frescas y pensadas para moverte sin límites.',
    gradient: 'from-emerald-500 to-teal-500',
    tiposPreferidos: ['playera', 'pants', 'shorts', 'tenis', 'sudadera', 'gorra'],
  },
  {
    value: 'urbano',
    label: 'Urbano',
    emoji: '🔥',
    descripcion: 'Capas, flow streetwear, hoodies, chamarras y accesorios con actitud.',
    gradient: 'from-violet-600 to-fuchsia-500',
    tiposPreferidos: ['sudadera', 'chamarra', 'playera', 'pantalón', 'tenis', 'gorra', 'accesorio'],
  },
  {
    value: 'formal',
    label: 'Formal',
    emoji: '✨',
    descripcion: 'Limpio, arreglado y pulido para destacar en eventos o presentaciones.',
    gradient: 'from-amber-500 to-rose-500',
    tiposPreferidos: ['camisa', 'pantalón', 'falda', 'vestido', 'zapatos', 'botas', 'accesorio'],
  },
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

export const COLORES_NEUTROS = ['Negro', 'Blanco', 'Gris', 'Beige', 'Café'];

// Modelo de prenda conservado: { id, nombre, tipo, color, ocasion }
export const PRENDAS_INICIALES = [
  { id: 'p-1', nombre: 'Playera Oversize Blanca', tipo: 'playera', color: 'Blanco', ocasion: 'casual' },
  { id: 'p-2', nombre: 'Sudadera Hoodie Negra', tipo: 'sudadera', color: 'Negro', ocasion: 'escuela' },
  { id: 'p-3', nombre: 'Camisa de Lino Azul', tipo: 'camisa', color: 'Azul', ocasion: 'fiesta' },
  { id: 'p-4', nombre: 'Playera Dry-Fit Verde', tipo: 'playera', color: 'Verde', ocasion: 'deporte' },
  { id: 'p-5', nombre: 'Vestido Rosa Fiesta', tipo: 'vestido', color: 'Rosa', ocasion: 'fiesta' },
  { id: 'p-6', nombre: 'Jeans Rectos Azules', tipo: 'pantalón', color: 'Azul', ocasion: 'casual' },
  { id: 'p-7', nombre: 'Cargo Pant Negro', tipo: 'pantalón', color: 'Negro', ocasion: 'fiesta' },
  { id: 'p-8', nombre: 'Jogger Gris Cómodo', tipo: 'pants', color: 'Gris', ocasion: 'deporte' },
  { id: 'p-9', nombre: 'Pantalón Beige Chino', tipo: 'pantalón', color: 'Beige', ocasion: 'escuela' },
  { id: 'p-10', nombre: 'Tenis Blancos Clásicos', tipo: 'tenis', color: 'Blanco', ocasion: 'casual' },
  { id: 'p-11', nombre: 'Tenis Running Negros', tipo: 'tenis', color: 'Negro', ocasion: 'deporte' },
  { id: 'p-12', nombre: 'Tacones Rojos Fiesta', tipo: 'zapatos', color: 'Rojo', ocasion: 'fiesta' },
  { id: 'p-13', nombre: 'Gorra Morada Street', tipo: 'gorra', color: 'Morado', ocasion: 'casual' },
  { id: 'p-14', nombre: 'Lentes de Sol Negros', tipo: 'lentes', color: 'Negro', ocasion: 'fiesta' },
  { id: 'p-15', nombre: 'Mochila Minimalista Negra', tipo: 'accesorio', color: 'Negro', ocasion: 'escuela' },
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

export function calcularSaludCloset(prendas) {
  const arriba = prendas.filter((p) => getTipoMeta(p.tipo).categoria === 'arriba').length;
  const abajo = prendas.filter((p) => getTipoMeta(p.tipo).categoria === 'abajo').length;
  const completo = prendas.filter((p) => getTipoMeta(p.tipo).categoria === 'completo').length;
  const calzado = prendas.filter((p) => getTipoMeta(p.tipo).categoria === 'calzado').length;

  const combinaciones = arriba * abajo * calzado + completo * calzado;
  const faltantes = [];
  if (calzado === 0) faltantes.push('calzado');
  if (completo === 0 && (arriba === 0 || abajo === 0)) {
    if (arriba === 0) faltantes.push('parte de arriba');
    if (abajo === 0) faltantes.push('parte de abajo');
  }

  return {
    arriba,
    abajo,
    completo,
    calzado,
    combinaciones,
    listo: combinaciones > 0,
    faltantes,
  };
}
