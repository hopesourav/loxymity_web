'use client';

import { useEffect, useState } from 'react';
import { useAdmin } from '../_lib/adminContext';
import type { NetworkPlace, NetworkTag } from '../_lib/types';
import { fetchNetworkSummary } from '../_lib/fleet';

type Stats = {
  totalBeacons: number;
  activeToday: number;
  totalSightings: number;
  totalGeofences: number;
  activeGeofences: number;
};

// 0490: this page lists tags and places WITHOUT where they are. The coverage map (every tag's
// last position and every saved place's centre) is gone on purpose.
export default function NetworkPage() {
  const { supabase } = useAdmin();
  const [beacons, setBeacons] = useState<NetworkTag[]>([]);
  const [geofences, setGeofences] = useState<NetworkPlace[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [activeTab, setActiveTab] = useState<'beacons' | 'geofences'>('beacons');

  useEffect(() => {
    async function load() {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const { places, tags, sightingsSince } = await fetchNetworkSummary(supabase, today);
      const activeToday = tags.filter(
        (b) => b.last_seen_at && new Date(b.last_seen_at) >= today,
      ).length;

      setBeacons(tags);
      setGeofences(places);
      setStats({
        totalBeacons: tags.length,
        activeToday,
        totalSightings: sightingsSince,
        totalGeofences: places.length,
        activeGeofences: places.filter((f) => f.active).length,
      });
    }
    load();
  }, [supabase]);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-dark-text">Network</h1>
        <p className="text-dark-muted text-sm">Beacon tokens and geofences. Locations aren&apos;t shown on admin pages.</p>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: 'Total Beacons', value: stats.totalBeacons, color: 'text-accent-cyan' },
            { label: 'Active Today', value: stats.activeToday, color: 'text-brand-success' },
            { label: 'Sightings Today', value: stats.totalSightings, color: 'text-dark-text' },
            { label: 'Total Geofences', value: stats.totalGeofences, color: 'text-primary' },
            { label: 'Active Geofences', value: stats.activeGeofences, color: 'text-brand-success' },
          ].map((s) => (
            <div key={s.label} className="bg-dark-surface border border-dark-border rounded-2xl p-4">
              <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
              <p className="text-dark-muted text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2">
        {(['beacons', 'geofences'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
              activeTab === tab
                ? 'bg-primary-solid text-white'
                : 'bg-dark-surface border border-dark-border text-dark-muted hover:text-dark-text'
            }`}
          >
            {tab === 'beacons' ? 'Beacons' : 'Geofences'}
          </button>
        ))}
      </div>

      {/* Beacons table */}
      {activeTab === 'beacons' && (
        <div className="bg-dark-surface border border-dark-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-dark-border">
            <p className="font-semibold text-dark-text">Registered Beacon Tokens ({beacons.length})</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-dark-border text-dark-muted text-left text-xs">
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Minor</th>
                  <th className="px-5 py-3 font-medium">Owner</th>
                  <th className="px-5 py-3 font-medium">Location known</th>
                  <th className="px-5 py-3 font-medium">Last seen</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border">
                {beacons.map((b) => {
                  const lastSeen = b.last_seen_at ? new Date(b.last_seen_at) : null;
                  const isActive = lastSeen && Date.now() - lastSeen.getTime() < 24 * 3600 * 1000;
                  return (
                    <tr key={b.id} className="hover:bg-dark-bg transition-colors">
                      <td className="px-5 py-3 font-medium text-dark-text">{b.name}</td>
                      <td className="px-5 py-3 text-dark-muted">{b.minor}</td>
                      <td className="px-5 py-3 text-dark-muted">{b.owner_name ?? '—'}</td>
                      <td className="px-5 py-3 text-dark-muted text-xs">{b.has_location ? 'Yes' : '—'}</td>
                      <td className="px-5 py-3 text-dark-muted text-xs whitespace-nowrap">
                        {lastSeen ? lastSeen.toLocaleString() : 'Never'}
                      </td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                            isActive
                              ? 'bg-brand-success/10 text-brand-success'
                              : b.last_seen_at
                              ? 'bg-dark-bg text-dark-muted'
                              : 'bg-brand-warning/10 text-brand-warning'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isActive ? 'bg-brand-success' : b.last_seen_at ? 'bg-dark-muted' : 'bg-brand-warning'
                            }`}
                          />
                          {isActive ? 'Active' : b.last_seen_at ? 'Inactive' : 'Never seen'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {beacons.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-dark-muted">
                      No beacon tokens registered.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Geofences table */}
      {activeTab === 'geofences' && (
        <div className="bg-dark-surface border border-dark-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-dark-border">
            <p className="font-semibold text-dark-text">Geofences ({geofences.length})</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-dark-border text-dark-muted text-left text-xs">
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Radius</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border">
                {geofences.map((g) => (
                  <tr key={g.id} className="hover:bg-dark-bg transition-colors">
                    <td className="px-5 py-3 font-medium text-dark-text">{g.name}</td>
                    <td className="px-5 py-3 text-dark-muted">{g.radius_m} m</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                          g.active
                            ? 'bg-brand-success/10 text-brand-success'
                            : 'bg-dark-bg text-dark-muted'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${g.active ? 'bg-brand-success' : 'bg-dark-muted'}`} />
                        {g.active ? 'Active' : 'Paused'}
                      </span>
                    </td>
                  </tr>
                ))}
                {geofences.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-5 py-12 text-center text-dark-muted">
                      No geofences created.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
