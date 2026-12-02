import { useEffect, useMemo, useRef, useState } from 'react';
import { BarChart3, FlaskConical } from 'lucide-react';
import WelcomeScreen from './components/WelcomeScreen';
import MissionPanel from './components/MissionPanel';
import ClosetExperiment from './components/ClosetExperiment';
import IndividualReport from './components/IndividualReport';
import ComparativeReport from './components/ComparativeReport';
import {
  APP_VERSION,
  PRENDAS_BASE,
  calcularMetricasFinales,
  evaluarMisiones,
} from './data/experimentData';
import {
  createSessionRecord,
  finalizeSessionRecord,
  isSupabaseConfigured,
  logExperimentEvent,
} from './lib/supabaseClient';

export default function App() {
  const [vista, setVista] = useState('welcome'); // 'welcome' | 'experiment' | 'individual' | 'comparative'
  const [sessionInfo, setSessionInfo] = useState(null);
  const [iniciando, setIniciando] = useState(false);
  const [finalizando, setFinalizando] = useState(false);
  const [errorInicio, setErrorInicio] = useState('');

  // Estado experimental del clóset
  const [prendas, setPrendas] = useState(PRENDAS_BASE);
  const [filtroOcasion, setFiltroOcasion] = useState('todas');
  const [filtrosUsados, setFiltrosUsados] = useState([]);
  const [validationErrorsCount, setValidationErrorsCount] = useState(0);
  const [deletionsCount, setDeletionsCount] = useState(0);
  const [filtersUsedCount, setFiltersUsedCount] = useState(0);

  // Cronómetro real de sesión
  const [startTimestampMs, setStartTimestampMs] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const misionesRegistradasRef = useRef(new Set());

  // Reporte seleccionado
  const [reporteSession, setReporteSession] = useState(null);

  useEffect(() => {
    if (vista !== 'experiment' || !startTimestampMs) return undefined;
    const interval = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startTimestampMs) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [vista, startTimestampMs]);

  const evaluacion = useMemo(
    () => evaluarMisiones({ prendas, filtrosUsados }),
    [prendas, filtrosUsados]
  );

  // Registrar automáticamente en Supabase el instante en que se completa cada misión
  useEffect(() => {
    if (vista !== 'experiment' || !sessionInfo?.id) return;
    evaluacion.misiones.forEach((m) => {
      if (m.completada && !misionesRegistradasRef.current.has(m.id)) {
        misionesRegistradasRef.current.add(m.id);
        logExperimentEvent({
          sessionId: sessionInfo.id,
          appVersion: APP_VERSION,
          eventType: 'mission_completed',
          payload: {
            missionId: m.id,
            titulo: m.titulo,
            elapsedSeconds: startTimestampMs
              ? Math.floor((Date.now() - startTimestampMs) / 1000)
              : 0,
          },
        });
      }
    });
  }, [evaluacion, vista, sessionInfo, startTimestampMs]);

  const resetEstadoExperimento = () => {
    setPrendas(PRENDAS_BASE);
    setFiltroOcasion('todas');
    setFiltrosUsados([]);
    setValidationErrorsCount(0);
    setDeletionsCount(0);
    setFiltersUsedCount(0);
    setElapsedSeconds(0);
    setStartTimestampMs(null);
    misionesRegistradasRef.current = new Set();
  };

  const handleIniciarSesion = async ({ participantRole, participantCode }) => {
    setIniciando(true);
    setErrorInicio('');
    const nowIso = new Date().toISOString();

    const { data, error } = await createSessionRecord({
      appVersion: APP_VERSION,
      participantRole,
      participantCode,
      startedAt: nowIso,
    });

    if (error || !data) {
      setErrorInicio(
        `No se pudo iniciar la sesión en Supabase (${error?.message || 'Error desconocido'}). Verifica las tablas RLS y tus llaves.`
      );
      setIniciando(false);
      return;
    }

    resetEstadoExperimento();
    setSessionInfo(data);
    setStartTimestampMs(Date.now());
    setVista('experiment');
    setIniciando(false);

    logExperimentEvent({
      sessionId: data.id,
      appVersion: APP_VERSION,
      eventType: 'session_start',
      payload: {
        participantRole,
        participantCode,
      },
    });
  };

  const handleCambiarFiltro = (nuevoFiltro) => {
    setFiltroOcasion(nuevoFiltro);
    setFiltersUsedCount((c) => c + 1);
    setFiltrosUsados((prev) => (prev.includes(nuevoFiltro) ? prev : [...prev, nuevoFiltro]));

    logExperimentEvent({
      sessionId: sessionInfo?.id,
      appVersion: APP_VERSION,
      eventType: 'filter_changed',
      payload: { filtro: nuevoFiltro },
    });
  };

  const handleAgregarPrenda = (nuevaPrenda) => {
    setPrendas((prev) => [nuevaPrenda, ...prev]);

    logExperimentEvent({
      sessionId: sessionInfo?.id,
      appVersion: APP_VERSION,
      eventType: 'garment_added',
      payload: {
        tipo: nuevaPrenda.tipo,
        color: nuevaPrenda.color,
        ocasion: nuevaPrenda.ocasion,
      },
    });
  };

  const handleErrorValidacion = (details) => {
    setValidationErrorsCount((c) => c + 1);

    logExperimentEvent({
      sessionId: sessionInfo?.id,
      appVersion: APP_VERSION,
      eventType: 'form_validation_error',
      payload: details,
    });
  };

  const handleEliminarPrenda = (prenda) => {
    setPrendas((prev) => prev.filter((p) => p.id !== prenda.id));
    setDeletionsCount((c) => c + 1);

    logExperimentEvent({
      sessionId: sessionInfo?.id,
      appVersion: APP_VERSION,
      eventType: 'garment_deleted',
      payload: {
        garmentId: prenda.id,
        tipo: prenda.tipo,
        ocasion: prenda.ocasion,
        isBaseItem: prenda.id.startsWith('b-'),
      },
    });
  };

  const handleFinalizar = async () => {
    if (!sessionInfo?.id || finalizando) return;
    setFinalizando(true);

    const duracionReal = startTimestampMs
      ? Math.max(1, Math.floor((Date.now() - startTimestampMs) / 1000))
      : elapsedSeconds;

    const metricas = calcularMetricasFinales({
      prendas,
      filtrosUsados,
      durationSeconds: duracionReal,
      validationErrorsCount,
      deletionsCount,
      filtersUsedCount,
      endedAt: new Date().toISOString(),
    });

    await logExperimentEvent({
      sessionId: sessionInfo.id,
      appVersion: APP_VERSION,
      eventType: 'session_completed',
      payload: {
        status: metricas.status,
        durationSeconds: duracionReal,
        tasksCompleted: metricas.tasksCompleted,
        completionRate: metricas.completionRate,
      },
    });

    const { data, error } = await finalizeSessionRecord(sessionInfo.id, metricas);

    setFinalizando(false);

    if (error || !data) {
      alert(`Error guardando el reporte en Supabase: ${error?.message || 'Error desconocido'}`);
      return;
    }

    setReporteSession(data);
    setVista('individual');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 via-slate-50 to-fuchsia-50/40 pb-12">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white shadow-md">
              <FlaskConical className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-slate-900">
                OutfitMatch <span className="text-violet-600">· Mi Clóset</span>
              </h1>
              <p className="text-[11px] font-medium text-slate-500">
                Snippet experimental · {APP_VERSION}
              </p>
            </div>
          </div>

          {vista !== 'experiment' && (
            <button
              type="button"
              onClick={() => setVista('comparative')}
              className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700 hover:bg-violet-100"
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Comparativo
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pt-5">
        {vista === 'welcome' && (
          <WelcomeScreen
            supabaseReady={isSupabaseConfigured}
            iniciando={iniciando}
            errorInicio={errorInicio}
            onIniciarSesion={handleIniciarSesion}
            onVerComparativo={() => setVista('comparative')}
          />
        )}

        {vista === 'experiment' && sessionInfo && (
          <div className="space-y-5">
            <MissionPanel
              evaluacion={evaluacion}
              elapsedSeconds={elapsedSeconds}
              sessionInfo={sessionInfo}
              finalizando={finalizando}
              onFinalizar={handleFinalizar}
            />

            <ClosetExperiment
              prendas={prendas}
              filtroOcasion={filtroOcasion}
              onCambiarFiltro={handleCambiarFiltro}
              onAgregarPrenda={handleAgregarPrenda}
              onErrorValidacion={handleErrorValidacion}
              onEliminarPrenda={handleEliminarPrenda}
            />
          </div>
        )}

        {vista === 'individual' && (
          <IndividualReport
            session={reporteSession}
            onIrAComparativo={() => setVista('comparative')}
            onNuevaSesion={() => {
              resetEstadoExperimento();
              setSessionInfo(null);
              setVista('welcome');
            }}
          />
        )}

        {vista === 'comparative' && (
          <ComparativeReport
            onSeleccionarSesion={(s) => {
              setReporteSession(s);
              setVista('individual');
            }}
            onVolverInicio={() => setVista('welcome')}
          />
        )}
      </main>
    </div>
  );
}
