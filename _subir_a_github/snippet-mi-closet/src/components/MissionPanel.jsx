import { CheckCircle2, Circle, Clock, Flag, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { UMBRALES_DISENO_EXPERIMENTAL } from '../data/experimentData';

function formatTimer(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function MissionPanel({
  evaluacion,
  elapsedSeconds,
  sessionInfo,
  finalizando,
  onFinalizar,
}) {
  const [expandido, setExpandido] = useState(true);
  const [confirmarAnticipado, setConfirmarAnticipado] = useState(false);

  const minutosMinimos = UMBRALES_DISENO_EXPERIMENTAL.minutosMinimosSesion;
  const segundosMinimos = minutosMinimos * 60;
  const cumplioTiempoMinimo = elapsedSeconds >= segundosMinimos;
  const todasCompletadas = evaluacion.tasksCompleted === evaluacion.tasksTotal;

  const handleClickFinalizar = () => {
    if (!cumplioTiempoMinimo || !todasCompletadas) {
      setConfirmarAnticipado(true);
      return;
    }
    onFinalizar();
  };

  return (
    <div className="rounded-3xl border border-violet-200/80 bg-white p-4 shadow-sm">
      {/* Cabecera de sesión + cronómetro */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-bold text-violet-700">
            Sesión {sessionInfo.participant_code}
          </span>
          <h3 className="mt-1 text-base font-extrabold text-slate-900">
            Misiones autónomas ({evaluacion.tasksCompleted}/{evaluacion.tasksTotal})
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-1.5 rounded-2xl px-3 py-1.5 text-xs font-extrabold ${
              cumplioTiempoMinimo
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>{formatTimer(elapsedSeconds)}</span>
            <span className="font-medium opacity-75">/ {minutosMinimos}:00</span>
          </div>

          <button
            type="button"
            onClick={() => setExpandido((v) => !v)}
            aria-label={expandido ? 'Ocultar instrucciones' : 'Ver instrucciones'}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-600"
          >
            {expandido ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 transition-all duration-300"
          style={{ width: `${evaluacion.completionRate}%` }}
        />
      </div>

      {expandido && (
        <div className="mt-4 space-y-2.5">
          {/* Misión 1 */}
          <div
            className={`rounded-2xl border p-3 ${
              evaluacion.misiones[0].completada
                ? 'border-emerald-200 bg-emerald-50/60'
                : 'border-slate-200 bg-slate-50/70'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                {evaluacion.misiones[0].completada ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                )}
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Misión 1: Limpieza inicial y filtrado
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    En la lista de abajo, filtra por la ocasión <strong>Deporte</strong> y elimina
                    las 2 prendas que dicen <strong>&quot;(Ejemplo)&quot;</strong> en su nombre.
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-slate-500">
                {evaluacion.misiones[0].progresoTexto}
              </span>
            </div>
          </div>

          {/* Misión 2 */}
          <div
            className={`rounded-2xl border p-3 ${
              evaluacion.misiones[1].completada
                ? 'border-emerald-200 bg-emerald-50/60'
                : 'border-slate-200 bg-slate-50/70'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                {evaluacion.misiones[1].completada ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                )}
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Misión 2: Cápsula para la Escuela (5 prendas exactas)
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Registra 5 prendas nuevas con nombre descriptivo cumpliendo cada requisito:
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {evaluacion.misiones[1].checklist.map((item) => (
                      <li
                        key={item.id}
                        className={`flex items-center gap-1.5 text-[11px] ${
                          item.cumplido
                            ? 'font-semibold text-emerald-700 line-through'
                            : 'text-slate-600'
                        }`}
                      >
                        <span>{item.cumplido ? '✓' : '•'}</span>
                        <span>{item.descripcion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-slate-500">
                {evaluacion.misiones[1].progresoTexto}
              </span>
            </div>
          </div>

          {/* Misión 3 */}
          <div
            className={`rounded-2xl border p-3 ${
              evaluacion.misiones[2].completada
                ? 'border-emerald-200 bg-emerald-50/60'
                : 'border-slate-200 bg-slate-50/70'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                {evaluacion.misiones[2].completada ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                )}
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Misión 3: Expansión Casual, Fiesta y Deporte (6+ prendas)
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Registra al menos <strong>2 prendas Casual</strong>,{' '}
                    <strong>2 Fiesta</strong> y <strong>2 Deporte</strong> que cubran en total:
                    mínimo 2 arriba, 2 abajo, 1 calzado y 1 accesorio.
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10px] font-bold">
                    <span className="rounded-full bg-white px-2 py-0.5 text-slate-600">
                      Casual: {evaluacion.misiones[2].conteoOcasiones.casual}/2
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-slate-600">
                      Fiesta: {evaluacion.misiones[2].conteoOcasiones.fiesta}/2
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-slate-600">
                      Deporte: {evaluacion.misiones[2].conteoOcasiones.deporte}/2
                    </span>
                  </div>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-slate-500">
                {evaluacion.misiones[2].progresoTexto}
              </span>
            </div>
          </div>

          {/* Misión 4 */}
          <div
            className={`rounded-2xl border p-3 ${
              evaluacion.misiones[3].completada
                ? 'border-emerald-200 bg-emerald-50/60'
                : 'border-slate-200 bg-slate-50/70'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                {evaluacion.misiones[3].completada ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                )}
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    Misión 4: Auditoría y corrección de error
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Busca la prenda <strong>&quot;Sudadera Escuela Mal Etiquetada&quot;</strong>{' '}
                    (está en otra ocasión), elimínala y vuelve a registrarla correctamente como{' '}
                    <strong>Sudadera</strong>, color <strong>Azul</strong>, ocasión{' '}
                    <strong>Escuela</strong>.
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-slate-500">
                {evaluacion.misiones[3].progresoTexto}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Botón finalizar o diálogo de confirmación real */}
      {!confirmarAnticipado ? (
        <button
          type="button"
          onClick={handleClickFinalizar}
          disabled={finalizando}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
            todasCompletadas && cumplioTiempoMinimo
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20 hover:bg-emerald-700'
              : 'border border-slate-300 bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          <Flag className="h-4 w-4" />
          {finalizando ? 'Guardando reporte real en Supabase...' : 'Finalizar evaluación y ver reporte'}
        </button>
      ) : (
        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950">
          <p className="font-extrabold">
            {!todasCompletadas
              ? `Aún tienes misiones pendientes (${evaluacion.tasksCompleted}/4).`
              : `Llevas ${formatTimer(elapsedSeconds)} (se recomienda al menos 10:00 min de validación).`}
          </p>
          <p className="mt-1 text-amber-900">
            Si finalizas ahora, el reporte guardará exactamente tu progreso y tiempo reales
            (incluyendo tareas incompletas).
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setConfirmarAnticipado(false)}
              className="rounded-xl border border-amber-300 bg-white px-3 py-2 font-bold text-amber-900"
            >
              Seguir en la prueba
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmarAnticipado(false);
                onFinalizar();
              }}
              disabled={finalizando}
              className="rounded-xl bg-amber-600 px-3 py-2 font-bold text-white"
            >
              Guardar y finalizar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
