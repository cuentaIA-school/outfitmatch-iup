import { useState } from 'react';
import { Plus, Trash2, Shirt, Sparkles } from 'lucide-react';
import {
  COLORES,
  OCASIONES,
  TIPOS_PRENDA,
  CATEGORIA_LABELS,
  getColorMeta,
  getOcasionMeta,
  getTipoMeta,
} from '../data/initialData';

export default function ClosetSection({ prendas, onAgregarPrenda, onEliminarPrenda }) {
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState('playera');
  const [color, setColor] = useState('Negro');
  const [ocasion, setOcasion] = useState('casual');
  const [filtroOcasion, setFiltroOcasion] = useState('todas');
  const [errorForm, setErrorForm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const nombreLimpio = nombre.trim();
    if (!nombreLimpio) {
      setErrorForm('Escribe un nombre para identificar tu prenda.');
      return;
    }

    onAgregarPrenda({
      id: `p-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      nombre: nombreLimpio,
      tipo,
      color,
      ocasion,
    });

    setNombre('');
    setErrorForm('');
  };

  const prendasFiltradas =
    filtroOcasion === 'todas'
      ? prendas
      : prendas.filter((p) => p.ocasion === filtroOcasion);

  return (
    <div className="space-y-5">
      {/* Banner resumen */}
      <div className="rounded-3xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 p-5 text-white shadow-lg shadow-fuchsia-500/20">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Shirt className="h-3.5 w-3.5" />
              Mi Clóset Digital
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
              Sube lo que ya tienes
            </h2>
            <p className="mt-1 text-sm text-white/90">
              Registra tus prendas favoritas y deja que OutfitMatch arme combinaciones chidas por ti.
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

      {/* Formulario de registro */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
      >
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
            <Plus className="h-4 w-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Agregar nueva prenda</h3>
        </div>

        <div className="space-y-3">
          <div>
            <label
              htmlFor="prenda-nombre"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
              Nombre de la prenda
            </label>
            <input
              id="prenda-nombre"
              type="text"
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                if (errorForm) setErrorForm('');
              }}
              placeholder="Ej. Sudadera oversize morada"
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
                Tipo
              </label>
              <select
                id="prenda-tipo"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-violet-500 focus:bg-white"
              >
                {TIPOS_PRENDA.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.emoji} {t.label}
                  </option>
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

          <div>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Color: <strong className="text-slate-800">{color}</strong>
            </span>
            <div className="flex flex-wrap gap-2">
              {COLORES.map((c) => {
                const seleccionado = color === c.value;
                return (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setColor(c.value)}
                    title={c.value}
                    aria-label={`Color ${c.value}`}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition ${
                      seleccionado
                        ? 'scale-110 border-violet-600 ring-2 ring-violet-300'
                        : `${c.border} hover:scale-105`
                    }`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {seleccionado && (
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          c.value === 'Blanco' || c.value === 'Beige' || c.value === 'Amarillo'
                            ? 'bg-slate-900'
                            : 'bg-white'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-3 text-sm font-bold text-white shadow-md shadow-violet-500/25 transition active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            Guardar en mi clóset
          </button>
        </div>
      </form>

      {/* Filtros por ocasión */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">Tus prendas</h3>
          <span className="text-xs font-semibold text-slate-500">
            Mostrando {prendasFiltradas.length}
          </span>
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

        {/* Lista de prendas */}
        {prendasFiltradas.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-slate-300" />
            <p className="mt-2 text-sm font-semibold text-slate-600">
              No hay prendas en esta categoría todavía
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Agrega una arriba o cambia el filtro para ver todo tu clóset.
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
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-medium text-slate-500">
                          {tipoMeta.label} · {CATEGORIA_LABELS[tipoMeta.categoria]}
                        </span>
                      </div>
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

                  <button
                    type="button"
                    onClick={() => onEliminarPrenda(prenda.id)}
                    aria-label={`Eliminar ${prenda.nombre}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 active:scale-95"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
