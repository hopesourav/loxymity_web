// Admin readers that never return a position (Loxymity migration 0490_admin_without_positions).
//
// Before 0490 the admin pages read latest_locations / geofences / beacon_tokens directly through
// admin-only policies and drew everyone's position on a map. 0490 drops those policies and adds
// three SECURITY DEFINER readers without coordinates. Each helper below calls the reader and, only
// while it does not exist yet (PGRST202 = function not found), falls back to the old direct read
// WITHOUT the coordinate columns — so this page works on either side of the migration, and no
// position reaches the browser in either case.
import type { PostgrestError, SupabaseClient } from '@supabase/supabase-js';
import type { DeviceStatus, NetworkPlace, NetworkTag } from './types';

export const ACTIVE_MS = 15 * 60 * 1000;
export const STALE_MS = 60 * 60 * 1000;

export type FleetCounts = { active: number; stale: number; offline: number };

function missingFunction(error: PostgrestError | null): boolean {
  return error?.code === 'PGRST202';
}

export async function fetchFleetCounts(supabase: SupabaseClient): Promise<FleetCounts> {
  const { data, error } = await supabase.rpc('admin_fleet_summary');
  if (!error && data) {
    const d = data as Partial<FleetCounts>;
    return { active: d.active ?? 0, stale: d.stale ?? 0, offline: d.offline ?? 0 };
  }
  if (!missingFunction(error)) return { active: 0, stale: 0, offline: 0 };
  const now = Date.now();
  const activeAt = new Date(now - ACTIVE_MS).toISOString();
  const staleAt = new Date(now - STALE_MS).toISOString();
  const [a, s, o] = await Promise.all([
    supabase.from('latest_locations').select('user_id', { count: 'exact', head: true })
      .gte('reported_at', activeAt),
    supabase.from('latest_locations').select('user_id', { count: 'exact', head: true })
      .lt('reported_at', activeAt).gte('reported_at', staleAt),
    supabase.from('latest_locations').select('user_id', { count: 'exact', head: true })
      .lt('reported_at', staleAt),
  ]);
  return { active: a.count ?? 0, stale: s.count ?? 0, offline: o.count ?? 0 };
}

export async function fetchDeviceStatus(supabase: SupabaseClient): Promise<DeviceStatus[]> {
  const { data, error } = await supabase.rpc('admin_device_status');
  if (!error) return (data ?? []) as DeviceStatus[];
  if (!missingFunction(error)) return [];
  const old = await supabase.from('latest_locations').select('user_id,reported_at,battery_level');
  return (old.data ?? []) as DeviceStatus[];
}

export type NetworkSummary = { places: NetworkPlace[]; tags: NetworkTag[]; sightingsSince: number };

export async function fetchNetworkSummary(supabase: SupabaseClient, since: Date): Promise<NetworkSummary> {
  const { data, error } = await supabase.rpc('admin_network_summary', { p_since: since.toISOString() });
  if (!error && data) {
    const d = data as { places?: NetworkPlace[]; tags?: NetworkTag[]; sightings_since?: number };
    return { places: d.places ?? [], tags: d.tags ?? [], sightingsSince: d.sightings_since ?? 0 };
  }
  if (!missingFunction(error)) return { places: [], tags: [], sightingsSince: 0 };
  // Before 0490: the same columns minus the coordinates; a tag's "has a location" is asked for
  // with a null test on the server, so its point is never sent.
  const [places, tags, located, sightings] = await Promise.all([
    supabase.from('geofences').select('id, name, radius_m, active, owner_id').order('created_at', { ascending: false }),
    supabase.from('beacon_tokens').select('id, name, minor, last_seen_at, profiles(display_name)')
      .order('last_seen_at', { ascending: false }),
    supabase.from('beacon_tokens').select('id').not('lat', 'is', null),
    supabase.from('beacon_sightings').select('id', { count: 'exact', head: true }).gte('created_at', since.toISOString()),
  ]);
  const withLocation = new Set(((located.data ?? []) as { id: string }[]).map((r) => r.id));
  return {
    places: (places.data ?? []) as NetworkPlace[],
    tags: ((tags.data ?? []) as unknown as {
      id: string; name: string; minor: number; last_seen_at: string | null;
      profiles: { display_name: string | null } | null;
    }[]).map((t) => ({
      id: t.id,
      name: t.name,
      minor: t.minor,
      last_seen_at: t.last_seen_at,
      has_location: withLocation.has(t.id),
      owner_name: t.profiles?.display_name ?? null,
    })),
    sightingsSince: sightings.count ?? 0,
  };
}
