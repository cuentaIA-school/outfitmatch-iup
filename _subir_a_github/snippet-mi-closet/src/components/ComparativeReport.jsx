import { useEffect, useState } from 'react';
import {
  BarChart3,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Eye,
  ArrowLeft,
} from 'lucide-react';
import { fetchAllSessions, isSupabaseConfigured } from '../lib/supabaseClient';
import { UMBRALES_DISENO_EXPERIMENTAL } from '../data/experimentData';

function formatDuration(seconds) {
  const m = Math.floor((seconds || 0) / 60);
  const s = (seconds || 0) % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

function avg(arr, key) {
  if (arr.length === 0) return 0;
  const total = arr.reduce((acc, item) => acc + Number(item[key] || 0), 0);
  return Number((total / arr.length).toFixed(2));
}

const ROLE_BADGE = {
  companero: { label: 'Compañero (P1)', cls: 'bg-sky-100 text-sky-800' },
  profesor: { label: 'Profesor (P2)', cls: 'bg-violet-100 text-violet-800' },
  evaluador: { label: 'Evaluador', cls: 'bg-slate-100 text-slate-700' },
};

export default function ComparativeReport({ onSeleccionarSesion, onVolverInicio }) {
  const [sesiones, setSesiones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const cargarDatos = async () => {
    if (!isSupabaseConfigured) {
      setCargando(false);
      setErrorMsg('Configura Supabase para consultar los resultados reales.');
      return;
    }

    setCargando(true);
    setErrorMsg('');
    const { data, error } = await fetchAllSessions();
    if (error) {
      setErrorMsg(`Error consultando Supabase: ${error.message}`);
    } else {
      setSesiones(data);
    }
    setCargando(false);
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const sesionesFinalizadas = sesiones.filter((s) => s.status !== 'in_progress');
  const ultimaCompanero = sesionesFinalizadas.find((s) => s.participant_role === 'companero');
  const ultimaProfesor = sesionesFinalizadas.find((s) => s.participant_role === 'profesor');

  const promEfectividad = avg(sesionesFinalizadas, 'completion_rate');
  const promPrecision = avg(sesionesFinalizadas, 'precision_rate');
  const promError = avg(sesionesFinalizadas, 'error_rework_rate');
  const promTiempoPrenda = avg(sesionesFinalizadas, 'avg_seconds_per_garment');

  const cumpleEfectividad = promEfectividad >= UMBRALES_DISENO_EXPERIMENTAL.efectividadMinima;
  const cumpleError = promError <= UMBRALES_DISENO_EXPERIMENTAL.errorMaximo;
  const cumpleTiempo = promTiempoPrenda <= UMBRALES_DISENO_EXPERIMENTAL.tiempoMaximoPorPrenda;

  return (
    <div className="space-y-5">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-violet-900 to-fuchsia-900 p-5 text-white shadow-lg">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
            <BarChart3 className="h-3.5 w-3.5" />
            Reporte Comparativo en Vivo
          </span>
          <button
            type="button"
            onClick={cargarDatos}
            className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-2.5 py-1 text-xs font-bold hover:bg-white/25"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${cargando ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
        </div>

        <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight">
          Evidencia real vs. Diseño Experimental
        </h2>
        <p className="mt-1 text-xs text-white/85">
          Todos los indicadores se calculan directamente desde las sesiones reales guardadas en
          Supabase.
        </p>
      </div>

      {errorMsg && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs font-semibold text-rose-800">
          {errorMsg}
        </div>
      )}

      {/* Contraste directo con la hipótesis del documento experimental */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-extrabold text-slate-900">
          Contraste contra hipótesis experimental ({sesionesFinalizadas.length} sesiones finalizadas)
        </h3>

        {sesionesFinalizadas.length === 0 ? (
          <p className="mt-2 text-xs text-slate-500">
            Todavía no hay sesiones finalizadas registradas en Supabase. Cuando el compañero o el
            profesor terminen una sesión, sus métricas reales aparecerán aquí automáticamente.
          </p>
        ) : (
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3.5 py-2.5 text-xs">
              <div>
                <p className="font-bold text-slate-800">
                  Efectividad promedio ({promEfectividad}%)
                </p>
                <p className="text-[11px] text-slate-500">
                  Meta diseño: &gt;= {UMBRALES_DISENO_EXPERIMENTAL.efectividadMinima}%
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  cumpleEfectividad
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {cumpleEfectividad ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" />
                )}
                {cumpleEfectividad ? 'Cumple' : 'Por debajo'}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3.5 py-2.5 text-xs">
              <div>
                <p className="font-bold text-slate-800">Tasa de error / retrabajo ({promError}%)</p>
                <p className="text-[11px] text-slate-500">
                  Meta diseño: &lt;= {UMBRALES_DISENO_EXPERIMENTAL.errorMaximo}%
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  cumpleError ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                }`}
              >
                {cumpleError ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" />
                )}
                {cumpleError ? 'Cumple' : 'Excede límite'}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3.5 py-2.5 text-xs">
              <div>
                <p className="font-bold text-slate-800">
                  Tiempo promedio por prenda ({promTiempoPrenda}s)
                </p>
                <p className="text-[11px] text-slate-500">
                  Meta diseño: &lt;= {UMBRALES_DISENO_EXPERIMENTAL.tiempoMaximoPorPrenda}s ·
                  Precisión promedio: {promPrecision}%
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  cumpleTiempo ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {cumpleTiempo ? 'Cumple' : 'Lento'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Comparación rápida Compañero vs Profesor */}
      {(ultimaCompanero || ultimaProfesor) && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { titulo: 'Participante 1 (Compañero)', data: ultimaCompanero },
            { titulo: 'Participante 2 (Profesor)', data: ultimaProfesor },
          ].map((slot) => (
            <div
              key={slot.titulo}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <p className="text-xs font-extrabold text-violet-700">{slot.titulo}</p>
              {slot.data ? (
                <div className="mt-2 space-y-1 text-xs text-slate-700">
                  <p>
                    Código: <strong>{slot.data.participant_code}</strong>
                  </p>
                  <p>
                    Efectividad: <strong>{slot.data.completion_rate}%</strong> (
                    {slot.data.tasks_completed}/4 misiones)
                  </p>
                  <p>
                    Precisión: <strong>{slot.data.precision_rate}%</strong> · Error:{' '}
                    <strong>{slot.data.error_rework_rate}%</strong>
                  </p>
                  <p>
                    Duración: <strong>{formatDuration(slot.data.duration_seconds)}</strong> (
                    {slot.data.avg_seconds_per_garment}s/prenda)
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-xs text-slate-400">Pendiente de realizar la prueba.</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Historial completo de sesiones */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-extrabold text-slate-900">
          Historial de sesiones reales ({sesiones.length})
        </h3>

        {cargando ? (
          <p className="mt-3 text-xs text-slate-500">Consultando Supabase...</p>
        ) : sesiones.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500">Sin sesiones registradas todavía.</p>
        ) : (
          <div className="mt-3 space-y-2.5">
            {sesiones.map((s) => {
              const badge = ROLE_BADGE[s.participant_role] || ROLE_BADGE.evaluador;
              return (
                <div
                  key={s.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${badge.cls}`}>
                        {badge.label}
                      </span>
                      <span className="font-mono font-bold text-slate-800">
                        {s.participant_code}
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                        {s.status === 'completed'
                          ? 'Completado'
                          : s.status === 'in_progress'
                            ? 'En curso'
                            : 'Incompleto'}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600">
                      Efectividad: <strong>{s.completion_rate}%</strong> · Precisión:{' '}
                      <strong>{s.precision_rate}%</strong> · Error:{' '}
                      <strong>{s.error_rework_rate}%</strong> · Tiempo:{' '}
                      <strong>{formatDuration(s.duration_seconds)}</strong>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSeleccionarSesion(s)}
                    className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-violet-700 shadow-sm hover:bg-violet-50"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Ver detalle
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onVolverInicio}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al inicio del experimento
      </button>
    </div>
  );
}
