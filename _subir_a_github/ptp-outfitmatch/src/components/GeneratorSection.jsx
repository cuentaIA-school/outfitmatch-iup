import { Heart, RefreshCw, Sparkles, Wand2, AlertCircle } from 'lucide-react';
import {
  CATEGORIA_LABELS,
  OCASIONES,
  getColorMeta,
  getOcasionMeta,
  getTipoMeta,
} from '../data/initialData';

function TarjetaPrendaOutfit({ slot, prenda }) {
  if (!prenda) return null;
  const tipoMeta = getTipoMeta(prenda.tipo);
  const colorMeta = getColorMeta(prenda.color);
  const ocasionMeta = getOcasionMeta(prenda.ocasion);

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
        {tipoMeta.emoji}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600">
          {CATEGORIA_LABELS[slot]}
        </p>
        <p className="truncate text-sm font-extrabold text-slate-900">{prenda.nombre}</p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm">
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
  );
}

export default function GeneratorSection({
  ocasionElegida,
  onCambiarOcasion,
  perfilEstilo,
  outfitActual,
  errorGenerador,
  yaEnFavoritos,
  onGenerarOutfit,
  onMeGusta,
  onIrACloset,
}) {
  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 p-5 text-white shadow-lg shadow-orange-500/20">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
          <Wand2 className="h-3.5 w-3.5" />
          Motor de combinaciones · PTP
        </span>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Generador de Outfits</h2>
        <p className="mt-1 text-sm text-white/95">
          Elige tu plan de hoy y combina tu ropa (incluyendo vestidos) con tu estilo{' '}
          <strong className="capitalize">{perfilEstilo.estilo}</strong>.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          ¿Para qué ocasión te vistes?
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {OCASIONES.map((o) => {
            const activa = ocasionElegida === o.value;
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => onCambiarOcasion(o.value)}
                className={`flex items-center justify-center gap-2 rounded-2xl border-2 px-3 py-2.5 text-sm font-bold transition active:scale-95 ${
                  activa
                    ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{o.emoji}</span>
                <span>{o.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onGenerarOutfit}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 via-pink-500 to-fuchsia-600 px-5 py-3.5 text-base font-extrabold text-white shadow-lg shadow-pink-500/25 transition hover:brightness-105 active:scale-[0.98]"
        >
          <Sparkles className="h-5 w-5" />
          Generar outfit
        </button>
      </div>

      {errorGenerador && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <h3 className="text-sm font-extrabold">Faltan prendas en tu clóset</h3>
              <p className="mt-1 text-xs leading-relaxed text-rose-800">
                Para armar un outfit completo necesitas al menos: {errorGenerador.join(', ')}.
              </p>
              <button
                type="button"
                onClick={onIrACloset}
                className="mt-3 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white transition active:scale-95"
              >
                Ir a Mi Clóset
              </button>
            </div>
          </div>
        </div>
      )}

      {outfitActual ? (
        <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-md">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Propuesta para ti
              </span>
              <h3 className="text-lg font-extrabold capitalize text-slate-900">
                Look {outfitActual.ocasion} · {outfitActual.estilo}
              </h3>
            </div>
            <span className="rounded-full bg-gradient-to-r from-violet-100 to-fuchsia-100 px-3 py-1 text-xs font-bold text-violet-700">
              Match listo ✨
            </span>
          </div>

          <div className="space-y-2.5">
            {outfitActual.completo ? (
              <TarjetaPrendaOutfit slot="completo" prenda={outfitActual.completo} />
            ) : (
              <>
                <TarjetaPrendaOutfit slot="arriba" prenda={outfitActual.arriba} />
                <TarjetaPrendaOutfit slot="abajo" prenda={outfitActual.abajo} />
              </>
            )}
            <TarjetaPrendaOutfit slot="calzado" prenda={outfitActual.calzado} />
            {outfitActual.accesorio && (
              <TarjetaPrendaOutfit slot="accesorio" prenda={outfitActual.accesorio} />
            )}
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {outfitActual.razones.map((razon, idx) => (
              <span
                key={idx}
                className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600"
              >
                ✓ {razon}
              </span>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onGenerarOutfit}
              className="flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 active:scale-[0.98]"
            >
              <RefreshCw className="h-4 w-4" />
              Generar otro
            </button>

            <button
              type="button"
              onClick={onMeGusta}
              disabled={yaEnFavoritos}
              className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition active:scale-[0.98] ${
                yaEnFavoritos
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-rose-500/25 hover:brightness-105'
              }`}
            >
              <Heart className={`h-4 w-4 ${yaEnFavoritos ? 'fill-emerald-600' : 'fill-white'}`} />
              {yaEnFavoritos ? 'Guardado' : 'Me gusta'}
            </button>
          </div>
        </div>
      ) : (
        !errorGenerador && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-3xl">
              ✨
            </div>
            <h3 className="mt-3 text-base font-extrabold text-slate-900">
              ¿Listo para estrenar tu propia ropa?
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Toca el botón <strong>&quot;Generar outfit&quot;</strong> arriba y descubre una
              combinación pensada para ti.
            </p>
          </div>
        )
      )}
    </div>
  );
}
