import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('TU-PROYECTO') &&
    !supabaseAnonKey.includes('TU-ANON-KEY')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function createSessionRecord({
  appVersion,
  participantRole,
  participantCode,
  startedAt,
}) {
  if (!supabase) return { data: null, error: new Error('Supabase no configurado') };

  const { data, error } = await supabase
    .from('experiment_sessions')
    .insert({
      app_version: appVersion,
      participant_role: participantRole,
      participant_code: participantCode,
      status: 'in_progress',
      started_at: startedAt,
    })
    .select()
    .single();

  return { data, error };
}

export async function logExperimentEvent({ sessionId, appVersion, eventType, payload = {} }) {
  if (!supabase || !sessionId) return { error: null };

  const { error } = await supabase.from('experiment_events').insert({
    session_id: sessionId,
    app_version: appVersion,
    event_type: eventType,
    payload,
  });

  return { error };
}

export async function finalizeSessionRecord(sessionId, metrics) {
  if (!supabase || !sessionId) return { data: null, error: new Error('Sesión inválida') };

  const { data, error } = await supabase
    .from('experiment_sessions')
    .update({
      status: metrics.status,
      ended_at: metrics.endedAt,
      duration_seconds: metrics.durationSeconds,
      tasks_completed: metrics.tasksCompleted,
      tasks_total: metrics.tasksTotal,
      completion_rate: metrics.completionRate,
      valid_garments_count: metrics.validGarmentsCount,
      validation_errors_count: metrics.validationErrorsCount,
      deletions_count: metrics.deletionsCount,
      filters_used_count: metrics.filtersUsedCount,
      avg_seconds_per_garment: metrics.avgSecondsPerGarment,
      garments_per_minute: metrics.garmentsPerMinute,
      precision_rate: metrics.precisionRate,
      error_rework_rate: metrics.errorReworkRate,
      viable_outfits_count: metrics.viableOutfitsCount,
      final_closet_snapshot: metrics.finalClosetSnapshot,
      mission_details: metrics.missionDetails,
    })
    .eq('id', sessionId)
    .select()
    .single();

  return { data, error };
}

export async function fetchAllSessions() {
  if (!supabase) return { data: [], error: new Error('Supabase no configurado') };

  const { data, error } = await supabase
    .from('experiment_sessions')
    .select('*')
    .order('created_at', { ascending: false });

  return { data: data || [], error };
}

export async function fetchSessionEvents(sessionId) {
  if (!supabase || !sessionId) return { data: [], error: null };

  const { data, error } = await supabase
    .from('experiment_events')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });

  return { data: data || [], error };
}
