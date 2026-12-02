import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Shirt, Sparkles, Trash2, Wand2, X } from 'lucide-react';
import {
  CATEGORIA_LABELS,
  COLORES,
  GRUPOS_TIPO,
  OCASIONES,
  TIPOS_PRENDA,
  calcularSaludCloset,
  getColorMeta,
  getOcasionMeta,
  getTipoMeta,
} from '../data/initialData';

export default function ClosetSection({
  prendas,
  onAgregarPrenda,
  onEditarPrenda,
  onEliminarPrenda,
}) {
  const [editandoId, setEditandoId] = useState(null);
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState('playera');
  const [color, setColor] = useState('Negro');
  const [ocasion, setOcasion] = useState('casual');
  const [filtroOcasion, setFiltroOcasion] = useState('todas');
  const [busqueda, setBusqueda] = useState('');
  const [errorForm, setErrorForm] = useState('');

  const salud = useMemo(() => calcularSaludCloset(prendas), [prendas]);

  const limpiarFormulario = () => {
    setEditandoId(null);
    setNombre('');
    setTipo('playera');
    setColor('Negro');
    setOcasion('casual');
    setErrorForm('');
  };

  const iniciarEdicion = (prenda) => {
    setEditandoId(prenda.id);
    setNombre(prenda.nombre);
    setTipo(prenda.tipo);
    setColor(prenda.color);
    setOcasion(prenda.ocasion);
    setErrorForm('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sugerirNombre = () => {
    const tipoLabel = getTipoMeta(tipo).label.split(' ')[0];
    const ocasionLabel = getOcasionMeta(ocasion).label;
    setNombre(`${tipoLabel} ${color} ${ocasionLabel}`);
    setErrorForm('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nombreLimpio = nombre.trim();
    if (nombreLimpio.length < 2) {
      setErrorForm('Escribe un nombre (o usa "Sugerir nombre") antes de guardar.');
      return;
    }

    if (editandoId) {
      onEditarPrenda({
        id: editandoId,
        nombre: nombreLimpio,
        tipo,
        color,
        ocasion,
      });
    } else {
      onAgregarPrenda({
        id: `p-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        nombre: nombreLimpio,
        tipo,
        color,
        ocasion,
      });
    }

    limpiarFormulario();
  };

  const prendasFiltradas = prendas.filter((p) => {
    const pasaOcasion = filtroOcasion === 'todas' || p.ocasion === filtroOcasion;
    const texto = busqueda.trim().toLowerCase();
    const pasaBusqueda =
      !texto ||
      p.nombre.toLowerCase().includes(texto) ||
      p.color.toLowerCase().includes(texto) ||
      p.tipo.toLowerCase().includes(texto);
    return pasaOcasion && pasaBusqueda;
  });

  return (
    <div className="space-y-5">
      {/* Banner con salud real del clóset (mejora PTP) */}
      <div className="rounded-3xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 p-5 text-white shadow-lg shadow-fuchsia-500/20">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Shirt className="h-3.5 w-3.5" />
              Mi Clóset Inteligente · PTP
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
              Organiza y edita tu ropa
            </h2>
            <p className="mt-1 text-sm text-white/90">
              {salud.listo
                ? `Tienes ${salud.combinaciones} combinaciones posibles listas para usar.`
                : `Agrega ${salud.faltantes.join(' y ')} para armar tu primer outfit.`}
            </p>
          </div>
          <div className="shrink-0 rounded-2xl bg-white/20 px-3.5 py-2 text-center backdrop-blur-sm">
            <p className="text-2xl font-extrabold leading-none">{prendas.length}</p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-white/90">
              Prendas
            </p>
          </div>
        </div>
      </div>

      {/* Formulario de creación / edición directa (mejora derivada de evidencia PTP) */}
      <form
        onSubmit={handleSubmit}
        className={`rounded-3xl border bg-white p-4 shadow-sm ${
          editandoId ? 'border-amber-400 ring-4 ring-amber-400/10' : 'border-slate-200/80'
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                editandoId ? 'bg-amber-100 text-amber-700' : 'bg-violet-100 text-violet-600'
              }`}
            >
              {editandoId ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {editandoId ? 'Editando prenda' : 'Agregar nueva prenda'}
            </h3>
          </div>

          {editandoId && (
            <button
              type="button"
              onClick={limpiarFormulario}
              className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-200"
            >
              <X className="h-3.5 w-3.5" />
              Cancelar
            </button>
          )}
        </div>

        <div className="space-y-3">
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label
                htmlFor="prenda-nombre"
                className="text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Nombre de la prenda
              </label>
              <button
                type="button"
                onClick={sugerirNombre}
                className="inline-flex items-center gap-1 rounded-lg bg-violet-50 px-2 py-0.5 text-[11px] font-bold text-violet-700 hover:bg-violet-100"
              >
                <Wand2 className="h-3 w-3" />
                Sugerir nombre
              </button>
            </div>
            <input
              id="prenda-nombre"
              type="text"
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                if (errorForm) setErrorForm('');
              }}
              placeholder="Ej. Vestido rosa fiesta"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
            />
            {errorForm && <p className="mt-1 text-xs font-medium text-rose-600">{errorForm}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="prenda-tipo"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Tipo (agrupado)
              </label>
              <select
                id="prenda-tipo"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-violet-500 focus:bg-white"
              >
                {GRUPOS_TIPO.map((grupo) => (
                  <optgroup key={grupo.categoria} label={grupo.titulo}>
                    {TIPOS_PRENDA.filter((t) => t.categoria === grupo.categoria).map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.emoji} {t.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="prenda-ocasion"
                className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Ocasión
              </label>
              <select
                id="prenda-ocasion"
                value={ocasion}
                onChange={(e) => setOcasion(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-violet-500 focus:bg-white"
              >
                {OCASIONES.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.emoji} {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Selector de color etiquetado (mejora PTP para evitar confusión de tonos) */}
          <div>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Color seleccionado: <strong className="text-slate-900">{color}</strong>
            </span>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {COLORES.map((c) => {
                const seleccionado = color === c.value;
                return (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setColor(c.value)}
                    className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition ${
                      seleccionado
                        ? 'border-violet-600 bg-violet-50 text-violet-900 shadow-sm'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span
                      className={`h-3.5 w-3.5 shrink-0 rounded-full border ${c.border}`}
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="truncate text-xs font-bold">{c.value}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className={`flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-md transition active:scale-[0.98] ${
              editandoId
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 shadow-amber-500/25'
                : 'bg-gradient-to-r from-violet-600 to-fuchsia-500 shadow-violet-500/25'
            }`}
          >
            {editandoId ? <Pencil className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {editandoId ? 'Guardar cambios' : 'Guardar en mi clóset'}
          </button>
        </div>
      </form>

      {/* Búsqueda y filtros */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">Tus prendas</h3>
          <span className="text-xs font-semibold text-slate-500">
            Mostrando {prendasFiltradas.length}
          </span>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre, color o tipo..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-slate-900 outline-none focus:border-violet-500"
          />
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFiltroOcasion('todas')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              filtroOcasion === 'todas'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            Todas ({prendas.length})
          </button>
          {OCASIONES.map((o) => {
            const count = prendas.filter((p) => p.ocasion === o.value).length;
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => setFiltroOcasion(o.value)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  filtroOcasion === o.value
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                {o.emoji} {o.label} ({count})
              </button>
            );
          })}
        </div>

        {prendasFiltradas.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-slate-300" />
            <p className="mt-2 text-sm font-semibold text-slate-600">
              No encontramos prendas con ese filtro
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {prendasFiltradas.map((prenda) => {
              const tipoMeta = getTipoMeta(prenda.tipo);
              const colorMeta = getColorMeta(prenda.color);
              const ocasionMeta = getOcasionMeta(prenda.ocasion);

              return (
                <div
                  key={prenda.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm transition hover:border-violet-200"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-xl">
                      {tipoMeta.emoji}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">{prenda.nombre}</p>
                      <p className="mt-0.5 text-xs font-medium text-slate-500">
                        {tipoMeta.label} · {CATEGORIA_LABELS[tipoMeta.categoria]}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                          <span
                            className={`h-2.5 w-2.5 rounded-full border ${colorMeta.border}`}
                            style={{ backgroundColor: colorMeta.hex }}
                          />
                          {prenda.color}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${ocasionMeta.badge}`}
                        >
                          {ocasionMeta.emoji} {ocasionMeta.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => iniciarEdicion(prenda)}
                      aria-label={`Editar ${prenda.nombre}`}
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-amber-50 hover:text-amber-600"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEliminarPrenda(prenda.id)}
                      aria-label={`Eliminar ${prenda.nombre}`}
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
