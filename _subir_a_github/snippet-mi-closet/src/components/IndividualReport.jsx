import { useEffect, useState } from 'react';
import { BarChart3, CheckCircle2, Clock, FileCheck2, RotateCcw, XCircle } from 'lucide-react';
import { fetchSessionEvents } from '../lib/supabaseClient';

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

const ROLE_LABELS = {
  companero: 'Compañero (Participante 1)',
  profesor: 'Profesor (Participante 2)',
  evaluador: 'Evaluador adicional',
};

export default function IndividualReport({ session, onIrAComparativo, onNuevaSesion }) {
  const [eventos, setEventos] = useState([]);
  const [cargandoEventos, setCargandoEventos] = useState(true);

  useEffect(() => {
    let activo = true;
    async function cargar() {
      if (!session?.id) return;
      setCargandoEventos(true);
      const { data } = await fetchSessionEvents(session.id);
      if (activo) {
        setEventos(data);
        setCargandoEventos(false);
      }
    }
    cargar();
    return () => {
      activo = false;
    };
  }, [session?.id]);

  if (!session) return null;

  const misiones = session.mission_details?.misiones || [];

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 p-5 text-white shadow-lg shadow-teal-500/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-sm">
            <FileCheck2 className="h-3.5 w-3.5" />
            Reporte Individual (Datos Reales Supabase)
          </span>
          <span className="rounded-full bg-black/20 px-2.5 py-0.5 text-[11px] font-mono">
            {session.app_version}
          </span>
        </div>

        <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight">
          {ROLE_LABELS[session.participant_role] || session.participant_role}
        </h2>
        <p className="mt-1 text-xs text-white/90">
          Código: <strong>{session.participant_code}</strong> · Estado:{' '}
          <strong className="uppercase">
            {session.status === 'completed' ? 'Completado' : 'Incompleto'}
          </strong>
        </p>
      </div>

      {/* KPIs de Product Performance */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Efectividad (Misiones)
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">
            {session.completion_rate}%
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {session.tasks_completed} de {session.tasks_total} misiones
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Precisión clasificación
          </p>
          <p className="mt-1 text-2xl font-extrabold text-violet-700">
            {session.precision_rate}%
          </p>
          <p className="mt-0.5 text-xs text-slate-500">Tipo, color y ocasión exactos</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Eficiencia temporal
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">
            {session.avg_seconds_per_garment}s
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Duración total: {formatDuration(session.duration_seconds)}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Tasa error / retrabajo
          </p>
          <p className="mt-1 text-2xl font-extrabold text-rose-600">
            {session.error_rework_rate}%
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {session.validation_errors_count} errores · {session.deletions_count} eliminaciones
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Productividad
          </p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-700">
            {session.garments_per_minute}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Prendas nuevas/min ({session.valid_garments_count} válidas)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Calidad del inventario
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">
            {session.viable_outfits_count}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">Outfits viables generables</p>
        </div>
      </div>

      {/* Detalle de misiones */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-extrabold text-slate-900">Desglose por misión</h3>
        <div className="mt-3 space-y-2">
          {misiones.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between gap-2 rounded-2xl bg-slate-50 px-3 py-2.5 text-xs"
            >
              <div className="flex items-center gap-2">
                {m.completada ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                )}
                <span className="font-bold text-slate-800">{m.titulo}</span>
              </div>
              <span className="shrink-0 font-semibold text-slate-500">{m.progresoTexto}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bitácora real de eventos en Supabase */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900">
            Bitácora de eventos registrada ({eventos.length})
          </h3>
          <Clock className="h-4 w-4 text-slate-400" />
        </div>

        {cargandoEventos ? (
          <p className="mt-3 text-xs text-slate-500">Cargando eventos desde Supabase...</p>
        ) : (
          <div className="mt-3 max-h-56 space-y-1.5 overflow-y-auto pr-1">
            {eventos.map((ev) => (
              <div
                key={ev.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-[11px]"
              >
                <span className="font-mono font-bold text-violet-700">{ev.event_type}</span>
                <span className="text-slate-400">
                  {new Date(ev.created_at).toLocaleTimeString('es-MX')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Botones de navegación */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={onIrAComparativo}
          className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-3 text-sm font-extrabold text-white shadow-md"
        >
          <BarChart3 className="h-4 w-4" />
          Ver Reporte Comparativo
        </button>

        <button
          type="button"
          onClick={onNuevaSesion}
          className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700"
        >
          <RotateCcw className="h-4 w-4" />
          Iniciar nueva sesión
        </button>
      </div>
    </div>
  );
}
