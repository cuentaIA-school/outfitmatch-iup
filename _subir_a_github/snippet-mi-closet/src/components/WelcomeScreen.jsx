import { useState } from 'react';
import { ShieldCheck, Play, BarChart3, AlertTriangle, FlaskConical } from 'lucide-react';
import { APP_VERSION } from '../data/experimentData';

const ROLES = [
  {
    value: 'companero',
    label: 'Compañero de equipo (Participante 1)',
    codigoDefault: 'P1-COMP',
    descripcion: 'Primera sesión de validación autónoma (>= 10 min).',
  },
  {
    value: 'profesor',
    label: 'Profesor evaluador (Participante 2)',
    codigoDefault: 'P2-PROF',
    descripcion: 'Evaluación independiente sobre la misma versión experimental.',
  },
  {
    value: 'evaluador',
    label: 'Evaluador adicional',
    codigoDefault: 'P3-EVAL',
    descripcion: 'Participante extra para ampliar la evidencia comparativa.',
  },
];

export default function WelcomeScreen({
  supabaseReady,
  iniciando,
  errorInicio,
  onIniciarSesion,
  onVerComparativo,
}) {
  const [role, setRole] = useState('companero');
  const [codigo, setCodigo] = useState('');
  const [aceptaAviso, setAceptaAviso] = useState(false);

  const rolMeta = ROLES.find((r) => r.value === role) || ROLES[0];

  const handleStart = (e) => {
    e.preventDefault();
    if (!aceptaAviso || !supabaseReady || iniciando) return;
    const codeFinal =
      codigo.trim() || `${rolMeta.codigoDefault}-${String(Date.now()).slice(-4)}`;
    onIniciarSesion({
      participantRole: role,
      participantCode: codeFinal.toUpperCase(),
    });
  };

  return (
    <div className="space-y-5">
      {/* Banner principal */}
      <div className="rounded-3xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-500 p-6 text-white shadow-lg shadow-fuchsia-500/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-sm">
            <FlaskConical className="h-3.5 w-3.5" />
            IUP Snippet · Experimento Focalizado
          </span>
          <span className="rounded-full bg-black/20 px-2.5 py-1 text-[11px] font-mono font-semibold">
            {APP_VERSION}
          </span>
        </div>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight">
          Validación de desempeño: Mi Clóset
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-white/95">
          Esta versión aislada evalúa qué tan rápido, claro y libre de errores resulta registrar y
          organizar un guardarropa digital en <strong>OutfitMatch</strong>. Realizarás 4 misiones
          autónomas sin ayuda externa.
        </p>
      </div>

      {/* Alerta si falta configurar Supabase */}
      {!supabaseReady && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div className="text-xs leading-relaxed">
              <p className="text-sm font-extrabold">Falta conectar Supabase</p>
              <p className="mt-1">
                Esta aplicación no simula ni inventa datos. Configura las variables{' '}
                <code className="rounded bg-rose-100 px-1 font-mono">VITE_SUPABASE_URL</code> y{' '}
                <code className="rounded bg-rose-100 px-1 font-mono">VITE_SUPABASE_ANON_KEY</code>{' '}
                (o en Vercel → Environment Variables) y ejecuta el archivo{' '}
                <code className="rounded bg-rose-100 px-1 font-mono">supabase.sql</code>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Aviso de captura de datos y selección de participante */}
      <form
        onSubmit={handleStart}
        className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm"
      >
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            1. Identifica tu rol en la prueba
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            No solicitamos nombre real, correo ni datos personales innecesarios.
          </p>

          <div className="mt-3 space-y-2">
            {ROLES.map((item) => {
              const seleccionado = role === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setRole(item.value)}
                  className={`w-full rounded-2xl border-2 p-3 text-left transition ${
                    seleccionado
                      ? 'border-violet-600 bg-violet-50/70'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                  }`}
                >
                  <p className="text-sm font-bold text-slate-900">{item.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.descripcion}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="participant-code"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Código anónimo de sesión (opcional)
          </label>
          <input
            id="participant-code"
            type="text"
            maxLength={20}
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder={`Ej. ${rolMeta.codigoDefault} (se genera automático si lo dejas vacío)`}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-violet-500 focus:bg-white"
          />
        </div>

        {/* Aviso de privacidad / captura */}
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3.5">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
            <div className="text-xs leading-relaxed text-sky-950">
              <p className="font-bold">Aviso de captura automática de datos</p>
              <p className="mt-1 text-sky-900">
                Durante la sesión se registrarán automáticamente en Supabase tus tiempos, acciones
                en el formulario, errores de validación, prendas registradas y misiones completadas
                para calcular reportes reales de desempeño.
              </p>
            </div>
          </div>

          <label className="mt-3 flex cursor-pointer items-center gap-2.5 rounded-xl bg-white/80 px-3 py-2 text-xs font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={aceptaAviso}
              onChange={(e) => setAceptaAviso(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
            />
            <span>Entiendo y acepto iniciar la captura de métricas de uso de esta sesión.</span>
          </label>
        </div>

        {errorInicio && (
          <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
            {errorInicio}
          </p>
        )}

        <button
          type="submit"
          disabled={!aceptaAviso || !supabaseReady || iniciando}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-violet-500/25 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Play className="h-4 w-4 fill-white" />
          {iniciando ? 'Creando sesión en Supabase...' : 'Comenzar sesión experimental'}
        </button>
      </form>

      {/* Acceso directo al reporte comparativo para el profesor */}
      <button
        type="button"
        onClick={onVerComparativo}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50"
      >
        <BarChart3 className="h-4 w-4 text-violet-600" />
        Consultar Reporte Comparativo en vivo (Supabase)
      </button>
    </div>
  );
}
