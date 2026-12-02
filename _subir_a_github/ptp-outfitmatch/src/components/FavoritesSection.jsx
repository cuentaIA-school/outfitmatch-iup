import { Heart, Trash2, Sparkles } from 'lucide-react';
import { getColorMeta, getOcasionMeta, getTipoMeta } from '../data/initialData';

export default function FavoritesSection({ favoritos, onEliminarFavorito, onIrAGenerador }) {
  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-600 p-5 text-white shadow-lg shadow-rose-500/20">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Heart className="h-3.5 w-3.5 fill-white" />
              Tus matches guardados
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Mis Favoritos</h2>
            <p className="mt-1 text-sm text-white/90">
              Aquí quedan todos los outfits a los que les diste &quot;Me gusta&quot;.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl bg-white/20 px-3.5 py-2 text-center backdrop-blur-sm">
            <p className="text-2xl font-extrabold leading-none">{favoritos.length}</p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-white/90">
              Looks
            </p>
          </div>
        </div>
      </div>

      {favoritos.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
            <Heart className="h-7 w-7" />
          </div>
          <h3 className="mt-3 text-base font-extrabold text-slate-900">
            Aún no tienes outfits favoritos
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Ve al Generador, arma un look que te lata y presiona &quot;Me gusta&quot; para guardarlo aquí.
          </p>
          <button
            type="button"
            onClick={onIrAGenerador}
            className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-rose-500/20 transition active:scale-95"
          >
            <Sparkles className="h-4 w-4" />
            Ir al Generador
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {favoritos.map((fav, index) => {
            const ocasionMeta = getOcasionMeta(fav.ocasion);
            const piezas = [
              fav.completo,
              fav.arriba,
              fav.abajo,
              fav.calzado,
              fav.accesorio,
            ].filter(Boolean);

            return (
              <div
                key={fav.id}
                className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      Look #{favoritos.length - index}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${ocasionMeta.badge}`}
                    >
                      {ocasionMeta.emoji} {ocasionMeta.label}
                    </span>
                    <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-bold capitalize text-violet-700">
                      {fav.estilo}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEliminarFavorito(fav.id)}
                    aria-label="Eliminar outfit de favoritos"
                    className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {piezas.map((pieza) => {
                    const tipoMeta = getTipoMeta(pieza.tipo);
                    const colorMeta = getColorMeta(pieza.color);

                    return (
                      <div
                        key={pieza.id}
                        className="flex items-center gap-2.5 rounded-2xl bg-slate-50 p-2.5"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                          {tipoMeta.emoji}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-slate-900">
                            {pieza.nombre}
                          </p>
                          <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                            <span
                              className={`h-2.5 w-2.5 rounded-full border ${colorMeta.border}`}
                              style={{ backgroundColor: colorMeta.hex }}
                            />
                            <span>{pieza.color}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
