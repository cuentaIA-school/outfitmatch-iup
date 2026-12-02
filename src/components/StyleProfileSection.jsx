import { Check, Palette, Sparkles } from 'lucide-react';
import { COLORES, ESTILOS } from '../data/initialData';

export default function StyleProfileSection({ perfilEstilo, onCambiarEstilo, onToggleColor }) {
  return (
    <div className="space-y-5">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 p-5 text-white shadow-lg shadow-indigo-500/20">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
          <Palette className="h-3.5 w-3.5" />
          Tu vibra personal
        </span>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Perfil de Estilo</h2>
        <p className="mt-1 text-sm text-white/90">
          Elige cómo te gusta vestir y qué colores te representan para personalizar tus outfits.
        </p>
      </div>

      {/* Selección de estilo */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">1. ¿Cuál es tu estilo principal?</h3>
          <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-bold capitalize text-violet-700">
            {perfilEstilo.estilo}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ESTILOS.map((estilo) => {
            const activo = perfilEstilo.estilo === estilo.value;
            return (
              <button
                key={estilo.value}
                type="button"
                onClick={() => onCambiarEstilo(estilo.value)}
                className={`relative overflow-hidden rounded-3xl border-2 p-4 text-left transition active:scale-[0.98] ${
                  activo
                    ? 'border-violet-600 bg-white shadow-md shadow-violet-500/10'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${estilo.gradient} text-xl text-white shadow-sm`}
                  >
                    {estilo.emoji}
                  </div>
                  {activo && (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
                <h4 className="mt-3 text-base font-extrabold text-slate-900">{estilo.label}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{estilo.descripcion}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selección de colores favoritos */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900">2. Tus colores favoritos</h3>
            <p className="text-xs text-slate-500">
              Selecciona los tonos que más te gusta usar (puedes elegir varios).
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
            {perfilEstilo.coloresFavoritos.length} elegidos
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
          {COLORES.map((color) => {
            const seleccionado = perfilEstilo.coloresFavoritos.includes(color.value);
            return (
              <button
                key={color.value}
                type="button"
                onClick={() => onToggleColor(color.value)}
                className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-left transition active:scale-95 ${
                  seleccionado
                    ? 'border-violet-600 bg-violet-50/70 text-violet-900 shadow-sm'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span
                  className={`h-4 w-4 shrink-0 rounded-full border ${color.border}`}
                  style={{ backgroundColor: color.hex }}
                />
                <span className="truncate text-xs font-bold">{color.value}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-50 to-fuchsia-50 p-3 text-xs font-medium text-violet-900">
          <Sparkles className="h-4 w-4 shrink-0 text-fuchsia-500" />
          <span>
            Tu perfil dará prioridad a prendas estilo{' '}
            <strong className="capitalize">{perfilEstilo.estilo}</strong>
            {perfilEstilo.coloresFavoritos.length > 0
              ? ` en tonos ${perfilEstilo.coloresFavoritos.join(', ')}.`
              : '.'}
          </span>
        </div>
      </section>
    </div>
  );
}
